var L0=0,fd=1,D0=2;var dd=1,Wh=2,Rr=3,lr=0,Yn=1,ti=2,ts=0,to=1,dr=2,pd=3,md=4,U0=5,vs=100,N0=101,F0=102,B0=103,O0=104,z0=200,k0=201,V0=202,G0=203,dh=204,ph=205,H0=206,W0=207,X0=208,q0=209,Y0=210,Z0=211,J0=212,j0=213,K0=214,Xh=0,qh=1,Yh=2,eo=3,Zh=4,Jh=5,jh=6,Kh=7,gd=0,$0=1,Q0=2,es=0,tm=1,em=2,nm=3,im=4,rm=5,sm=6,om=7;var xd=300,uo=301,fo=302,Ra=303,$h=304,Kl=306,Ms=1e3,ys=1001,mh=1002,xi=1003,am=1004;var $l=1005;var cr=1006,Qh=1007;var Rs=1008;var Ri=1009,_d=1010,yd=1011,Ia=1012,tu=1013,Is=1014,pr=1015,Ps=1016,eu=1017,nu=1018,Pa=1020,vd=35902,Md=35899,Sd=1021,bd=1022,Yi=1023,ca=1026,La=1027,iu=1028,ru=1029,Td=1030,su=1031;var ou=1033,Ql=33776,tc=33777,ec=33778,nc=33779,au=35840,lu=35841,cu=35842,hu=35843,uu=36196,fu=37492,du=37496,pu=37808,mu=37809,gu=37810,xu=37811,_u=37812,yu=37813,vu=37814,Mu=37815,Su=37816,bu=37817,Tu=37818,wu=37819,Eu=37820,Au=37821,Cu=36492,Ru=36494,Iu=36495,Pu=36283,Lu=36284,Du=36285,Uu=36286;var Ml=2300,gh=2301,uh=2302,td=2400,ed=2401,nd=2402;var lm=3200,cm=3201;var wd=0,hm=1,mr="",$e="srgb",no="srgb-linear",Sl="linear",Xe="srgb";var $s=7680;var id=519,um=512,fm=513,dm=514,Ed=515,pm=516,mm=517,gm=518,xm=519,xh=35044;var Ad="300 es",ar=2e3,bl=2001;var $r=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zp=1234567,aa=Math.PI/180,ha=180/Math.PI;function Er(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[e&63|128]+jn[e>>8&255]+"-"+jn[e>>16&255]+jn[e>>24&255]+jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function Cd(n,t){return(n%t+t)%t}function eg(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function ng(n,t,e){return n!==t?(e-n)/(t-n):0}function _l(n,t,e){return(1-e)*n+e*t}function ig(n,t,e,i){return _l(n,t,1-Math.exp(-e*i))}function rg(n,t=1){return t-Math.abs(Cd(n,t*2)-t)}function sg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function og(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ag(n,t){return n+Math.floor(Math.random()*(t-n+1))}function lg(n,t){return n+Math.random()*(t-n)}function cg(n){return n*(.5-Math.random())}function hg(n){n!==void 0&&(Zp=n);let t=Zp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ug(n){return n*aa}function fg(n){return n*ha}function dg(n){return(n&n-1)===0&&n!==0}function pg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gg(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function or(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function He(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Da={DEG2RAD:aa,RAD2DEG:ha,generateUUID:Er,clamp:xe,euclideanModulo:Cd,mapLinear:eg,inverseLerp:ng,lerp:_l,damp:ig,pingpong:rg,smoothstep:sg,smootherstep:og,randInt:ag,randFloat:lg,randFloatSpread:cg,seededRandom:hg,degToRad:ug,radToDeg:fg,isPowerOfTwo:dg,ceilPowerOfTwo:pg,floorPowerOfTwo:mg,setQuaternionFromProperEuler:gg,normalize:He,denormalize:or},At=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,v=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let C=Math.sqrt(S),A=Math.atan2(C,p*v);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}let _=a*v;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tf.copy(this).projectOnVector(t),this.sub(Tf)}reflect(t){return this.sub(Tf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tf=new P,Jp=new Ei,ye=class n{constructor(t,e,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=r[0],m=r[3],p=r[6],v=r[1],S=r[4],_=r[7],C=r[2],A=r[5],R=r[8];return s[0]=o*x+a*v+c*C,s[3]=o*m+a*S+c*A,s[6]=o*p+a*_+c*R,s[1]=l*x+h*v+u*C,s[4]=l*m+h*S+u*A,s[7]=l*p+h*_+u*R,s[2]=f*x+d*v+g*C,s[5]=f*m+d*S+g*A,s[8]=f*p+d*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=e*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(r*l-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=f*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wf.makeScale(t,e)),this}rotate(t){return this.premultiply(wf.makeRotation(-t)),this}translate(t,e){return this.premultiply(wf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wf=new ye;function Rd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _m(){let n=ua("canvas");return n.style.display="block",n}var jp={};function fa(n){n in jp||(jp[n]=!0,console.warn(n))}function ym(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Kp=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$p=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xg(){let n={enabled:!0,workingColorSpace:no,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Xe&&(r.r=Kr(r.r),r.g=Kr(r.g),r.b=Kr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xe&&(r.r=la(r.r),r.g=la(r.g),r.b=la(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mr?Sl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return fa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return fa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[no]:{primaries:t,whitePoint:i,transfer:Sl,toXYZ:Kp,fromXYZ:$p,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:Xe,toXYZ:Kp,fromXYZ:$p,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var Ue=xg();function Kr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function la(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vo,_h=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vo===void 0&&(Vo=ua("canvas")),Vo.width=t.width,Vo.height=t.height;let r=Vo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Vo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Kr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Kr(e[i]/255)*255):e[i]=Kr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_g=0,da=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ef(r[o].image)):s.push(Ef(r[o]))}else s=Ef(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Ef(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_h.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yg=0,Af=new P,$n=class n extends $r{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ys,r=ys,s=cr,o=Rs,a=Yi,c=Ri,l=n.DEFAULT_ANISOTROPY,h=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Er(),this.name="",this.source=new da(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Af).x}get height(){return this.source.getSize(Af).y}get depth(){return this.source.getSize(Af).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case ys:t.x=t.x<0?0:1;break;case mh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case ys:t.y=t.y<0?0:1;break;case mh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=xd;$n.DEFAULT_ANISOTROPY=1;var We=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,_=(d+1)/2,C=(p+1)/2,A=(h+f)/4,R=(u+x)/4,I=(g+m)/4;return S>_&&S>C?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=A/i,s=R/i):_>C?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=A/r,s=I/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=R/s,r=I/s),this.set(i,r,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yh=class extends $r{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new $n(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:cr,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new da(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends yh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Tl=class extends $n{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=xi,this.minFilter=xi,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vh=class extends $n{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=xi,this.minFilter=xi,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ir.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ir.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ir.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ir):ir.fromBufferAttribute(s,o),ir.applyMatrix4(t.matrixWorld),this.expandByPoint(ir);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lc.copy(i.boundingBox)),Lc.applyMatrix4(t.matrixWorld),this.union(Lc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ir),ir.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ol),Dc.subVectors(this.max,ol),Go.subVectors(t.a,ol),Ho.subVectors(t.b,ol),Wo.subVectors(t.c,ol),ds.subVectors(Ho,Go),ps.subVectors(Wo,Ho),Zs.subVectors(Go,Wo);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Zs.z,Zs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Zs.z,0,-Zs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Zs.y,Zs.x,0];return!Cf(e,Go,Ho,Wo,Dc)||(e=[1,0,0,0,1,0,0,0,1],!Cf(e,Go,Ho,Wo,Dc))?!1:(Uc.crossVectors(ds,ps),e=[Uc.x,Uc.y,Uc.z],Cf(e,Go,Ho,Wo,Dc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ir).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ir).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qr=[new P,new P,new P,new P,new P,new P,new P,new P],ir=new P,Lc=new qi,Go=new P,Ho=new P,Wo=new P,ds=new P,ps=new P,Zs=new P,ol=new P,Dc=new P,Uc=new P,Js=new P;function Cf(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Js.fromArray(n,s);let a=r.x*Math.abs(Js.x)+r.y*Math.abs(Js.y)+r.z*Math.abs(Js.z),c=t.dot(Js),l=e.dot(Js),h=i.dot(Js);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var vg=new qi,al=new P,Rf=new P,Ar=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vg.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;al.subVectors(t,this.center);let e=al.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(al,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(al.copy(t.center).add(Rf)),this.expandByPoint(al.copy(t.center).sub(Rf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yr=new P,If=new P,Nc=new P,ms=new P,Pf=new P,Fc=new P,Lf=new P,io=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yr.copy(this.origin).addScaledVector(this.direction,e),Yr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){If.copy(t).add(e).multiplyScalar(.5),Nc.copy(e).sub(t).normalize(),ms.copy(this.origin).sub(If);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Nc),a=ms.dot(this.direction),c=-ms.dot(Nc),l=ms.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(If).addScaledVector(Nc,f),d}intersectSphere(t,e){Yr.subVectors(t.center,this.origin);let i=Yr.dot(this.direction),r=Yr.dot(Yr)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Yr)!==null}intersectTriangle(t,e,i,r,s){Pf.subVectors(e,t),Fc.subVectors(i,t),Lf.crossVectors(Pf,Fc);let o=this.direction.dot(Lf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ms.subVectors(this.origin,t);let c=a*this.direction.dot(Fc.crossVectors(ms,Fc));if(c<0)return null;let l=a*this.direction.dot(Pf.cross(ms));if(l<0||c+l>o)return null;let h=-a*ms.dot(Lf);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(t,e,i,r,s,o,a,c,l,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,i,r,s,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Xo.setFromMatrixColumn(t,0).length(),s=1/Xo.setFromMatrixColumn(t,1).length(),o=1/Xo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mg,t,Sg)}lookAt(t,e,i){let r=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),gs.crossVectors(i,Ti),gs.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),gs.crossVectors(i,Ti)),gs.normalize(),Bc.crossVectors(Ti,gs),r[0]=gs.x,r[4]=Bc.x,r[8]=Ti.x,r[1]=gs.y,r[5]=Bc.y,r[9]=Ti.y,r[2]=gs.z,r[6]=Bc.z,r[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],S=i[7],_=i[11],C=i[15],A=r[0],R=r[4],I=r[8],M=r[12],b=r[1],D=r[5],G=r[9],Z=r[13],K=r[2],it=r[6],$=r[10],ht=r[14],q=r[3],St=r[7],nt=r[11],lt=r[15];return s[0]=o*A+a*b+c*K+l*q,s[4]=o*R+a*D+c*it+l*St,s[8]=o*I+a*G+c*$+l*nt,s[12]=o*M+a*Z+c*ht+l*lt,s[1]=h*A+u*b+f*K+d*q,s[5]=h*R+u*D+f*it+d*St,s[9]=h*I+u*G+f*$+d*nt,s[13]=h*M+u*Z+f*ht+d*lt,s[2]=g*A+x*b+m*K+p*q,s[6]=g*R+x*D+m*it+p*St,s[10]=g*I+x*G+m*$+p*nt,s[14]=g*M+x*Z+m*ht+p*lt,s[3]=v*A+S*b+_*K+C*q,s[7]=v*R+S*D+_*it+C*St,s[11]=v*I+S*G+_*$+C*nt,s[15]=v*M+S*Z+_*ht+C*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*c*u-r*l*u-s*a*f+i*l*f+r*a*d-i*c*d)+x*(+e*c*d-e*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+m*(+e*l*u-e*a*d-s*o*u+i*o*d+s*a*h-i*l*h)+p*(-r*a*h-e*c*u+e*a*f+r*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,S=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,C=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,A=e*v+i*S+r*_+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=v*R,t[1]=(x*f*s-u*m*s-x*r*d+i*m*d+u*r*p-i*f*p)*R,t[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*R,t[3]=(u*c*s-a*f*s-u*r*l+i*f*l+a*r*d-i*c*d)*R,t[4]=S*R,t[5]=(h*m*s-g*f*s+g*r*d-e*m*d-h*r*p+e*f*p)*R,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*R,t[7]=(o*f*s-h*c*s+h*r*l-e*f*l-o*r*d+e*c*d)*R,t[8]=_*R,t[9]=(g*u*s-h*x*s-g*i*d+e*x*d+h*i*p-e*u*p)*R,t[10]=(o*x*s-g*a*s+g*i*l-e*x*l-o*i*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*d-e*a*d)*R,t[12]=C*R,t[13]=(h*x*r-g*u*r+g*i*f-e*x*f-h*i*m+e*u*m)*R,t[14]=(g*a*r-o*x*r-g*i*c+e*x*c+o*i*m-e*a*m)*R,t[15]=(o*u*r-h*a*r+h*i*c-e*u*c-o*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,x=o*h,m=o*u,p=a*u,v=c*l,S=c*h,_=c*u,C=i.x,A=i.y,R=i.z;return r[0]=(1-(x+p))*C,r[1]=(d+_)*C,r[2]=(g-S)*C,r[3]=0,r[4]=(d-_)*A,r[5]=(1-(f+p))*A,r[6]=(m+v)*A,r[7]=0,r[8]=(g+S)*R,r[9]=(m-v)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Xo.set(r[0],r[1],r[2]).length(),o=Xo.set(r[4],r[5],r[6]).length(),a=Xo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],rr.copy(this);let l=1/s,h=1/o,u=1/a;return rr.elements[0]*=l,rr.elements[1]*=l,rr.elements[2]*=l,rr.elements[4]*=h,rr.elements[5]*=h,rr.elements[6]*=h,rr.elements[8]*=u,rr.elements[9]*=u,rr.elements[10]*=u,e.setFromRotationMatrix(rr),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=ar,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===ar)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===bl)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=ar,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===ar)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===bl)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xo=new P,rr=new Re,Mg=new P(0,0,0),Sg=new P(1,1,1),gs=new P,Bc=new P,Ti=new P,Qp=new Re,t0=new Ei,Bn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return t0.setFromEuler(this),this.setFromQuaternion(t0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bg=0,e0=new P,qo=new Ei,Zr=new Re,Oc=new P,ll=new P,Tg=new P,wg=new Ei,n0=new P(1,0,0),i0=new P(0,1,0),r0=new P(0,0,1),s0={type:"added"},Eg={type:"removed"},Yo={type:"childadded",child:null},Df={type:"childremoved",child:null},Pn=class n extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new Bn,i=new Ei,r=new P(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Re},normalMatrix:{value:new ye}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.multiply(qo),this}rotateOnWorldAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.premultiply(qo),this}rotateX(t){return this.rotateOnAxis(n0,t)}rotateY(t){return this.rotateOnAxis(i0,t)}rotateZ(t){return this.rotateOnAxis(r0,t)}translateOnAxis(t,e){return e0.copy(t).applyQuaternion(this.quaternion),this.position.add(e0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(n0,t)}translateY(t){return this.translateOnAxis(i0,t)}translateZ(t){return this.translateOnAxis(r0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oc.copy(t):Oc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zr.lookAt(ll,Oc,this.up):Zr.lookAt(Oc,ll,this.up),this.quaternion.setFromRotationMatrix(Zr),r&&(Zr.extractRotation(r.matrixWorld),qo.setFromRotationMatrix(Zr),this.quaternion.premultiply(qo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(s0),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eg),Df.child=t,this.dispatchEvent(Df),Df.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(s0),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,t,Tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Pn.DEFAULT_UP=new P(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sr=new P,Jr=new P,Uf=new P,jr=new P,Zo=new P,Jo=new P,o0=new P,Nf=new P,Ff=new P,Bf=new P,Of=new We,zf=new We,kf=new We,wr=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),sr.subVectors(t,e),r.cross(sr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){sr.subVectors(r,e),Jr.subVectors(i,e),Uf.subVectors(t,e);let o=sr.dot(sr),a=sr.dot(Jr),c=sr.dot(Uf),l=Jr.dot(Jr),h=Jr.dot(Uf),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,jr)===null?!1:jr.x>=0&&jr.y>=0&&jr.x+jr.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,jr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,jr.x),c.addScaledVector(o,jr.y),c.addScaledVector(a,jr.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return Of.setScalar(0),zf.setScalar(0),kf.setScalar(0),Of.fromBufferAttribute(t,e),zf.fromBufferAttribute(t,i),kf.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Of,s.x),o.addScaledVector(zf,s.y),o.addScaledVector(kf,s.z),o}static isFrontFacing(t,e,i,r){return sr.subVectors(i,e),Jr.subVectors(t,e),sr.cross(Jr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sr.subVectors(this.c,this.b),Jr.subVectors(this.a,this.b),sr.cross(Jr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Zo.subVectors(r,i),Jo.subVectors(s,i),Nf.subVectors(t,i);let c=Zo.dot(Nf),l=Jo.dot(Nf);if(c<=0&&l<=0)return e.copy(i);Ff.subVectors(t,r);let h=Zo.dot(Ff),u=Jo.dot(Ff);if(h>=0&&u<=h)return e.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Zo,o);Bf.subVectors(t,s);let d=Zo.dot(Bf),g=Jo.dot(Bf);if(g>=0&&d<=g)return e.copy(s);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Jo,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return o0.subVectors(s,r),a=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(o0,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(Zo,o).addScaledVector(Jo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},zc={h:0,s:0,l:0};function Vf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var me=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ue.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Ue.workingColorSpace){if(t=Cd(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Vf(o,s,t+1/3),this.g=Vf(o,s,t),this.b=Vf(o,s,t-1/3)}return Ue.colorSpaceToWorking(this,r),this}setStyle(t,e=$e){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=vm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}copyLinearToSRGB(t){return this.r=la(t.r),this.g=la(t.g),this.b=la(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Ue.workingToColorSpace(Kn.copy(this),t),Math.round(xe(Kn.r*255,0,255))*65536+Math.round(xe(Kn.g*255,0,255))*256+Math.round(xe(Kn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Kn.copy(this),e);let i=Kn.r,r=Kn.g,s=Kn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=$e){Ue.workingToColorSpace(Kn.copy(this),t);let e=Kn.r,i=Kn.g,r=Kn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(zc);let i=_l(xs.h,zc.h,e),r=_l(xs.s,zc.s,e),s=_l(xs.l,zc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new me;me.NAMES=vm;var Ag=0,hr=class extends $r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=to,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=ph,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(i.blending=this.blending),this.side!==lr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==dh&&(i.blendSrc=this.blendSrc),this.blendDst!==ph&&(i.blendDst=this.blendDst),this.blendEquation!==vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==id&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ye=class extends hr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var An=new P,kc=new At,Cg=0,In=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xh,this.updateRanges=[],this.gpuType=pr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kc.fromBufferAttribute(this,e),kc.applyMatrix3(t),this.setXY(e,kc.x,kc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=or(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=or(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=or(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=or(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=or(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xh&&(t.usage=this.usage),t}};var wl=class extends In{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var El=class extends In{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends In{constructor(t,e,i){super(new Float32Array(t),e,i)}},Rg=0,Hi=new Re,Gf=new Pn,jo=new P,wi=new qi,cl=new qi,Fn=new P,ke=class n extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?El:wl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ye().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hi.makeRotationFromQuaternion(t),this.applyMatrix4(Hi),this}rotateX(t){return Hi.makeRotationX(t),this.applyMatrix4(Hi),this}rotateY(t){return Hi.makeRotationY(t),this.applyMatrix4(Hi),this}rotateZ(t){return Hi.makeRotationZ(t),this.applyMatrix4(Hi),this}translate(t,e,i){return Hi.makeTranslation(t,e,i),this.applyMatrix4(Hi),this}scale(t,e,i){return Hi.makeScale(t,e,i),this.applyMatrix4(Hi),this}lookAt(t){return Gf.lookAt(t),Gf.updateMatrix(),this.applyMatrix4(Gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jo).negate(),this.translate(jo.x,jo.y,jo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];wi.setFromBufferAttribute(s),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];cl.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(wi.min,cl.min),wi.expandByPoint(Fn),Fn.addVectors(wi.max,cl.max),wi.expandByPoint(Fn)):(wi.expandByPoint(cl.min),wi.expandByPoint(cl.max))}wi.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Fn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Fn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fn.fromBufferAttribute(a,l),c&&(jo.fromBufferAttribute(t,l),Fn.add(jo)),r=Math.max(r,i.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new P,c[I]=new P;let l=new P,h=new P,u=new P,f=new At,d=new At,g=new At,x=new P,m=new P;function p(I,M,b){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[I].add(x),a[M].add(x),a[b].add(x),c[I].add(m),c[M].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,M=v.length;I<M;++I){let b=v[I],D=b.start,G=b.count;for(let Z=D,K=D+G;Z<K;Z+=3)p(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let S=new P,_=new P,C=new P,A=new P;function R(I){C.fromBufferAttribute(r,I),A.copy(C);let M=a[I];S.copy(M),S.sub(C.multiplyScalar(C.dot(M))).normalize(),_.crossVectors(A,M);let D=_.dot(c[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,D)}for(let I=0,M=v.length;I<M;++I){let b=v[I],D=b.start,G=b.count;for(let Z=D,K=D+G;Z<K;Z+=3)R(t.getX(Z+0)),R(t.getX(Z+1)),R(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new P,s=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new In(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},a0=new Re,js=new io,Vc=new Ar,l0=new P,Gc=new P,Hc=new P,Wc=new P,Hf=new P,Xc=new P,c0=new P,qc=new P,Ln=class extends Pn{constructor(t=new ke,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Xc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Hf.fromBufferAttribute(u,t),o?Xc.addScaledVector(Hf,h):Xc.addScaledVector(Hf.sub(e),h))}e.add(Xc)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vc.copy(i.boundingSphere),Vc.applyMatrix4(s),js.copy(t.ray).recast(t.near),!(Vc.containsPoint(js.origin)===!1&&(js.intersectSphere(Vc,l0)===null||js.origin.distanceToSquared(l0)>(t.far-t.near)**2))&&(a0.copy(s).invert(),js.copy(t.ray).applyMatrix4(a0),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,C=S;_<C;_+=3){let A=a.getX(_),R=a.getX(_+1),I=a.getX(_+2);r=Yc(this,p,t,i,l,h,u,A,R,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);r=Yc(this,o,t,i,l,h,u,v,S,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,C=S;_<C;_+=3){let A=_,R=_+1,I=_+2;r=Yc(this,p,t,i,l,h,u,A,R,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,S=m+1,_=m+2;r=Yc(this,o,t,i,l,h,u,v,S,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Ig(n,t,e,i,r,s,o,a){let c;if(t.side===Yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===lr,a),c===null)return null;qc.copy(a),qc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(qc);return l<e.near||l>e.far?null:{distance:l,point:qc.clone(),object:n}}function Yc(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,Gc),n.getVertexPosition(c,Hc),n.getVertexPosition(l,Wc);let h=Ig(n,t,e,i,Gc,Hc,Wc,c0);if(h){let u=new P;wr.getBarycoord(c0,Gc,Hc,Wc,u),r&&(h.uv=wr.getInterpolatedAttribute(r,a,c,l,u,new At)),s&&(h.uv1=wr.getInterpolatedAttribute(s,a,c,l,u,new At)),o&&(h.normal=wr.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new P,materialIndex:0};wr.getNormal(Gc,Hc,Wc,f.normal),h.face=f,h.barycoord=u}return h}var On=class n extends ke{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(x,m,p,v,S,_,C,A,R,I,M){let b=_/R,D=C/I,G=_/2,Z=C/2,K=A/2,it=R+1,$=I+1,ht=0,q=0,St=new P;for(let nt=0;nt<$;nt++){let lt=nt*D-Z;for(let mt=0;mt<it;mt++){let Tt=mt*b-G;St[x]=Tt*v,St[m]=lt*S,St[p]=K,l.push(St.x,St.y,St.z),St[x]=0,St[m]=0,St[p]=A>0?1:-1,h.push(St.x,St.y,St.z),u.push(mt/R),u.push(1-nt/I),ht+=1}}for(let nt=0;nt<I;nt++)for(let lt=0;lt<R;lt++){let mt=f+lt+it*nt,Tt=f+lt+it*(nt+1),se=f+(lt+1)+it*(nt+1),Kt=f+(lt+1)+it*nt;c.push(mt,Tt,Kt),c.push(Tt,se,Kt),q+=6}a.addGroup(d,q,M),d+=q,f+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function po(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=po(n[e]);for(let r in i)t[r]=i[r]}return t}function Pg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Id(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var Mm={clone:po,merge:ei},Lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends hr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lg,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=po(t.uniforms),this.uniformsGroups=Pg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Al=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ar,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new P,h0=new At,u0=new At,qn=class extends Al{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,h0,u0),e.subVectors(u0,h0)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(aa*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ko=-90,$o=1,Mh=class extends Pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qn(Ko,$o,t,e);r.layers=this.layers,this.add(r);let s=new qn(Ko,$o,t,e);s.layers=this.layers,this.add(s);let o=new qn(Ko,$o,t,e);o.layers=this.layers,this.add(o);let a=new qn(Ko,$o,t,e);a.layers=this.layers,this.add(a);let c=new qn(Ko,$o,t,e);c.layers=this.layers,this.add(c);let l=new qn(Ko,$o,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===ar)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===bl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Cl=class extends $n{constructor(t=[],e=uo,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sh=class extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Cl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new On(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:ts});s.uniforms.tEquirect.value=e;let o=new Ln(r,s),a=e.minFilter;return e.minFilter===Rs&&(e.minFilter=cr),new Mh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Wi=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Wi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var ur=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=Er()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Er()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Er()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},oi=new P,ga=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=or(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=or(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=or(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=or(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=or(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array),s=He(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ss=class extends hr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qo,hl=new P,ta=new P,ea=new P,na=new At,ul=new At,Sm=new Re,Zc=new P,fl=new P,Jc=new P,f0=new At,Wf=new At,d0=new At,ro=class extends Pn{constructor(t=new Ss){if(super(),this.isSprite=!0,this.type="Sprite",Qo===void 0){Qo=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Rl(e,5);Qo.setIndex([0,1,2,0,2,3]),Qo.setAttribute("position",new ga(i,3,0,!1)),Qo.setAttribute("uv",new ga(i,2,3,!1))}this.geometry=Qo,this.material=t,this.center=new At(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),Sm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-ea.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;jc(Zc.set(-.5,-.5,0),ea,o,ta,r,s),jc(fl.set(.5,-.5,0),ea,o,ta,r,s),jc(Jc.set(.5,.5,0),ea,o,ta,r,s),f0.set(0,0),Wf.set(1,0),d0.set(1,1);let a=t.ray.intersectTriangle(Zc,fl,Jc,!1,hl);if(a===null&&(jc(fl.set(-.5,.5,0),ea,o,ta,r,s),Wf.set(0,1),a=t.ray.intersectTriangle(Zc,Jc,fl,!1,hl),a===null))return;let c=t.ray.origin.distanceTo(hl);c<t.near||c>t.far||e.push({distance:c,point:hl.clone(),uv:wr.getInterpolation(hl,Zc,fl,Jc,f0,Wf,d0,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function jc(n,t,e,i,r,s){na.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(ul.x=s*na.x-r*na.y,ul.y=r*na.x+s*na.y):ul.copy(na),n.copy(t),n.x+=ul.x,n.y+=ul.y,n.applyMatrix4(Sm)}var bh=class extends $n{constructor(t=null,e=1,i=1,r,s,o,a,c,l=xi,h=xi,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xa=class extends In{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ia=new Re,p0=new Re,Kc=[],m0=new qi,Ng=new Re,dl=new Ln,pl=new Ar,Il=class extends Ln{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ng)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ia),m0.copy(t.boundingBox).applyMatrix4(ia),this.boundingBox.union(m0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ia),pl.copy(t.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(pl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(dl.geometry=this.geometry,dl.material=this.material,dl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(i),t.ray.intersectsSphere(pl)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ia),p0.multiplyMatrices(i,ia),dl.matrixWorld=p0,dl.raycast(t,Kc);for(let o=0,a=Kc.length;o<a;o++){let c=Kc[o];c.instanceId=s,c.object=this,e.push(c)}Kc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new bh(new Float32Array(r*this.count),r,this.count,iu,pr));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xf=new P,Fg=new P,Bg=new ye,Tr=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Xf.subVectors(i,e).cross(Fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Xf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bg.getNormalMatrix(t),r=this.coplanarPoint(Xf).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new Ar,Og=new At(.5,.5),$c=new P,_a=class{constructor(t=new Tr,e=new Tr,i=new Tr,r=new Tr,s=new Tr,o=new Tr){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ar,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],v=s[12],S=s[13],_=s[14],C=s[15];if(r[0].setComponents(l-o,d-h,p-g,C-v).normalize(),r[1].setComponents(l+o,d+h,p+g,C+v).normalize(),r[2].setComponents(l+a,d+u,p+x,C+S).normalize(),r[3].setComponents(l-a,d-u,p-x,C-S).normalize(),i)r[4].setComponents(c,f,m,_).normalize(),r[5].setComponents(l-c,d-f,p-m,C-_).normalize();else if(r[4].setComponents(l-c,d-f,p-m,C-_).normalize(),e===ar)r[5].setComponents(l+c,d+f,p+m,C+_).normalize();else if(e===bl)r[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=Og.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if($c.x=r.normal.x>0?t.max.x:t.min.x,$c.y=r.normal.y>0?t.max.y:t.min.y,$c.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint($c)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var so=class extends hr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Th=new P,wh=new P,g0=new Re,ml=new io,Qc=new Ar,qf=new P,x0=new P,ya=class extends Pn{constructor(t=new ke,e=new so){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Th.fromBufferAttribute(e,r-1),wh.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Th.distanceTo(wh);t.setAttribute("lineDistance",new ce(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(r),Qc.radius+=s,t.ray.intersectsSphere(Qc)===!1)return;g0.copy(r).invert(),ml.copy(t.ray).applyMatrix4(g0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),v=h.getX(x+1),S=th(this,t,ml,c,p,v,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=th(this,t,ml,c,x,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=th(this,t,ml,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=th(this,t,ml,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function th(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(Th.fromBufferAttribute(a,r),wh.fromBufferAttribute(a,s),e.distanceSqToSegment(Th,wh,qf,x0)>i)return;qf.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(qf);if(!(l<t.near||l>t.far))return{distance:l,point:x0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var _0=new P,y0=new P,oo=class extends ya{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)_0.fromBufferAttribute(e,r),y0.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+_0.distanceTo(y0);t.setAttribute("lineDistance",new ce(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var va=class extends hr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},v0=new Re,rd=new io,eh=new Ar,nh=new P,Pl=class extends Pn{constructor(t=new ke,e=new va){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eh.copy(i.boundingSphere),eh.applyMatrix4(r),eh.radius+=s,t.ray.intersectsSphere(eh)===!1)return;v0.copy(r).invert(),rd.copy(t.ray).applyMatrix4(v0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);nh.fromBufferAttribute(u,m),M0(nh,m,c,r,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)nh.fromBufferAttribute(u,g),M0(nh,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function M0(n,t,e,i,r,s,o){let a=rd.distanceSqToPoint(n);if(a<e){let c=new P;rd.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Qn=class extends $n{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ao=class extends $n{constructor(t,e,i=Is,r,s,o,a=xi,c=xi,l,h=ca,u=1){if(h!==ca&&h!==La)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new da(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ll=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Dl=class n extends ke{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new P,h=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class n extends ke{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function v(){let _=new P,C=new P,A=0,R=(e-t)/i;for(let I=0;I<=s;I++){let M=[],b=I/s,D=b*(e-t)+t;for(let G=0;G<=r;G++){let Z=G/r,K=Z*c+a,it=Math.sin(K),$=Math.cos(K);C.x=D*it,C.y=-b*i+m,C.z=D*$,u.push(C.x,C.y,C.z),_.set(it,R,$).normalize(),f.push(_.x,_.y,_.z),d.push(Z,1-b),M.push(g++)}x.push(M)}for(let I=0;I<r;I++)for(let M=0;M<s;M++){let b=x[M][I],D=x[M+1][I],G=x[M+1][I+1],Z=x[M][I+1];(t>0||M!==0)&&(h.push(b,D,Z),A+=3),(e>0||M!==s-1)&&(h.push(D,G,Z),A+=3)}l.addGroup(p,A,0),p+=A}function S(_){let C=g,A=new At,R=new P,I=0,M=_===!0?t:e,b=_===!0?1:-1;for(let G=1;G<=r;G++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let D=g;for(let G=0;G<=r;G++){let K=G/r*c+a,it=Math.cos(K),$=Math.sin(K);R.x=M*$,R.y=m*b,R.z=M*it,u.push(R.x,R.y,R.z),f.push(0,b,0),A.x=it*.5+.5,A.y=$*.5*b+.5,d.push(A.x,A.y),g++}for(let G=0;G<r;G++){let Z=C+G,K=D+G;_===!0?h.push(K,K+1,Z):h.push(K+1,K,Z),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ul=class n extends ke{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(s.slice(),3)),this.setAttribute("uv",new ce(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new P,_=new P,C=new P;for(let A=0;A<e.length;A+=3)d(e[A+0],S),d(e[A+1],_),d(e[A+2],C),c(S,_,C,v)}function c(v,S,_,C){let A=C+1,R=[];for(let I=0;I<=A;I++){R[I]=[];let M=v.clone().lerp(_,I/A),b=S.clone().lerp(_,I/A),D=A-I;for(let G=0;G<=D;G++)G===0&&I===A?R[I][G]=M:R[I][G]=M.clone().lerp(b,G/D)}for(let I=0;I<A;I++)for(let M=0;M<2*(A-I)-1;M++){let b=Math.floor(M/2);M%2===0?(f(R[I][b+1]),f(R[I+1][b]),f(R[I][b])):(f(R[I][b+1]),f(R[I+1][b+1]),f(R[I+1][b]))}}function l(v){let S=new P;for(let _=0;_<s.length;_+=3)S.x=s[_+0],S.y=s[_+1],S.z=s[_+2],S.normalize().multiplyScalar(v),s[_+0]=S.x,s[_+1]=S.y,s[_+2]=S.z}function h(){let v=new P;for(let S=0;S<s.length;S+=3){v.x=s[S+0],v.y=s[S+1],v.z=s[S+2];let _=m(v)/2/Math.PI+.5,C=p(v)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let S=o[v+0],_=o[v+2],C=o[v+4],A=Math.max(S,_,C),R=Math.min(S,_,C);A>.9&&R<.1&&(S<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,S){let _=v*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){let v=new P,S=new P,_=new P,C=new P,A=new At,R=new At,I=new At;for(let M=0,b=0;M<s.length;M+=9,b+=6){v.set(s[M+0],s[M+1],s[M+2]),S.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),A.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),C.copy(v).add(S).add(_).divideScalar(3);let D=m(C);x(A,b+0,v,D),x(R,b+2,S,D),x(I,b+4,_,D)}}function x(v,S,_,C){C<0&&v.x===1&&(o[S]=v.x-1),_.x===0&&_.z===0&&(o[S]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ih=new P,rh=new P,Yf=new P,sh=new wr,Nl=class extends ke{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(aa*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:p}=sh;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),sh.getNormal(Yf),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let S=(v+1)%3,_=u[v],C=u[S],A=sh[h[v]],R=sh[h[S]],I=`${_}_${C}`,M=`${C}_${_}`;M in f&&f[M]?(Yf.dot(f[M].normal)<=s&&(d.push(A.x,A.y,A.z),d.push(R.x,R.y,R.z)),f[M]=null):I in f||(f[I]={index0:l[v],index1:l[S],normal:Yf.clone()})}}for(let g in f)if(f[g]){let{index0:x,index1:m}=f[g];ih.fromBufferAttribute(a,x),rh.fromBufferAttribute(a,m),d.push(ih.x,ih.y,ih.z),d.push(rh.x,rh.y,rh.z)}this.setAttribute("position",new ce(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new At:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,r=[],s=[],o=[],a=new P,c=new Re;for(let d=0;d<=t;d++){let g=d/t;r[d]=this.getTangentAt(g,new P)}s[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(xe(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(xe(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ma=class extends Ai{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eh=class extends Ma{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pd(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var oh=new P,Zf=new Pd,Jf=new Pd,jf=new Pd,Qr=class extends Ai{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new P){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(oh.subVectors(r[0],r[1]).add(r[0]),l=oh);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(oh.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=oh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Zf.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Jf.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),jf.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Zf.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Jf.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),jf.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Zf.calc(c),Jf.calc(c),jf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new P().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function S0(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function zg(n,t){let e=1-n;return e*e*t}function kg(n,t){return 2*(1-n)*n*t}function Vg(n,t){return n*n*t}function yl(n,t,e,i){return zg(n,t)+kg(n,e)+Vg(n,i)}function Gg(n,t){let e=1-n;return e*e*e*t}function Hg(n,t){let e=1-n;return 3*e*e*n*t}function Wg(n,t){return 3*(1-n)*n*n*t}function Xg(n,t){return n*n*n*t}function vl(n,t,e,i,r){return Gg(n,t)+Hg(n,e)+Wg(n,i)+Xg(n,r)}var Fl=class extends Ai{constructor(t=new At,e=new At,i=new At,r=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new At){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(vl(t,r.x,s.x,o.x,a.x),vl(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ah=class extends Ai{constructor(t=new P,e=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new P){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(vl(t,r.x,s.x,o.x,a.x),vl(t,r.y,s.y,o.y,a.y),vl(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends Ai{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ch=class extends Ai{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends Ai{constructor(t=new At,e=new At,i=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new At){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(yl(t,r.x,s.x,o.x),yl(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends Ai{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(yl(t,r.x,s.x,o.x),yl(t,r.y,s.y,o.y),yl(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(S0(a,c.x,l.x,h.x,u.x),S0(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new At().fromArray(r))}return this}},Rh=Object.freeze({__proto__:null,ArcCurve:Eh,CatmullRomCurve3:Qr,CubicBezierCurve:Fl,CubicBezierCurve3:Ah,EllipseCurve:Ma,LineCurve:Bl,LineCurve3:Ch,QuadraticBezierCurve:Ol,QuadraticBezierCurve3:zl,SplineCurve:kl}),Ih=class extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Rh[r.type]().fromJSON(r))}return this}},Vl=class extends Ih{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Bl(this.currentPoint.clone(),new At(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Ol(this.currentPoint.clone(),new At(t,e),new At(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new Fl(this.currentPoint.clone(),new At(t,e),new At(i,r),new At(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new kl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,r,s,o,a,c),this}absellipse(t,e,i,r,s,o,a,c){let l=new Ma(t,e,i,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sa=class extends Vl{constructor(t){super(t),this.uuid=Er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Vl().fromJSON(r))}return this}};function qg(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=bm(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=Kg(n,t,s,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Gl(s,o,e,a,c,l,0),o}function bm(n,t,e,i,r){let s;if(r===lx(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=b0(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=b0(o/i|0,n[o],n[o+1],s);return s&&ba(s,s.next)&&(Wl(s),s=s.next),s}function lo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ba(e,e.next)||pn(e.prev,e,e.next)===0)){if(Wl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Gl(n,t,e,i,r,s,o){if(!n)return;!o&&s&&nx(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?Zg(n,i,r,s):Yg(n)){t.push(c.i,n.i,l.i),Wl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Jg(lo(n),t),Gl(n,t,e,i,r,s,2)):o===2&&jg(n,t,e,i,r,s):Gl(lo(n),t,e,i,r,s,1);break}}}function Yg(n){let t=n.prev,e=n,i=n.next;if(pn(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&xl(r,a,s,c,o,l,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zg(n,t,e,i){let r=n.prev,s=n,o=n.next;if(pn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=sd(d,g,t,e,i),v=sd(x,m,t,e,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=p&&_&&_.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&xl(a,h,c,u,l,f,S.x,S.y)&&pn(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&xl(a,h,c,u,l,f,_.x,_.y)&&pn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&xl(a,h,c,u,l,f,S.x,S.y)&&pn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&xl(a,h,c,u,l,f,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Jg(n,t){let e=n;do{let i=e.prev,r=e.next.next;!ba(i,r)&&wm(i,e,e.next,r)&&Hl(i,r)&&Hl(r,i)&&(t.push(i.i,e.i,r.i),Wl(e),Wl(e.next),e=n=r),e=e.next}while(e!==n);return lo(e)}function jg(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sx(o,a)){let c=Em(o,a);o=lo(o,o.next),c=lo(c,c.next),Gl(o,t,e,i,r,s,0),Gl(c,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Kg(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,c=s<o-1?t[s+1]*i:n.length,l=bm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(rx(l))}r.sort($g);for(let s=0;s<r.length;s++)e=Qg(r[s],e);return e}function $g(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Qg(n,t){let e=tx(n,t);if(!e)return t;let i=Em(e,n);return lo(i,i.next),lo(e,e.next)}function tx(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(ba(n,e))return e;do{if(ba(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Tm(r<l?i:s,r,c,l,r<l?s:i,r,e.x,e.y)){let u=Math.abs(r-e.y)/(i-e.x);Hl(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ex(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ex(n,t){return pn(n.prev,n,t.prev)<0&&pn(t.next,n,n.next)<0}function nx(n,t,e,i){let r=n;do r.z===0&&(r.z=sd(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ix(r)}function ix(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function sd(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function rx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Tm(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function xl(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&Tm(n,t,e,i,r,s,o,a)}function sx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ox(n,t)&&(Hl(n,t)&&Hl(t,n)&&ax(n,t)&&(pn(n.prev,n,t.prev)||pn(n,t.prev,t))||ba(n,t)&&pn(n.prev,n,n.next)>0&&pn(t.prev,t,t.next)>0)}function pn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ba(n,t){return n.x===t.x&&n.y===t.y}function wm(n,t,e,i){let r=lh(pn(n,t,e)),s=lh(pn(n,t,i)),o=lh(pn(e,i,n)),a=lh(pn(e,i,t));return!!(r!==s&&o!==a||r===0&&ah(n,e,t)||s===0&&ah(n,i,t)||o===0&&ah(e,n,i)||a===0&&ah(e,t,i))}function ah(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function lh(n){return n>0?1:n<0?-1:0}function ox(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Hl(n,t){return pn(n.prev,n,n.next)<0?pn(n,t,n.next)>=0&&pn(n,n.prev,t)>=0:pn(n,t,n.prev)<0||pn(n,n.next,t)<0}function ax(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Em(n,t){let e=od(n.i,n.x,n.y),i=od(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function b0(n,t,e,i){let r=od(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Wl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function od(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lx(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var ad=class{static triangulate(t,e,i=2){return qg(t,e,i)}},Qs=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];T0(t),w0(i,t);let o=t.length;e.forEach(T0);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,w0(i,e[c]);let a=ad.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function T0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function w0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Xl=class n extends ke{constructor(t=new Sa([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ce(r,3)),this.setAttribute("uv",new ce(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:cx,S,_=!1,C,A,R,I;p&&(S=p.getSpacedPoints(h),_=!0,f=!1,C=p.computeFrenetFrames(h,!1),A=new P,R=new P,I=new P),f||(m=0,d=0,g=0,x=0);let M=a.extractPoints(l),b=M.shape,D=M.holes;if(!Qs.isClockWise(b)){b=b.reverse();for(let xt=0,at=D.length;xt<at;xt++){let ut=D[xt];Qs.isClockWise(ut)&&(D[xt]=ut.reverse())}}function Z(xt){let ut=10000000000000001e-36,H=xt[0];for(let Ct=1;Ct<=xt.length;Ct++){let dt=Ct%xt.length,yt=xt[dt],$t=yt.x-H.x,ne=yt.y-H.y,E=$t*$t+ne*ne,y=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(H.x),Math.abs(H.y)),B=ut*y*y;if(E<=B){xt.splice(dt,1),Ct--;continue}H=yt}}Z(b),D.forEach(Z);let K=D.length,it=b;for(let xt=0;xt<K;xt++){let at=D[xt];b=b.concat(at)}function $(xt,at,ut){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(at,ut)}let ht=b.length;function q(xt,at,ut){let H,Ct,dt,yt=xt.x-at.x,$t=xt.y-at.y,ne=ut.x-xt.x,E=ut.y-xt.y,y=yt*yt+$t*$t,B=yt*E-$t*ne;if(Math.abs(B)>Number.EPSILON){let Q=Math.sqrt(y),_t=Math.sqrt(ne*ne+E*E),rt=at.x-$t/Q,L=at.y+yt/Q,V=ut.x-E/_t,J=ut.y+ne/_t,st=((V-rt)*E-(J-L)*ne)/(yt*E-$t*ne);H=rt+yt*st-xt.x,Ct=L+$t*st-xt.y;let z=H*H+Ct*Ct;if(z<=2)return new At(H,Ct);dt=Math.sqrt(z/2)}else{let Q=!1;yt>Number.EPSILON?ne>Number.EPSILON&&(Q=!0):yt<-Number.EPSILON?ne<-Number.EPSILON&&(Q=!0):Math.sign($t)===Math.sign(E)&&(Q=!0),Q?(H=-$t,Ct=yt,dt=Math.sqrt(y)):(H=yt,Ct=$t,dt=Math.sqrt(y/2))}return new At(H/dt,Ct/dt)}let St=[];for(let xt=0,at=it.length,ut=at-1,H=xt+1;xt<at;xt++,ut++,H++)ut===at&&(ut=0),H===at&&(H=0),St[xt]=q(it[xt],it[ut],it[H]);let nt=[],lt,mt=St.concat();for(let xt=0,at=K;xt<at;xt++){let ut=D[xt];lt=[];for(let H=0,Ct=ut.length,dt=Ct-1,yt=H+1;H<Ct;H++,dt++,yt++)dt===Ct&&(dt=0),yt===Ct&&(yt=0),lt[H]=q(ut[H],ut[dt],ut[yt]);nt.push(lt),mt=mt.concat(lt)}let Tt;if(m===0)Tt=Qs.triangulateShape(it,D);else{let xt=[],at=[];for(let ut=0;ut<m;ut++){let H=ut/m,Ct=d*Math.cos(H*Math.PI/2),dt=g*Math.sin(H*Math.PI/2)+x;for(let yt=0,$t=it.length;yt<$t;yt++){let ne=$(it[yt],St[yt],dt);kt(ne.x,ne.y,-Ct),H===0&&xt.push(ne)}for(let yt=0,$t=K;yt<$t;yt++){let ne=D[yt];lt=nt[yt];let E=[];for(let y=0,B=ne.length;y<B;y++){let Q=$(ne[y],lt[y],dt);kt(Q.x,Q.y,-Ct),H===0&&E.push(Q)}H===0&&at.push(E)}}Tt=Qs.triangulateShape(xt,at)}let se=Tt.length,Kt=g+x;for(let xt=0;xt<ht;xt++){let at=f?$(b[xt],mt[xt],Kt):b[xt];_?(R.copy(C.normals[0]).multiplyScalar(at.x),A.copy(C.binormals[0]).multiplyScalar(at.y),I.copy(S[0]).add(R).add(A),kt(I.x,I.y,I.z)):kt(at.x,at.y,0)}for(let xt=1;xt<=h;xt++)for(let at=0;at<ht;at++){let ut=f?$(b[at],mt[at],Kt):b[at];_?(R.copy(C.normals[xt]).multiplyScalar(ut.x),A.copy(C.binormals[xt]).multiplyScalar(ut.y),I.copy(S[xt]).add(R).add(A),kt(I.x,I.y,I.z)):kt(ut.x,ut.y,u/h*xt)}for(let xt=m-1;xt>=0;xt--){let at=xt/m,ut=d*Math.cos(at*Math.PI/2),H=g*Math.sin(at*Math.PI/2)+x;for(let Ct=0,dt=it.length;Ct<dt;Ct++){let yt=$(it[Ct],St[Ct],H);kt(yt.x,yt.y,u+ut)}for(let Ct=0,dt=D.length;Ct<dt;Ct++){let yt=D[Ct];lt=nt[Ct];for(let $t=0,ne=yt.length;$t<ne;$t++){let E=$(yt[$t],lt[$t],H);_?kt(E.x,E.y+S[h-1].y,S[h-1].x+ut):kt(E.x,E.y,u+ut)}}}et(),gt();function et(){let xt=r.length/3;if(f){let at=0,ut=ht*at;for(let H=0;H<se;H++){let Ct=Tt[H];Nt(Ct[2]+ut,Ct[1]+ut,Ct[0]+ut)}at=h+m*2,ut=ht*at;for(let H=0;H<se;H++){let Ct=Tt[H];Nt(Ct[0]+ut,Ct[1]+ut,Ct[2]+ut)}}else{for(let at=0;at<se;at++){let ut=Tt[at];Nt(ut[2],ut[1],ut[0])}for(let at=0;at<se;at++){let ut=Tt[at];Nt(ut[0]+ht*h,ut[1]+ht*h,ut[2]+ht*h)}}i.addGroup(xt,r.length/3-xt,0)}function gt(){let xt=r.length/3,at=0;Dt(it,at),at+=it.length;for(let ut=0,H=D.length;ut<H;ut++){let Ct=D[ut];Dt(Ct,at),at+=Ct.length}i.addGroup(xt,r.length/3-xt,1)}function Dt(xt,at){let ut=xt.length;for(;--ut>=0;){let H=ut,Ct=ut-1;Ct<0&&(Ct=xt.length-1);for(let dt=0,yt=h+m*2;dt<yt;dt++){let $t=ht*dt,ne=ht*(dt+1),E=at+H+$t,y=at+Ct+$t,B=at+Ct+ne,Q=at+H+ne;ee(E,y,B,Q)}}}function kt(xt,at,ut){c.push(xt),c.push(at),c.push(ut)}function Nt(xt,at,ut){ae(xt),ae(at),ae(ut);let H=r.length/3,Ct=v.generateTopUV(i,r,H-3,H-2,H-1);U(Ct[0]),U(Ct[1]),U(Ct[2])}function ee(xt,at,ut,H){ae(xt),ae(at),ae(H),ae(at),ae(ut),ae(H);let Ct=r.length/3,dt=v.generateSideWallUV(i,r,Ct-6,Ct-3,Ct-2,Ct-1);U(dt[0]),U(dt[1]),U(dt[3]),U(dt[1]),U(dt[2]),U(dt[3])}function ae(xt){r.push(c[xt*3+0]),r.push(c[xt*3+1]),r.push(c[xt*3+2])}function U(xt){s.push(xt.x),s.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return hx(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Rh[r.type]().fromJSON(r)),new n(i,t.options)}},cx={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],h=t[r*3+1];return[new At(s,o),new At(a,c),new At(l,h)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new At(o,1-c),new At(l,1-u),new At(f,1-g),new At(x,1-p)]:[new At(a,1-c),new At(h,1-u),new At(d,1-g),new At(m,1-p)]}};function hx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ta=class n extends Ul{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ql=class n extends ke{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=xe(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,u=new P,f=new At,d=new P,g=new P,x=new P,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){let S=i+v*h*r,_=Math.sin(S),C=Math.cos(S);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*C,o.push(u.x,u.y,u.z),f.x=v/e,f.y=A/(t.length-1),a.push(f.x,f.y);let R=c[3*A+0]*_,I=c[3*A+1],M=c[3*A+0]*C;l.push(R,I,M)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let _=S+v*t.length,C=_,A=_+t.length,R=_+t.length+1,I=_+1;s.push(C,A,I),s.push(R,I,A)}this.setIndex(s),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Yl=class n extends Ul{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Mn=class n extends ke{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let S=0;S<l;S++){let _=S*u-s;g.push(_,-v,0),x.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let S=v+l*p,_=v+l*(p+1),C=v+1+l*(p+1),A=v+1+l*p;d.push(S,_,A),d.push(_,C,A)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},bs=class n extends ke{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/r,d=new P,g=new At;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,S=v,_=v+i+1,C=v+i+2,A=v+1;a.push(S,_,A),a.push(_,C,A)}}this.setIndex(a),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Cr=class n extends ke{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,f=new P,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],S=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let A=C/e;u.x=-t*Math.cos(r+A*s)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(r+A*s)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+_,1-S),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let S=h[p][v+1],_=h[p][v],C=h[p+1][v],A=h[p+1][v+1];(p!==0||o>0)&&d.push(S,_,A),(p!==i-1||c<Math.PI)&&d.push(_,C,A)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ts=class n extends ke{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){let x=g/r*s,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,v=(r+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ws=class n extends ke{constructor(t=new zl(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new At,h=new P,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function x(){for(let S=0;S<e;S++)m(S);m(s===!1?e:0),v(),p()}function m(S){h=t.getPointAt(S/e,h);let _=o.normals[S],C=o.binormals[S];for(let A=0;A<=r;A++){let R=A/r*Math.PI*2,I=Math.sin(R),M=-Math.cos(R);c.x=M*_.x+I*C.x,c.y=M*_.y+I*C.y,c.z=M*_.z+I*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let _=1;_<=r;_++){let C=(r+1)*(S-1)+(_-1),A=(r+1)*S+(_-1),R=(r+1)*S+_,I=(r+1)*(S-1)+_;g.push(C,A,I),g.push(A,R,I)}}function v(){for(let S=0;S<=e;S++)for(let _=0;_<=r;_++)l.x=S/e,l.y=_/r,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Rh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ln=class extends hr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wd,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wa=class extends ln{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ph=class extends hr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lh=class extends hr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ch(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ux(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var co=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dh=class extends co{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:td,endingEnd:td}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ed:s=t,a=2*e-i;break;case nd:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ed:o=t,c=2*i-e;break;case nd:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(r-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let C=0;C!==a;++C)s[C]=p*o[h+C]+v*o[l+C]+S*o[c+C]+_*o[u+C];return s}},Uh=class extends co{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Nh=class extends co{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ci=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ch(e,this.TimeBufferType),this.values=ch(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ch(t.times,Array),values:ch(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ml:e=this.InterpolantFactoryMethodDiscrete;break;case gh:e=this.InterpolantFactoryMethodLinear;break;case uh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ml;case this.InterpolantFactoryMethodLinear:return gh;case this.InterpolantFactoryMethodSmooth:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&ux(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===uh,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=gh;var Es=class extends Ci{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ml;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Fh=class extends Ci{constructor(t,e,i,r){super(t,e,i,r)}};Fh.prototype.ValueTypeName="color";var Bh=class extends Ci{constructor(t,e,i,r){super(t,e,i,r)}};Bh.prototype.ValueTypeName="number";var Oh=class extends co{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ei.slerpFlat(s,0,o,l-a,o,l,c);return s}},Zl=class extends Ci{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Oh(this.times,this.values,this.getValueSize(),t)}};Zl.prototype.ValueTypeName="quaternion";Zl.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Ci{constructor(t,e,i){super(t,e,i)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Ml;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var zh=class extends Ci{constructor(t,e,i,r){super(t,e,i,r)}};zh.prototype.ValueTypeName="vector";var fh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},kh=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Am=new kh,Ea=class{constructor(t){this.manager=t!==void 0?t:Am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=new WeakMap,Vh=class extends Ea{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=fh.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=ra.get(o);u===void 0&&(u=[],ra.set(o,u)),u.push({onLoad:e,onError:r})}return o}let a=ua("img");function c(){h(),e&&e(this);let u=ra.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ra.delete(this),s.manager.itemEnd(t)}function l(u){h(),r&&r(u),fh.remove(`image:${t}`);let f=ra.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}ra.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fh.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var Jl=class extends Ea{constructor(t){super(t)}load(t,e,i,r){let s=new $n,o=new Vh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}},Aa=class extends Pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Cs=class extends Aa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Kf=new Re,E0=new P,A0=new P,Gh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _a,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;E0.setFromMatrixPosition(t.matrixWorld),e.position.copy(E0),A0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(A0),e.updateMatrixWorld(),Kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var C0=new Re,gl=new P,$f=new P,ld=class extends Gh{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),gl.setFromMatrixPosition(t.matrixWorld),i.position.copy(gl),$f.copy(i.position),$f.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt($f),i.updateMatrixWorld(),r.makeTranslation(-gl.x,-gl.y,-gl.z),C0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(C0,i.coordinateSystem,i.reversedDepth)}},ai=class extends Aa{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ld}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ho=class extends Al{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cd=class extends Gh{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends Aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new cd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Hh=class extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ld="\\[\\]\\.:\\/",fx=new RegExp("["+Ld+"]","g"),Dd="[^"+Ld+"]",dx="[^"+Ld.replace("\\.","")+"]",px=/((?:WC+[\/:])*)/.source.replace("WC",Dd),mx=/(WCOD+)?/.source.replace("WCOD",dx),gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),_x=new RegExp("^"+px+mx+gx+xx+"$"),yx=["material","materials","bones","map"],hd=class{constructor(t,e,i){let r=i||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},rn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fx,"")}static parseTrackName(t){let e=_x.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);yx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=hd;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gS=new Float32Array(1);var R0=new Re,fr=class{constructor(t,e,i=0,r=1/0){this.ray=new io(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return R0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(R0),this}intersectObject(t,e=!0,i=[]){return ud(t,this,i,e),i.sort(I0),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)ud(t[r],this,i,e);return i.sort(I0),i}};function I0(n,t){return n.distance-t.distance}function ud(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)ud(s[o],t,e,!0)}}var P0=new P,hh=new P,sa=new P,oa=new P,Qf=new P,vx=new P,Mx=new P,jl=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){P0.subVectors(t,this.start),hh.subVectors(this.end,this.start);let i=hh.dot(hh),s=hh.dot(P0)/i;return e&&(s=xe(s,0,1)),s}closestPointToPoint(t,e,i){let r=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=vx,i=Mx){let r=10000000000000001e-32,s,o,a=this.start,c=t.start,l=this.end,h=t.end;sa.subVectors(l,a),oa.subVectors(h,c),Qf.subVectors(a,c);let u=sa.dot(sa),f=oa.dot(oa),d=oa.dot(Qf);if(u<=r&&f<=r)return e.copy(a),i.copy(c),e.sub(i),e.dot(e);if(u<=r)s=0,o=d/f,o=xe(o,0,1);else{let g=sa.dot(Qf);if(f<=r)o=0,s=xe(-g/u,0,1);else{let x=sa.dot(oa),m=u*f-x*x;m!==0?s=xe((x*d-g*f)/m,0,1):s=0,o=(x*s+d)/f,o<0?(o=0,s=xe(-g/u,0,1)):o>1&&(o=1,s=xe((x-g)/u,0,1))}}return e.copy(a).add(sa.multiplyScalar(s)),i.copy(c).add(oa.multiplyScalar(o)),e.sub(i),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Ud(n,t,e,i){let r=Sx(i);switch(e){case Sd:return n*t;case iu:return n*t/r.components*r.byteLength;case ru:return n*t/r.components*r.byteLength;case Td:return n*t*2/r.components*r.byteLength;case su:return n*t*2/r.components*r.byteLength;case bd:return n*t*3/r.components*r.byteLength;case Yi:return n*t*4/r.components*r.byteLength;case ou:return n*t*4/r.components*r.byteLength;case Ql:case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ec:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lu:case hu:return Math.max(n,16)*Math.max(t,8)/4;case au:case cu:return Math.max(n,8)*Math.max(t,8)/2;case uu:case fu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case du:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _u:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Su:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Eu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Au:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cu:case Ru:case Iu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Pu:case Lu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Du:case Uu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sx(n){switch(n){case Ri:case _d:return{byteLength:1,components:1};case Ia:case yd:case Ps:return{byteLength:2,components:1};case eu:case nu:return{byteLength:2,components:4};case Is:case tu:case pr:return{byteLength:4,components:1};case vd:case Md:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Km(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Ax(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rx=`#ifdef USE_ALPHAHASH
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
#endif`,Ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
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
#endif`,Nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fx=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Gx=`#ifdef USE_BUMPMAP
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kx=`#define PI 3.141592653589793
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
} // validated`,$x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qx=`vec3 transformedNormal = objectNormal;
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
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r_="gl_FragColor = linearToOutputTexel( gl_FragColor );",s_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m_=`#ifdef USE_GRADIENTMAP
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
}`,g_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y_=`uniform bool receiveShadow;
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
#endif`,v_=`#ifdef USE_ENVMAP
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
#endif`,M_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w_=`PhysicalMaterial material;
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
#endif`,E_=`struct PhysicalMaterial {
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
}`,A_=`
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
#endif`,C_=`#if defined( RE_IndirectDiffuse )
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B_=`#if defined( USE_POINTS_UV )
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
#endif`,O_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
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
#endif`,W_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j_=`#ifdef USE_NORMALMAP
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
#endif`,K_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fy=`float getShadowMask() {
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
}`,dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,Ny=`#define DISTANCE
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
}`,Fy=`#define DISTANCE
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`uniform float scale;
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
}`,ky=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Hy=`#define LAMBERT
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define MATCAP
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
}`,Yy=`#define NORMAL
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
}`,Zy=`#define NORMAL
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
}`,Jy=`#define PHONG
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
}`,jy=`#define PHONG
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
}`,Ky=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,Qy=`#define TOON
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
}`,tv=`#define TOON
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
}`,ev=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,ov=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Cx,alphahash_pars_fragment:Rx,alphamap_fragment:Ix,alphamap_pars_fragment:Px,alphatest_fragment:Lx,alphatest_pars_fragment:Dx,aomap_fragment:Ux,aomap_pars_fragment:Nx,batching_pars_vertex:Fx,batching_vertex:Bx,begin_vertex:Ox,beginnormal_vertex:zx,bsdfs:kx,iridescence_fragment:Vx,bumpmap_pars_fragment:Gx,clipping_planes_fragment:Hx,clipping_planes_pars_fragment:Wx,clipping_planes_pars_vertex:Xx,clipping_planes_vertex:qx,color_fragment:Yx,color_pars_fragment:Zx,color_pars_vertex:Jx,color_vertex:jx,common:Kx,cube_uv_reflection_fragment:$x,defaultnormal_vertex:Qx,displacementmap_pars_vertex:t_,displacementmap_vertex:e_,emissivemap_fragment:n_,emissivemap_pars_fragment:i_,colorspace_fragment:r_,colorspace_pars_fragment:s_,envmap_fragment:o_,envmap_common_pars_fragment:a_,envmap_pars_fragment:l_,envmap_pars_vertex:c_,envmap_physical_pars_fragment:v_,envmap_vertex:h_,fog_vertex:u_,fog_pars_vertex:f_,fog_fragment:d_,fog_pars_fragment:p_,gradientmap_pars_fragment:m_,lightmap_pars_fragment:g_,lights_lambert_fragment:x_,lights_lambert_pars_fragment:__,lights_pars_begin:y_,lights_toon_fragment:M_,lights_toon_pars_fragment:S_,lights_phong_fragment:b_,lights_phong_pars_fragment:T_,lights_physical_fragment:w_,lights_physical_pars_fragment:E_,lights_fragment_begin:A_,lights_fragment_maps:C_,lights_fragment_end:R_,logdepthbuf_fragment:I_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:D_,map_fragment:U_,map_pars_fragment:N_,map_particle_fragment:F_,map_particle_pars_fragment:B_,metalnessmap_fragment:O_,metalnessmap_pars_fragment:z_,morphinstance_vertex:k_,morphcolor_vertex:V_,morphnormal_vertex:G_,morphtarget_pars_vertex:H_,morphtarget_vertex:W_,normal_fragment_begin:X_,normal_fragment_maps:q_,normal_pars_fragment:Y_,normal_pars_vertex:Z_,normal_vertex:J_,normalmap_pars_fragment:j_,clearcoat_normal_fragment_begin:K_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:ty,opaque_fragment:ey,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:ry,dithering_fragment:sy,dithering_pars_fragment:oy,roughnessmap_fragment:ay,roughnessmap_pars_fragment:ly,shadowmap_pars_fragment:cy,shadowmap_pars_vertex:hy,shadowmap_vertex:uy,shadowmask_pars_fragment:fy,skinbase_vertex:dy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:xy,specularmap_pars_fragment:_y,tonemapping_fragment:yy,tonemapping_pars_fragment:vy,transmission_fragment:My,transmission_pars_fragment:Sy,uv_pars_fragment:by,uv_pars_vertex:Ty,uv_vertex:wy,worldpos_vertex:Ey,background_vert:Ay,background_frag:Cy,backgroundCube_vert:Ry,backgroundCube_frag:Iy,cube_vert:Py,cube_frag:Ly,depth_vert:Dy,depth_frag:Uy,distanceRGBA_vert:Ny,distanceRGBA_frag:Fy,equirect_vert:By,equirect_frag:Oy,linedashed_vert:zy,linedashed_frag:ky,meshbasic_vert:Vy,meshbasic_frag:Gy,meshlambert_vert:Hy,meshlambert_frag:Wy,meshmatcap_vert:Xy,meshmatcap_frag:qy,meshnormal_vert:Yy,meshnormal_frag:Zy,meshphong_vert:Jy,meshphong_frag:jy,meshphysical_vert:Ky,meshphysical_frag:$y,meshtoon_vert:Qy,meshtoon_frag:tv,points_vert:ev,points_frag:nv,shadow_vert:iv,shadow_frag:rv,sprite_vert:sv,sprite_frag:ov},Bt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Ir={basic:{uniforms:ei([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:ei([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new me(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:ei([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:ei([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:ei([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new me(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:ei([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:ei([Bt.points,Bt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:ei([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:ei([Bt.common,Bt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:ei([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:ei([Bt.sprite,Bt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:ei([Bt.common,Bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:ei([Bt.lights,Bt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Ir.physical={uniforms:ei([Ir.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Nu={r:0,b:0,g:0},mo=new Bn,av=new Re;function lv(n,t,e,i,r,s,o){let a=new me(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function x(S){let _=!1,C=g(S);C===null?p(a,c):C&&C.isColor&&(p(C,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,_){let C=g(_);C&&(C.isCubeTexture||C.mapping===Kl)?(h===void 0&&(h=new Ln(new On(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:po(Ir.backgroundCube.uniforms),vertexShader:Ir.backgroundCube.vertexShader,fragmentShader:Ir.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),mo.copy(_.backgroundRotation),mo.x*=-1,mo.y*=-1,mo.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(mo.y*=-1,mo.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(mo)),h.material.toneMapped=Ue.getTransfer(C.colorSpace)!==Xe,(u!==C||f!==C.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Ln(new Mn(2,2),new zn({name:"BackgroundMaterial",uniforms:po(Ir.background.uniforms),vertexShader:Ir.background.vertexShader,fragmentShader:Ir.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(C.colorSpace)!==Xe,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=C,f=C.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,_){S.getRGB(Nu,Id(n)),i.buffers.color.setClear(Nu.r,Nu.g,Nu.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:x,addToRenderList:m,dispose:v}}function cv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(b,D,G,Z,K){let it=!1,$=u(Z,G,D);s!==$&&(s=$,l(s.object)),it=d(b,Z,G,K),it&&g(b,Z,G,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(it||o)&&(o=!1,_(b,D,G,Z),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,D,G){let Z=G.wireframe===!0,K=i[b.id];K===void 0&&(K={},i[b.id]=K);let it=K[D.id];it===void 0&&(it={},K[D.id]=it);let $=it[Z];return $===void 0&&($=f(c()),it[Z]=$),$}function f(b){let D=[],G=[],Z=[];for(let K=0;K<e;K++)D[K]=0,G[K]=0,Z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:Z,object:b,attributes:{},index:null}}function d(b,D,G,Z){let K=s.attributes,it=D.attributes,$=0,ht=G.getAttributes();for(let q in ht)if(ht[q].location>=0){let nt=K[q],lt=it[q];if(lt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor)),nt===void 0||nt.attribute!==lt||lt&&nt.data!==lt.data)return!0;$++}return s.attributesNum!==$||s.index!==Z}function g(b,D,G,Z){let K={},it=D.attributes,$=0,ht=G.getAttributes();for(let q in ht)if(ht[q].location>=0){let nt=it[q];nt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor));let lt={};lt.attribute=nt,nt&&nt.data&&(lt.data=nt.data),K[q]=lt,$++}s.attributes=K,s.attributesNum=$,s.index=Z}function x(){let b=s.newAttributes;for(let D=0,G=b.length;D<G;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){let G=s.newAttributes,Z=s.enabledAttributes,K=s.attributeDivisors;G[b]=1,Z[b]===0&&(n.enableVertexAttribArray(b),Z[b]=1),K[b]!==D&&(n.vertexAttribDivisor(b,D),K[b]=D)}function v(){let b=s.newAttributes,D=s.enabledAttributes;for(let G=0,Z=D.length;G<Z;G++)D[G]!==b[G]&&(n.disableVertexAttribArray(G),D[G]=0)}function S(b,D,G,Z,K,it,$){$===!0?n.vertexAttribIPointer(b,D,G,K,it):n.vertexAttribPointer(b,D,G,Z,K,it)}function _(b,D,G,Z){x();let K=Z.attributes,it=G.getAttributes(),$=D.defaultAttributeValues;for(let ht in it){let q=it[ht];if(q.location>=0){let St=K[ht];if(St===void 0&&(ht==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),ht==="instanceColor"&&b.instanceColor&&(St=b.instanceColor)),St!==void 0){let nt=St.normalized,lt=St.itemSize,mt=t.get(St);if(mt===void 0)continue;let Tt=mt.buffer,se=mt.type,Kt=mt.bytesPerElement,et=se===n.INT||se===n.UNSIGNED_INT||St.gpuType===tu;if(St.isInterleavedBufferAttribute){let gt=St.data,Dt=gt.stride,kt=St.offset;if(gt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<q.locationSize;Nt++)p(q.location+Nt,gt.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Nt=0;Nt<q.locationSize;Nt++)m(q.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let Nt=0;Nt<q.locationSize;Nt++)S(q.location+Nt,lt/q.locationSize,se,nt,Dt*Kt,(kt+lt/q.locationSize*Nt)*Kt,et)}else{if(St.isInstancedBufferAttribute){for(let gt=0;gt<q.locationSize;gt++)p(q.location+gt,St.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let gt=0;gt<q.locationSize;gt++)m(q.location+gt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let gt=0;gt<q.locationSize;gt++)S(q.location+gt,lt/q.locationSize,se,nt,lt*Kt,lt/q.locationSize*gt*Kt,et)}}else if($!==void 0){let nt=$[ht];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(q.location,nt);break;case 3:n.vertexAttrib3fv(q.location,nt);break;case 4:n.vertexAttrib4fv(q.location,nt);break;default:n.vertexAttrib1fv(q.location,nt)}}}}v()}function C(){I();for(let b in i){let D=i[b];for(let G in D){let Z=D[G];for(let K in Z)h(Z[K].object),delete Z[K];delete D[G]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let D=i[b.id];for(let G in D){let Z=D[G];for(let K in Z)h(Z[K].object),delete Z[K];delete D[G]}delete i[b.id]}function R(b){for(let D in i){let G=i[D];if(G[b.id]===void 0)continue;let Z=G[b.id];for(let K in Z)h(Z[K].object),delete Z[K];delete G[b.id]}}function I(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function hv(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function uv(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Yi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ri&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==pr&&!I)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:C,maxSamples:A}}function fv(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Tr,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let v=s?0:i,S=v*4,_=p.clippingState||null;c.value=_,_=h(g,f,S,d);for(let C=0;C!==S;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=d;S!==x;++S,_+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function dv(n){let t=new WeakMap;function e(o,a){return a===Ra?o.mapping=uo:a===$h&&(o.mapping=fo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ra||a===$h)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Sh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Na=4,Cm=[.125,.215,.35,.446,.526,.582],_o=20,Nd=new ho,Rm=new me,Fd=null,Bd=0,Od=0,zd=!1,xo=(1+Math.sqrt(5))/2,Ua=1/xo,Im=[new P(-xo,Ua,0),new P(xo,Ua,0),new P(-Ua,0,xo),new P(Ua,0,xo),new P(0,xo,-Ua),new P(0,xo,Ua),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],pv=new P,Ou=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=pv}=s;Fd=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Od=this._renderer.getActiveMipmapLevel(),zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fd,Bd,Od),this._renderer.xr.enabled=zd,t.scissorTest=!1,Fu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===uo||t.mapping===fo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fd=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Od=this._renderer.getActiveMipmapLevel(),zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:cr,minFilter:cr,generateMipmaps:!1,type:Ps,format:Yi,colorSpace:no,depthBuffer:!1},r=Pm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pm(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mv(s)),this._blurMaterial=gv(s,t,e)}return r}_compileMaterial(t){let e=new Ln(this._lodPlanes[0],t);this._renderer.compile(e,Nd)}_sceneToCubeUV(t,e,i,r,s){let c=new qn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Rm),u.toneMapping=es,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Ye({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),m=new Ln(new On,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(Rm),p=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[S],s.y,s.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[S]));let C=this._cubeSize;Fu(r,_*C,S>2?C:0,C,C),u.setRenderTarget(r),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===uo||t.mapping===fo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ln(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Fu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Nd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Im[(r-s-1)%Im.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ln(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*_o-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):_o;m>_o&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_o}`);let p=[],v=0;for(let R=0;R<_o;++R){let I=R/x,M=Math.exp(-I*I/2);p.push(M),R===0?v+=M:R<m&&(v+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;let _=this._sizeLods[r],C=3*_*(r>S-Na?r-S+Na:0),A=4*(this._cubeSize-_);Fu(e,C,A,3*_,2*_),c.setRenderTarget(e),c.render(u,Nd)}};function mv(n){let t=[],e=[],i=[],r=n,s=n-Na+1+Cm.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-Na?c=Cm[o-n+Na-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),S=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let A=0;A<d;A++){let R=A%3*2/3-1,I=A>2?0:-1,M=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];v.set(M,x*g*A),S.set(f,m*g*A);let b=[A,A,A,A,A,A];_.set(b,p*g*A)}let C=new ke;C.setAttribute("position",new In(v,x)),C.setAttribute("uv",new In(S,m)),C.setAttribute("faceIndex",new In(_,p)),t.push(C),r>Na&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Pm(n,t,e){let i=new Xi(n,t,e);return i.texture.mapping=Kl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fu(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function gv(n,t,e){let i=new Float32Array(_o),r=new P(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:_o,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Jd(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Lm(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jd(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Dm(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Jd(){return`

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
	`}function xv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ra||c===$h,h=c===uo||c===fo;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ou(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new Ou(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function _v(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&fa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function yv(n,t,e,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let S=0,_=v.length;S<_;S+=3){let C=v[S+0],A=v[S+1],R=v[S+2];f.push(C,A,A,R,R,C)}}else if(g!==void 0){let v=g.array;x=g.version;for(let S=0,_=v.length/3-1;S<_;S+=3){let C=S+0,A=S+1,R=S+2;f.push(C,A,A,R,R,C)}}else return;let m=new(Rd(f)?El:wl)(f,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function vv(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Sv(n,t,e){let i=new WeakMap,r=new We;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*C*4*u),R=new Tl(A,_,C,u);R.type=pr,R.needsUpdate=!0;let I=S*4;for(let b=0;b<u;b++){let D=m[b],G=p[b],Z=v[b],K=_*C*4*b;for(let it=0;it<D.count;it++){let $=it*I;d===!0&&(r.fromBufferAttribute(D,it),A[K+$+0]=r.x,A[K+$+1]=r.y,A[K+$+2]=r.z,A[K+$+3]=0),g===!0&&(r.fromBufferAttribute(G,it),A[K+$+4]=r.x,A[K+$+5]=r.y,A[K+$+6]=r.z,A[K+$+7]=0),x===!0&&(r.fromBufferAttribute(Z,it),A[K+$+8]=r.x,A[K+$+9]=r.y,A[K+$+10]=r.z,A[K+$+11]=Z.itemSize===4?r.w:1)}}f={count:u,texture:R,size:new At(_,C)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function bv(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var $m=new $n,Um=new ao(1,1),Qm=new Tl,t1=new vh,e1=new Cl,Nm=[],Fm=[],Bm=new Float32Array(16),Om=new Float32Array(9),zm=new Float32Array(4);function Ba(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Nm[r];if(s===void 0&&(s=new Float32Array(r),Nm[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ku(n,t){let e=Fm[t];e===void 0&&(e=new Int32Array(t),Fm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;n.uniform2fv(this.addr,t),Un(e,t)}}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Dn(e,t))return;n.uniform3fv(this.addr,t),Un(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;n.uniform4fv(this.addr,t),Un(e,t)}}function Cv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,i))return;zm.set(i),n.uniformMatrix2fv(this.addr,!1,zm),Un(e,i)}}function Rv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,i))return;Om.set(i),n.uniformMatrix3fv(this.addr,!1,Om),Un(e,i)}}function Iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,i))return;Bm.set(i),n.uniformMatrix4fv(this.addr,!1,Bm),Un(e,i)}}function Pv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;n.uniform2iv(this.addr,t),Un(e,t)}}function Dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;n.uniform3iv(this.addr,t),Un(e,t)}}function Uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;n.uniform4iv(this.addr,t),Un(e,t)}}function Nv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;n.uniform2uiv(this.addr,t),Un(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;n.uniform3uiv(this.addr,t),Un(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;n.uniform4uiv(this.addr,t),Un(e,t)}}function zv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Um.compareFunction=Ed,s=Um):s=$m,e.setTexture2D(t||s,r)}function kv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||t1,r)}function Vv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||e1,r)}function Gv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Qm,r)}function Hv(n){switch(n){case 5126:return Tv;case 35664:return wv;case 35665:return Ev;case 35666:return Av;case 35674:return Cv;case 35675:return Rv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Uv;case 5125:return Nv;case 36294:return Fv;case 36295:return Bv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Wv(n,t){n.uniform1fv(this.addr,t)}function Xv(n,t){let e=Ba(t,this.size,2);n.uniform2fv(this.addr,e)}function qv(n,t){let e=Ba(t,this.size,3);n.uniform3fv(this.addr,e)}function Yv(n,t){let e=Ba(t,this.size,4);n.uniform4fv(this.addr,e)}function Zv(n,t){let e=Ba(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jv(n,t){let e=Ba(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jv(n,t){let e=Ba(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kv(n,t){n.uniform1iv(this.addr,t)}function $v(n,t){n.uniform2iv(this.addr,t)}function Qv(n,t){n.uniform3iv(this.addr,t)}function t2(n,t){n.uniform4iv(this.addr,t)}function e2(n,t){n.uniform1uiv(this.addr,t)}function n2(n,t){n.uniform2uiv(this.addr,t)}function i2(n,t){n.uniform3uiv(this.addr,t)}function r2(n,t){n.uniform4uiv(this.addr,t)}function s2(n,t,e){let i=this.cache,r=t.length,s=ku(e,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||$m,s[o])}function o2(n,t,e){let i=this.cache,r=t.length,s=ku(e,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||t1,s[o])}function a2(n,t,e){let i=this.cache,r=t.length,s=ku(e,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||e1,s[o])}function l2(n,t,e){let i=this.cache,r=t.length,s=ku(e,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Qm,s[o])}function c2(n){switch(n){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return Zv;case 35675:return Jv;case 35676:return jv;case 5124:case 35670:return Kv;case 35667:case 35671:return $v;case 35668:case 35672:return Qv;case 35669:case 35673:return t2;case 5125:return e2;case 36294:return n2;case 36295:return i2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return l2}}var Vd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hv(e.type)}},Gd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c2(e.type)}},Hd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},kd=/(\w+)(\])?(\[|\.)?/g;function km(n,t){n.seq.push(t),n.map[t.id]=t}function h2(n,t,e){let i=n.name,r=i.length;for(kd.lastIndex=0;;){let s=kd.exec(i),o=kd.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){km(e,l===void 0?new Vd(a,n,t):new Gd(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Hd(a),km(e,u)),e=u}}}var Fa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);h2(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Vm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var u2=37297,f2=0;function d2(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Gm=new ye;function p2(n){Ue._getMatrix(Gm,Ue.workingColorSpace,n);let t=`mat3( ${Gm.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(n)){case Sl:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+d2(n.getShaderSource(t),a)}else return s}function m2(n,t){let e=p2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function g2(n,t){let e;switch(t){case tm:e="Linear";break;case em:e="Reinhard";break;case nm:e="Cineon";break;case im:e="ACESFilmic";break;case sm:e="AgX";break;case om:e="Neutral";break;case rm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bu=new P;function x2(){Ue.getLuminanceCoefficients(Bu);let n=Bu.x.toFixed(4),t=Bu.y.toFixed(4),e=Bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ic).join(`
`)}function y2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function v2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ic(n){return n!==""}function Wm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wd(n){return n.replace(M2,b2)}var S2=new Map;function b2(n,t){let e=ve[t];if(e===void 0){let i=S2.get(t);if(i!==void 0)e=ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wd(e)}var T2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qm(n){return n.replace(T2,w2)}function w2(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ym(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function E2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Rr&&(t="SHADOWMAP_TYPE_VSM"),t}function A2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case uo:case fo:t="ENVMAP_TYPE_CUBE";break;case Kl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fo&&(t="ENVMAP_MODE_REFRACTION"),t}function R2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gd:t="ENVMAP_BLENDING_MULTIPLY";break;case $0:t="ENVMAP_BLENDING_MIX";break;case Q0:t="ENVMAP_BLENDING_ADD";break}return t}function I2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function P2(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=E2(e),l=A2(e),h=C2(e),u=R2(e),f=I2(e),d=_2(e),g=y2(s),x=r.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ic).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ic).join(`
`),p.length>0&&(p+=`
`)):(m=[Ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ic).join(`
`),p=[Ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?ve.tonemapping_pars_fragment:"",e.toneMapping!==es?g2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,m2("linearToOutputTexel",e.outputColorSpace),x2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ic).join(`
`)),o=Wd(o),o=Wm(o,e),o=Xm(o,e),a=Wd(a),a=Wm(a,e),a=Xm(a,e),o=qm(o),a=qm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=v+m+o,_=v+p+a,C=Vm(r,r.VERTEX_SHADER,S),A=Vm(r,r.FRAGMENT_SHADER,_);r.attachShader(x,C),r.attachShader(x,A),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(D){if(n.debug.checkShaderErrors){let G=r.getProgramInfoLog(x)||"",Z=r.getShaderInfoLog(C)||"",K=r.getShaderInfoLog(A)||"",it=G.trim(),$=Z.trim(),ht=K.trim(),q=!0,St=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,C,A);else{let nt=Hm(r,C,"vertex"),lt=Hm(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+it+`
`+nt+`
`+lt)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):($===""||ht==="")&&(St=!1);St&&(D.diagnostics={runnable:q,programLog:it,vertexShader:{log:$,prefix:m},fragmentShader:{log:ht,prefix:p}})}r.deleteShader(C),r.deleteShader(A),I=new Fa(r,x),M=v2(r,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,u2)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}var L2=0,Xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qd(t),e.set(t,i)),i}},qd=class{constructor(t){this.id=L2++,this.code=t,this.usedTimes=0}};function D2(n,t,e,i,r,s,o){let a=new pa,c=new Xd,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,D,G,Z){let K=G.fog,it=Z.geometry,$=M.isMeshStandardMaterial?G.environment:null,ht=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),q=ht&&ht.mapping===Kl?ht.image.height:null,St=g[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let nt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,lt=nt!==void 0?nt.length:0,mt=0;it.morphAttributes.position!==void 0&&(mt=1),it.morphAttributes.normal!==void 0&&(mt=2),it.morphAttributes.color!==void 0&&(mt=3);let Tt,se,Kt,et;if(St){let Ne=Ir[St];Tt=Ne.vertexShader,se=Ne.fragmentShader}else Tt=M.vertexShader,se=M.fragmentShader,c.update(M),Kt=c.getVertexShaderID(M),et=c.getFragmentShaderID(M);let gt=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),kt=Z.isInstancedMesh===!0,Nt=Z.isBatchedMesh===!0,ee=!!M.map,ae=!!M.matcap,U=!!ht,xt=!!M.aoMap,at=!!M.lightMap,ut=!!M.bumpMap,H=!!M.normalMap,Ct=!!M.displacementMap,dt=!!M.emissiveMap,yt=!!M.metalnessMap,$t=!!M.roughnessMap,ne=M.anisotropy>0,E=M.clearcoat>0,y=M.dispersion>0,B=M.iridescence>0,Q=M.sheen>0,_t=M.transmission>0,rt=ne&&!!M.anisotropyMap,L=E&&!!M.clearcoatMap,V=E&&!!M.clearcoatNormalMap,J=E&&!!M.clearcoatRoughnessMap,st=B&&!!M.iridescenceMap,z=B&&!!M.iridescenceThicknessMap,O=Q&&!!M.sheenColorMap,ft=Q&&!!M.sheenRoughnessMap,Mt=!!M.specularMap,pt=!!M.specularColorMap,Vt=!!M.specularIntensityMap,N=_t&&!!M.transmissionMap,bt=_t&&!!M.thicknessMap,W=!!M.gradientMap,Et=!!M.alphaMap,vt=M.alphaTest>0,ot=!!M.alphaHash,Lt=!!M.extensions,Qt=es;M.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Qt=n.toneMapping);let Le={shaderID:St,shaderType:M.type,shaderName:M.name,vertexShader:Tt,fragmentShader:se,defines:M.defines,customVertexShaderID:Kt,customFragmentShaderID:et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&Z._colorsTexture!==null,instancing:kt,instancingColor:kt&&Z.instanceColor!==null,instancingMorph:kt&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:no,alphaToCoverage:!!M.alphaToCoverage,map:ee,matcap:ae,envMap:U,envMapMode:U&&ht.mapping,envMapCubeUVHeight:q,aoMap:xt,lightMap:at,bumpMap:ut,normalMap:H,displacementMap:f&&Ct,emissiveMap:dt,normalMapObjectSpace:H&&M.normalMapType===hm,normalMapTangentSpace:H&&M.normalMapType===wd,metalnessMap:yt,roughnessMap:$t,anisotropy:ne,anisotropyMap:rt,clearcoat:E,clearcoatMap:L,clearcoatNormalMap:V,clearcoatRoughnessMap:J,dispersion:y,iridescence:B,iridescenceMap:st,iridescenceThicknessMap:z,sheen:Q,sheenColorMap:O,sheenRoughnessMap:ft,specularMap:Mt,specularColorMap:pt,specularIntensityMap:Vt,transmission:_t,transmissionMap:N,thicknessMap:bt,gradientMap:W,opaque:M.transparent===!1&&M.blending===to&&M.alphaToCoverage===!1,alphaMap:Et,alphaTest:vt,alphaHash:ot,combine:M.combine,mapUv:ee&&x(M.map.channel),aoMapUv:xt&&x(M.aoMap.channel),lightMapUv:at&&x(M.lightMap.channel),bumpMapUv:ut&&x(M.bumpMap.channel),normalMapUv:H&&x(M.normalMap.channel),displacementMapUv:Ct&&x(M.displacementMap.channel),emissiveMapUv:dt&&x(M.emissiveMap.channel),metalnessMapUv:yt&&x(M.metalnessMap.channel),roughnessMapUv:$t&&x(M.roughnessMap.channel),anisotropyMapUv:rt&&x(M.anisotropyMap.channel),clearcoatMapUv:L&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:V&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:z&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:O&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(M.sheenRoughnessMap.channel),specularMapUv:Mt&&x(M.specularMap.channel),specularColorMapUv:pt&&x(M.specularColorMap.channel),specularIntensityMapUv:Vt&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:bt&&x(M.thicknessMap.channel),alphaMapUv:Et&&x(M.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(H||ne),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!it.attributes.uv&&(ee||Et),fog:!!K,useFog:M.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Dt,skinning:Z.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:mt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:ee&&M.map.isVideoTexture===!0&&Ue.getTransfer(M.map.colorSpace)===Xe,decodeVideoTextureEmissive:dt&&M.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(M.emissiveMap.colorSpace)===Xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ti,flipSided:M.side===Yn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Lt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&M.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(v(b,M),S(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function S(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],D;if(b){let G=Ir[b];D=Mm.clone(G.uniforms)}else D=M.uniforms;return D}function C(M,b){let D;for(let G=0,Z=h.length;G<Z;G++){let K=h[G];if(K.cacheKey===b){D=K,++D.usedTimes;break}}return D===void 0&&(D=new P2(n,b,M,s),h.push(D)),D}function A(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:I}}function U2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function N2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Zm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jm(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||N2),i.length>1&&i.sort(f||Zm),r.length>1&&r.sort(f||Zm)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function F2(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new Jm,n.set(i,[o])):r>=s.length?(o=new Jm,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function B2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new me};break;case"SpotLight":e={position:new P,direction:new P,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function O2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var z2=0;function k2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function V2(n){let t=new B2,e=O2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let r=new P,s=new Re,o=new Re;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,S=0,_=0,C=0,A=0,R=0;l.sort(k2);for(let M=0,b=l.length;M<b;M++){let D=l[M],G=D.color,Z=D.intensity,K=D.distance,it=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=G.r*Z,u+=G.g*Z,f+=G.b*Z;else if(D.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(D.sh.coefficients[$],Z);R++}else if(D.isDirectionalLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ht=D.shadow,q=e.get(D);q.shadowIntensity=ht.intensity,q.shadowBias=ht.bias,q.shadowNormalBias=ht.normalBias,q.shadowRadius=ht.radius,q.shadowMapSize=ht.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=it,i.directionalShadowMatrix[d]=D.shadow.matrix,v++}i.directional[d]=$,d++}else if(D.isSpotLight){let $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(G).multiplyScalar(Z),$.distance=K,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,i.spot[x]=$;let ht=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,ht.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[x]=ht.matrix,D.castShadow){let q=e.get(D);q.shadowIntensity=ht.intensity,q.shadowBias=ht.bias,q.shadowNormalBias=ht.normalBias,q.shadowRadius=ht.radius,q.shadowMapSize=ht.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=it,_++}x++}else if(D.isRectAreaLight){let $=t.get(D);$.color.copy(G).multiplyScalar(Z),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=$,m++}else if(D.isPointLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let ht=D.shadow,q=e.get(D);q.shadowIntensity=ht.intensity,q.shadowBias=ht.bias,q.shadowNormalBias=ht.normalBias,q.shadowRadius=ht.radius,q.shadowMapSize=ht.mapSize,q.shadowCameraNear=ht.camera.near,q.shadowCameraFar=ht.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=it,i.pointShadowMatrix[g]=D.shadow.matrix,S++}i.point[g]=$,g++}else if(D.isHemisphereLight){let $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(Z),$.groundColor.copy(D.groundColor).multiplyScalar(Z),i.hemi[p]=$,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==S||I.numSpotShadows!==_||I.numSpotMaps!==C||I.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=S,I.numSpotShadows=_,I.numSpotMaps=C,I.numLightProbes=R,i.version=z2++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let S=l[p];if(S.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(S.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function jm(n){let t=new V2(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function G2(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new jm(n),t.set(r,[a])):s>=o.length?(a=new jm(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var H2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W2=`uniform sampler2D shadow_pass;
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
}`;function X2(n,t,e){let i=new _a,r=new At,s=new At,o=new We,a=new Ph({depthPacking:cm}),c=new Lh,l={},h=e.maxTextureSize,u={[lr]:Yn,[Yn]:lr,[ti]:ti},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:H2,fragmentShader:W2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ln(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dd;let p=this.type;this.render=function(A,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ts),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Z=p!==Rr&&this.type===Rr,K=p===Rr&&this.type!==Rr;for(let it=0,$=A.length;it<$;it++){let ht=A[it],q=ht.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let St=q.getFrameExtents();if(r.multiply(St),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/St.x),r.x=s.x*St.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/St.y),r.y=s.y*St.y,q.mapSize.y=s.y)),q.map===null||Z===!0||K===!0){let lt=this.type!==Rr?{minFilter:xi,magFilter:xi}:{};q.map!==null&&q.map.dispose(),q.map=new Xi(r.x,r.y,lt),q.map.texture.name=ht.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let nt=q.getViewportCount();for(let lt=0;lt<nt;lt++){let mt=q.getViewport(lt);o.set(s.x*mt.x,s.y*mt.y,s.x*mt.z,s.y*mt.w),G.viewport(o),q.updateMatrices(ht,lt),i=q.getFrustum(),_(R,I,q.camera,ht,this.type)}q.isPointLightShadow!==!0&&this.type===Rr&&v(q,I),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,D)};function v(A,R){let I=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Xi(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,I,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,I,d,x,null)}function S(A,R,I,M){let b=null,D=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)b=D;else if(b=I.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let G=b.uuid,Z=R.uuid,K=l[G];K===void 0&&(K={},l[G]=K);let it=K[Z];it===void 0&&(it=b.clone(),K[Z]=it,R.addEventListener("dispose",C)),b=it}if(b.visible=R.visible,b.wireframe=R.wireframe,M===Rr?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=n.properties.get(b);G.light=I}return b}function _(A,R,I,M,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Rr)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let Z=t.update(A),K=A.material;if(Array.isArray(K)){let it=Z.groups;for(let $=0,ht=it.length;$<ht;$++){let q=it[$],St=K[q.materialIndex];if(St&&St.visible){let nt=S(A,St,M,b);A.onBeforeShadow(n,A,R,I,Z,nt,q),n.renderBufferDirect(I,null,Z,nt,A,q),A.onAfterShadow(n,A,R,I,Z,nt,q)}}}else if(K.visible){let it=S(A,K,M,b);A.onBeforeShadow(n,A,R,I,Z,it,null),n.renderBufferDirect(I,null,Z,it,A,null),A.onAfterShadow(n,A,R,I,Z,it,null)}}let G=A.children;for(let Z=0,K=G.length;Z<K;Z++)_(G[Z],R,I,M,b)}function C(A){A.target.removeEventListener("dispose",C);for(let I in l){let M=l[I],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var q2={[Xh]:qh,[Yh]:jh,[Zh]:Kh,[eo]:Jh,[qh]:Xh,[jh]:Yh,[Kh]:Zh,[Jh]:eo};function Y2(n,t){function e(){let N=!1,bt=new We,W=null,Et=new We(0,0,0,0);return{setMask:function(vt){W!==vt&&!N&&(n.colorMask(vt,vt,vt,vt),W=vt)},setLocked:function(vt){N=vt},setClear:function(vt,ot,Lt,Qt,Le){Le===!0&&(vt*=Qt,ot*=Qt,Lt*=Qt),bt.set(vt,ot,Lt,Qt),Et.equals(bt)===!1&&(n.clearColor(vt,ot,Lt,Qt),Et.copy(bt))},reset:function(){N=!1,W=null,Et.set(-1,0,0,0)}}}function i(){let N=!1,bt=!1,W=null,Et=null,vt=null;return{setReversed:function(ot){if(bt!==ot){let Lt=t.get("EXT_clip_control");ot?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),bt=ot;let Qt=vt;vt=null,this.setClear(Qt)}},getReversed:function(){return bt},setTest:function(ot){ot?gt(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(ot){W!==ot&&!N&&(n.depthMask(ot),W=ot)},setFunc:function(ot){if(bt&&(ot=q2[ot]),Et!==ot){switch(ot){case Xh:n.depthFunc(n.NEVER);break;case qh:n.depthFunc(n.ALWAYS);break;case Yh:n.depthFunc(n.LESS);break;case eo:n.depthFunc(n.LEQUAL);break;case Zh:n.depthFunc(n.EQUAL);break;case Jh:n.depthFunc(n.GEQUAL);break;case jh:n.depthFunc(n.GREATER);break;case Kh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=ot}},setLocked:function(ot){N=ot},setClear:function(ot){vt!==ot&&(bt&&(ot=1-ot),n.clearDepth(ot),vt=ot)},reset:function(){N=!1,W=null,Et=null,vt=null,bt=!1}}}function r(){let N=!1,bt=null,W=null,Et=null,vt=null,ot=null,Lt=null,Qt=null,Le=null;return{setTest:function(Ne){N||(Ne?gt(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Ne){bt!==Ne&&!N&&(n.stencilMask(Ne),bt=Ne)},setFunc:function(Ne,nr,zi){(W!==Ne||Et!==nr||vt!==zi)&&(n.stencilFunc(Ne,nr,zi),W=Ne,Et=nr,vt=zi)},setOp:function(Ne,nr,zi){(ot!==Ne||Lt!==nr||Qt!==zi)&&(n.stencilOp(Ne,nr,zi),ot=Ne,Lt=nr,Qt=zi)},setLocked:function(Ne){N=Ne},setClear:function(Ne){Le!==Ne&&(n.clearStencil(Ne),Le=Ne)},reset:function(){N=!1,bt=null,W=null,Et=null,vt=null,ot=null,Lt=null,Qt=null,Le=null}}}let s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,S=null,_=null,C=null,A=null,R=new me(0,0,0),I=0,M=!1,b=null,D=null,G=null,Z=null,K=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ht=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=ht>=1):q.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=ht>=2);let St=null,nt={},lt=n.getParameter(n.SCISSOR_BOX),mt=n.getParameter(n.VIEWPORT),Tt=new We().fromArray(lt),se=new We().fromArray(mt);function Kt(N,bt,W,Et){let vt=new Uint8Array(4),ot=n.createTexture();n.bindTexture(N,ot),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<W;Lt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(bt+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return ot}let et={};et[n.TEXTURE_2D]=Kt(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=Kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=Kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=Kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(n.DEPTH_TEST),o.setFunc(eo),ut(!1),H(fd),gt(n.CULL_FACE),xt(ts);function gt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function kt(N,bt){return u[N]!==bt?(n.bindFramebuffer(N,bt),u[N]=bt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=bt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function Nt(N,bt){let W=d,Et=!1;if(N){W=f.get(bt),W===void 0&&(W=[],f.set(bt,W));let vt=N.textures;if(W.length!==vt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Lt=vt.length;ot<Lt;ot++)W[ot]=n.COLOR_ATTACHMENT0+ot;W.length=vt.length,Et=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Et=!0);Et&&n.drawBuffers(W)}function ee(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let ae={[vs]:n.FUNC_ADD,[N0]:n.FUNC_SUBTRACT,[F0]:n.FUNC_REVERSE_SUBTRACT};ae[B0]=n.MIN,ae[O0]=n.MAX;let U={[z0]:n.ZERO,[k0]:n.ONE,[V0]:n.SRC_COLOR,[dh]:n.SRC_ALPHA,[Y0]:n.SRC_ALPHA_SATURATE,[X0]:n.DST_COLOR,[H0]:n.DST_ALPHA,[G0]:n.ONE_MINUS_SRC_COLOR,[ph]:n.ONE_MINUS_SRC_ALPHA,[q0]:n.ONE_MINUS_DST_COLOR,[W0]:n.ONE_MINUS_DST_ALPHA,[Z0]:n.CONSTANT_COLOR,[J0]:n.ONE_MINUS_CONSTANT_COLOR,[j0]:n.CONSTANT_ALPHA,[K0]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(N,bt,W,Et,vt,ot,Lt,Qt,Le,Ne){if(N===ts){x===!0&&(Dt(n.BLEND),x=!1);return}if(x===!1&&(gt(n.BLEND),x=!0),N!==U0){if(N!==m||Ne!==M){if((p!==vs||_!==vs)&&(n.blendEquation(n.FUNC_ADD),p=vs,_=vs),Ne)switch(N){case to:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dr:n.blendFunc(n.ONE,n.ONE);break;case pd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case md:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case to:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case md:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,S=null,C=null,A=null,R.set(0,0,0),I=0,m=N,M=Ne}return}vt=vt||bt,ot=ot||W,Lt=Lt||Et,(bt!==p||vt!==_)&&(n.blendEquationSeparate(ae[bt],ae[vt]),p=bt,_=vt),(W!==v||Et!==S||ot!==C||Lt!==A)&&(n.blendFuncSeparate(U[W],U[Et],U[ot],U[Lt]),v=W,S=Et,C=ot,A=Lt),(Qt.equals(R)===!1||Le!==I)&&(n.blendColor(Qt.r,Qt.g,Qt.b,Le),R.copy(Qt),I=Le),m=N,M=!1}function at(N,bt){N.side===ti?Dt(n.CULL_FACE):gt(n.CULL_FACE);let W=N.side===Yn;bt&&(W=!W),ut(W),N.blending===to&&N.transparent===!1?xt(ts):xt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let Et=N.stencilWrite;a.setTest(Et),Et&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(N){b!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),b=N)}function H(N){N!==L0?(gt(n.CULL_FACE),N!==D&&(N===fd?n.cullFace(n.BACK):N===D0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),D=N}function Ct(N){N!==G&&($&&n.lineWidth(N),G=N)}function dt(N,bt,W){N?(gt(n.POLYGON_OFFSET_FILL),(Z!==bt||K!==W)&&(n.polygonOffset(bt,W),Z=bt,K=W)):Dt(n.POLYGON_OFFSET_FILL)}function yt(N){N?gt(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function $t(N){N===void 0&&(N=n.TEXTURE0+it-1),St!==N&&(n.activeTexture(N),St=N)}function ne(N,bt,W){W===void 0&&(St===null?W=n.TEXTURE0+it-1:W=St);let Et=nt[W];Et===void 0&&(Et={type:void 0,texture:void 0},nt[W]=Et),(Et.type!==N||Et.texture!==bt)&&(St!==W&&(n.activeTexture(W),St=W),n.bindTexture(N,bt||et[N]),Et.type=N,Et.texture=bt)}function E(){let N=nt[St];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function L(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(N){Tt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Tt.copy(N))}function ft(N){se.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),se.copy(N))}function Mt(N,bt){let W=l.get(bt);W===void 0&&(W=new WeakMap,l.set(bt,W));let Et=W.get(N);Et===void 0&&(Et=n.getUniformBlockIndex(bt,N.name),W.set(N,Et))}function pt(N,bt){let Et=l.get(bt).get(N);c.get(bt)!==Et&&(n.uniformBlockBinding(bt,Et,N.__bindingPointIndex),c.set(bt,Et))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},St=null,nt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,S=null,_=null,C=null,A=null,R=new me(0,0,0),I=0,M=!1,b=null,D=null,G=null,Z=null,K=null,Tt.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:gt,disable:Dt,bindFramebuffer:kt,drawBuffers:Nt,useProgram:ee,setBlending:xt,setMaterial:at,setFlipSided:ut,setCullFace:H,setLineWidth:Ct,setPolygonOffset:dt,setScissorTest:yt,activeTexture:$t,bindTexture:ne,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:B,texImage2D:st,texImage3D:z,updateUBOMapping:Mt,uniformBlockBinding:pt,texStorage2D:V,texStorage3D:J,texSubImage2D:Q,texSubImage3D:_t,compressedTexSubImage2D:rt,compressedTexSubImage3D:L,scissor:O,viewport:ft,reset:Vt}}function Z2(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return d?new OffscreenCanvas(E,y):ua("canvas")}function x(E,y,B){let Q=1,_t=ne(E);if((_t.width>B||_t.height>B)&&(Q=B/Math.max(_t.width,_t.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(Q*_t.width),L=Math.floor(Q*_t.height);u===void 0&&(u=g(rt,L));let V=y?g(rt,L):u;return V.width=rt,V.height=L,V.getContext("2d").drawImage(E,0,0,rt,L),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+rt+"x"+L+")."),V}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,y,B,Q,_t=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let rt=y;if(y===n.RED&&(B===n.FLOAT&&(rt=n.R32F),B===n.HALF_FLOAT&&(rt=n.R16F),B===n.UNSIGNED_BYTE&&(rt=n.R8)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(rt=n.R8UI),B===n.UNSIGNED_SHORT&&(rt=n.R16UI),B===n.UNSIGNED_INT&&(rt=n.R32UI),B===n.BYTE&&(rt=n.R8I),B===n.SHORT&&(rt=n.R16I),B===n.INT&&(rt=n.R32I)),y===n.RG&&(B===n.FLOAT&&(rt=n.RG32F),B===n.HALF_FLOAT&&(rt=n.RG16F),B===n.UNSIGNED_BYTE&&(rt=n.RG8)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(rt=n.RG8UI),B===n.UNSIGNED_SHORT&&(rt=n.RG16UI),B===n.UNSIGNED_INT&&(rt=n.RG32UI),B===n.BYTE&&(rt=n.RG8I),B===n.SHORT&&(rt=n.RG16I),B===n.INT&&(rt=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),B===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),B===n.UNSIGNED_INT&&(rt=n.RGB32UI),B===n.BYTE&&(rt=n.RGB8I),B===n.SHORT&&(rt=n.RGB16I),B===n.INT&&(rt=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),B===n.UNSIGNED_INT&&(rt=n.RGBA32UI),B===n.BYTE&&(rt=n.RGBA8I),B===n.SHORT&&(rt=n.RGBA16I),B===n.INT&&(rt=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),y===n.RGBA){let L=_t?Sl:Ue.getTransfer(Q);B===n.FLOAT&&(rt=n.RGBA32F),B===n.HALF_FLOAT&&(rt=n.RGBA16F),B===n.UNSIGNED_BYTE&&(rt=L===Xe?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(E,y){let B;return E?y===null||y===Is||y===Pa?B=n.DEPTH24_STENCIL8:y===pr?B=n.DEPTH32F_STENCIL8:y===Ia&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Is||y===Pa?B=n.DEPTH_COMPONENT24:y===pr?B=n.DEPTH_COMPONENT32F:y===Ia&&(B=n.DEPTH_COMPONENT16),B}function C(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==xi&&E.minFilter!==cr?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){let y=E.target;y.removeEventListener("dispose",A),I(y),y.isVideoTexture&&h.delete(y)}function R(E){let y=E.target;y.removeEventListener("dispose",R),b(y)}function I(E){let y=i.get(E);if(y.__webglInit===void 0)return;let B=E.source,Q=f.get(B);if(Q){let _t=Q[y.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&M(E),Object.keys(Q).length===0&&f.delete(B)}i.remove(E)}function M(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let B=E.source,Q=f.get(B);delete Q[y.__cacheKey],o.memory.textures--}function b(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let _t=0;_t<y.__webglFramebuffer[Q].length;_t++)n.deleteFramebuffer(y.__webglFramebuffer[Q][_t]);else n.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=E.textures;for(let Q=0,_t=B.length;Q<_t;Q++){let rt=i.get(B[Q]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),i.remove(B[Q])}i.remove(E)}let D=0;function G(){D=0}function Z(){let E=D;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),D+=1,E}function K(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function it(E,y){let B=i.get(E);if(E.isVideoTexture&&yt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let Q=E.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(B,E,y);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function $(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){et(B,E,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function ht(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){et(B,E,y);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function q(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){gt(B,E,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let St={[Ms]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[mh]:n.MIRRORED_REPEAT},nt={[xi]:n.NEAREST,[am]:n.NEAREST_MIPMAP_NEAREST,[$l]:n.NEAREST_MIPMAP_LINEAR,[cr]:n.LINEAR,[Qh]:n.LINEAR_MIPMAP_NEAREST,[Rs]:n.LINEAR_MIPMAP_LINEAR},lt={[um]:n.NEVER,[xm]:n.ALWAYS,[fm]:n.LESS,[Ed]:n.LEQUAL,[dm]:n.EQUAL,[gm]:n.GEQUAL,[pm]:n.GREATER,[mm]:n.NOTEQUAL};function mt(E,y){if(y.type===pr&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===cr||y.magFilter===Qh||y.magFilter===$l||y.magFilter===Rs||y.minFilter===cr||y.minFilter===Qh||y.minFilter===$l||y.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,St[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,St[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,St[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,nt[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,nt[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,lt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===xi||y.minFilter!==$l&&y.minFilter!==Rs||y.type===pr&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Tt(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));let Q=y.source,_t=f.get(Q);_t===void 0&&(_t={},f.set(Q,_t));let rt=K(y);if(rt!==E.__cacheKey){_t[rt]===void 0&&(_t[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),_t[rt].usedTimes++;let L=_t[E.__cacheKey];L!==void 0&&(_t[E.__cacheKey].usedTimes--,L.usedTimes===0&&M(y)),E.__cacheKey=rt,E.__webglTexture=_t[rt].texture}return B}function se(E,y,B){return Math.floor(Math.floor(E/B)/y)}function Kt(E,y,B,Q){let rt=E.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,Q,y.data);else{rt.sort((z,O)=>z.start-O.start);let L=0;for(let z=1;z<rt.length;z++){let O=rt[L],ft=rt[z],Mt=O.start+O.count,pt=se(ft.start,y.width,4),Vt=se(O.start,y.width,4);ft.start<=Mt+1&&pt===Vt&&se(ft.start+ft.count-1,y.width,4)===pt?O.count=Math.max(O.count,ft.start+ft.count-O.start):(++L,rt[L]=ft)}rt.length=L+1;let V=n.getParameter(n.UNPACK_ROW_LENGTH),J=n.getParameter(n.UNPACK_SKIP_PIXELS),st=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let z=0,O=rt.length;z<O;z++){let ft=rt[z],Mt=Math.floor(ft.start/4),pt=Math.ceil(ft.count/4),Vt=Mt%y.width,N=Math.floor(Mt/y.width),bt=pt,W=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,Vt,N,bt,W,B,Q,y.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,V),n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,st)}}function et(E,y,B){let Q=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=n.TEXTURE_3D);let _t=Tt(E,y),rt=y.source;e.bindTexture(Q,E.__webglTexture,n.TEXTURE0+B);let L=i.get(rt);if(rt.version!==L.__version||_t===!0){e.activeTexture(n.TEXTURE0+B);let V=Ue.getPrimaries(Ue.workingColorSpace),J=y.colorSpace===mr?null:Ue.getPrimaries(y.colorSpace),st=y.colorSpace===mr||V===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let z=x(y.image,!1,r.maxTextureSize);z=$t(y,z);let O=s.convert(y.format,y.colorSpace),ft=s.convert(y.type),Mt=S(y.internalFormat,O,ft,y.colorSpace,y.isVideoTexture);mt(Q,y);let pt,Vt=y.mipmaps,N=y.isVideoTexture!==!0,bt=L.__version===void 0||_t===!0,W=rt.dataReady,Et=C(y,z);if(y.isDepthTexture)Mt=_(y.format===La,y.type),bt&&(N?e.texStorage2D(n.TEXTURE_2D,1,Mt,z.width,z.height):e.texImage2D(n.TEXTURE_2D,0,Mt,z.width,z.height,0,O,ft,null));else if(y.isDataTexture)if(Vt.length>0){N&&bt&&e.texStorage2D(n.TEXTURE_2D,Et,Mt,Vt[0].width,Vt[0].height);for(let vt=0,ot=Vt.length;vt<ot;vt++)pt=Vt[vt],N?W&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,pt.width,pt.height,O,ft,pt.data):e.texImage2D(n.TEXTURE_2D,vt,Mt,pt.width,pt.height,0,O,ft,pt.data);y.generateMipmaps=!1}else N?(bt&&e.texStorage2D(n.TEXTURE_2D,Et,Mt,z.width,z.height),W&&Kt(y,z,O,ft)):e.texImage2D(n.TEXTURE_2D,0,Mt,z.width,z.height,0,O,ft,z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Mt,Vt[0].width,Vt[0].height,z.depth);for(let vt=0,ot=Vt.length;vt<ot;vt++)if(pt=Vt[vt],y.format!==Yi)if(O!==null)if(N){if(W)if(y.layerUpdates.size>0){let Lt=Ud(pt.width,pt.height,y.format,y.type);for(let Qt of y.layerUpdates){let Le=pt.data.subarray(Qt*Lt/pt.data.BYTES_PER_ELEMENT,(Qt+1)*Lt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Qt,pt.width,pt.height,1,O,Le)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,pt.width,pt.height,z.depth,O,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,Mt,pt.width,pt.height,z.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,pt.width,pt.height,z.depth,O,ft,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,Mt,pt.width,pt.height,z.depth,0,O,ft,pt.data)}else{N&&bt&&e.texStorage2D(n.TEXTURE_2D,Et,Mt,Vt[0].width,Vt[0].height);for(let vt=0,ot=Vt.length;vt<ot;vt++)pt=Vt[vt],y.format!==Yi?O!==null?N?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,pt.width,pt.height,O,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,Mt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?W&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,pt.width,pt.height,O,ft,pt.data):e.texImage2D(n.TEXTURE_2D,vt,Mt,pt.width,pt.height,0,O,ft,pt.data)}else if(y.isDataArrayTexture)if(N){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Mt,z.width,z.height,z.depth),W)if(y.layerUpdates.size>0){let vt=Ud(z.width,z.height,y.format,y.type);for(let ot of y.layerUpdates){let Lt=z.data.subarray(ot*vt/z.data.BYTES_PER_ELEMENT,(ot+1)*vt/z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,z.width,z.height,1,O,ft,Lt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,O,ft,z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Mt,z.width,z.height,z.depth,0,O,ft,z.data);else if(y.isData3DTexture)N?(bt&&e.texStorage3D(n.TEXTURE_3D,Et,Mt,z.width,z.height,z.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,O,ft,z.data)):e.texImage3D(n.TEXTURE_3D,0,Mt,z.width,z.height,z.depth,0,O,ft,z.data);else if(y.isFramebufferTexture){if(bt)if(N)e.texStorage2D(n.TEXTURE_2D,Et,Mt,z.width,z.height);else{let vt=z.width,ot=z.height;for(let Lt=0;Lt<Et;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,Mt,vt,ot,0,O,ft,null),vt>>=1,ot>>=1}}else if(Vt.length>0){if(N&&bt){let vt=ne(Vt[0]);e.texStorage2D(n.TEXTURE_2D,Et,Mt,vt.width,vt.height)}for(let vt=0,ot=Vt.length;vt<ot;vt++)pt=Vt[vt],N?W&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,O,ft,pt):e.texImage2D(n.TEXTURE_2D,vt,Mt,O,ft,pt);y.generateMipmaps=!1}else if(N){if(bt){let vt=ne(z);e.texStorage2D(n.TEXTURE_2D,Et,Mt,vt.width,vt.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,O,ft,z)}else e.texImage2D(n.TEXTURE_2D,0,Mt,O,ft,z);m(y)&&p(Q),L.__version=rt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function gt(E,y,B){if(y.image.length!==6)return;let Q=Tt(E,y),_t=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let rt=i.get(_t);if(_t.version!==rt.__version||Q===!0){e.activeTexture(n.TEXTURE0+B);let L=Ue.getPrimaries(Ue.workingColorSpace),V=y.colorSpace===mr?null:Ue.getPrimaries(y.colorSpace),J=y.colorSpace===mr||L===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let st=y.isCompressedTexture||y.image[0].isCompressedTexture,z=y.image[0]&&y.image[0].isDataTexture,O=[];for(let ot=0;ot<6;ot++)!st&&!z?O[ot]=x(y.image[ot],!0,r.maxCubemapSize):O[ot]=z?y.image[ot].image:y.image[ot],O[ot]=$t(y,O[ot]);let ft=O[0],Mt=s.convert(y.format,y.colorSpace),pt=s.convert(y.type),Vt=S(y.internalFormat,Mt,pt,y.colorSpace),N=y.isVideoTexture!==!0,bt=rt.__version===void 0||Q===!0,W=_t.dataReady,Et=C(y,ft);mt(n.TEXTURE_CUBE_MAP,y);let vt;if(st){N&&bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Vt,ft.width,ft.height);for(let ot=0;ot<6;ot++){vt=O[ot].mipmaps;for(let Lt=0;Lt<vt.length;Lt++){let Qt=vt[Lt];y.format!==Yi?Mt!==null?N?W&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,0,0,Qt.width,Qt.height,Mt,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,Vt,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,0,0,Qt.width,Qt.height,Mt,pt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,Vt,Qt.width,Qt.height,0,Mt,pt,Qt.data)}}}else{if(vt=y.mipmaps,N&&bt){vt.length>0&&Et++;let ot=ne(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Vt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(z){N?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,O[ot].width,O[ot].height,Mt,pt,O[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Vt,O[ot].width,O[ot].height,0,Mt,pt,O[ot].data);for(let Lt=0;Lt<vt.length;Lt++){let Le=vt[Lt].image[ot].image;N?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,0,0,Le.width,Le.height,Mt,pt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,Vt,Le.width,Le.height,0,Mt,pt,Le.data)}}else{N?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Mt,pt,O[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Vt,Mt,pt,O[ot]);for(let Lt=0;Lt<vt.length;Lt++){let Qt=vt[Lt];N?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,0,0,Mt,pt,Qt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,Vt,Mt,pt,Qt.image[ot])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),rt.__version=_t.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Dt(E,y,B,Q,_t,rt){let L=s.convert(B.format,B.colorSpace),V=s.convert(B.type),J=S(B.internalFormat,L,V,B.colorSpace),st=i.get(y),z=i.get(B);if(z.__renderTarget=y,!st.__hasExternalTextures){let O=Math.max(1,y.width>>rt),ft=Math.max(1,y.height>>rt);_t===n.TEXTURE_3D||_t===n.TEXTURE_2D_ARRAY?e.texImage3D(_t,rt,J,O,ft,y.depth,0,L,V,null):e.texImage2D(_t,rt,J,O,ft,0,L,V,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),dt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,_t,z.__webglTexture,0,Ct(y)):(_t===n.TEXTURE_2D||_t>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,_t,z.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(E,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let Q=y.depthTexture,_t=Q&&Q.isDepthTexture?Q.type:null,rt=_(y.stencilBuffer,_t),L=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=Ct(y);dt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,V,rt,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,V,rt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,rt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,L,n.RENDERBUFFER,E)}else{let Q=y.textures;for(let _t=0;_t<Q.length;_t++){let rt=Q[_t],L=s.convert(rt.format,rt.colorSpace),V=s.convert(rt.type),J=S(rt.internalFormat,L,V,rt.colorSpace),st=Ct(y);B&&dt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,J,y.width,y.height):dt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,J,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),it(y.depthTexture,0);let _t=Q.__webglTexture,rt=Ct(y);if(y.depthTexture.format===ca)dt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_t,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_t,0);else if(y.depthTexture.format===La)dt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_t,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function ee(E){let y=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let _t=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",_t)};Q.addEventListener("dispose",_t),y.__depthDisposeCallback=_t}y.__boundDepthTexture=Q}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Q=E.texture.mipmaps;Q&&Q.length>0?Nt(y.__webglFramebuffer[0],E):Nt(y.__webglFramebuffer,E)}else if(B){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=n.createRenderbuffer(),kt(y.__webglDepthbuffer[Q],E,!1);else{let _t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,rt)}}else{let Q=E.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),kt(y.__webglDepthbuffer,E,!1);else{let _t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,rt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(E,y,B){let Q=i.get(E);y!==void 0&&Dt(Q.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ee(E)}function U(E){let y=E.texture,B=i.get(E),Q=i.get(y);E.addEventListener("dispose",R);let _t=E.textures,rt=E.isWebGLCubeRenderTarget===!0,L=_t.length>1;if(L||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=y.version,o.memory.textures++),rt){B.__webglFramebuffer=[];for(let V=0;V<6;V++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[V]=[];for(let J=0;J<y.mipmaps.length;J++)B.__webglFramebuffer[V][J]=n.createFramebuffer()}else B.__webglFramebuffer[V]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let V=0;V<y.mipmaps.length;V++)B.__webglFramebuffer[V]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(L)for(let V=0,J=_t.length;V<J;V++){let st=i.get(_t[V]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&dt(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let V=0;V<_t.length;V++){let J=_t[V];B.__webglColorRenderbuffer[V]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[V]);let st=s.convert(J.format,J.colorSpace),z=s.convert(J.type),O=S(J.internalFormat,st,z,J.colorSpace,E.isXRRenderTarget===!0),ft=Ct(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,O,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,B.__webglColorRenderbuffer[V])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),mt(n.TEXTURE_CUBE_MAP,y);for(let V=0;V<6;V++)if(y.mipmaps&&y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)Dt(B.__webglFramebuffer[V][J],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,J);else Dt(B.__webglFramebuffer[V],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(L){for(let V=0,J=_t.length;V<J;V++){let st=_t[V],z=i.get(st),O=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(O=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,z.__webglTexture),mt(O,st),Dt(B.__webglFramebuffer,E,st,n.COLOR_ATTACHMENT0+V,O,0),m(st)&&p(O)}e.unbindTexture()}else{let V=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(V=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(V,Q.__webglTexture),mt(V,y),y.mipmaps&&y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)Dt(B.__webglFramebuffer[J],E,y,n.COLOR_ATTACHMENT0,V,J);else Dt(B.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,V,0);m(y)&&p(V),e.unbindTexture()}E.depthBuffer&&ee(E)}function xt(E){let y=E.textures;for(let B=0,Q=y.length;B<Q;B++){let _t=y[B];if(m(_t)){let rt=v(E),L=i.get(_t).__webglTexture;e.bindTexture(rt,L),p(rt),e.unbindTexture()}}}let at=[],ut=[];function H(E){if(E.samples>0){if(dt(E)===!1){let y=E.textures,B=E.width,Q=E.height,_t=n.COLOR_BUFFER_BIT,rt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=i.get(E),V=y.length>1;if(V)for(let st=0;st<y.length;st++)e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,L.__webglMultisampledFramebuffer);let J=E.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let st=0;st<y.length;st++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(_t|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(_t|=n.STENCIL_BUFFER_BIT)),V){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,L.__webglColorRenderbuffer[st]);let z=i.get(y[st]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,z,0)}n.blitFramebuffer(0,0,B,Q,0,0,B,Q,_t,n.NEAREST),c===!0&&(at.length=0,ut.length=0,at.push(n.COLOR_ATTACHMENT0+st),E.depthBuffer&&E.resolveDepthBuffer===!1&&(at.push(rt),ut.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ut)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),V)for(let st=0;st<y.length;st++){e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,L.__webglColorRenderbuffer[st]);let z=i.get(y[st]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,z,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,L.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ct(E){return Math.min(r.maxSamples,E.samples)}function dt(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function yt(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function $t(E,y){let B=E.colorSpace,Q=E.format,_t=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==no&&B!==mr&&(Ue.getTransfer(B)===Xe?(Q!==Yi||_t!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function ne(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=G,this.setTexture2D=it,this.setTexture2DArray=$,this.setTexture3D=ht,this.setTextureCube=q,this.rebindTextures=ae,this.setupRenderTarget=U,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=dt}function J2(n,t){function e(i,r=mr){let s,o=Ue.getTransfer(r);if(i===Ri)return n.UNSIGNED_BYTE;if(i===eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Md)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_d)return n.BYTE;if(i===yd)return n.SHORT;if(i===Ia)return n.UNSIGNED_SHORT;if(i===tu)return n.INT;if(i===Is)return n.UNSIGNED_INT;if(i===pr)return n.FLOAT;if(i===Ps)return n.HALF_FLOAT;if(i===Sd)return n.ALPHA;if(i===bd)return n.RGB;if(i===Yi)return n.RGBA;if(i===ca)return n.DEPTH_COMPONENT;if(i===La)return n.DEPTH_STENCIL;if(i===iu)return n.RED;if(i===ru)return n.RED_INTEGER;if(i===Td)return n.RG;if(i===su)return n.RG_INTEGER;if(i===ou)return n.RGBA_INTEGER;if(i===Ql||i===tc||i===ec||i===nc)if(o===Xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ql)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ql)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ec)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===au||i===lu||i===cu||i===hu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===au)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uu||i===fu||i===du)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===uu||i===fu)return o===Xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===du)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pu||i===mu||i===gu||i===xu||i===_u||i===yu||i===vu||i===Mu||i===Su||i===bu||i===Tu||i===wu||i===Eu||i===Au)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===pu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_u)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Su)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eu)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Au)return o===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cu||i===Ru||i===Iu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Cu)return o===Xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ru)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Iu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pu||i===Lu||i===Du||i===Uu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Pu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Lu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var j2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K2=`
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

}`,Yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ll(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zn({vertexShader:j2,fragmentShader:K2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ln(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends $r{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Yd,p={},v=e.getContextAttributes(),S=null,_=null,C=[],A=[],R=new At,I=null,M=new qn;M.viewport=new We;let b=new qn;b.viewport=new We;let D=[M,b],G=new Hh,Z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let gt=C[et];return gt===void 0&&(gt=new ma,C[et]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(et){let gt=C[et];return gt===void 0&&(gt=new ma,C[et]=gt),gt.getGripSpace()},this.getHand=function(et){let gt=C[et];return gt===void 0&&(gt=new ma,C[et]=gt),gt.getHandSpace()};function it(et){let gt=A.indexOf(et.inputSource);if(gt===-1)return;let Dt=C[gt];Dt!==void 0&&(Dt.update(et.inputSource,et.frame,l||o),Dt.dispatchEvent({type:et.type,data:et.inputSource}))}function $(){r.removeEventListener("select",it),r.removeEventListener("selectstart",it),r.removeEventListener("selectend",it),r.removeEventListener("squeeze",it),r.removeEventListener("squeezestart",it),r.removeEventListener("squeezeend",it),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",ht);for(let et=0;et<C.length;et++){let gt=A[et];gt!==null&&(A[et]=null,C[et].disconnect(gt))}Z=null,K=null,m.reset();for(let et in p)delete p[et];t.setRenderTarget(S),d=null,f=null,u=null,r=null,_=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(et){if(r=et,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",it),r.addEventListener("selectstart",it),r.addEventListener("selectend",it),r.addEventListener("squeeze",it),r.addEventListener("squeezestart",it),r.addEventListener("squeezeend",it),r.addEventListener("end",$),r.addEventListener("inputsourceschange",ht),v.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,kt=null,Nt=null;v.depth&&(Nt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=v.stencil?La:ca,kt=v.stencil?Pa:Is);let ee={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ee),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Xi(f.textureWidth,f.textureHeight,{format:Yi,type:Ri,depthTexture:new ao(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Dt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,Dt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Xi(d.framebufferWidth,d.framebufferHeight,{format:Yi,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Kt.setContext(r),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ht(et){for(let gt=0;gt<et.removed.length;gt++){let Dt=et.removed[gt],kt=A.indexOf(Dt);kt>=0&&(A[kt]=null,C[kt].disconnect(Dt))}for(let gt=0;gt<et.added.length;gt++){let Dt=et.added[gt],kt=A.indexOf(Dt);if(kt===-1){for(let ee=0;ee<C.length;ee++)if(ee>=A.length){A.push(Dt),kt=ee;break}else if(A[ee]===null){A[ee]=Dt,kt=ee;break}if(kt===-1)break}let Nt=C[kt];Nt&&Nt.connect(Dt)}}let q=new P,St=new P;function nt(et,gt,Dt){q.setFromMatrixPosition(gt.matrixWorld),St.setFromMatrixPosition(Dt.matrixWorld);let kt=q.distanceTo(St),Nt=gt.projectionMatrix.elements,ee=Dt.projectionMatrix.elements,ae=Nt[14]/(Nt[10]-1),U=Nt[14]/(Nt[10]+1),xt=(Nt[9]+1)/Nt[5],at=(Nt[9]-1)/Nt[5],ut=(Nt[8]-1)/Nt[0],H=(ee[8]+1)/ee[0],Ct=ae*ut,dt=ae*H,yt=kt/(-ut+H),$t=yt*-ut;if(gt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX($t),et.translateZ(yt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Nt[10]===-1)et.projectionMatrix.copy(gt.projectionMatrix),et.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let ne=ae+yt,E=U+yt,y=Ct-$t,B=dt+(kt-$t),Q=xt*U/E*ne,_t=at*U/E*ne;et.projectionMatrix.makePerspective(y,B,Q,_t,ne,E),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function lt(et,gt){gt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(gt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(r===null)return;let gt=et.near,Dt=et.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Dt=m.depthFar)),G.near=b.near=M.near=gt,G.far=b.far=M.far=Dt,(Z!==G.near||K!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),Z=G.near,K=G.far),G.layers.mask=et.layers.mask|6,M.layers.mask=G.layers.mask&3,b.layers.mask=G.layers.mask&5;let kt=et.parent,Nt=G.cameras;lt(G,kt);for(let ee=0;ee<Nt.length;ee++)lt(Nt[ee],kt);Nt.length===2?nt(G,M,b):G.projectionMatrix.copy(M.projectionMatrix),mt(et,G,kt)};function mt(et,gt,Dt){Dt===null?et.matrix.copy(gt.matrixWorld):(et.matrix.copy(Dt.matrixWorld),et.matrix.invert(),et.matrix.multiply(gt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(gt.projectionMatrix),et.projectionMatrixInverse.copy(gt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ha*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(et){c=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(et){return p[et]};let Tt=null;function se(et,gt){if(h=gt.getViewerPose(l||o),g=gt,h!==null){let Dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let kt=!1;Dt.length!==G.cameras.length&&(G.cameras.length=0,kt=!0);for(let U=0;U<Dt.length;U++){let xt=Dt[U],at=null;if(d!==null)at=d.getViewport(xt);else{let H=u.getViewSubImage(f,xt);at=H.viewport,U===0&&(t.setRenderTargetTextures(_,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(_))}let ut=D[U];ut===void 0&&(ut=new qn,ut.layers.enable(U),ut.viewport=new We,D[U]=ut),ut.matrix.fromArray(xt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(xt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(at.x,at.y,at.width,at.height),U===0&&(G.matrix.copy(ut.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),kt===!0&&G.cameras.push(ut)}let Nt=r.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let U=u.getDepthInformation(Dt[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(Nt&&Nt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<Dt.length;U++){let xt=Dt[U].camera;if(xt){let at=p[xt];at||(at=new Ll,p[xt]=at);let ut=u.getCameraImage(xt);at.sourceTexture=ut}}}}for(let Dt=0;Dt<C.length;Dt++){let kt=A[Dt],Nt=C[Dt];kt!==null&&Nt!==void 0&&Nt.update(kt,gt,l||o)}Tt&&Tt(et,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}let Kt=new Km;Kt.setAnimationLoop(se),this.setAnimationLoop=function(et){Tt=et},this.dispose=function(){}}},go=new Bn,$2=new Re;function Q2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Id(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,_=v.envMapRotation;S&&(m.envMap.value=S,go.copy(_),go.x*=-1,go.y*=-1,go.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(go.y*=-1,go.z*=-1),m.envMapRotation.value.setFromMatrix4($2.makeRotationFromEuler(go)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function tM(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let _=S.program;i.uniformBlockBinding(v,_)}function l(v,S){let _=r[v.id];_===void 0&&(g(v),_=h(v),r[v.id]=_,v.addEventListener("dispose",m));let C=S.program;i.updateUBOMapping(v,C);let A=t.render.frame;s[v.id]!==A&&(f(v),s[v.id]=A)}function h(v){let S=u();v.__bindingPointIndex=S;let _=n.createBuffer(),C=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let S=r[v.id],_=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,R=_.length;A<R;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,b=I.length;M<b;M++){let D=I[M];if(d(D,A,M,C)===!0){let G=D.__offset,Z=Array.isArray(D.value)?D.value:[D.value],K=0;for(let it=0;it<Z.length;it++){let $=Z[it],ht=x($);typeof $=="number"||typeof $=="boolean"?(D.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,G+K,D.__data)):$.isMatrix3?(D.__data[0]=$.elements[0],D.__data[1]=$.elements[1],D.__data[2]=$.elements[2],D.__data[3]=0,D.__data[4]=$.elements[3],D.__data[5]=$.elements[4],D.__data[6]=$.elements[5],D.__data[7]=0,D.__data[8]=$.elements[6],D.__data[9]=$.elements[7],D.__data[10]=$.elements[8],D.__data[11]=0):($.toArray(D.__data,K),K+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,S,_,C){let A=v.value,R=S+"_"+_;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{let I=C[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return C[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(v){let S=v.uniforms,_=0,C=16;for(let R=0,I=S.length;R<I;R++){let M=Array.isArray(S[R])?S[R]:[S[R]];for(let b=0,D=M.length;b<D;b++){let G=M[b],Z=Array.isArray(G.value)?G.value:[G.value];for(let K=0,it=Z.length;K<it;K++){let $=Z[K],ht=x($),q=_%C,St=q%ht.boundary,nt=q+St;_+=St,nt!==0&&C-nt<ht.storage&&(_+=C-nt),G.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=ht.storage}}}let A=_%C;return A>0&&(_+=C-A),v.__size=_,v.__cache={},this}function x(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function m(v){let S=v.target;S.removeEventListener("dispose",m);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var zu=class{constructor(t={}){let{canvas:e=_m(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,C=!1;this._outputColorSpace=$e;let A=0,R=0,I=null,M=-1,b=null,D=new We,G=new We,Z=null,K=new me(0),it=0,$=e.width,ht=e.height,q=1,St=null,nt=null,lt=new We(0,0,$,ht),mt=new We(0,0,$,ht),Tt=!1,se=new _a,Kt=!1,et=!1,gt=new Re,Dt=new P,kt=new We,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ae(){return I===null?q:1}let U=i;function xt(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",W,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",vt,!1),U===null){let F="webgl2";if(U=xt(F,T),U===null)throw xt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let at,ut,H,Ct,dt,yt,$t,ne,E,y,B,Q,_t,rt,L,V,J,st,z,O,ft,Mt,pt,Vt;function N(){at=new _v(U),at.init(),Mt=new J2(U,at),ut=new uv(U,at,t,Mt),H=new Y2(U,at),ut.reversedDepthBuffer&&f&&H.buffers.depth.setReversed(!0),Ct=new Mv(U),dt=new U2,yt=new Z2(U,at,H,dt,ut,Mt,Ct),$t=new dv(_),ne=new xv(_),E=new Ax(U),pt=new cv(U,E),y=new yv(U,E,Ct,pt),B=new bv(U,y,E,Ct),z=new Sv(U,ut,yt),V=new fv(dt),Q=new D2(_,$t,ne,at,ut,pt,V),_t=new Q2(_,dt),rt=new F2,L=new G2(at),st=new lv(_,$t,ne,H,B,d,c),J=new X2(_,B,ut),Vt=new tM(U,Ct,ut,H),O=new hv(U,at,Ct),ft=new vv(U,at,Ct),Ct.programs=Q.programs,_.capabilities=ut,_.extensions=at,_.properties=dt,_.renderLists=rt,_.shadowMap=J,_.state=H,_.info=Ct}N();let bt=new Zd(_,U);this.xr=bt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=at.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=at.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize($,ht,!1))},this.getSize=function(T){return T.set($,ht)},this.setSize=function(T,F,X=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=T,ht=F,e.width=Math.floor(T*q),e.height=Math.floor(F*q),X===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set($*q,ht*q).floor()},this.setDrawingBufferSize=function(T,F,X){$=T,ht=F,q=X,e.width=Math.floor(T*X),e.height=Math.floor(F*X),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(lt)},this.setViewport=function(T,F,X,j){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,F,X,j),H.viewport(D.copy(lt).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(mt)},this.setScissor=function(T,F,X,j){T.isVector4?mt.set(T.x,T.y,T.z,T.w):mt.set(T,F,X,j),H.scissor(G.copy(mt).multiplyScalar(q).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(T){H.setScissorTest(Tt=T)},this.setOpaqueSort=function(T){St=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,X=!0){let j=0;if(T){let k=!1;if(I!==null){let Rt=I.texture.format;k=Rt===ou||Rt===su||Rt===ru}if(k){let Rt=I.texture.type,zt=Rt===Ri||Rt===Is||Rt===Ia||Rt===Pa||Rt===eu||Rt===nu,qt=st.getClearColor(),Wt=st.getClearAlpha(),fe=qt.r,pe=qt.g,re=qt.b;zt?(g[0]=fe,g[1]=pe,g[2]=re,g[3]=Wt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=fe,x[1]=pe,x[2]=re,x[3]=Wt,U.clearBufferiv(U.COLOR,0,x))}else j|=U.COLOR_BUFFER_BIT}F&&(j|=U.DEPTH_BUFFER_BIT),X&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),st.dispose(),rt.dispose(),L.dispose(),dt.dispose(),$t.dispose(),ne.dispose(),B.dispose(),pt.dispose(),Vt.dispose(),Q.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",zi),bt.removeEventListener("sessionend",Ic),Xr.stop()};function W(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=Ct.autoReset,F=J.enabled,X=J.autoUpdate,j=J.needsUpdate,k=J.type;N(),Ct.autoReset=T,J.enabled=F,J.autoUpdate=X,J.needsUpdate=j,J.type=k}function vt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){let F=T.target;F.removeEventListener("dispose",ot),Lt(F)}function Lt(T){Qt(T),dt.remove(T)}function Qt(T){let F=dt.get(T).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,j,k,Rt){F===null&&(F=Nt);let zt=k.isMesh&&k.matrixWorld.determinant()<0,qt=ze(T,F,X,j,k);H.setMaterial(j,zt);let Wt=X.index,fe=1;if(j.wireframe===!0){if(Wt=y.getWireframeAttribute(X),Wt===void 0)return;fe=2}let pe=X.drawRange,re=X.attributes.position,Ce=pe.start*fe,qe=(pe.start+pe.count)*fe;Rt!==null&&(Ce=Math.max(Ce,Rt.start*fe),qe=Math.min(qe,(Rt.start+Rt.count)*fe)),Wt!==null?(Ce=Math.max(Ce,0),qe=Math.min(qe,Wt.count)):re!=null&&(Ce=Math.max(Ce,0),qe=Math.min(qe,re.count));let vn=qe-Ce;if(vn<0||vn===1/0)return;pt.setup(k,j,qt,X,Wt);let nn,Je=O;if(Wt!==null&&(nn=E.get(Wt),Je=ft,Je.setIndex(nn)),k.isMesh)j.wireframe===!0?(H.setLineWidth(j.wireframeLinewidth*ae()),Je.setMode(U.LINES)):Je.setMode(U.TRIANGLES);else if(k.isLine){let le=j.linewidth;le===void 0&&(le=1),H.setLineWidth(le*ae()),k.isLineSegments?Je.setMode(U.LINES):k.isLineLoop?Je.setMode(U.LINE_LOOP):Je.setMode(U.LINE_STRIP)}else k.isPoints?Je.setMode(U.POINTS):k.isSprite&&Je.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)fa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))Je.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let le=k._multiDrawStarts,fn=k._multiDrawCounts,Fe=k._multiDrawCount,Si=Wt?E.get(Wt).bytesPerElement:1,ko=dt.get(j).currentProgram.getUniforms();for(let bi=0;bi<Fe;bi++)ko.setValue(U,"_gl_DrawID",bi),Je.render(le[bi]/Si,fn[bi])}else if(k.isInstancedMesh)Je.renderInstances(Ce,vn,k.count);else if(X.isInstancedBufferGeometry){let le=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,fn=Math.min(X.instanceCount,le);Je.renderInstances(Ce,vn,fn)}else Je.render(Ce,vn)};function Le(T,F,X){T.transparent===!0&&T.side===ti&&T.forceSinglePass===!1?(T.side=Yn,T.needsUpdate=!0,Zt(T,F,X),T.side=lr,T.needsUpdate=!0,Zt(T,F,X),T.side=ti):Zt(T,F,X)}this.compile=function(T,F,X=null){X===null&&(X=T),p=L.get(X),p.init(F),S.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==X&&T.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let j=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let Rt=k.material;if(Rt)if(Array.isArray(Rt))for(let zt=0;zt<Rt.length;zt++){let qt=Rt[zt];Le(qt,X,k),j.add(qt)}else Le(Rt,X,k),j.add(Rt)}),p=S.pop(),j},this.compileAsync=function(T,F,X=null){let j=this.compile(T,F,X);return new Promise(k=>{function Rt(){if(j.forEach(function(zt){dt.get(zt).currentProgram.isReady()&&j.delete(zt)}),j.size===0){k(T);return}setTimeout(Rt,10)}at.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ne=null;function nr(T){Ne&&Ne(T)}function zi(){Xr.stop()}function Ic(){Xr.start()}let Xr=new Km;Xr.setAnimationLoop(nr),typeof self<"u"&&Xr.setContext(self),this.setAnimationLoop=function(T){Ne=T,bt.setAnimationLoop(T),T===null?Xr.stop():Xr.start()},bt.addEventListener("sessionstart",zi),bt.addEventListener("sessionend",Ic),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(F),F=bt.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,I),p=L.get(T,S.length),p.init(F),S.push(p),gt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),se.setFromProjectionMatrix(gt,ar,F.reversedDepth),et=this.localClippingEnabled,Kt=V.init(this.clippingPlanes,et),m=rt.get(T,v.length),m.init(),v.push(m),bt.enabled===!0&&bt.isPresenting===!0){let Rt=_.xr.getDepthSensingMesh();Rt!==null&&rl(Rt,F,-1/0,_.sortObjects)}rl(T,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(St,nt),ee=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,ee&&st.addToRenderList(m,T),this.info.render.frame++,Kt===!0&&V.beginShadows();let X=p.state.shadowsArray;J.render(X,T,F),Kt===!0&&V.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,k=m.transmissive;if(p.setupLights(),F.isArrayCamera){let Rt=F.cameras;if(k.length>0)for(let zt=0,qt=Rt.length;zt<qt;zt++){let Wt=Rt[zt];tt(j,k,T,Wt)}ee&&st.render(T);for(let zt=0,qt=Rt.length;zt<qt;zt++){let Wt=Rt[zt];Pc(m,T,Wt,Wt.viewport)}}else k.length>0&&tt(j,k,T,F),ee&&st.render(T),Pc(m,T,F);I!==null&&R===0&&(yt.updateMultisampleRenderTarget(I),yt.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,F),pt.resetDefaultState(),M=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],Kt===!0&&V.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function rl(T,F,X,j){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||se.intersectsSprite(T)){j&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let zt=B.update(T),qt=T.material;qt.visible&&m.push(T,zt,qt,X,kt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||se.intersectsObject(T))){let zt=B.update(T),qt=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),kt.copy(zt.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(qt)){let Wt=zt.groups;for(let fe=0,pe=Wt.length;fe<pe;fe++){let re=Wt[fe],Ce=qt[re.materialIndex];Ce&&Ce.visible&&m.push(T,zt,Ce,X,kt.z,re)}}else qt.visible&&m.push(T,zt,qt,X,kt.z,null)}}let Rt=T.children;for(let zt=0,qt=Rt.length;zt<qt;zt++)rl(Rt[zt],F,X,j)}function Pc(T,F,X,j){let k=T.opaque,Rt=T.transmissive,zt=T.transparent;p.setupLightsView(X),Kt===!0&&V.setGlobalState(_.clippingPlanes,X),j&&H.viewport(D.copy(j)),k.length>0&&Pt(k,F,X),Rt.length>0&&Pt(Rt,F,X),zt.length>0&&Pt(zt,F,X),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function tt(T,F,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Xi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ps:Ri,minFilter:Rs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));let Rt=p.state.transmissionRenderTarget[j.id],zt=j.viewport||D;Rt.setSize(zt.z*_.transmissionResolutionScale,zt.w*_.transmissionResolutionScale);let qt=_.getRenderTarget(),Wt=_.getActiveCubeFace(),fe=_.getActiveMipmapLevel();_.setRenderTarget(Rt),_.getClearColor(K),it=_.getClearAlpha(),it<1&&_.setClearColor(16777215,.5),_.clear(),ee&&st.render(X);let pe=_.toneMapping;_.toneMapping=es;let re=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Kt===!0&&V.setGlobalState(_.clippingPlanes,j),Pt(T,X,j),yt.updateMultisampleRenderTarget(Rt),yt.updateRenderTargetMipmap(Rt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let qe=0,vn=F.length;qe<vn;qe++){let nn=F[qe],Je=nn.object,le=nn.geometry,fn=nn.material,Fe=nn.group;if(fn.side===ti&&Je.layers.test(j.layers)){let Si=fn.side;fn.side=Yn,fn.needsUpdate=!0,Xt(Je,X,j,le,fn,Fe),fn.side=Si,fn.needsUpdate=!0,Ce=!0}}Ce===!0&&(yt.updateMultisampleRenderTarget(Rt),yt.updateRenderTargetMipmap(Rt))}_.setRenderTarget(qt,Wt,fe),_.setClearColor(K,it),re!==void 0&&(j.viewport=re),_.toneMapping=pe}function Pt(T,F,X){let j=F.isScene===!0?F.overrideMaterial:null;for(let k=0,Rt=T.length;k<Rt;k++){let zt=T[k],qt=zt.object,Wt=zt.geometry,fe=zt.group,pe=zt.material;pe.allowOverride===!0&&j!==null&&(pe=j),qt.layers.test(X.layers)&&Xt(qt,F,X,Wt,pe,fe)}}function Xt(T,F,X,j,k,Rt){T.onBeforeRender(_,F,X,j,k,Rt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,F,X,j,T,Rt),k.transparent===!0&&k.side===ti&&k.forceSinglePass===!1?(k.side=Yn,k.needsUpdate=!0,_.renderBufferDirect(X,F,j,k,T,Rt),k.side=lr,k.needsUpdate=!0,_.renderBufferDirect(X,F,j,k,T,Rt),k.side=ti):_.renderBufferDirect(X,F,j,k,T,Rt),T.onAfterRender(_,F,X,j,k,Rt)}function Zt(T,F,X){F.isScene!==!0&&(F=Nt);let j=dt.get(T),k=p.state.lights,Rt=p.state.shadowsArray,zt=k.state.version,qt=Q.getParameters(T,k.state,Rt,F,X),Wt=Q.getProgramCacheKey(qt),fe=j.programs;j.environment=T.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(T.isMeshStandardMaterial?ne:$t).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,fe===void 0&&(T.addEventListener("dispose",ot),fe=new Map,j.programs=fe);let pe=fe.get(Wt);if(pe!==void 0){if(j.currentProgram===pe&&j.lightsStateVersion===zt)return ge(T,qt),pe}else qt.uniforms=Q.getUniforms(T),T.onBeforeCompile(qt,_),pe=Q.acquireProgram(qt,Wt),fe.set(Wt,pe),j.uniforms=qt.uniforms;let re=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(re.clippingPlanes=V.uniform),ge(T,qt),j.needsLights=De(T),j.lightsStateVersion=zt,j.needsLights&&(re.ambientLightColor.value=k.state.ambient,re.lightProbe.value=k.state.probe,re.directionalLights.value=k.state.directional,re.directionalLightShadows.value=k.state.directionalShadow,re.spotLights.value=k.state.spot,re.spotLightShadows.value=k.state.spotShadow,re.rectAreaLights.value=k.state.rectArea,re.ltc_1.value=k.state.rectAreaLTC1,re.ltc_2.value=k.state.rectAreaLTC2,re.pointLights.value=k.state.point,re.pointLightShadows.value=k.state.pointShadow,re.hemisphereLights.value=k.state.hemi,re.directionalShadowMap.value=k.state.directionalShadowMap,re.directionalShadowMatrix.value=k.state.directionalShadowMatrix,re.spotShadowMap.value=k.state.spotShadowMap,re.spotLightMatrix.value=k.state.spotLightMatrix,re.spotLightMap.value=k.state.spotLightMap,re.pointShadowMap.value=k.state.pointShadowMap,re.pointShadowMatrix.value=k.state.pointShadowMatrix),j.currentProgram=pe,j.uniformsList=null,pe}function oe(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Fa.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function ge(T,F){let X=dt.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function ze(T,F,X,j,k){F.isScene!==!0&&(F=Nt),yt.resetTextureUnits();let Rt=F.fog,zt=j.isMeshStandardMaterial?F.environment:null,qt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:no,Wt=(j.isMeshStandardMaterial?ne:$t).get(j.envMap||zt),fe=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pe=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),re=!!X.morphAttributes.position,Ce=!!X.morphAttributes.normal,qe=!!X.morphAttributes.color,vn=es;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(vn=_.toneMapping);let nn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Je=nn!==void 0?nn.length:0,le=dt.get(j),fn=p.state.lights;if(Kt===!0&&(et===!0||T!==b)){let si=T===b&&j.id===M;V.setState(j,T,si)}let Fe=!1;j.version===le.__version?(le.needsLights&&le.lightsStateVersion!==fn.state.version||le.outputColorSpace!==qt||k.isBatchedMesh&&le.batching===!1||!k.isBatchedMesh&&le.batching===!0||k.isBatchedMesh&&le.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&le.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&le.instancing===!1||!k.isInstancedMesh&&le.instancing===!0||k.isSkinnedMesh&&le.skinning===!1||!k.isSkinnedMesh&&le.skinning===!0||k.isInstancedMesh&&le.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&le.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&le.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&le.instancingMorph===!1&&k.morphTexture!==null||le.envMap!==Wt||j.fog===!0&&le.fog!==Rt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==V.numPlanes||le.numIntersection!==V.numIntersection)||le.vertexAlphas!==fe||le.vertexTangents!==pe||le.morphTargets!==re||le.morphNormals!==Ce||le.morphColors!==qe||le.toneMapping!==vn||le.morphTargetsCount!==Je)&&(Fe=!0):(Fe=!0,le.__version=j.version);let Si=le.currentProgram;Fe===!0&&(Si=Zt(j,F,k));let ko=!1,bi=!1,sl=!1,dn=Si.getUniforms(),Vi=le.uniforms;if(H.useProgram(Si.program)&&(ko=!0,bi=!0,sl=!0),j.id!==M&&(M=j.id,bi=!0),ko||b!==T){H.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),dn.setValue(U,"projectionMatrix",T.projectionMatrix),dn.setValue(U,"viewMatrix",T.matrixWorldInverse);let gi=dn.map.cameraPosition;gi!==void 0&&gi.setValue(U,Dt.setFromMatrixPosition(T.matrixWorld)),ut.logarithmicDepthBuffer&&dn.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&dn.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,bi=!0,sl=!0)}if(k.isSkinnedMesh){dn.setOptional(U,k,"bindMatrix"),dn.setOptional(U,k,"bindMatrixInverse");let si=k.skeleton;si&&(si.boneTexture===null&&si.computeBoneTexture(),dn.setValue(U,"boneTexture",si.boneTexture,yt))}k.isBatchedMesh&&(dn.setOptional(U,k,"batchingTexture"),dn.setValue(U,"batchingTexture",k._matricesTexture,yt),dn.setOptional(U,k,"batchingIdTexture"),dn.setValue(U,"batchingIdTexture",k._indirectTexture,yt),dn.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&dn.setValue(U,"batchingColorTexture",k._colorsTexture,yt));let Gi=X.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&z.update(k,X,Si),(bi||le.receiveShadow!==k.receiveShadow)&&(le.receiveShadow=k.receiveShadow,dn.setValue(U,"receiveShadow",k.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Vi.envMap.value=Wt,Vi.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(Vi.envMapIntensity.value=F.environmentIntensity),bi&&(dn.setValue(U,"toneMappingExposure",_.toneMappingExposure),le.needsLights&&Ft(Vi,sl),Rt&&j.fog===!0&&_t.refreshFogUniforms(Vi,Rt),_t.refreshMaterialUniforms(Vi,j,q,ht,p.state.transmissionRenderTarget[T.id]),Fa.upload(U,oe(le),Vi,yt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Fa.upload(U,oe(le),Vi,yt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&dn.setValue(U,"center",k.center),dn.setValue(U,"modelViewMatrix",k.modelViewMatrix),dn.setValue(U,"normalMatrix",k.normalMatrix),dn.setValue(U,"modelMatrix",k.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let si=j.uniformsGroups;for(let gi=0,bf=si.length;gi<bf;gi++){let Ys=si[gi];Vt.update(Ys,Si),Vt.bind(Ys,Si)}}return Si}function Ft(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function De(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,F,X){let j=dt.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),dt.get(T.texture).__webglTexture=F,dt.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:X,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let X=dt.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let Ze=U.createFramebuffer();this.setRenderTarget=function(T,F=0,X=0){I=T,A=F,R=X;let j=!0,k=null,Rt=!1,zt=!1;if(T){let Wt=dt.get(T);if(Wt.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Wt.__webglFramebuffer===void 0)yt.setupRenderTarget(T);else if(Wt.__hasExternalTextures)yt.rebindTextures(T,dt.get(T.texture).__webglTexture,dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let re=T.depthTexture;if(Wt.__boundDepthTexture!==re){if(re!==null&&dt.has(re)&&(T.width!==re.image.width||T.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(T)}}let fe=T.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(zt=!0);let pe=dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(pe[F])?k=pe[F][X]:k=pe[F],Rt=!0):T.samples>0&&yt.useMultisampledRTT(T)===!1?k=dt.get(T).__webglMultisampledFramebuffer:Array.isArray(pe)?k=pe[X]:k=pe,D.copy(T.viewport),G.copy(T.scissor),Z=T.scissorTest}else D.copy(lt).multiplyScalar(q).floor(),G.copy(mt).multiplyScalar(q).floor(),Z=Tt;if(X!==0&&(k=Ze),H.bindFramebuffer(U.FRAMEBUFFER,k)&&j&&H.drawBuffers(T,k),H.viewport(D),H.scissor(G),H.setScissorTest(Z),Rt){let Wt=dt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Wt.__webglTexture,X)}else if(zt){let Wt=F;for(let fe=0;fe<T.textures.length;fe++){let pe=dt.get(T.textures[fe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+fe,pe.__webglTexture,X,Wt)}}else if(T!==null&&X!==0){let Wt=dt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wt.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(T,F,X,j,k,Rt,zt,qt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Wt=Wt[zt]),Wt){H.bindFramebuffer(U.FRAMEBUFFER,Wt);try{let fe=T.textures[qt],pe=fe.format,re=fe.type;if(!ut.textureFormatReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-j&&X>=0&&X<=T.height-k&&(T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+qt),U.readPixels(F,X,j,k,Mt.convert(pe),Mt.convert(re),Rt))}finally{let fe=I!==null?dt.get(I).__webglFramebuffer:null;H.bindFramebuffer(U.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,j,k,Rt,zt,qt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Wt=Wt[zt]),Wt)if(F>=0&&F<=T.width-j&&X>=0&&X<=T.height-k){H.bindFramebuffer(U.FRAMEBUFFER,Wt);let fe=T.textures[qt],pe=fe.format,re=fe.type;if(!ut.textureFormatReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.bufferData(U.PIXEL_PACK_BUFFER,Rt.byteLength,U.STREAM_READ),T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+qt),U.readPixels(F,X,j,k,Mt.convert(pe),Mt.convert(re),0);let qe=I!==null?dt.get(I).__webglFramebuffer:null;H.bindFramebuffer(U.FRAMEBUFFER,qe);let vn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ym(U,vn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Rt),U.deleteBuffer(Ce),U.deleteSync(vn),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,X=0){let j=Math.pow(2,-X),k=Math.floor(T.image.width*j),Rt=Math.floor(T.image.height*j),zt=F!==null?F.x:0,qt=F!==null?F.y:0;yt.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,zt,qt,k,Rt),H.unbindTexture()};let Ae=U.createFramebuffer(),ki=U.createFramebuffer();this.copyTextureToTexture=function(T,F,X=null,j=null,k=0,Rt=null){Rt===null&&(k!==0?(fa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=k,k=0):Rt=0);let zt,qt,Wt,fe,pe,re,Ce,qe,vn,nn=T.isCompressedTexture?T.mipmaps[Rt]:T.image;if(X!==null)zt=X.max.x-X.min.x,qt=X.max.y-X.min.y,Wt=X.isBox3?X.max.z-X.min.z:1,fe=X.min.x,pe=X.min.y,re=X.isBox3?X.min.z:0;else{let Gi=Math.pow(2,-k);zt=Math.floor(nn.width*Gi),qt=Math.floor(nn.height*Gi),T.isDataArrayTexture?Wt=nn.depth:T.isData3DTexture?Wt=Math.floor(nn.depth*Gi):Wt=1,fe=0,pe=0,re=0}j!==null?(Ce=j.x,qe=j.y,vn=j.z):(Ce=0,qe=0,vn=0);let Je=Mt.convert(F.format),le=Mt.convert(F.type),fn;F.isData3DTexture?(yt.setTexture3D(F,0),fn=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(yt.setTexture2DArray(F,0),fn=U.TEXTURE_2D_ARRAY):(yt.setTexture2D(F,0),fn=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Fe=U.getParameter(U.UNPACK_ROW_LENGTH),Si=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ko=U.getParameter(U.UNPACK_SKIP_PIXELS),bi=U.getParameter(U.UNPACK_SKIP_ROWS),sl=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,nn.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,nn.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,fe),U.pixelStorei(U.UNPACK_SKIP_ROWS,pe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,re);let dn=T.isDataArrayTexture||T.isData3DTexture,Vi=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Gi=dt.get(T),si=dt.get(F),gi=dt.get(Gi.__renderTarget),bf=dt.get(si.__renderTarget);H.bindFramebuffer(U.READ_FRAMEBUFFER,gi.__webglFramebuffer),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,bf.__webglFramebuffer);for(let Ys=0;Ys<Wt;Ys++)dn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(T).__webglTexture,k,re+Ys),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(F).__webglTexture,Rt,vn+Ys)),U.blitFramebuffer(fe,pe,zt,qt,Ce,qe,zt,qt,U.DEPTH_BUFFER_BIT,U.NEAREST);H.bindFramebuffer(U.READ_FRAMEBUFFER,null),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||dt.has(T)){let Gi=dt.get(T),si=dt.get(F);H.bindFramebuffer(U.READ_FRAMEBUFFER,Ae),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,ki);for(let gi=0;gi<Wt;gi++)dn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gi.__webglTexture,k,re+gi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gi.__webglTexture,k),Vi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,si.__webglTexture,Rt,vn+gi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,si.__webglTexture,Rt),k!==0?U.blitFramebuffer(fe,pe,zt,qt,Ce,qe,zt,qt,U.COLOR_BUFFER_BIT,U.NEAREST):Vi?U.copyTexSubImage3D(fn,Rt,Ce,qe,vn+gi,fe,pe,zt,qt):U.copyTexSubImage2D(fn,Rt,Ce,qe,fe,pe,zt,qt);H.bindFramebuffer(U.READ_FRAMEBUFFER,null),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Vi?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(fn,Rt,Ce,qe,vn,zt,qt,Wt,Je,le,nn.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(fn,Rt,Ce,qe,vn,zt,qt,Wt,Je,nn.data):U.texSubImage3D(fn,Rt,Ce,qe,vn,zt,qt,Wt,Je,le,nn):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Rt,Ce,qe,zt,qt,Je,le,nn.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Rt,Ce,qe,nn.width,nn.height,Je,nn.data):U.texSubImage2D(U.TEXTURE_2D,Rt,Ce,qe,zt,qt,Je,le,nn);U.pixelStorei(U.UNPACK_ROW_LENGTH,Fe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Si),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ko),U.pixelStorei(U.UNPACK_SKIP_ROWS,bi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,sl),Rt===0&&F.generateMipmaps&&U.generateMipmap(fn),H.unbindTexture()},this.initRenderTarget=function(T){dt.get(T).__webglFramebuffer===void 0&&yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?yt.setTextureCube(T,0):T.isData3DTexture?yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?yt.setTexture2DArray(T,0):yt.setTexture2D(T,0),H.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,H.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};function n1({group:n,mesh:t,box:e,disc:i,local:r,bake:s,ring:o,line:a,add:c,cushion:l,tex:h}){let u=new ur,f=n(u),d=n(u),g=Math.PI*2,x=[-1,1],m=1316377,p=3422010,v=7566713,S=13156273,_=11895111,C=new ai(16769993,2.7,3.1),A=new ai(10084351,1.75,3.2),R=new ai(16732710,0,3);C.position.set(-.62,.41,.005),A.position.set(.81,.31,-.44),R.position.set(0,.18,-1.26),u.add(C,A,R,new Cs(13548452,7370626,.87));function I(nt,lt,mt,Tt){o(0,0,mt,nt,lt,Tt,0)}function M(nt,lt,mt,Tt,se,Kt){let et=new Ts(nt,lt,7,32,se-Tt);c(et,Kt,0,0,mt,1,1,1,0,0,Tt)}let b=new ln({color:2565154,map:h.lining,roughness:.78});t(f,new bs(.828,4,64),b,0,0,-1.615);for(let[nt,lt,mt,Tt]of[[.826,.036,-1.597,m],[.872,.057,-1.55,v],[.905,.028,-1.472,p],[.94,.015,-1.41,S],[1.048,.047,-1.39,m],[1.176,.061,-1.39,v],[1.287,.043,-1.32,m],[.361,.014,-1.679,p],[.344,.005,-1.663,v]])I(nt,lt,mt,Tt);for(let nt=0;nt<40;nt++){let lt=g*nt/40;r(0,0,0,0,()=>{c(l,nt%5===1?5590597:4736322,0,1.509,-1.385,.226,.622,.182),e(m,0,1.207,-1.295,.176,.084,.036),e(nt%2?p:v,0,1.078,-1.38,.149,.115,.143),e(m,0,1.078,-1.304,.112,.09,.008);for(let mt=-2;mt<3;mt++)e(v,.019*mt,1.078,-1.295,.009,.083,.014);if(i(m,0,.872,-1.488,.025,.033,Math.PI/2),i(S,0,.872,-1.471,.014,.013,Math.PI/2),e(p,0,.872,-1.463,.019,.004,.002,0,0,nt*1.53),!(nt%5)){e(p,0,.589,-1.657,.031,.47,.042),e(v,.012,.589,-1.633,.005,.466,.011),e(m,0,.759,-1.619,.059,.13,.049),e(_,0,.746,-1.592,.057,.008,.011);for(let mt of x)i(v,0,.746+mt*.033,-1.588,.007,.014,Math.PI/2)}},0,lt)}for(let nt of x){for(let lt=0;lt<4;lt++)M(1.244+lt*.032,.013,-1.225,nt<0?1.87:.069,nt<0?3.104:1.27,[7820088,m,v,p][lt]);for(let lt=0;lt<7;lt++)e(m,nt*(1.074+lt*.04),.22,-1.143,.028,.746,.271),e(lt%3?p:v,nt*(1.074+lt*.04),.23,-.999,.022,.688,.021);for(let lt=0;lt<4;lt++){let mt=new Qr([[.59,.754,-1.264],[.804,.623,-1.133],[.912,.419,-1.077],[1.04,.261,-.996],[1.068,-.204,-.957],[.895,-.502,-.864]].map(([Tt,se,Kt])=>new P(nt*(Tt+lt*.031),se,Kt+lt*.014)));c(new ws(mt,34,.013,8,!1),[7819579,2434601,v,3548968][lt],0,0,0)}for(let lt=0;lt<4;lt++){let mt=.242-lt*.129;e(p,nt*1.102,mt,-.867,.173,.031,.05);for(let Tt of x)i(v,nt*(1.102+Tt*.061),mt,-.84,.011,.016,Math.PI/2)}for(let lt=0;lt<5;lt++){let mt=.951+lt*.064;e(m,nt*mt,-.404,-.861,.058,.247,.082);for(let Tt=0;Tt<6;Tt++)e(Tt===2?_:v,nt*mt,-.313-Tt*.034,-.815,.049,.016,.021)}a(m,[nt*.264,-.57,-.84],[nt*.898,-.526,-.871],.103),a(v,[nt*.264,-.57,-.748],[nt*.898,-.526,-.779],.018),a(m,[nt*.882,-.47,-.912],[nt*.926,.567,-1.18],.055),e(3749170,nt*.574,-.491,-.883,.407,.137,.084);for(let lt=0;lt<15;lt++)e(lt%2?v:m,nt*(.409+lt*.024),-.49,-.831,.013,.119,.024)}s(f);for(let nt=0;nt<144;nt++)r(0,0,0,0,()=>{e(nt%12?v:16439434,0,.982,-1.414,nt%12?.008:.019,nt%6?.028:.058,.016,0,0,0,nt%6===0)},0,nt*g/144);s(d);let D=[],G=[],Z=[],K=[];function it(nt,lt,mt,Tt,se,Kt,et,gt){let Dt=document.createElement("canvas");Dt.width=et,Dt.height=gt;let kt=new Qn(Dt);kt.colorSpace=$e,kt.anisotropy=4;let Nt=t(nt,new Mn(se,Kt),new Ye({map:kt}),lt,mt,Tt);return{c:Dt.getContext("2d"),map:kt,face:Nt}}function $(nt,lt){if(nt.title===lt)return;nt.title=lt;let{c:mt,map:Tt}=nt.surface;mt.fillStyle="#12181a",mt.fillRect(0,0,320,120),mt.font="bold 67px sans-serif",mt.fillStyle=nt.color,mt.textAlign="center",mt.fillText(lt,160,84,308),Tt.needsUpdate=!0}for(let nt of x){let lt=n(u,.746*nt,-.078,-1.094);lt.rotation.y=-nt*.42,K.push(lt),c(l,m,0,.017,-.056,.408,.931,.176),c(l,v,0,.022,.013,.386,.872,.046),e(p,0,.022,.032,.37,.842,.029);for(let mt of x)for(let Tt of x)i(m,mt*.164,Tt*.396+.024,.054,.012,.017,Math.PI/2),e(v,mt*.164,Tt*.396+.024,.064,.016,.004,.003,0,0,mt*.563);e(m,0,.18,.06,.319,.313,.055),e(8813935,0,.18,.089,.293,.284,.013),e(m,0,.18,.097,.279,.274,.019),D.push(it(lt,0,.18,.109,.253,.248,384,384));for(let mt=0;mt<11;mt++)e(m,(mt-5)*.026,.371,.051,.023,.052,.031),e(mt===3||mt===4?16760164:mt%4?11070207:p,(mt-5)*.026,.371,.067,.017,.033,.007,0,0,0,mt%4!==0);for(let mt=0;mt<10;mt++){let Tt=(mt-4.5)*.028;e(m,Tt,-.012,.076,.027,.044,.031);let se=t(lt,new On(.019,.032,.009),new Ye,Tt,-.012,.096);Z.push(se)}for(let mt of[0,1]){let Tt=-.123-.156*mt;e(m,0,Tt,.064,.298,.146,.059);let se=n(lt,0,Tt,.092),Kt=mt?"#b2e6ec":"#ffd698";G.push({key:se,color:Kt,t:0,surface:it(se,0,0,.036,.21,.078,320,120)});for(let et of x)i(v,et*.127,Tt,.098,.007,.014,Math.PI/2)}s(lt);for(let mt of G.slice(-2))c(l,7828324,0,0,.014,.239,.116,.039),e(m,0,0,.031,.224,.102,.007),s(mt.key)}let ht=new fr;function q(nt,lt,mt){return ht.setFromCamera({x:lt,y:mt},nt),G.findIndex(Tt=>ht.intersectObject(Tt.surface.face,!1).length)}function St({dt:nt,time:lt,pan:mt,tilt:Tt,trigger:se,heat:Kt,locked:et,hits:gt,kick:Dt,mark:kt,burst:Nt,assist:ee,zoom:ae,align:U,power:xt,bank:at}){d.rotation.z=mt,R.intensity=Dt*Dt*2.62+(et?.41+.33*Math.sin(lt*13):0),C.intensity=[1.34,2.7,4.67][xt];for(let H=0;H<Z.length;H++){let Ct=H>=10,dt=H%10,yt=Ct?Kt*10>dt:se&&Dt*10>dt;Z[H].material.color.setHex(et?16725266:yt?Ct?16754259:10352383:2700343)}let ut=[Nt?"\u4E09\u8FDE\u53D1":"\u8FDE\u53D1",ee?"\u8F85\u52A9":"\u624B\u52A8",ae?"\u8FD8\u539F":"\u653E\u5927",U?"\u5F52\u4F4D\u4E2D":"\u56DE\u4E2D"];return G.forEach((H,Ct)=>{$(H,ut[Ct]),H.t=Math.max(0,H.t-nt),H.key.position.z=.092-.024*Math.min(1,H.t*18)}),D.forEach(({c:H,map:Ct},dt)=>{let yt=dt?"#f8bf73":"#90ebeb",$t=192;H.fillStyle="#051317",H.fillRect(0,0,384,384),H.fillStyle=yt,H.textAlign="left",H.font="bold 35px monospace",H.fillText(dt?"THERMAL":"AZ / EL",19,45),H.textAlign="right",H.fillText(dt?et?"HOLD":kt?"HIT":"RDY":at>0?"UP":"DN",364,45),H.strokeStyle=yt,H.lineWidth=3;for(let E=-13;E<=13;E++){let y=E*.103;H.beginPath(),H.moveTo($t+Math.sin(y)*122,226-Math.cos(y)*122),H.lineTo($t+Math.sin(y)*(E%3?130:143),226-Math.cos(y)*(E%3?130:143)),H.stroke()}let ne=dt?Kt*2.68-1.34:Math.atan2(Math.sin(mt),Math.cos(mt))*.425;H.lineWidth=8,H.strokeStyle=dt&&Kt>.7?"#fa583b":yt,H.beginPath(),H.moveTo($t,226),H.lineTo($t+Math.sin(ne)*116,226-Math.cos(ne)*116),H.stroke(),H.textAlign="center",H.font="bold 48px monospace",H.fillText(dt?Math.round(Kt*100)+" %":Math.round(180*Math.atan2(Math.sin(mt),Math.cos(mt))/Math.PI)+"\xB0",$t,288),H.font="bold 33px monospace",H.fillText(dt?"HITS   "+String(gt).padStart(3,"0"):"EL   "+Math.round(Tt*180/Math.PI)+"\xB0",$t,357),H.fillStyle="#080a122e";for(let E=0;E<384;E+=5)H.fillRect(0,E,384,2);Ct.needsUpdate=!0}),ut}return{scene:u,banks:K,buttons:G,pick:q,update:St}}var Zi=[["fans","\u5FAA\u73AF\u98CE\u673A",["\u4F4E\u901F","\u6807\u51C6","\u5F3A\u51B7"],"\u8C03\u6574\u4E09\u5904\u98CE\u673A\u548C\u5EA7\u8231\u6563\u70ED\u901F\u5EA6"],["foot","\u73AF\u5ECA\u5F15\u5BFC",["\u5173\u95ED","\u6D41\u52A8","\u5E38\u4EAE"],"\u67E5\u770B\u8D70\u5ECA\u5730\u677F\u4E24\u4FA7\u7684\u5F15\u5BFC\u706F"],["doors","\u611F\u5E94\u8231\u95E8",["\u81EA\u52A8","\u5168\u5F00"],"\u7EDF\u4E00\u63A7\u5236 16 \u6247\u5185\u8231\u95E8\u5E76\u6E05\u9664\u5355\u95E8\u5E38\u5F00"],["alarm","\u8B66\u62A5\u6F14\u7EC3",["\u89E3\u9664","\u6F14\u7EC3\u4E2D"],"\u5207\u6362\u7EA2\u8272\u8231\u706F\u4E0E\u95F4\u6B47\u63D0\u793A\u97F3"],["cart","\u673A\u52A1\u8F66",["\u5DE1\u903B","\u8DDF\u968F","\u5F85\u547D"],"\u53EC\u56DE K-07\uFF0C\u6216\u8BA9\u5B83\u505C\u7559\u3001\u7EE7\u7EED\u5DE1\u903B"],["holo","\u5168\u606F\u68CB\u684C",["\u5173\u95ED","\u6295\u5F71\u4E2D"],"\u5728\u4E3B\u4F11\u606F\u8231\u6295\u5C04\u65CB\u8F6C\u7684\u8239\u4F53\u6A21\u578B"],["radio","\u8231\u5185\u7535\u53F0",["\u9759\u9ED8","\u661F\u6E2F","\u6DF1\u7A7A"],"\u5207\u6362\u4E24\u5957\u5408\u6210\u97F3\u4E50\u9891\u9053"],["light","\u8231\u5185\u7167\u660E",["\u591C\u822A","\u6807\u51C6","\u68C0\u4FEE"],"\u4E0E\u9A7E\u9A76\u53F0 01 \u53F7\u65CB\u94AE\u8054\u52A8"],["dish","\u5929\u7EBF\u4F3A\u670D",["\u5F52\u4F4D","\u626B\u63CF"],"\u8F6C\u52A8\u8239\u4F53\u4E0A\u65B9\u7684\u5706\u789F\u5929\u7EBF"],["beacons","\u822A\u884C\u706F",["\u5173\u95ED","\u5F00\u542F"],"\u5207\u6362\u5916\u58F3\u4E24\u8237\u7684\u8109\u51B2\u706F"],["lockers","\u8D27\u7BB1\u9501\u6263",["\u95ED\u5408","\u5168\u5F00","\u90E8\u5206\u5F00\u542F"],"\u8054\u52A8\u4E00\u3001\u4E8C\u3001\u4E09\u53F7\u8D27\u8231\u7684\u5DE5\u5177\u7BB1\u76D6"],["gear","\u8D77\u843D\u67B6",["\u6536\u8D77","\u653E\u4E0B"],"\u5728\u8239\u4F53\u5C55\u793A\u65F6\u6536\u653E\uFF0C\u8D77\u98DE\u65F6\u81EA\u52A8\u6536\u8D77"]];function i1({$:n,state:t,change:e,command:i}){let r=n("circuits"),s=[],o=n("waveform"),a=o.getContext("2d"),c=n("telemetry"),l=n("systemNote"),h=0,u=-1,f=-1,d=-1;for(let[_,[C,A,R,I]]of Zi.entries()){let M=document.createElement("button");M.type="button",M.dataset.key=C,M.innerHTML="<i></i><strong>"+A+"</strong><span></span>",M.title=I;let b=()=>{u<0&&(l.textContent=I,h=performance.now()+3500)};M.onmouseenter=b,M.onfocus=b,M.onclick=()=>{e(C,(t[C]+1)%(C==="lockers"?2:R.length)),g(),x(A+"\u3000/\u3000"+R[t[C]])},r.append(M),s.push(M)}function g(){Zi.forEach(([_,C,A],R)=>{let I=s[R],M=t[_];I.dataset.lit=M?"on":"off",I.lastElementChild.textContent=A[M],I.setAttribute("aria-label",C+" "+A[M])})}function x(_){c.textContent=_,h=performance.now()+3200}function m(_,C){let A=o.width,R=o.height;a.fillStyle="#051615",a.fillRect(0,0,A,R),a.strokeStyle="#173933",a.lineWidth=1,a.beginPath();for(let I=0;I<A;I+=21)a.moveTo(I,0),a.lineTo(I,R);for(let I=0;I<R;I+=21)a.moveTo(0,I),a.lineTo(A,I);a.stroke(),a.beginPath();for(let I=0;I<A;I++){let M=I*.023-_*3.941,b=R*.5+(Math.sin(M)*.32+Math.sin(M*2.489)*.167+Math.sin(M*6.72)*.103)*C;a.lineTo(I,b)}a.strokeStyle=t.alarm?"#ff9d71":"#8affca",a.lineWidth=2.5,a.shadowColor=a.strokeStyle,a.shadowBlur=7,a.stroke(),a.shadowBlur=0}function p(){u=0,f=-1,i("test")}function v(_,C){if(u>=0){u+=_;let R=Math.floor(u*3.6);if(f!==R)if(f>=0&&s[f].classList.remove("probe"),f=R,R>=Zi.length)u=-1,f=-1,x("\u5DE1\u68C0\u5B8C\u6210\u3000/\u300012 \u8DEF\u54CD\u5E94"),l.textContent="\u8231\u95E8\u5E38\u5F00 "+C.pinned+"\u3000\xB7\u3000\u8D27\u7BB1\u5F00\u542F "+C.cases+"\u3000\xB7\u3000\u673A\u52A1\u8F66 "+C.location,i("done");else{let[I,M,b]=Zi[R];s[R].classList.add("probe"),i("read"),c.textContent="\u5DE1\u68C0 "+String(R+1).padStart(2,"0")+"\u3000"+M+"\u3000"+b[t[I]],l.textContent=Zi[R][3]}}if(C.now-d<.072&&d>0)return;d=C.now;let A=17+t.fans*6+t.dish*5+t.foot*2+t.alarm*4+t.light*3+t.holo*6+t.radio*2+t.beacons*2+C.doorMotion*1.2+C.thrust*.22+1.43*Math.sin(C.now*2.2);m(C.now,A),n("busLoad").textContent=Math.round(A)+"%",n("airSpeed").textContent=Math.round([341,944,2738][t.fans]+Math.sin(C.now*2.98)*9),u<0&&performance.now()>=h&&(c.textContent="K-07\u3000"+Zi[4][2][t.cart]+"\u3000/\u3000"+C.location,l.textContent="\u5185\u8231\u95E8 "+C.open+"/16\u3000\xB7\u3000\u8D27\u7BB1 "+C.cases+"/3\u3000\xB7\u3000\u5929\u7EBF "+Math.round(C.angle*57.296)+"\xB0")}n("selfCheck").onclick=p,n("shortJump").onclick=()=>i("jump");function S(_){g(),h=0,d=-1,s[11].disabled=_!=="model",n("shortJump").disabled=_!=="fly",n("shortJump").title=_==="fly"?"\u542F\u52A8\u4E0B\u4E00\u6BB5\u77ED\u7A0B\u8DC3\u8FC1":"\u5165\u5EA7\u9A7E\u9A76\u540E\u53EF\u7528",n("consoleSector").textContent=_==="model"?"\u6CCA\u4F4D":_==="hold"?"\u7532\u677F":"\u98DE\u884C\u6682\u505C"}return{active:S,update:g,log:x,refresh:v,get testing(){return u>=0}}}function r1(n){let t=n.createGain();t.gain.value=0,t.connect(n.destination);let e=n.createBuffer(1,n.sampleRate*3,n.sampleRate),i=e.getChannelData(0);for(let g=0;g<i.length;g++)i[g]=Math.random()*2-1;let r=n.createBufferSource(),s=n.createBiquadFilter(),o=n.createGain();r.buffer=e,r.loop=!0,r.connect(s).connect(o).connect(t),r.start(),s.type="lowpass",s.Q.value=2.6;let a=[46.3,47.03,132.68,219.27].map((g,x)=>{let m=n.createOscillator(),p=n.createGain();return m.type=x===1?"triangle":"sine",m.frequency.value=g,p.gain.value=.0078/(x+1),m.connect(p).connect(t),m.start(),{o:m,gain:p,v:g}}),c=0,l=0,h=0,u=null;function f(g,x,m){let p=n.createOscillator(),v=n.createGain(),S=n.currentTime;p.frequency.value=g,p.type="sine",v.gain.value=1e-5,v.gain.exponentialRampToValueAtTime(m,S+.06),v.gain.exponentialRampToValueAtTime(1e-5,S+x),p.connect(v).connect(t),p.start(),p.stop(S+x)}function d(g,x,m,p,v){let S=n.currentTime,_=[x,m,p,g.fans,v].join("/");if(u!==_&&(u=_,t.gain.setTargetAtTime(x?1:0,S,x?.2:.024),s.frequency.setTargetAtTime(v?1530:240+g.fans*136,S,.32),o.gain.setTargetAtTime(v?.172:(.016+.013*g.fans)*(m?1.9:1),S,.18),a.forEach(({o:C,gain:A,v:R},I)=>{C.frequency.setTargetAtTime(R*(v?1.87:I===2?.57+.42*g.fans:1),S,.31),A.gain.setTargetAtTime(I===3?p?.005:1e-5:.015/(I+1)*(m?1.94:1),S,.12)})),!!x){if(g.radio&&S>=c){let C=g.radio===1?[0,7,12,15,10,7,3,12,5,12,15,19,17,15,12,7]:[0,12,10,5,7,3,10,12,-2,5,12,14,5,12,10,7],A=g.radio===1?164.81:130.81;l%4===0&&f(A*.5*Math.pow(2,C[l%16]/12),2.1,.021),f(A*Math.pow(2,C[l%16]/12),1.54,.012),l++,c=S+(g.radio===1?.303:.549)}g.alarm&&S>=h&&(f(554,.36,.029),f(830,.32,.011),h=S+1.566)}}return d}function s1(n){let t=new Wi,e=[],i=[],r=79991;function s(){return r=r*16807%2147483647,r/2147483647}for(let h=0;h<3100;h++){let u=s()*Math.PI*2,f=.015+s()**1.54*.973,d=s(),g=s();for(let x of[0,1])e.push(Math.cos(u)*f,Math.sin(u)*f,d),i.push(g,x)}let o=new ke;o.setAttribute("position",new ce(e,3)),o.setAttribute("trail",new ce(i,2));let a={phase:{value:0},strength:{value:0}},c=new oo(o,new zn({uniforms:a,transparent:!0,depthWrite:!1,blending:dr,vertexShader:`
  attribute vec2 trail;uniform float phase,strength;varying vec4 tint;
  void main(){
   float index=trail.x;
   float d=1.-fract(position.z+phase*(.7+index*.86));
   float span=.01+strength*(.12+.34*index);
   float z=.031+d+span*trail.y;
   float alpha=strength*(.35+index*.75)*(1.-.88*trail.y)*smoothstep(.0,.04,d)*smoothstep(.0,.15,1.-d);
   tint=vec4(mix(vec3(.06,.35,.95),vec3(.87,1.,1.),index),alpha);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(230.*position.xy,-z*284.,1.);
  }`,fragmentShader:"varying vec4 tint;void main(){gl_FragColor=tint;}"}));c.frustumCulled=!1,t.add(c);let l=new Ln(new Mn(1900,1320),new zn({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=position.xy/434.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float phase,strength;varying vec2 st;
   void main(){
    float dist=length(st),angle=atan(st.y,st.x);
    float r=dist+.027*sin(9.*angle+phase)+.019*sin(13.*angle-2.*phase);
    float ring=exp(-abs(r-.432)*5.);
    float light=ring*(.54+.36*cos(angle*33.+r*5.+phase)+.1*cos(angle*80.-phase));
    gl_FragColor=vec4(vec3(.002,.009,.036)+vec3(.012,.12,.32)*light,strength*.975);
   }`}));return l.position.z=-563,l.renderOrder=8,c.renderOrder=9,t.add(l),n.add(t),t.visible=!1,{cloud:t,show(h,u){t.visible=h>0,t.quaternion.copy(u.quaternion),a.strength.value=Da.smoothstep(h,.12,1.53)*(1-Da.smoothstep(h,3.43,4.51)),a.phase.value=.095*h+Math.max(0,h-1.06)*.783}}}function o1({hold:n,ship:t,cabinGroups:e,cabins:i,gear:r,dish:s,group:o,mesh:a,disc:c,box:l,add:h,local:u,bake:f,line:d,ring:g,ball:x,cushion:m,label:p,contact:v,coords:S,glowTex:_,walkable:C,navigate:A,tone:R,allowed:I}){let{sin:M,cos:b,PI:D,abs:G,min:Z,max:K,hypot:it}=Math,$=D/8,ht=3554368,q=1382943,St=11974318,nt=13276228,lt=14142389,mt=12872237,Tt={fans:1,foot:1,doors:0,alarm:0,cart:0,holo:0,radio:0,light:1,dish:0,beacons:1,lockers:0,gear:0},se=[],Kt=[],et=[],gt=[],Dt=[],kt=[],Nt=tt=>new Ye({color:tt}),ee=(tt,Pt,Xt,Zt,oe,ge,ze,Ft)=>{let De=a(tt,m,Pt,Xt,Zt,oe);return De.scale.set(ge,ze,Ft),De},ae=(tt,Pt,Xt)=>tt+Math.max(-Xt,Math.min(Pt-tt,Xt)),U=new fr;function xt(tt,Pt,Xt,Zt,oe,ge,ze=.45){let Ft=new ro(new Ss({map:_,color:oe,transparent:!0,depthWrite:!1,blending:dr,opacity:ze}));return Ft.scale.setScalar(ge),Ft.position.set(Pt,Xt,Zt),tt.add(Ft),Ft}let at=(tt,Pt,Xt,Zt,oe)=>{let ge=o(tt,Pt,Xt,Zt);return ge.name=oe,ge};for(let tt=0;tt<16;tt++){let Pt=e[tt],Zt=at(Pt,0,0,-8.14,"Bay door "+(tt+1)),oe=[],ge=Nt(14718277);for(let Ft of[-1,1]){let De=at(Zt,Ft*.471,0,0,"Slide");l(ht,0,1.345,0,.946,2.462,.084);for(let Ze of[-1,1])u(0,0,0,Ze===1?0:D,()=>{l(9472638,0,1.354,.043,.914,2.35,.023);for(let Ae of[.576,1.584,2.136]){l(q,0,Ae,.056,.768,.534,.009),l(Ae===1.584?6776419:10656653,0,Ae,.063,.718,.478,.013);for(let ki of[-1,1])for(let T of[-1,1])c(St,.319*ki,Ae+.203*T,.072,.015,.006,D/2)}l(2434598,0,1.074,.056,.91,.28,.014);for(let Ae=-4;Ae<=4;Ae++)l(Ae%2?7565155:nt,Ae*.096,1.074,.067,.045,.245,.012,0,0,-Ft*Ze*.384);l(q,-Ft*Ze*.434,1.273,.061,.058,2.253,.013);for(let Ae=-2;Ae<=2;Ae++)l(ht,0,.609+Ae*.056,.071,.424,.024,.009)});f(De),oe.push(De);for(let Ze of[-1,1]){let Ae=at(Zt,Ft*1.108,1.295,Ze*.176,"Intercom");Ae.rotation.y=Ze>0?0:D,l(3290678,0,0,0,.195,.342,.074),l(St,0,0,.043,.162,.297,.018),l(q,0,.008,.061,.138,.26,.023);for(let ki=-1;ki<=1;ki++)l(5593434,ki*.037,.02,.073,.019,.071,.012);ee(Ae,ge,0,.093,.078,.104,.035,.023),ee(Ae,ge,0,-.076,.084,.083,.068,.031),f(Ae),et.push({key:Ae,i:tt,action:"door"})}}for(let Ft of[-1,1]){let De=Ft*.468;p(oe[Ft===1?1:0],"BAY  "+String(tt+1).padStart(2,"0"),0,1.61,.08,.624,.152),ee(Zt,ge,De,2.493,.192,.498,.022,.026)}se.push({i:tt,leaf:oe,pilot:ge,t:0,pin:!1,open:!1});let ze=Nt(7854571);for(let Ft of[-1,1])for(let De=-3;De<=3;De++)ee(Pt,ze,De*.323,.148,-6.84+Ft*.789,.225,.009,.042);kt.push(ze)}for(let tt of[1,6,15]){let Pt=at(e[tt],-.28,.93,-i[tt][3]+.667,"Equipment locker");l(ht,0,.049,0,1.235,.105,1.004);for(let oe of[-1,1])l(8746074,oe*.582,.312,0,.067,.557,1.01),l(9271133,0,.312,oe*.475,1.168,.557,.074),l(q,oe*.388,.309,.523,.116,.574,.043),l(St,oe*.388,.477,.556,.152,.088,.07),l(ht,oe*.388,.477,.603,.052,.038,.015);p(Pt,"FREIGHT  /  "+(tt===15?"01":tt===1?"02":"03"),0,.326,.524,.551,.113);for(let oe=-3;oe<=3;oe++){let ge=oe*.146;c(oe%2?8161156:7230273,ge,.398,0,.067,.597,D/2);for(let ze of[-1,1])c(nt,ge,.398,.297*ze,.071,.063,D/2);c(8046821,ge,.398,.337,.047,.012,D/2,0,0,!0)}f(Pt);let Xt=at(Pt,0,.59,-.473,"Hinged cover");l(6705980,0,.047,.47,1.26,.13,1.029);for(let oe of[-1,1])l(q,oe*.391,.055,.468,.116,.16,1.048),l(St,oe*.391,.05,.987,.141,.125,.075),c(ht,oe*.389,0,0,.059,.307,0,0,D/2);l(2303785,0,-.024,.478,1.105,.028,.851);for(let oe=-5;oe<=5;oe++)l(4802365,oe*.09,-.044,.47,.04,.032,.751);l(16768416,0,-.059,.798,.844,.023,.044,0,0,0,!0),f(Xt);let Zt=Nt(16757845);ee(Pt,Zt,0,.48,.55,.145,.046,.046),Kt.push({i:tt,lid:Xt,light:Zt,t:0,open:!1}),et.push({key:Pt,i:tt,action:"case"})}for(let tt of[4,12,9]){let Pt=-i[tt][3]+.596,Xt=at(e[tt],0,1.47,Pt,"Pressure check"),Zt=at(Xt,0,0,0,"Index collar"),oe=[];g(0,0,0,.856,.046,ht,0);for(let ge=0;ge<12;ge++)u(0,0,0,0,()=>{l(ge%3?St:nt,0,.856,.033,.133,.065,.045)},0,ge*D/6);f(Zt);for(let ge=0;ge<12;ge++){let ze=ge*D/6,Ft=Nt(7559731);ee(Xt,Ft,.997*M(ze),.997*b(ze),.047,.103,.057,.042).rotation.z=-ze,oe.push(Ft)}Dt.push({i:tt,hub:Zt,lights:oe,time:-1}),et.push({key:Xt,i:tt,action:"seal"})}let ut=at(e[0],-1.236,0,-10.472,"Freight hoist");for(let tt of[-1,1])l(q,-.274,1.577,.37*tt,.116,2.924,.101),c(St,-.189,1.574,.371*tt,.039,2.934),d(nt,[-.107,.3,tt*.37],[-.107,2.926,tt*.37],.016);l(ht,-.23,2.97,0,.329,.22,.995),f(ut);let H=at(ut,0,.16,0,"Lift pallet");l(9271133,0,.38,0,.593,.62,.847),l(ht,0,.055,0,.764,.103,1.021);for(let tt of[-1,1])l(q,0,.421,tt*.349,.637,.666,.114),l(St,.331,.506,tt*.349,.037,.104,.131),d(ht,[-.242,.075,tt*.454],[-.242,1.002,tt*.454],.052),l(nt,.374,.08,tt*.294,.038,.081,.236);p(H,"CARGO  /  LIFT",.304,.365,0,.534,.114,D/2),f(H);let Ct=Nt(7532236);ee(H,Ct,.327,.56,0,.028,.032,.171);let dt=at(e[0],0,1.54,-11.98,"Hoist call");l(q,0,0,0,.735,.456,.156),l(7499107,0,0,.092,.68,.406,.046),l(ht,0,-.064,.124,.475,.127,.038);for(let tt=-3;tt<=3;tt++)l(tt%2?nt:q,tt*.052,-.063,.144,.035,.089,.022,0,0,-.32);p(dt,"LIFT   /   01",0,.117,.13,.584,.102),ee(dt,Ct,0,-.058,.173,.147,.073,.02),f(dt),et.push({key:dt,i:0,action:"lift"},{key:H,i:0,action:"lift"});let yt={high:!1,height:0},$t=[],ne=Nt(15315293),E={mode:0},y=at(e[5],0,1.377,-i[5][3]+.422,"Ramp call");l(q,0,0,0,.799,.475,.132),l(6972249,0,0,.08,.726,.432,.056),p(y,"RAMP   /   06",0,.108,.111,.575,.113);for(let tt=-1;tt<=1;tt++)ee(y,ne,tt*.157,-.072,.14,.123,.084,.052);f(y),et.push({key:y,i:5,action:"ramp"});for(let tt=0;tt<13;tt++){let Pt=Nt(7445431);for(let Xt of[-1,1])ee(e[5],Pt,Xt*.744,.165,-8.875-tt*.211,.071,.017,.157);$t.push(Pt)}let B=at(n,-1.85,.141,2.08,"K-7 Service crawler"),Q=o(B),_t=Nt(8845055),rt=[];h(m,ht,0,.181,0,.347,.24,.398),h(m,mt,0,.265,0,.388,.13,.434),h(m,lt,0,.328,0,.323,.076,.405);for(let tt of[-1,1]){l(q,0,.195,tt*.216,.283,.112,.039);for(let Pt=-3;Pt<=3;Pt++)l(St,Pt*.033,.184,tt*.244,.012,.068,.024);l(q,tt*.173,.342,.037,.044,.032,.261),l(ht,tt*.151,.295,.22,.019,.077,.031),c(q,tt*.134,.402,-.124,.029,.176),c(St,tt*.134,.47,-.124,.017,.166),c(nt,tt*.134,.544,-.124,.031,.028),d(ht,[tt*.133,.356,.13],[tt*.133,.469,-.131],.021);for(let Pt=-3;Pt<=3;Pt++)l(q,tt*.2,.267,Pt*.042,.02,.082,.013);for(let Pt of[-1,1]){let Xt=o(B,tt*.188,.109,Pt*.131);rt.push(Xt)}}c(q,0,.413,-.035,.092,.115);for(let tt=-2;tt<=2;tt++)c(St,0,.411+.022*tt,-.035,.097,.007);c(ht,-.133,.498,.148,.022,.322),c(mt,-.133,.688,.148,.019,.061),f(Q);for(let tt of rt){c(q,0,0,0,.102,.119,0,0,D/2);for(let Pt=0;Pt<13;Pt++)u(0,0,0,0,()=>l(ht,0,.099,0,.13,.019,.023),Pt*D/6.5);c(St,0,0,0,.067,.132,0,0,D/2),c(10114857,0,0,0,.041,.145,0,0,D/2),l(ht,0,0,0,.154,.017,.051),f(tt)}let L=at(Q,0,.555,-.062,"Optic");h(m,lt,0,0,0,.408,.193,.269),h(m,q,0,.004,-.103,.387,.159,.102);for(let tt of[-1,1])c(ht,tt*.19,0,0,.075,.055,0,0,D/2),c(mt,tt*.221,0,0,.051,.026,0,0,D/2),c(St,tt*.092,0,-.157,.059,.031,D/2),c(q,tt*.092,0,-.175,.049,.013,D/2),ee(L,_t,tt*.092,0,-.191,.075,.036,.016),xt(L,tt*.092,0,-.207,4450047,.201,.34),l(q,tt*.145,.101,.002,.054,.017,.111);for(let tt=-2;tt<=2;tt++)l(ht,tt*.043,.098,0,.02,.012,.131);f(L),p(Q,"K  07",0,.273,.226,.24,.059),p(Q,"K  07",0,.273,-.226,.24,.059,D),v(B,0,0,.726,.75,.009);let V=xt(Q,-.133,.714,.148,16749885,.19,.7),J=[[-2.37,2.917],[.23,4.04],...Array.from({length:17},(tt,Pt)=>S(Pt+8,6.84)),[0,3.41],[-1.85,2.08]],st=0,z=[],O=5.8,ft=0,Mt=0,pt=!1,Vt=[100,100];function N(tt){if(Tt.cart=tt,z=[],ft=0,Mt=.65,O=0,Vt=[100,100],!tt){let Pt=1/0;J.forEach(([Xt,Zt],oe)=>{let ge=it(Xt-B.position.x,Zt-B.position.z);ge<Pt&&(st=oe,Pt=ge)})}R(576,953,.113,.042),R(1120,725,.22,.022)}function bt(tt,Pt,Xt){O=K(0,O-tt),ft-=tt,Mt=K(0,Mt-tt);let Zt=B.position,oe=[Zt.x,Zt.z],ge=it(Xt.x-Zt.x,Xt.z-Zt.z);if(Tt.cart===0&&O<=0&&!z.length){let De=J[st];z=A(oe,De),st=(st+1)%J.length,z.length||(O=.85)}if(Tt.cart===1&&ft<=0&&(ge<1.1&&C(oe,[Xt.x,Xt.z],0)?z=[]:(!z.length||it(Xt.x-Vt[0],Xt.z-Vt[1])>.87)&&(Vt=[Xt.x,Xt.z],z=A(oe,Vt)),ft=.46),z.length){let[De,Ze]=z[0],Ae=it(De-Zt.x,Ze-Zt.z),T=Math.atan2(Zt.x-De,Zt.z-Ze)-B.rotation.y,F=Math.atan2(M(T),b(T));B.rotation.y+=Math.max(-tt*5,Z(tt*5,F));let X=Z(Ae,tt*(Tt.cart===1?2.653:1.163)*K(.1,b(F)));if(Tt.cart===1&&z.length===1&&(X=Z(X,K(0,ge-.978))),X>0){let j=Zt.x+(De-Zt.x)*X/Ae,k=Zt.z+(Ze-Zt.z)*X/Ae;if(I(j,k)){Zt.x=j,Zt.z=k;for(let Rt of rt)Rt.rotation.x-=X/.11}else z=[]}(Ae<.008||Ae<=X+1e-4)&&(z.shift(),!z.length&&Tt.cart===0&&(O=st===0?5:st%4===0?1.46:.18))}let ze=ge<2.54;ze&&!pt&&(Mt=.7,R(462,613,.126,.016)),pt=ze;let Ft=Math.atan2(Zt.x-Xt.x,Zt.z-Xt.z)-B.rotation.y;L.rotation.y=ae(L.rotation.y,ze?Math.atan2(M(Ft),b(Ft)):.39*M(Pt*1.219),tt*4.71),L.rotation.x=.071*M(Pt*1.518)+(ze?.325:0)+.168*M(Mt*13),L.rotation.z=ze?.084*M(Pt*1.69):0,Q.position.y=.005*M(Pt*(z.length?18:2)),_t.color.setHex(Tt.cart===1?7405502:Tt.cart===2?16754256:8845055),V.material.opacity=.86*(.57+.43*b(Pt*6))}let W=o(t);W.name="Running lights";for(let tt of[-1,1])for(let[Pt,Xt,Zt]of[[4.49,1.067,-19.52],[12.408,.882,3.4],[8.575,1.072,9.598]]){let oe=tt<0?16202523:5373922,ge=a(W,x,Nt(oe),Pt*tt,Xt,Zt);ge.scale.set(.085,.081,.081);let ze=xt(W,Pt*tt,Xt+.13,Zt,oe,1.056);gt.push({jewel:ge,glowLight:ze,s:tt}),c(ht,Pt*tt,Xt-.079,Zt,.137,.098)}f(W);let Et=0,vt=0,ot=0,Lt=0;function Qt(tt,Pt,Xt){let Zt=ot;ot=ae(ot,Xt==="model"&&Tt.gear?1:0,tt*.857),r.scale.y=.074+.926*ot*ot*(3-2*ot),r.position.y=-1.743*(1-r.scale.y),r.visible=Xt==="model"&&ot>.01;let oe=Et;Tt.dish&&(vt+=tt*.686),Et=ae(Et,Tt.dish?M(vt)*1.208:0,tt*.92),s.rotation.y=-.48+Et;for(let{jewel:ge,glowLight:ze,s:Ft}of gt){ge.visible=ze.visible=!!Tt.beacons;let De=Math.pow(.5+.5*M(Pt*3.25+Ft*.39),8);ze.material.opacity=.125+De*.798,ge.material.color.setHex(Tt.alarm?16010270:Ft<0?16202523:5373922),ze.material.color.copy(ge.material.color)}return{motion:oe!==Et||Zt!==ot,lamps:!!Tt.beacons}}function Le(tt,Pt){let Xt=Kt.find(Zt=>Zt.i===tt);return Xt.open=Pt??!Xt.open,Tt.lockers=Kt.every(Zt=>Zt.open)?1:Kt.some(Zt=>Zt.open)?2:0,Xt.open?"\u8D27\u7BB1\u5DF2\u89E3\u9501":"\u8D27\u7BB1\u5DF2\u5408\u62E2"}function Ne(tt){let Pt=Dt.find(Xt=>Xt.i===tt);return Pt.time=0,R(272,856,.326,.043),"\u6C14\u5BC6\u81EA\u68C0\u8FDB\u884C\u4E2D"}function nr(tt){let Pt=se[tt];return Pt.pin=!Pt.pin,R(337,736,.091,.034),i[tt][0]+(Pt.pin?" \xB7 \u4FDD\u6301\u5F00\u542F":Tt.doors?" \xB7 \u5168\u8239\u5E38\u5F00\u4E2D":" \xB7 \u6062\u590D\u611F\u5E94")}function zi(tt,Pt){if(tt==="door")return nr(Pt);if(tt==="case")return Le(Pt);if(tt==="seal")return Ne(Pt);if(tt==="lift")return yt.high=!yt.high,R(yt.high?63:172,yt.high?172:63,1.875,.032,"triangle"),yt.high?"\u8D27\u68AF\u4E0A\u884C":"\u8D27\u68AF\u4E0B\u884C";if(tt==="ramp")return E.mode=(E.mode+1)%3,["\u767B\u8239\u5F15\u5BFC\u5DF2\u5173\u95ED","\u767B\u8239\u65B9\u5411 \xB7 \u8DDF\u968F\u84DD\u706F","\u79BB\u8239\u65B9\u5411 \xB7 \u8DDF\u968F\u7425\u73C0\u706F"][E.mode];if(tt==="cart")return N((Tt.cart+1)%3),["\u673A\u52A1\u8F66\u5F00\u59CB\u5DE1\u903B","\u673A\u52A1\u8F66\u6B63\u5728\u8DDF\u968F","\u673A\u52A1\u8F66\u539F\u5730\u5F85\u547D"][Tt.cart]}function Ic(tt,Pt,Xt,Zt){U.setFromCamera({x:Pt,y:Xt},tt);let[oe,ge]=Xr(Zt.x,Zt.z),ze=null,Ft=6;function De(Ze,Ae,ki){let T=U.intersectObject(Ze,!0)[0];T&&T.distance<Ft&&(Ft=T.distance,ze=[Ae,ki])}if(ge>5.08)for(let Ze of et)Ze.i===oe&&(Ze.action==="door"||ge>8.14)&&De(Ze.key,Ze.action,oe);return Zt.distanceTo(B.position)<3.5&&C([Zt.x,Zt.z],[B.position.x,B.position.z],0)&&De(B,"cart",0),ze}function Xr(tt,Pt){let Xt=(Math.round(Math.atan2(tt,-Pt)/$)+16)%16;return[Xt,tt*M(Xt*$)-Pt*b(Xt*$)]}function rl(tt,Pt,Xt,Zt,oe,ge){oe||bt(tt,Pt,Xt);let ze=yt.height;yt.height=ae(yt.height,Number(yt.high),tt*.551),H.position.y=.16+1.787*yt.height**2*(3-2*yt.height),Ct.color.setHex(ze!==yt.height?16756298:7532236),ne.color.setHex([6912119,8770815,16758354][E.mode]),$t.forEach((Ft,De)=>{Ft.color.copy(ne.color).multiplyScalar(E.mode===0?.211:.16+.96*Math.pow(.5+.5*b(Pt*5.43+De*(E.mode===1?1:-1)*.788),3))}),Lt+=tt*[.36,1,2.9][Tt.fans];for(let Ft of se){let Ze=function(F,X,j){let k=F.x*M(De)-F.z*b(De),Rt=F.x*b(De)+F.z*M(De);return G(k-8.14)<X&&G(Rt)<j},De=Ft.i*$,Ae=!!Tt.doors||Ft.pin||!oe&&(Ze(Xt,1.826,1.128)||Ze(B.position,1.649,.86)||Ze(Zt,1.072,1.09));Ft.open!==Ae&&(!oe&&Ze(Xt,2.45,2.19)&&R(Ae?121:274,Ae?372:107,.38,.025,"triangle"),Ft.open=Ae);let ki=Ft.t;if(Ft.t=ae(Ft.t,Ae?1:0,tt*(Ae?2.985:1.722)),Ft.t!==ki){let F=Ft.t*Ft.t*(3-2*Ft.t);for(let X=0;X<2;X++)Ft.leaf[X].position.x=(2*X-1)*(.471+.823*F),Ft.leaf[X].scale.x=1-.425*F,Ft.leaf[X].visible=F<.999;!Ft.t&&Ze(Xt,3.5,1.412)&&R(148,51,.13,.028)}Ft.pilot.color.setHex(Ft.pin?10344703:Ft.t===1?7990954:Ft.t===0?14719051:16763488);let T=Tt.foot===0?0:Tt.foot===2?.87:.129+.9*Math.pow(.5+.5*b(Pt*3.497-Ft.i*D*.375),4);kt[Ft.i].color.setHex(Tt.alarm?16735282:7858431).multiplyScalar(Tt.alarm?.6+.39*M(Pt*4):T)}for(let Ft of Kt)Ft.t=ae(Ft.t,Number(Ft.open),tt*1.08),Ft.lid.rotation.x=-1.741*Ft.t*Ft.t*(3-2*Ft.t),Ft.light.color.setHex(Ft.t===1?8515046:Ft.t?16739377:16757845);for(let Ft of Dt)Ft.time>=0&&Ft.time<3&&(Ft.time=Z(3,Ft.time+tt),Ft.hub.rotation.z=Ft.time*D/1.5,Ft.lights.forEach((De,Ze)=>De.color.setHex(Ft.time*4>Ze?7600333:4341307)),Ft.time===3&&(ge(i[Ft.i][0]+" \xB7 \u6C14\u5BC6\u6B63\u5E38"),R(519,889,.227,.046)))}function Pc(tt,Pt){if(tt==="cart"&&N(Pt),tt==="doors")for(let Xt of se)Xt.pin=!1;if(tt==="lockers")for(let Xt of Kt)Le(Xt.i,!!Pt);Tt[tt]=Pt}return{state:Tt,change:Pc,cycle:zi,deck:rl,outside:Qt,hit:Ic,rover:B,cases:Kt,bayDoors:se,hatches:Dt,lift:yt,ramp:E,get spin(){return Lt},get angle(){return Et},get legs(){return ot}}}function a1({cabin:n,group:t,mesh:e,box:i,disc:r,local:s,bake:o,ring:a,line:c,add:l,cushion:h,ball:u,tex:f}){let d=Math.PI,g=[-1,1],x=16772561,m=2435115,p=9605772,v=1053720,S=5658977,_=12236203,C=[],A=[],R=t(n);R.name="Flight control console";let I=[["CABIN","\u8231\u5185\u7167\u660E",["\u591C\u822A","\u6807\u51C6","\u68C0\u4FEE"],"\u8C03\u8282\u8231\u5185\u5DE5\u4F5C\u706F\uFF0C\u5F71\u54CD\u9A7E\u9A76\u8231\u4E0E\u6B65\u884C\u7532\u677F",1],["SCOPE","\u96F7\u8FBE\u91CF\u7A0B",["200 m","500 m","900 m"],"\u6539\u53D8\u4E2D\u592E\u5706\u5F62\u96F7\u8FBE\u7684\u663E\u793A\u8303\u56F4",1],["TRIM","\u8F6C\u5411\u54CD\u5E94",["\u5E73\u7A33","\u7075\u654F"],"\u6539\u53D8\u8F6C\u5411\u901F\u5EA6\u4E0E\u81EA\u52A8\u56DE\u6B63\u7684\u529B\u5EA6",0],["DRIVE","\u5DE1\u822A\u63A8\u529B",["\u4F4E\u901F","\u5DE1\u822A","\u9AD8\u901F"],"\u8BBE\u5B9A\u677E\u5F00\u52A0\u901F\u952E\u540E\u7684\u5DE1\u822A\u901F\u5EA6",1],["GRID","\u80FD\u6E90\u5206\u914D",["\u5747\u8861","\u62A4\u76FE","\u63A8\u8FDB"],"\u9009\u62E9\u62A4\u76FE\u6062\u590D\u6216\u63A8\u8FDB\u50A8\u80FD\u4F18\u5148",0],["PULSE","\u8109\u51B2\u6A21\u5F0F",["\u8FDE\u53D1","\u77ED\u70B9\u5C04"],"\u5207\u6362\u865A\u6784\u5149\u675F\u7684\u8FDE\u53D1\u6216\u4E09\u6B21\u8109\u51B2",0],["TRACK","\u7784\u51C6\u8F85\u52A9",["\u624B\u52A8","\u8F85\u52A9"],"\u5207\u6362\u8BAD\u7EC3\u65E0\u4EBA\u673A\u7684\u65B9\u5411\u8F85\u52A9",1],["HUD","\u98DE\u884C\u663E\u793A",["\u7CBE\u7B80","\u5B8C\u6574"],"\u5207\u6362\u98DE\u884C\u6807\u8BB0\u4E0E\u8FB9\u7F18\u65B9\u5411\u63D0\u793A",1]],M=I.map(L=>L[4]),b=[[0,0,"NIT"],[0,1,"STD"],[0,2,"INS"],[1,0,"200"],[1,1,"500"],[1,2,"900"],[2,0,"LO"],[2,1,"HI"],[-1,0,"RST"],[-1,1,"RST"],[3,0,"17"],[3,1,"32"],[3,2,"56"],[4,0,"BAL"],[4,1,"DEF"],[4,2,"AUX"],[5,0,"RPT"],[5,1,"3X"]],D=[],G=[];function Z(L,V,J,st,z,O){let ft=t(R,st,z,O);ft.userData={control:L,w:V,h:J},A.push(ft)}function K(L){if(L===37)return"\u6307\u793A\u706F\u81EA\u68C0";if(L>=26){let[st,z,O]=Zi[L-26];return z+" \xB7 "+O[se(L-26)]}if(L<8){let st=I[L];return st[1]+" \xB7 "+st[2][M[L]]}let[V,J]=b[L-8];return V===-1?(J?"\u53F3\u4FA7 05 \u2013 08":"\u5DE6\u4FA7 01 \u2013 04")+" \xB7 \u6062\u590D\u9ED8\u8BA4":I[V][1]+" \xB7 "+I[V][2][J]}function it(L){return L<0?"\u70B9\u51FB\u4EEA\u8868\u63A7\u4EF6\u3000\xB7\u30001 \u2013 8 \u4E3B\u63A7\u3000\xB7\u3000\u5E95\u6392\u4E3A\u5168\u8239\u7CFB\u7EDF":L===37?"\u6307\u793A\u706F\u81EA\u68C0\u3000\xB7\u3000\u77ED\u6682\u70B9\u4EAE\u6307\u793A\u706F\uFF0C\u4FDD\u6301\u6240\u6709\u8BBE\u7F6E":L>=26?K(L)+"\u3000"+Zi[L-26][3]:L<8?K(L)+"\u3000"+I[L][3]:"\u9884\u8BBE\u3000/\u3000"+K(L)}function $(L,V,J,st,z,O,ft=512,Mt=256){let pt=document.createElement("canvas");pt.width=ft,pt.height=Mt;let Vt=new Qn(pt);Vt.colorSpace=$e,Vt.anisotropy=4;let N=e(L,new Mn(V,J),new Ye({map:Vt}),st,z,O);return{ctx:pt.getContext("2d"),texture:Vt,face:N}}let ht=new ai(16768956,1,3.5);ht.position.set(-.578,.287,.055),n.add(ht);let q=new ai(11656703,1.56,2.88);q.position.set(.859,.036,-.535),n.add(q);let St=new ai(16739120,0,3.51);St.position.set(0,.56,-1.725),n.add(St);let nt=[],lt=[];i(3158838,0,-1.509,-1.647,3.78,1.098,.147),i(m,0,-1.572,-1.448,2.47,.642,.175);for(let L=-5;L<=5;L++){let V=L*.211;i(v,V,-1.477,-1.336,.199,.35,.05);for(let J=0;J<8;J++)i(J%3?S:m,V,-1.357-J*.03,-1.303,.16,.013,.018);for(let J of g)r(p,V+.079*J,-1.626,-1.302,.009,.027,d/2)}for(let L of g){i(p,L*1.237,-1.246,-1.348,.059,.648,.149),i(m,L*.681,-1.282,-1.345,.891,.028,.145);for(let V=0;V<8;V++)i(m,L*(1.372+V*.056),-1.278,-1.43,.04,.754,.241)}i(v,0,-.744,-1.361,1.991,.598,.383),i(m,0,-.726,-1.165,1.913,.573,.032);for(let L of g){i(7632758,L*.506,-.43,-1.338,.959,.033,.351),i(9737099,L*.506,-.412,-1.213,.919,.011,.061),i(v,L*.506,-.411,-1.36,.836,.013,.161);for(let V=0;V<37;V++)i(6316897,L*(.114+V*.022),-.401,-1.36,.006,.009,.148);for(let V=0;V<8;V++)r(m,L*(.109+V*.119),-.405,-1.214,.008,.006);for(let V=0;V<4;V++)i(V%2?13872745:v,L*(.898+V*.019),-.443,-1.126,.015,.013,.007,0,0,-.417)}for(let L of g){i(p,0,-.732+L*.292,-1.154,1.943,.016,.036),i(S,L*.948,-.742,-1.153,.028,.583,.044);for(let J=0;J<16;J++)i(m,L*(.248+J*.042),-.449,-1.237,.029,.052,.117);for(let J=0;J<9;J++){let st=L*(.242+J*.081);i(v,st,-.888,-1.127,.072,.12,.067);let z=L<0?8-J:J+9,[O,ft,Mt]=b[z],pt=t(R,st,-.912,-1.088);pt.name="Preset "+z,D[z]={key:pt,time:0};let Vt=O<0?10301981:[5328715,3097165,5586993,3228495,6310971,4797226][O];e(pt,h,new ln({map:f.metal,roughness:.5,color:Vt})).scale.set(.061,.066,.044);let N=$(pt,.051,.035,0,0,.023,126,80);N.ctx.fillStyle=O<0?"#642415":"#171b1d",N.ctx.fillRect(0,0,126,80),N.ctx.font="bold 61px monospace",N.ctx.textAlign="center",N.ctx.fillStyle="#fff2d8",N.ctx.fillText(Mt,63,62,114),G[z]=e(R,new On(.038,.012,.014),new Ye,st,-.858,-1.087),Z(z+8,.078,.129,st,-.904,-1.057),r(v,st,-.99,-1.108,.027,.062,d/2),r(p,st,-.99,-1.067,.021,.025,d/2)}let V=t(R,L*1.141,-.712,-1.273);V.rotation.y=-L*.347,s(L*1.141,-.712,-1.273,-L*.347,()=>{i(m,0,0,0,.409,.534,.316),i(v,0,0,.169,.373,.497,.036);for(let J=0;J<2;J++){let st=(J-.5)*.17,z=t(V,st,.141,.225);z.name="Needle "+lt.length,lt.push(z),e(z,new On(.004,.054,.003),new Ye({color:J?10480639:16758629}),0,.018,0),r(p,st,.141,.227,.008,.016,d/2),a(st,.141,.206,.071,.011,p,0),r(v,st,.141,.205,.064,.019,d/2);for(let O=-5;O<=5;O++)s(st,.141,0,0,()=>i(x,0,.049,.221,.003,.009,.003,0,0,0,!0),0,O*.407);for(let O=0;O<3;O++)r(p,st,-.103-O*.045,.209,.016,.044,d/2),i(O===1?16737342:7576765,st+.05,-.103-O*.045,.204,.019,.026,.016,0,0,0,!0)}for(let J=0;J<7;J++)i(3683630,(J-3)*.041,.007,.199,.036,.045,.034),i(J%3?x:5548266,(J-3)*.041,.007,.219,.026,.036,.011,0,0,0,!0)});for(let J=0;J<4;J++){let st=L<0?3-J:4+J,z=L*(.309+J*.178),O=-.637,ft=[0,1,3,4].includes(st),Mt=st===5?15164724:st===3?13217401:12696753;i(v,z,O,-1.136,.17,.349,.042),i(st%3?4210754:4605766,z,O,-1.113,.155,.334,.019);for(let W of g)for(let Et of g)r(_,z+W*.064,O+Et*.152,-1.096,.008,.013,d/2),i(m,z+W*.064,O+Et*.152,-1.089,.011,.002,.002,0,0,W*.66);let pt=$(R,.145,.088,z,-.538,-1.095,304,180);nt[st]=pt;let Vt=t(R,z,-.676,-1.085);Vt.name="Control "+st;let N;if(ft){r(m,z,-.676,-1.101,.066,.02,d/2);for(let W=-5;W<=5;W++)s(z,-.676,0,0,()=>i(x,0,.058,-1.084,.002,.009,.003),0,W*.426);N=()=>{r(p,0,0,.029,.048,.058,d/2),r(v,0,0,.057,.039,.017,d/2);for(let W=0;W<18;W++)s(0,0,0,0,()=>i(S,0,.047,.032,.009,.007,.047),0,W*d/9);i(Mt,0,.019,.067,.008,.036,.003,0,0,0,!0)}}else{i(v,z,-.676,-1.093,.077,.14,.028),r(p,z,-.676,-1.075,.034,.031,d/2);for(let W of g)c(p,[z+W*.056,-.738,-1.097],[z+W*.056,-.72,-1.037],.006),c(p,[z+W*.056,-.72,-1.037],[z+W*.056,-.634,-1.037],.006),c(p,[z+W*.056,-.634,-1.037],[z+W*.056,-.615,-1.097],.006);N=()=>{r(p,0,0,.048,.013,.1,d/2),l(h,Mt,0,0,.093,.061,.029,.052),i(v,0,0,.12,.026,.006,.003)}}let bt=e(R,new On(.076,.012,.014),new Ye,z,-.776,-1.092);C[st]={build:N,pivot:Vt,indicator:bt,rotary:ft,from:0,to:0,age:1},Z(st,.174,.352,z,-.637,-1.033)}}let mt=[],Tt=["\u98CE\u673A","\u5BFC\u706F","\u8231\u95E8","\u8B66\u62A5","\u5C0F\u8F66","\u6295\u5F71","\u7535\u53F0","\u7167\u660E","\u5929\u7EBF","\u822A\u706F","\u8D27\u7BB1","\u706F\u68C0"],se=()=>0,Kt=()=>{},et=0;i(S,0,-1.129,-1.163,1.977,.204,.135),i(v,0,-1.126,-1.087,1.924,.172,.028);for(let L of g)for(let V of g)r(p,L*.974,-1.128+V*.083,-1.087,.009,.015,d/2);for(let L=0;L<12;L++){let V=(L-5.5)*.157;i(4672844,V,-1.128,-1.061,.147,.149,.032),i(v,V,-1.147,-1.037,.136,.094,.029);let J=t(R,V,-1.147,-1.022);J.name="Utility "+L,e(J,h,new ln({color:L===3?16541499:9013890,map:f.metal,roughness:.369})).scale.set(.12,.087,.05);let O=$(J,.104,.068,0,0,.026,220,136).ctx;O.fillStyle=L===3?"#872e13":L===11?"#724c1e":"#1e262b",O.fillRect(0,0,220,136),O.textAlign="center",O.fillStyle="#fff2ce",O.font="bold 74px sans-serif",O.fillText(Tt[L],110,97,210);let ft=e(R,new On(.075,.015,.012),new Ye,V,-1.074,-1.04);Z(26+L,.152,.154,V,-1.129,-.992),mt.push({pivot:J,led:ft,t:0})}function gt(L,V){se=L,Kt=V;for(let[J,st]of mt.entries())Dt(J,st)}function Dt(L,V){let J=se(L);V.led.material.color.setHex(et>0?16772531:V.t>0?16777215:J?L===3?16731169:J===2?16757833:6610943:3358785)}i(m,0,-.64,-1.108,.427,.397,.127),i(v,0,-.64,-1.039,.402,.358,.021);for(let L of g)for(let V of g)r(p,L*.191,-.639+.164*V,-1.019,.006,.016,d/2);let kt=$(R,.369,.31,0,-.634,-1.021,512,430),Nt=$(R,.375,.112,0,-.932,-1.118,564,168);o(R);function ee(L,V=!1){let[J,st,z]=I[L],O=M[L],ft=C[L];ft.from=ft.pivot.rotation[ft.rotary?"z":"x"],ft.to=ft.rotary?(1-O)*1.27:O?-.66:.66,ft.age=V?1:0;let Mt=O?"#a2ebff":"#ffc16c";ft.indicator.material.color.set(Mt);let{ctx:pt,texture:Vt}=nt[L];pt.fillStyle="#111516",pt.fillRect(0,0,304,180),pt.textAlign="center",pt.font="bold 33px monospace",pt.fillStyle="#b6aca0",pt.fillText("0"+(L+1)+"  "+J,152,37),pt.fillStyle="#fff3d9",pt.font="bold 45px sans-serif",pt.fillText(st,152,96,277),pt.fillStyle=Mt,pt.font="bold 48px sans-serif",pt.fillText(z[O],152,157),Vt.needsUpdate=!0}for(let L=0;L<8;L++)ee(L,!0),C[L].build(),o(C[L].pivot);let ae=t(n,0,-.46,-.694),U=[],xt=t(ae),at=t(ae),ut=[],H=t(ae);for(let L=0;L<8;L++)r(L%2?m:S,0,0,-.109-L*.023,.064+L*.001,.016,d/2);for(let L of g){for(let V=0;V<3;V++)c(V===2?9655603:v,[L*.052,-.018+V*.012,.016],[L*.189,.019+V*.012,.062],.004);for(let V=0;V<4;V++){let J=.078+V*.031,st=(J-.042)*.224;s(L*J,st,.27*(J-.042),0,()=>{r(V===1?11568200:p,0,0,0,.026,.008,0,0,1.57),r(v,0,0,0,.027,.003,0,0,1.57)},0,L*.215)}i(p,.159*L,.031,.039,.021,.066,.044,0,0,L*.208),r(m,.159*L,.031,.062,.011,.016,d/2),r(_,.159*L,.031,.073,.007,.006,d/2),i(v,.159*L,.031,.0765,.01,.002,.001,0,0,L*.69)}s(0,.004,.049,0,()=>{l(h,3750716,0,0,0,.163,.106,.039),i(9867130,0,0,.02,.147,.087,.006),i(v,0,0,.025,.141,.081,.007);for(let L of g)for(let V of g)r(p,L*.065,V*.034,.029,.0046,.005,d/2),i(m,L*.065,V*.034,.032,.006,.001,.001,0,0,L*V*.67)},-.383),o(H);let Ct=$(ae,.118,.064,0,.016,.078,352,190);Ct.face.rotation.x=-.383;let dt=0;function yt(L,V,J,st,z,O){let ft=Ct.ctx;ft.fillStyle="#061316",ft.fillRect(0,0,352,190),ft.fillStyle=st?"#f34d2a":z>.22?"#ffb674":"#91e9ee",ft.font="bold 38px monospace",ft.fillText(st?"COOL":O?"GNR":"NAV",14,54),ft.font="bold 34px monospace",ft.fillStyle="#eed3a3",ft.fillText(M[5]?"3X":"RPT",254,54),ft.strokeStyle="#63827e",ft.lineWidth=3;for(let Mt of[25,60])ft.beginPath(),ft.arc(176,80,Mt,0,6.29),ft.stroke();ft.strokeRect(112,79,128,2),ft.strokeRect(175,14,2,130),ft.fillStyle="#a4ffff",ft.fillRect(168+L*41,72-V*41,16,16);for(let Mt=0;Mt<18;Mt++)ft.fillStyle=st?"#ff4c2e":J*18>Mt?Mt>13?"#ff6945":"#ecb56a":"#284043",ft.fillRect(16+Mt*18,157,14,19);Ct.texture.needsUpdate=!0}i(m,0,-.026,-.065,.141,.12,.207),r(m,0,0,-.237,.053,.449,d/2),r(p,0,0,-.031,.062,.053,d/2),r(2697771,0,0,.009,.049,.043,d/2);for(let L=-2;L<=2;L++)i(L?p:14723925,0,L*.009,.034,.059-.004*L*L,.003,.003);for(let L of g){c(S,[.042*L,0,0],[.214*L,.039,.047],.022),c(m,[.042*L,-.027,0],[.216*L,.016,.049],.017);let V=L*.208,J=t(ae,V,.062,.048);J.rotation.set(-.141,0,L*.093,"YXZ"),U.push(e(J,new kn(.022,.022,.016,32),new ln({color:15024155,roughness:.33}),0,.1,0)),s(V,.062,.048,0,()=>{r(v,0,0,0,.026,.173);for(let O=-5;O<=5;O++)r(O%2?m:1578265,0,.013*O,0,.028,.006);r(p,0,.089,0,.028,.017),r(m,0,.095,0,.024,.006);for(let O=0;O<16;O++){let ft=O*d/8;i(6315355,.028*Math.sin(ft),.088,.028*Math.cos(ft),.002,.011,.002)}o(xt),l(u,3419948,L*.024,-.022,.036,.052,.076,.041),l(h,5720899,L*.032,-.029,.064,.063,.082,.026);for(let O=0;O<4;O++){let ft=.027-O*.024,Mt=.0125-O*63e-5;l(u,4800312,-L*.015,ft,.024,.039,Mt,.018),l(u,2696225,-L*.036,ft,.004,.017,Mt,.027),i(9667188,-L*.004,ft+.007,.039,.026,.002,.004)}for(let O=0;O<4;O++)l(h,O===1?7627351:6904138,L*.038,.022-O*.023,.062,.034,.019,.024,0,-L*.21,L*.066),i(2826783,L*.039,.021-O*.023,.075,.021,.002,.002);for(let O=0;O<12;O++)i(12823172,L*.05,-.059+O*.007,.078,.0016,.003,.001);l(u,5588283,L*.004,.027,.047,.03,.033,.021);for(let O=0;O<3;O++)i(2762534,L*(.019+O*.014),-.026,.078,.003,.049,.002);s(L*.049,-.094,.065,0,()=>{r(2170656,0,0,0,.061,.078);for(let O of[-.031,.032])r(p,0,O,0,.062,.008);for(let O=0;O<16;O++)s(0,0,0,O*d/8,()=>{i(7496535,0,0,.061,.017,.043,.006),r(10785914,0,.011,.066,.003,.004,d/2)});for(let O=0;O<2;O++)r(3551796,0,-.017-O*.009,0,.064,.003);r(10898724,0,-.146,0,.081,.227);for(let O=0;O<6;O++)r(O===2?13022363:8993819,0,-.049-O*.019,0,.084,.009)},-.61,L*.484),o(at)},-.141,L*.093);let st=t(at,V+L*.015,.062,.048);st.rotation.copy(J.rotation);let z=t(st,-L*.007,.027,.045);ut.push(z),l(u,5258804,-L*.006,.028,-.002,.022,.044,.02,-.205,0,L*.16),l(u,6706247,-L*.011,.067,-.018,.02,.033,.019,-.642,0,-L*.1),l(u,3616299,-L*.004,.091,-.041,.019,.016,.023,-.34,0,-L*.24),l(h,8482909,-L*.013,.072,-.001,.024,.029,.009,-.51);for(let O=0;O<3;O++)i(2629144,-L*.012,.042+O*.005,.013-O*.001,.027,.002,.004,-.231);o(z)}let $t=new fr,ne=new Re;function E(L,V,J){$t.setFromCamera({x:V,y:J},L);let{origin:st,direction:z}=$t.ray.applyMatrix4(ne.copy(R.matrixWorld).invert());for(let{position:O,userData:ft}of A){let Mt=(O.z-st.z)/z.z;if(Mt>0&&Math.abs(st.x+Mt*z.x-O.x)<=ft.w/2&&Math.abs(st.y+Mt*z.y-O.y)<=ft.h/2)return ft.control}return-1}function y(L,V,J){if(!ae.visible)return null;let st=new P,z=(ft,Mt,pt)=>st.set(ft,Mt,pt).applyMatrix4(ae.matrixWorld).project(L).clone(),O=ft=>Math.hypot((V-ft.x)*L.aspect,J-ft.y);for(let ft=0;ft<2;ft++){let Mt=g[ft],pt=z(.203*Mt,.17,.043),Vt=z(.214*Mt,.052,.072),N=Math.hypot((pt.x-Vt.x)*L.aspect,pt.y-Vt.y);if(O(pt)<Math.max(.056,N*.45))return"cap";if(O(Vt)<Math.max(.09,N*.96))return"grip"}return O(z(0,0,.06))<.161?"grip":null}function B(L){if(L>=26)return mt[L-26].t=.22,L===37?et=1.45:Kt(L-26),K(L);if(L<8)M[L]=(M[L]+1)%I[L][2].length,ee(L);else{let[V,J]=b[L-8];if(D[L-8].time=.226,V<0)for(let st=J*4;st<J*4+4;st++)M[st]=I[st][4],ee(st);else M[V]=J,ee(V)}return K(L)}function Q(L,V,J,st,z,O,ft,Mt,pt,Vt,N){ht.intensity=[.36,2.43,4.37][M[0]],q.intensity=[.26,1.37,2.56][M[0]],ht.color.setHex(M[0]?16769468:16738373),St.intensity=O*8+z*1.46,dt+=(+!!Mt-dt)*(1-Math.exp(-L*(Mt?45:18)));let bt=Math.max(dt,z*.93);ut.forEach((W,Et)=>{W.rotation.x=-.194*bt+.1-z*.031,W.rotation.z=g[Et]*(.23*bt-.157)});for(let W of U)W.position.y=.106-bt*.009,W.material.emissive.setRGB(.149+z*.885,.014+z*.084,.003+z*.011);ae.visible=!ft,ft||yt(V,J,pt,Vt,z,N),ae.rotation.z=-V*(N?.31:.43)+st*.094,ae.rotation.y=-V*(N?.144:.051),ae.rotation.x=J*.239+z*.036,ae.position.y=-.46+J*.039+z*.007,ae.position.z=-.694+J*.065+z*.016,et=Math.max(0,et-L),mt.forEach((W,Et)=>{W.pivot.position.z=-1.022-.019*Math.min(1,W.t*12),Dt(Et,W),W.t=Math.max(0,W.t-L)}),D.forEach((W,Et)=>{let[vt,ot]=b[Et];W.key.position.z=-1.088-.024*Math.min(1,W.time*12),G[Et].material.color.setHex(et>0?16772531:W.time>0?16774351:vt<0?16540212:M[vt]===ot?vt%2?16299356:6414847:4081479),W.time=Math.max(0,W.time-L)});for(let[W,Et]of C.entries()){Et.indicator.material.color.setHex(et>0?16772531:M[W]?10677247:16761196),Et.age=Math.min(1,Et.age+L*7.4);let vt=Et.age*(2-Et.age);Et.pivot.rotation[Et.rotary?"z":"x"]=Et.from+(Et.to-Et.from)*vt}}function _t({contacts:L,speed:V,hp:J,boost:st,heat:z,wave:O,kills:ft,clock:Mt,roll:pt,offline:Vt,locked:N}){let bt=[V/108,st,J/100,z];lt.forEach((Lt,Qt)=>Lt.rotation.z=1.919-3.838*bt[Qt]);let{ctx:W}=kt,Et=[200,500,900][M[1]];W.fillStyle="#030f12",W.fillRect(0,0,512,430),W.lineWidth=2,W.strokeStyle="#25635e",W.font="bold 20px monospace";for(let Lt of[40,80,120,160])W.beginPath(),W.arc(182,215,Lt,0,d*2),W.stroke();for(let Lt=0;Lt<12;Lt++){let Qt=Lt*d/6;W.beginPath(),W.moveTo(182,215),W.lineTo(182+160*Math.cos(Qt),215+160*Math.sin(Qt)),W.stroke()}W.strokeStyle="#61cdb2",W.lineWidth=3,W.beginPath(),W.moveTo(182,215),W.lineTo(182+159*Math.cos(Mt*1.7),215+159*Math.sin(Mt*1.7)),W.stroke(),W.fillStyle="#a9fff1",W.beginPath(),W.moveTo(182,202),W.lineTo(190,225),W.lineTo(174,225),W.fill();for(let[Lt,Qt]of L)Math.hypot(Lt,Qt)<Et&&(W.fillStyle="#ff8253",W.fillRect(175+Lt*160/Et,208-Qt*160/Et,14,14));W.fillStyle="#aefce5",W.font="bold 26px monospace",W.fillText(Vt?"DOCKED":"SCAN   "+Et+" M",22,34),[["VEL",Math.round(V)],["DEF",Math.round(J)],["AUX",Math.round(st*100)],["TMP",Math.round(z*100)]].forEach(([Lt,Qt],Le)=>{W.fillStyle="#91baae",W.fillText(Lt,363,59+89*Le),W.fillStyle=Le===3&&Qt>79?"#ff7743":"#b7fff4",W.font="bold 37px monospace",W.fillText(Qt,363,101+Le*89),W.font="bold 26px monospace"}),W.fillStyle="#80dabc",W.fillText("WAVE "+String(O).padStart(2,"0")+"    /    HITS "+ft,20,410),kt.texture.needsUpdate=!0;let ot=Nt.ctx;ot.fillStyle="#0a1019",ot.fillRect(0,0,564,168),ot.font="bold 33px monospace",ot.fillStyle="#b1e6ff",ot.fillText("BANK "+Math.round(-pt*180/d)+"\xB0",13,40);for(let Lt=0;Lt<28;Lt++)ot.fillStyle=z*28>Lt?Lt>20?"#ff7354":"#fac371":"#373536",ot.fillRect(16+Lt*19,66,14,32);ot.fillStyle="#ffdc9a",ot.fillText(N?"THERMAL HOLD":"DRIVE  "+["LO","CRUISE","HI"][M[3]],13,145),Nt.texture.needsUpdate=!0}function rt(L,V,J,st){let z=t(L,V,J,st);for(let O of ae.children)O!==at&&z.add(O.clone());return z}return{state:M,connect:gt,controlData:I,brief:K,legend:it,cycle:B,pick:E,screens:_t,animate:Q,yoke:ae,gloves:at,deck:R,targets:A,gripAt:y,caps:U,thumbs:ut,idleHelm:rt}}var sc=new P;function Ji(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;sc.copy(t),sc[i]=0,sc.normalize();let l=.5*o/(o+a),h=1-sc.angleTo(n)/c;return Math.sign(sc[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Vu=class n extends On{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,h=new P(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new P,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=Ji(x,l,"z","y",s,i),d[v+1]=1-Ji(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),d[v+0]=1-Ji(x,l,"z","y",s,i),d[v+1]=1-Ji(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),d[v+0]=1-Ji(x,l,"x","z",s,t),d[v+1]=Ji(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),d[v+0]=1-Ji(x,l,"x","z",s,t),d[v+1]=1-Ji(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),d[v+0]=1-Ji(x,l,"x","y",s,t),d[v+1]=1-Ji(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),d[v+0]=Ji(x,l,"x","y",s,t),d[v+1]=1-Ji(x,l,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function jd(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new ke,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=l1(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=l1(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function l1(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new In(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var ct=n=>document.getElementById(n),xn=P,wt=Math.PI,Ee=wt*2,{sin:Yt,cos:de,abs:sn,min:ri,max:on}=Math,Qe=Da.clamp,Kd=444;function ie(){return Kd=16807*Kd%2147483647,Kd/2147483647}function eM(){try{return new zu({antialias:!0,alpha:!1})}catch(n){throw ct("loading").textContent="\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u5F00\u542F\u786C\u4EF6\u52A0\u901F",n}}var bn=eM(),Tn=bn.domElement;document.body.prepend(Tn);bn.autoClear=!1;var Qi=new ur,Za=new ur,zr=new ur,En=new ur,Jt=new qn(41,1,.08,1600),ac=Jt.clone(),Dr=Jt.clone(),nM=new Jl,Hn={};await Promise.all(["sky","metal","world","armor","patina","grating","alloy","lining"].map(async n=>{let t=Hn[n]=await nM.loadAsync(globalThis.files?.[n]||n+".jpg");t.colorSpace=n==="patina"?mr:$e,t.anisotropy=Math.min(8,bn.capabilities.getMaxAnisotropy()),t.wrapS=t.wrapT=Ms}));function we(n,t,e,i=0,r=0,s=0){let o=new Ln(t,e);return n.add(o),o.position.set(i,r,s),o}function Ke(n,t=0,e=0,i=0){let r=new Wi;return n.add(r),r.position.set(t,e,i),r}var Ja=n=>new Ye({color:n}),df=new Cr(1,32,20),xp=new On,_p=new kn(1,1,1,28),y1=new xn(0,1,0);function yp(n,t=1){n.add(new Cs(12901375,7695494,1.14*t));for(let[e,i,r,s,o]of[[-7,8,-3,16769727,3.25],[5,1,2,8966143,1.36],[1,-4,-6,11979775,.48]]){let a=new Ca(s,o*t);a.position.set(e,i,r),n.add(a)}}yp(Qi);yp(zr,.55);yp(En,.29);var ju=document.createElement("canvas");ju.width=ju.height=128;var vp=ju.getContext("2d"),v1=vp.createRadialGradient(64,64,0,64,64,64);for(let[n,t]of[[0,"#ffffffff"],[.12,"#ffffffb5"],[.4,"#ffffff39"],[1,"#ffffff00"]])v1.addColorStop(n,t);vp.fillStyle=v1;vp.fillRect(0,0,128,128);var $a=new Qn(ju),$d=new Map;function kr(n,t,e,i,r,s,o=1){let a=r+":"+o;$d.has(a)||$d.set(a,new Ss({map:$a,color:r,depthWrite:!1,transparent:!0,opacity:o,blending:dr}));let c=new ro($d.get(a));return n.add(c),c.position.set(t,e,i),c.scale.setScalar(s),c}var iM=we(Za,new Cr(1050,64,32),new Ye({side:Yn,map:Hn.sky}));for(let n=0;n<3;n++){let t=[];for(let i=0;i<[15500,3e3,550][n];i++){let r=ie()*Ee,s=Math.acos(ie()*2-1);t.push(740*Yt(r)*Yt(s),740*de(s),740*de(r)*Yt(s))}let e=new ke;e.setAttribute("position",new ce(t,3)),Za.add(new Pl(e,new va({size:[1,1.45,2.5][n],sizeAttenuation:!1,transparent:!0,opacity:[.48,.82,1][n],color:[11915262,16772566,16777215][n]})))}var mc=Ke(Za),rM=we(mc,new Cr(108,96,64),new zn({uniforms:{map:{value:Hn.world},tint:{value:new me(16777215)}},vertexShader:"varying vec3 N;varying vec2 U;void main(){N=normalMatrix*normal;U=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 N;varying vec2 U;uniform sampler2D map;uniform vec3 tint;
 void main(){vec3 n=normalize(N);float l=dot(n,normalize(vec3(-.86,.48,-.24)));
 vec3 c=texture2D(map,U).rgb*(.042+max(0.,l)*1.55)+vec3(.002,.006,.019);
 c+=pow(1.-max(0.,dot(n,normalize(vec3(-.34,-.15,1.)))),3.)*vec3(.18,.59,1.)*smoothstep(-.33,.7,l);
 gl_FragColor=vec4(c*tint,1.);
 #include <colorspace_fragment>
 }`}));kr(mc,0,0,0,4355838,346,.49);var un=new Vu(1,1,1,1,.118),an=Ke(Qi),yn=15065555,Vr=10701109,Y=9409427,Ut=3817540,Gt=1448737,Ht=11842732,Wn=12949842,ja=[],Hu=new Re;function Ot(n,t,e,i,r,s=0,o=0){let a=Hu;Hu=a.clone().multiply(new Re().makeRotationFromEuler(new Bn(s,i,o,"YXZ")).setPosition(n,t,e)),r(),Hu=a}function Pe(n,t,e,i,r,s=1,o=1,a=1,c=0,l=0,h=0,u=!1){let f=new Re().makeRotationFromEuler(new Bn(c,l,h,"YXZ")).scale(new xn(s,o,a)).setPosition(e,i,r);ja.push({g:n,c:t,mat:f.premultiply(Hu),light:u})}var w=(...n)=>Pe(xp,...n),It=(n,t,e,i,r,s,...o)=>Pe(_p,n,t,e,i,r,s,r,...o);function _e(n,t,e,i){let r=new xn(...t),s=new xn(...e),o=r.clone().lerp(s,.5),a=new Bn().setFromQuaternion(new Ei().setFromUnitVectors(y1,s.clone().sub(r).normalize()),"YXZ");It(n,...o.toArray(),i,r.distanceTo(s),a.x,a.y,a.z)}function Xn(n){for(let t of[!1,!0]){let e=ja.filter(a=>a.light===t),i=new Map,r=t?new Ye:n===En?new ln({map:Hn.metal,roughness:.67,metalness:.142,side:ti}):new ln({map:Hn.metal,metalness:.25,roughness:.56,side:ti}),s=[],o=[];for(let a of e)if(a.g===xp||a.g===_p||a.g===df||a.g===un)i.has(a.g)||i.set(a.g,[]),i.get(a.g).push(a);else{let c=a.g.index?a.g.toNonIndexed():a.g.clone();c.applyMatrix4(a.mat);let l=c.attributes.position.count,h=new me(a.c),u=new Float32Array(l*3);for(let f=0;f<l;f++)h.toArray(u,f*3);c.setAttribute("color",new In(u,3)),(a.g.armor&&n===an?o:s).push(c)}if(o.length){let a=r.clone();a.map=Hn.armor,a.bumpMap=Hn.armor,a.bumpScale=.024,a.roughness=.69,a.vertexColors=!0,we(n,jd(o),a)}if(s.length){let a=r.clone();a.vertexColors=!0,we(n,jd(s),a)}for(let[a,c]of i){let l=new Il(a,r,c.length);c.forEach((h,u)=>{l.setMatrixAt(u,h.mat),l.setColorAt(u,new me(h.c))}),n.add(l)}}ja=[]}var sM=0;function Wu(n,t,e){let i=new ke,r=[],s=[];function o(c,l,h){for(let u of[c,l,h])r.push(...u),s.push((u[0]+u[1])*.19,u[2]*.19)}let a=n.map(([c,l,h])=>[c,l-t,h]);for(let c=1;c<n.length-1;c++)o(n[0],n[c],n[c+1]);for(let c=1;c<n.length-1;c++)o(a[0],a[c+1],a[c]);if(n.forEach((c,l)=>{let h=(l+1)%n.length;o(c,a[l],a[h]),o(c,a[h],n[h])}),n.length===4&&t>.09){let c=sM++*37%64,l=[0,1,2,0,2,3],h=[];for(let u of l)h.push((c%8+([1,2].includes(u)?.998:.002))/8,(Math.floor(c/8)+(u>1?.998:.002))/8);for(let u=0;u<12;u++)s[u]=h[u];for(let u=12;u<s.length;u++)s[u]*=.17;i.armor=!0}i.setAttribute("position",new ce(r,3)),i.setAttribute("uv",new ce(s,2)),i.computeVertexNormals(),Pe(i,e,0,0,0)}function cc(){let n=ie();return n<.033?10112317:n<.048?13149551:n<.1?9867658:n<.3?12368562:[yn,14013644,15854556,13223872][Math.floor(ie()*4)]}function be(n,t,e,i,r,s,o=wt/2,a=0){Pe(new Ts(i,r,6,36),s,n,t,e,1,1,1,o,a)}function oM(n,t,e,i,r,s){for(let o=0;o<s;o++)w([Y,Ut,Ht,Gt,yn][o%5],n+i*(ie()-.5),t+.068,e+r*(ie()-.5),.065+ie()*.21,.07+ie()*.22,.11+ie()*.47)}It(Ut,0,0,0,12.24,1.38);for(let n of[0,wt])Ot(0,0,0,0,()=>{Pe(new kn(2.15,12.56,1.43,96),5264467,0,1.36,0);let t=e=>2.5-.143*e;for(let e=0;e<52;e++){let i=e*Ee/52,r=(e+1)*Ee/52,s=2.22;for(let o=0;o<5;o++){let a=o===4?12.76:4.3+o*2.02+ie()*.94,c=ie()*.088,l=(h,u)=>[Yt(h)*u,t(u)+c,de(h)*u];Wu([l(i+.0015,s),l(i+.0015,a),l(r-.0015,a),l(r-.0015,s)],.16,cc()),s=a+.034}Ot(0,0,0,(i+r)/2,()=>{for(let o=0;o<10;o++){let a=3.1+ie()*9.36,c=(ie()-.5)*a*.086;w(o%3?Ht:Ut,c,t(a)+.1,a,.08+ie()*.18,.046,.075+ie()*.34,.142)}e%4===0&&(w(Gt,0,1.32,8.6,.83,.12,2.26,.14),oM(0,1.47,8.42,.71,1.72,16))})}It(Y,0,2.15,0,2.52,.41),It(yn,0,2.41,0,2.23,.23),be(0,2.55,0,1.84,.11,Ut),It(Ht,0,2.59,0,1.66,.22),It(Gt,0,2.72,0,.9,.12),be(0,2.78,0,.94,.074,yn);for(let e=0;e<8;e++)w(Y,0,2.8,0,1.81,.07,.056,0,e*wt/8);for(let e of[-1,1]){w(Y,e*.44,2.99,-.55,.48,.5,1.5);for(let i of[2.89,3.15])_e(Ut,[e*.44,i,-1],[e*.44,i,-4.16],.083),_e(Ht,[e*.44,i,-1],[e*.44,i,-2.52],.139)}},0,n);for(let n=0;n<144;n++)Ot(0,0,0,n*Ee/144,()=>{w(Ut,0,0,12.26,.53,1.24,.33);for(let t=0;t<5;t++)w(t%3?Y:Ht,ie()*.38-.19,ie()*.92-.46,12.47,.19+ie()*.27,.08+ie()*.21,.22+ie()*.32);(n<19||n>125)&&(w(Gt,0,0,12.78,.59,1.28,.22),w(4833279,0,0,12.92,.557,.94,.1,0,0,0,!0),w(14680063,0,0,12.99,.53,.59,.08,0,0,0,!0),n%2===0&&kr(an,Yt(n*Ee/144)*13.14,0,de(n*Ee/144)*13.14,2665471,4.9,.73))});for(let n of[-1,1]){Ot(n*10.56,0,0,n*wt/2,()=>{w(Y,0,0,-2.9,4.15,2.44,10);for(let e=0;e<10;e++)w(cc(),0,1.75-.057*e,-6.8+e*.96,3.95,.26,.924,.05);It(Ht,0,0,2.2,1.53,1.33,wt/2),It(Ut,0,0,2.95,1.22,.22,wt/2),be(0,0,3.1,1.26,.15,yn,0),It(Y,0,0,3.11,.94,.13,wt/2);for(let e=0;e<8;e++)w(Ut,0,0,3.2,1.79,.1,.09,0,0,e*wt/8)});let t=(e,i,r)=>[n*(1.46+(1.49+(22-e)*.473)*i),r,-e];Wu([t(6,0,.59),t(6,1,.59),t(22,1,.59),t(22,0,.59)],1.28,Ut);for(let e=0;e<9;e++)for(let i=0;i<3;i++){let r=6+e*1.78,s=ri(22,r+1.735),o=i/3+.007,a=(i+1)/3-.007,c=1.62-(r-6)*.056;Wu([t(r,o,c),t(r,a,c),t(s,a,c-.1),t(s,o,c-.1)],c-.49,cc()),Wu([t(r,o,-.65),t(r,a,-.65),t(s,a,-.65),t(s,o,-.65)],.42,cc())}for(let e=0;e<35;e++)w(e%3?Y:Ht,n*1.46,ie()*.66-.33,-8-e*.393,.31,.21,.33),w(Ut,n*(3+(14-e*.393)*.473),0,-8-e*.393,.19,.74,.31,0,n*.43);for(let e of[11.94,16.92]){let i=n*(e>14?3.14:4.21),r=1.7-(e-6)*.056;It(Gt,i,r,-e,1.03,.088);for(let s=0;s<115;s++)ie()}w(Gt,n*2.17,.07,-22,.86,.49,.14),w(16771786,n*2.17,.07,-22.09,.54,.21,.13,0,0,0,!0),kr(an,n*2.17,.07,-22.25,16768424,1.72)}w(Ut,0,0,-9.34,2.82,2.65,7.67);for(let n=0;n<9;n++)w(cc(),0,1.91-n*.051,-5.71-n*.83,2.68,.32,.79,-.06);for(let n of[-1,1])_e(Y,[n,1.82,-5],[n,1.48,-13],.09);for(let n=0;n<6;n++){let t=(n%3-1)*3.33,e=(n<3?5.91:9.12)-sn(t)*.14,i=2.71-.143*Math.hypot(e,t);Ot(t,i,e,0,()=>{It(Ut,0,0,0,1.62,.14),It(Gt,0,.1,0,1.31,.18),be(0,.19,0,1.36,.12,Y),be(0,.19,0,1.19,.046,Ht);for(let r=-7;r<=7;r++)w(5593953,r*.145,.214,0,.048,.042,2*Math.sqrt(1.33-(r*.145)**2));for(let r=-2;r<=2;r++)w(Ut,0,.234,r*.41,2*Math.sqrt(1.35-(r*.41)**2),.06,.081)},.14)}_e(Ht,[5.6,0,-4.23],[11.06,0,-8.67],1.68);Ot(11.05,0,-9.48,0,()=>{It(yn,0,0,0,1.84,5.2,wt/2);for(let n=0;n<8;n++)be(0,0,2.53-n*.719,1.833,n%3?.04:.105,n%3?Y:Ht,0);for(let n=0;n<10;n++){let t=n*Ee/10;_e(Y,[1.8*Yt(t),1.8*de(t),-2.56],[1.154*Yt(t),1.154*de(t),-5.238],.079)}for(let n=0;n<3;n++)be(0,0,-2.61-1.31*n,1.77-.33*n,.102,yn,0);for(let n=0;n<3;n++)w(Y,0,0,-5.25,2.24,.085,.07,0,0,n*wt/3);It(Gt,0,0,-5.29,.42,.066,wt/2)});It(Ut,-6.45,1.77,-4.8,1.44,.45);It(yn,-6.45,2.04,-4.8,1.18,.22);w(Y,-6.45,2.76,-4.8,.64,1.53,.77);var pf=Ke(an,-6.45,3.92,-4.8);pf.name="Rotating sensor dish";pf.rotation.y=-.48;var aM=ja;ja=[];Ot(0,0,0,0,()=>{Pe(new Cr(3.74,42,12,0,Ee,0,.72),yn,0,-3.74,0),be(0,-.918,0,2.46,.071,Y);for(let n=0;n<12;n++)_e(Ht,[0,0,0],[2.46*Yt(n*wt/6),-.918,2.46*de(n*wt/6)],.04);_e(Ut,[0,0,0],[0,-1.48,0],.092),It(Ht,0,-1.46,0,.26,.27);for(let n=1;n<4;n++){let t=n*.175;be(0,3.74*de(t)-3.74,0,3.74*Yt(t),.028,Y)}for(let n=0;n<4;n++){let t=wt*.5*n;_e(Y,[1.16*Yt(t),-.19,1.16*de(t)],[0,-1.52,0],.037)}},2.19);Xn(pf);ja=aM;for(let n of[-1,1]){for(let t=0;t<4;t++){let e=n*(2.87+t*.2);_e(t%2?Ht:Y,[e,1.41,-12.88],[e,1.24,-14.92],.051),_e(t%2?Ht:Y,[e,1.24,-14.92],[e-n*.58,1.15,-15.68],.051)}for(let t=0;t<12;t++){let e=9+t;w(t%4?Ht:Ut,n*1.69,1.75-(e-6)*.056,-e,.14,.05,.34)}}function lM(n,t,e,i,r){Ot(n,t,e,0,()=>{w(Gt,0,0,0,i,.14,r);for(let s of[-1,1])w(Y,s*i*.51,.084,0,.056,.147,r+.14),w(Ht,0,.093,s*r*.51,i+.08,.105,.066);for(let s=0;s<3;s++){let o=i*(s-1)*.24;_e(s===1?7561290:Y,[o,.114,-r*.45],[o,.114,r*.415],.053);for(let a of[-.34,.11,.39])w(Ut,o,.124,r*a,.142,.137,.054)}for(let s=0;s<5;s++){let o=(s%2?-.29:.29)*i,a=(s-2)*r*.17;w(Y,o,.15,a,.22,.15,.22),w(Ut,o,.239,a,.14,.03,.13)}})}for(let n=0;n<52;n++)Ot(0,0,0,(n+.5)*Ee/52,()=>{Ot(0,1.36,8.6,0,()=>{if([7,10,17,21,31,35,40,43,46].includes(n)&&lM(0,.08,.61,.79,2.03),n%3!==0){for(let t of[-1,1])w(n%4?Y:Ht,t*.055,.128,1.56,.059,.057,2.58);for(let t=0;t<3;t++)w(Ht,0,.148,.38+t*.97,.217,.059,.083)}for(let t=0;t<3;t++)w(n%3?Ut:Ht,(t-1)*.22,.123,3.85,.17,.082,.36)},.141)});for(let n of[-1,1]){for(let t=0;t<4;t++){let e=n*(5.52+t*.17);_e(t%2?Y:Ut,[e,1.84,1.74],[e,1.56,5.96],.062),_e(Y,[e,1.56,5.96],[e+n*1.36,1.22,7.6],.062)}for(let t=0;t<11;t++){let e=-9.25-t*1.07,i=n*(2.73+(22+e)*.467),r=1.7+(e+6)*.056;w(Ut,i,r,e,.285,.107,.57,0,n*.432),w(Ht,i,r+.06,e,.171,.046,.38,0,n*.432);for(let s=0;s<3;s++){let o=n*(1.7+s*.1);w(t%4===1?Y:Ht,o,r-.023,e,.058,.08,1.056,-.056)}}for(let t=0;t<3;t++)_e(t===1?Ht:Y,[n*1.285,t*.19-.22,-13.32],[n*1.285,t*.19-.22,-21.84],.038);for(let t=0;t<12;t++){let e=t*wt/6;w(Y,n*13.53,1.073*Yt(e),1.073*de(e),.17,.143,.16,-e)}Ot(n*9,1.64,0,n*wt/2,()=>{for(let t of[-1,1]){w(Ut,t*1.51,0,0,.37,.12,6,.054);for(let e=0;e<22;e++)w(Ht,t*1.51,.117-(e-11)*.014,(e-11)*.26,.29,.075,.094)}},.049)}for(let n=0;n<22;n++){let t=Ee*n/22;Ot(11.05,0,-9.48,0,()=>{w(n%5?Ht:Vr,0,1.835,1.18,.431,.078,1.13),w(n%3?Y:Ht,0,1.836,-1.4,.446,.083,1.53);for(let e of[-2.3,-1.52,.42,1.84])w(Ut,0,1.89,e,.137,.033,.071)},0,t)}for(let n=0;n<6;n++){let t=(n%3-1)*3.33,e=(n<3?5.91:9.12)-sn(t)*.14,i=2.71-.143*Math.hypot(e,t);Ot(t,i,e,0,()=>{for(let r=-13;r<=13;r++)w(5528417,0,.251,r*.081,2*Math.sqrt(1.34-(r*.081)**2),.024,.017);for(let r=0;r<16;r++){let s=r*Ee/16;w(Ht,1.36*Yt(s),.315,1.36*de(s),.089,.085,.091,0,s)}},.14)}for(let n=0;n<132;n++){let t=n*2.4,e=3.6+ie()*8.45;Ot(0,0,0,t,()=>Ot(0,2.635-.143*e,e,0,()=>{w(Y,0,0,0,.32,.066,.46),w(Ht,0,.041,0,.263,.034,.382);for(let i=0;i<4;i++)w(Ut,0,.062,(i-1.5)*.071,.171,.021,.031)},.142))}function cM(n,t,e){Ot(n,t,e,0,()=>{It(2104862,0,0,0,.972,.129);for(let[i,r,s,o]of[[1.01,.073,.048,Y],[.94,.093,.024,Ht],[.875,.08,.025,Gt]])be(0,r,0,i,s,o);for(let i=0;i<24;i++)Ot(0,0,0,i*Ee/24,()=>{w(i%3?Y:Ut,0,.101,.895,.093,.057,.087),i%2===0&&It(Ht,0,.144,.895,.019,.033)});for(let i=0;i<4;i++){let r=(i-1.5)*.231;It(i%2?7496532:Y,r,.15,0,.087,1.25,wt/2);for(let s of[-.52,-.17,.43])It(mf,r,.15,s,.113,.049,wt/2);Gr(i===1?10843982:4540233,[[r,.215,-.606],[r-.08,.277,-.375],[r+.12,.278,.12],[r+.066,.225,.58]],.026)}for(let i of[-1,1]){w(Y,i*.607,.14,0,.257,.16,.782);for(let r=0;r<6;r++)w(Ut,i*.607,.239,r*.103-.282,.19,.035,.05);for(let r of[-1,1]){let s=i*.456,o=r*.568;It(Y,s,.145,o,.151,.142),It(Gt,s,.228,o,.099,.041),It(Ht,s,.262,o,.056,.057)}}},-.056)}var mf=4868934;for(let n of[-1,1]){for(let t of[11.94,16.92])cM(n*(t>14?3.14:4.21),1.715-(t-6)*.056,-t);for(let t=0;t<13;t++){let e=9+t*.97,i=n*(2.993+(22-e)*.473);Ot(i,0,-e,n*.442,()=>{w(2105893,0,-.052,0,.134,1.176,1.092);for(let r=0;r<3;r++){w(r%2?Y:mf,n*.078,.246-r*.275,0,.09,.09,.966);for(let s of[-1,1])w(10459276,n*.145,.246-r*.275,s*.341,.104,.145,.066)}w(Y,n*.157,.058,-.074,.131,.472,.313);for(let r=0;r<4;r++)w(Ut,n*.224,.205-.102*r,-.073,.037,.057,.244)})}for(let t=0;t<8;t++){let e=-6.043-t*.929;Ot(n*.808,2.06-t*.057,e,0,()=>{w(Y,0,0,0,.706,.111,.772),w(Ht,0,.067,0,.64,.066,.699);for(let i of[-1,1])for(let r of[-1,1])It(Ut,r*.261,.104,i*.29,.029,.017);if(t%2===0)for(let i=0;i<7;i++)w(Ut,0,.111,i*.079-.237,.432,.027,.047)},-.056)}for(let t of[-1,1]){let e=n*(1.83+.045*t);Gr(Y,[[e,1.28,-13.42],[e,1.167,-15.09],[e+n*.22,.997,-18.388],[e+n*.54,.883,-19.02]],.034)}for(let t=0;t<6;t++){let e=n*(5.313+t*.159);Gr(t%3?Y:7431254,[[e,1.904,2.33],[e,1.72,4.38],[e+.37*n,1.525,5.56],[e+.51*n,1.386,6.05]],.044)}}for(let n=0;n<6;n++){let t=(n%3-1)*3.33,e=(n<3?5.91:9.12)-sn(t)*.14,i=2.71-.143*Math.hypot(e,t);Ot(t,i,e,0,()=>{be(0,.161,0,1.542,.045,11840667);for(let r=0;r<14;r++)Ot(0,0,0,r*Ee/14,()=>{w(3750455,0,.138,1.456,.151,.057,.076),w(Y,0,.167,1.465,.084,.043,.082)})},.14)}for(let n=0;n<13;n++)Ot(0,0,0,(n-6)*.099,()=>{for(let t=0;t<3;t++)w(t===2?6379600:8748401,(t-1)*.343,1.016,11.796,.323,.144,1.392,.145);for(let t=0;t<9;t++)w(3421235,(t-4)*.098,1.109,11.704,.051,.031,.94,.145)});Ot(11.05,0,-9.48,0,()=>{for(let n=0;n<12;n++)Ot(0,0,0,0,()=>{w(3552822,0,1.44,-2.678,.648,.092,.24);for(let t=-2;t<3;t++)w(t%2?8498399:16760948,t*.107,1.386,-2.71,.057,.029,.063,0,0,0,t%3!==0);w(3750974,0,1.824,-2.417,.85,.136,.161);for(let t=-2;t<=2;t++)w(Y,t*.143,1.894,-2.419,.09,.054,.076)},0,n*Ee/12);for(let n=0;n<10;n++)Ot(0,0,0,0,()=>{w(11315870,0,1.503,-3.906,.134,.098,2.81,-.255),w(5723988,0,1.556,-3.905,.043,.017,2.468,-.255);for(let t=0;t<6;t++)w(Ht,0,1.881-t*.122,-2.701-t*.485,.081,.057,.076,-.255)},0,n*Ee/10);w(Gt,0,-.583,-4.137,1.94,.58,1.092);for(let n=-6;n<=6;n++){w(4475728,n*.13,-.263,-4.18,.105,.056,.517);for(let t=0;t<3;t++)w(t===0?16767922:9159915,n*.13,-.219,-4.035-t*.087,.06,.022,.033,0,0,0,(n+t)%3!==0)}for(let n of[-1,1])Pe(un,6508597,n*.592,-.021,-3.156,.519,.994,.257),Pe(un,8811088,n*.592,.478,-3.156,.485,.243,.286);for(let n=0;n<3;n++)be(0,0,-2.648-1.293*n,1.815-.318*n,.058,Y,0)});var hM=new wa({color:1517112,metalness:.36,roughness:.18,transparent:!0,opacity:.56,depthWrite:!1,side:lr}),M1=we(an,new kn(1.772,1.099,2.656,30),hM,11.05,0,-13.39);M1.rotation.x=wt/2;for(let n of[-1,1]){Ot(n*7.64,-1.486,-.816,n*.14,()=>{w(Y,0,0,0,2.93,.276,5.47);for(let t=0;t<8;t++){w(t===4?9735296:Ht,0,-.178,t*.638-2.216,2.71,.129,.597);for(let e of[-1,1])w(Ut,e*1.21,-.256,t*.638-2.216,.084,.051,.22)}for(let t of[-1,1]){It(Y,1.463*t,-.164,0,.127,4.88,wt/2);for(let e=0;e<6;e++)It(Ut,1.463*t,-.164,e*.817-2,.143,.133,wt/2)}});for(let t=0;t<3;t++){let e=n*(3.28+t*.259);Gr(t===0?Y:mf,[[e,-1.89,3.31],[e,-1.8,4.65],[e+n*.723,-1.59,5.69],[e+n*1.02,-1.542,6.94]],.078)}}var S1=[[0,-8],[-5.75,4.72],[5.75,4.72]];for(let[n,t]of S1)Ot(n,-1.54,t,0,()=>{It(5328456,0,0,0,1.91,.42),be(0,-.237,0,1.831,.069,Y),It(2434851,0,-.235,0,1.49,.147);for(let e=0;e<12;e++)Ot(0,0,0,e*wt/6,()=>{w(Ht,0,-.29,1.636,.524,.116,.262),w(Ut,0,-.357,1.636,.212,.034,.128)})});for(let n of[-1,1])Ot(n*10.56,0,0,n*wt/2,()=>{for(let[t,e,i,r]of[[3.165,1.12,.035,Y],[3.24,.947,.062,Ht],[3.262,.736,.037,Y],[3.256,.276,.072,Ut]])be(0,0,t,e,i,r,0);It(Y,0,0,3.277,.228,.072,wt/2),It(Gt,0,0,3.315,.129,.028,wt/2);for(let t=0;t<24;t++)Ot(0,0,0,0,()=>{w(t%3?6578267:Ht,0,1.075,3.193,.142,.163,.073),It(Ut,0,1.075,3.247,.034,.032,wt/2),t%3===0&&(w(Y,0,.534,3.273,.07,.437,.051),w(Ht,0,.649,3.323,.112,.096,.059)),t%2===0&&w(t===0||t===12?Vr:yn,0,1.534,2.307,.707,.054,1.014)},0,t*Ee/24);for(let t=0;t<9;t++){let e=1.921-.057*t,i=-6.8+t*.96;w(Y,0,e,i+.406,2.457,.032,.046,.05);for(let r of[-1,1])w(Ut,r*1.097,e,i-.064,.179,.056,.267,.05),w(Ht,r*1.097,e+.032,i-.055,.111,.041,.153,.05);if(t===2||t===6)for(let r=0;r<9;r++)w(4407100,(r-4)*.138,e+.026,i,.077,.073,.411,.05)}});Ot(8.33,0,-6.45,Math.atan2(5.46,-4.44),()=>{for(let n=0;n<5;n++)be(0,0,(n-2)*1.047,1.695,n%2?.037:.061,n%2?Y:Ut,0);for(let n=0;n<20;n++)Ot(0,0,0,0,()=>{for(let t=0;t<4;t++){let e=(t-1.5)*1.047;if(w([12894126,11446687,13223097,14604489][(n*3+t)%4],0,1.671,e,.481,.054,.993),w(Y,0,1.709,e+.339,.131,.032,.095),(n+t)%4===0)for(let i=-1;i<=1;i++)w(Ut,i*.077,1.707,e-.084,.042,.036,.282)}},0,n*Ee/20)});for(let[n,t]of[[1.63,Y],[1.266,Ht],[.883,Ut],[.78,yn]])be(11.05,0,-6.839,n,.044,t,0);for(let n=0;n<16;n++)Ot(11.05,0,-6.811,0,()=>{w(n%5?Y:Ht,0,1.436,0,.267,.242,.107),w(Ut,0,1.428,.059,.124,.093,.041),w(Y,0,.992,0,.062,.316,.115)},0,n*wt/8);It(4737353,11.05,0,-6.826,.712,.118,wt/2);for(let n=-4;n<=4;n++)w(Ut,11.05,.124*n,-6.745,2*Math.sqrt(.423-(n*.124)**2),.057,.055);for(let n=-18;n<=18;n++)Ot(0,0,0,n*Ee/144,()=>{for(let t of[-1,1])w(Y,0,.532*t,12.905,.592,.106,.192),w(n%4?Ht:Y,0,.665*t,12.752,.556,.154,.467),w(Ut,0,.655*t,12.987,.29,.074,.059);w(6188402,0,0,12.998,.025,.961,.064),n%3===0&&w(Ht,0,.001,12.994,.054,.962,.066)});Xn(an);var bc=Ke(an);bc.name="Landing gear";for(let[n,t]of S1)Ot(n,0,t,0,()=>{It(Ut,0,-2.01,0,1.061,.56);for(let e=0;e<7;e++)It(e%2?Y:5591884,0,-2.3-e*.097,0,.836-e*.054,.096);It(12303802,0,-3.506,0,.393,1.52);for(let e of[-1,1]){w(Ht,e*.898,-2.52,0,.123,1.466,1.947,0,0,-e*.435);for(let i=0;i<5;i++)w(Ut,e*(.613+.122*i),-1.994-i*.247,0,.18,.093,1.957,0,0,-e*.435);_e(Ut,[e*.661,-2.146,0],[e*.867,-3.41,.499],.153),_e(Y,[e*.867,-3.41,.499],[e*.406,-4.204,0],.129);for(let i of[-1,1])_e(9667184,[e*.649,-2.358,i*.488],[e*.683,-4.294,i*.921],.097),It(Y,e*.726,-4.312,i*.923,.26,.291,0,0,wt/2)}w(Ut,0,-4.356,0,1.77,.48,2.214),w(Y,0,-4.683,0,2.242,.199,2.637);for(let e=-4;e<=4;e++)w(mf,0,-4.83,e*.291,2.139,.096,.232);for(let e of[-1,1])w(Ht,0,-4.551,e*1.518,2.242,.176,.582,e*.486)});Xn(bc);bc.visible=!1;var lp=new qi;for(let n of an.children)n.isMesh&&lp.expandByObject(n);var uM=34.52/(lp.max.z-lp.min.z);an.scale.setScalar(uM);an.updateMatrixWorld(!0);var er=Qi.children.find(n=>n.isDirectionalLight);bn.shadowMap.enabled=!0;bn.shadowMap.type=Wh;er.position.set(-38,29,-20);er.intensity=3.89;er.castShadow=!0;Object.assign(er.shadow.camera,{near:4,far:95,left:-21,right:21,top:21,bottom:-21});er.shadow.mapSize.set(2048,2048);er.shadow.bias=-14e-5;er.shadow.normalBias=.017;er.shadow.autoUpdate=!1;er.shadow.needsUpdate=!0;an.traverse(n=>{n.isMesh&&n!==M1&&!n.material.isMeshBasicMaterial&&(n.castShadow=!0,n.receiveShadow=!0)});var Bo=16755776,qs=8183551;function ls(n,t,e,i,r){Ot(n,t,e,0,()=>{w(2369577,0,0,0,i,r,.113);let s=i>.87?4:3;for(let o=0;o<s;o++){let a=i/s,c=(o-(s-1)*.5)*a;w(1316633,c,0,.06,a-.012,r*.94,.049);for(let h of[-1,1])w(9803673,c+h*(a*.5-.019),r*.412,.089,.009,.009,.013);let l=Math.floor(ie()*4);for(let h=0;h<5;h++)for(let u=0;u<3;u++){let f=c+(u-1)*a*.27,d=r*(h-2)*.154,g=[16774089,16759609,16727078,3642111][Math.floor(ie()*4)];if(l===0&&h<3||l===1&&u===0)w(5001298,f,d,.095,a*.139,r*.105,.019),w(ie()<.5?11184029:3289911,f,d+.007,.118,.009,r*.049,.048,.313);else if(l===2&&h%2)It(7039585,f,d,.109,ri(a*.093,.019),.036,wt/2);else{let x=ie()>.52;w(x?g:3684666,f,d,.099,a*(l===3?.181:.116),r*(l===3?.069:.032),.01,0,0,0,x)}}}})}for(let n=0;n<12;n++)Ot(0,0,0,0,()=>{w(Ut,0,2.45,-1.08,1.377,.19,2.42),w(Y,0,2.321,-1.29,1.24,.079,1.89),w(16772558,0,2.242,-1.92,1.08,.071,.087,0,0,0,!0),_e(Gt,[0,2.46,-2.15],[0,1.85,-3.74],.095),_e(Y,[0,2.44,-2.15],[0,1.84,-3.74],.055),Ot(0,2.242,-1.18,0,()=>ls(0,0,0,1.1,1.15),wt/2)},0,(n+.5)*wt/6);be(0,0,-2.16,2.42,.156,Ut,0);be(0,0,-3.74,1.85,.104,Gt,0);be(0,0,-3.72,1.78,.029,Y,0);for(let n=-3;n<=3;n++)Ot(n*.63,-1.03+.033*sn(n),-1.94+.065*n*n,-n*.174,()=>{if(w(Ut,0,0,0,.67,.76,.46),ls(0,.09,.213,.575,.43),n%2===0){w(2639189,0,.195,.327,.4,.145,.017,0,0,0,!0);for(let t=0;t<8;t++)w(qs,(t-3.5)*.043,.18,.34,.025,ie()*.1,.02,0,0,0,!0)}},-.3);var fM=[];function Mp(n,t,e,i,r,s,o=0){let a=document.createElement("canvas");a.width=768,a.height=320;let c=a.getContext("2d");c.fillStyle="#192126",c.fillRect(0,0,768,320),c.font="bold 14px monospace",c.textAlign="center";for(let h=0;h<6;h++){let u=127*h+6;c.fillStyle="#05080c",c.fillRect(u,5,122,310),c.fillStyle="#293139",c.fillRect(u+3,8,116,304),c.fillStyle="#adb3ac",c.fillText(["NAV","THRUST","DRIVE","TEMP","AUX","POWER"][h],u+61,29);for(let f=0;f<4;f++)for(let d=0;d<4;d++){let g=u+15+f*24,x=42+d*21;c.fillStyle="black",c.fillRect(g,x,21,17),c.fillStyle=ie()>.53?["#ff9850","#ff4435","#96ebff","#fff2bc"][d]:"#484a4a",c.fillRect(g+3,x+3,15,11)}c.fillStyle="#050a0e",c.fillRect(u+9,136,104,94),c.strokeStyle=h%2?"#67c9f7":"#efac61",c.lineWidth=2,c.beginPath(),c.arc(u+61,184,36,wt*.76,wt*2.24),c.stroke();for(let f=0;f<17;f++){let d=wt*(.76+f*.0925);c.beginPath(),c.moveTo(u+61+27*de(d),184+27*Yt(d)),c.lineTo(u+61+33*de(d),184+33*Yt(d)),c.stroke()}c.strokeStyle="white",c.beginPath(),c.moveTo(u+61,184),c.lineTo(u+34+ie()*57,164),c.stroke(),c.fillStyle="#bdeaff",c.fillText((ie()*100).toFixed(2),u+61,210);for(let f=0;f<4;f++){let d=u+16+24*f;c.fillStyle="#101316",c.fillRect(d,243,18,51),c.fillStyle="#8c9190",c.fillRect(d+2,245+ie()*27,14,18)}}let l=new Qn(a);l.colorSpace=$e,l.anisotropy=8,fM.push(l),we(n,new Mn(r,s),new Ye({map:l}),t,e,i).rotation.y=o}for(let n of[-1,1]){Mp(zr,n*.71,-.868,-1.477,.75,.323,-n*.176);for(let t=0;t<9;t++){let e=n*(.27+t*.134);w(t%2?Y:Gt,e,-.718,-1.635,.118,.063,.133),_e(Ht,[e,-.7,-1.625],[e,-.624,-1.58],.012),w(t%3?yn:Vr,e,-.621,-1.58,.052,.033,.046)}for(let t=0;t<5;t++){let e=(t-2)*.44;_e(t%2?Ut:Y,[n*(1.76+t*.036),-.371,-2.11],[n*(1.53+t*.036),-.476,-3.2],.026)}}for(let n=0;n<32;n++){let t=Ee*n/32;w(Y,1.825*Yt(t),1.825*de(t),-3.62,.074,.072,.058,0,0,-t)}for(let n of[-1,1]){for(let t=0;t<4;t++){let e=n*(.095+t*.052);_e(Y,[e,-1.07,-1.448],[e,-.741,-1.306],.011),It(t===0?Vr:1315861,e,-.737,-1.302,.032,.046,0,0,wt/2)}for(let t=0;t<6;t++)w(6382436,n*(.4+.093*t),-.698,-1.529,.074,.036,.059),w(t===0?Vr:1184790,n*(.4+.093*t),-.668,-1.522,.037,.054,.04)}for(let n=0;n<12;n++)Ot(0,0,0,0,()=>{w(Y,0,2.187,-2.106,1.1,.035,.058);for(let t of[-1,1]){w(Gt,t*.47,2.146,-1.56,.021,.044,1.12);for(let e=0;e<8;e++)w(9342596,t*.448,2.117,-1-e*.143,.019,.034,.022)}},0,(n+.5)*wt/6);for(let n of[-1,1]){Ot(n*.829,-1.05,-1.13,0,()=>{_e(Y,[0,-.28,-.253],[0,.022,.064],.042);for(let t of[-1,1])_e(Ut,[0,0,0],[t*.159,.057,0],.036),_e(Gt,[t*.159,.057,0],[t*.185,.251,-.032],.039),It(Y,t*.185,.244,-.03,.043,.021),It(Vr,t*.185,.26,-.03,.026,.012)});for(let t=0;t<5;t++){let e=n*(.23+t*.188);w(4473407,e,-1.167,-1.42,.175,.284,.142,-.53);for(let i=0;i<3;i++){let r=e+(i-1)*.042;It(Y,r,-1.095,-1.368,.017,.043,wt/2),_e(12170921,[r,-1.09,-1.349],[r,-1.071,-1.294],.009),w(i===0?7184590:16766360,r,-1.161,-1.286,.019,.013,.018,0,0,0,i===1)}}}Xn(zr);var dM=zr.children.filter(n=>n.isLight).map(n=>[n,n.intensity]),en=a1({cabin:zr,group:Ke,mesh:we,box:w,disc:It,local:Ot,bake:Xn,ring:be,line:_e,add:Pe,cushion:un,ball:df,tex:Hn}),wo=n1({group:Ke,mesh:we,box:w,disc:It,local:Ot,bake:Xn,ring:be,line:_e,add:Pe,cushion:un,tex:Hn}),hc=new Ei,Sp=new xn,b1=new xn,je=!1,yr=0,is=0,ss=!1,Mo=!1,Tc=0,c1=[!0,!1],Fs=()=>je&&!Se&&!gn;function T1(){hc.setFromEuler(new Bn(is,-yr,0,"YXZ")).premultiply(an.quaternion),Sp.set(0,0,-1).applyQuaternion(hc),b1.set(1,0,0).applyQuaternion(hc)}function bp(n){if(!(!Fs()||wn||_n)){if(wo.buttons[n].t=.16,n<2){il(5+n);return}n===2?(ss=!ss,us(ss?"\u7784\u51C6\u955C \xB7 2 \u500D":"\u7784\u51C6\u955C \xB7 \u6807\u51C6")):(Mo=!0,yr=Math.atan2(Yt(yr),de(yr)),us("\u5C04\u51FB\u53F0 \xB7 \u8FD4\u56DE\u6B63\u524D\u65B9")),Ve(n===2?370:140,722,.12,.031)}}function pM(){pi=!1,tr=[0,0],Me={},ii.clear(),Pi=0,Ki=rs=0,Tn.style.cursor=""}function gc(){if(!(wn||Se||_n||gn)){if(he==="hold"&&Ie&&!Ge){let n=Ie;Rn=!0,Wr("fly"),Tc=n}ue&&(Mi(),pM(),Sc=!1,je?(je=!1,Ws(...c1),us("\u5DF2\u8FD4\u56DE\u9A7E\u9A76\u4F4D")):(c1=[Rn,fs],Ws(!0,!1),yr=is=0,Mo=ss=!1,je=!0,T1(),us("\u62D6\u52A8\u63E1\u628A\u8F6C\u52A8\u3000\xB7\u3000\u6309\u7EA2\u952E\u6216\u7A7A\u683C\u5F00\u706B")),document.body.classList.toggle("gunnery",je),ct("gun").textContent=je?"\u9A7E\u9A76\u4F4D T":"\u5C04\u51FB\u53F0 T",Ve(je?99:372,je?458:103,.34,.053),Oe=!0)}}ct("gun").onclick=ct("sitGun").onclick=gc;for(let[n,t]of[...ct("gunKeys").children].entries())t.onclick=()=>bp(n);en.animate(0,0,0,0,0,0,!1);en.screens({contacts:[],speed:0,hp:100,boost:1,heat:0,wave:0,kills:0,clock:0,roll:0,offline:!0});var Eo=7688513,Nn=2369319,vi=7566194;function Gr(n,t,e,i=24){let r=new Qr(t.map(s=>new xn(...s)));Pe(new ws(r,i,e,8,!1),n,0,0,0)}function Gu(n){let t=new Sa,e=n[n.length-1];t.moveTo((e[0]+n[0][0])/2,(e[1]+n[0][1])/2);for(let i=0;i<n.length;i++){let r=n[i],s=n[(i+1)%n.length];t.quadraticCurveTo(r[0],r[1],(r[0]+s[0])/2,(r[1]+s[1])/2)}return new Xl(t,{depth:.026,curveSegments:4,bevelThickness:.021,bevelSize:.01,bevelSegments:4})}var mM=[Gu([[-.172,.93],[-.152,.65],[-.081,.63],[-.024,.607],[.138,.636],[.17,.76],[.147,.934]]),Gu([[-.14,.552],[.047,.599],[.158,.55],[.151,.429],[-.021,.411],[-.15,.452]]),Gu([[-.16,.023],[-.14,.31],[-.103,.407],[-.047,.315],[-.014,.027]]),Gu([[-.053,.386],[.144,.384],[.158,.033],[.018,.017],[.005,.246]])],Fi=-2.45,Bi=.62;Ot(Fi,.108,Bi,wt/2,()=>{for(let t=-6;t<=6;t++)Ot(0,0,0,t*.236,()=>{let e=t%3===0?12299928:13681578;w(Nn,0,.301,-1.416,.374,.41,.618),w(4932150,0,.514,-1.41,.37,.104,.638),Pe(un,e,0,.569,-1.425,.335,.143,.686),w(4603444,0,1.055,-1.739,.422,1.121,.208,-.104),Ot(0,.56,-1.578,0,()=>{for(let i=0;i<4;i++)Pe(mM[i],e,0,0,0,1,1,1);Pe(un,Ut,.141,.817,.066,.042,.109,.02);for(let i=0;i<3;i++)w(vi,.141,.785+i*.032,.079,.029,.012,.006)},-.104),w(Gt,0,1.642,-1.831,.452,.212,.261,-.33),Ot(0,1.656,-1.675,0,()=>{for(let i=0;i<4;i++){let r=(i-1.5)*.086;w(Nn,r,0,0,.074,.083,.028),(t+6+i)%3===0?It(Y,r,0,.036,.025,.052,wt/2):w([2397439,12119551,16467490,16756277][(t+6+i)%4],r,.014,.02,.039,.021,.018,0,0,0,ie()>.28)}},-.32),sn(t)===6&&Pe(un,4406841,Math.sign(t)*-.16,.856,-1.44,.146,.777,.706)});let n=new ql([[.39,.02],[.4,.05],[.377,.087],[.205,.13],[.198,.77],[.25,.806],[.49,.815],[.598,.87],[.611,.92],[.588,.957],[.512,.997],[.466,1.007]].map(t=>new At(...t)),96);Pe(n,9142643,0,0,0);for(let t of[.064,.131,.754,.799])be(0,t,0,t<.11?.375:.211,.016,Nn);It(Gt,0,1,0,.485,.019);for(let t=0;t<12;t++)for(let e=0;e<2;e++){let i=t*wt/6,r=i+wt/6,s=e?.244:.047,o=e?.463:.242;Pe(new bs(s,o,10,1,i,r-i),(t+e)%2===0?15657173:1184788,0,1.012,0,1,1,1,-wt/2)}It(Y,0,1.014,0,.047,.006);for(let t=0;t<36;t++)Ot(0,0,0,t*wt/18,()=>{if(!(t%9>=6)){w(Gt,0,.98,.543,.081,.026,.047,.542);for(let e=-1;e<=1;e++)w(t%18<9?5291263:16465955,e*.019,.995,.551,.012,.009,.021,.542,0,0,!0)}});for(let t=0;t<4;t++)be(0,.853+.012*t,0,.584+t*.006,.006,Nn)});for(let n=-2;n<=2;n++){let t=n*.555;Ot(Fi,0,Bi,wt/2+t,()=>{w(4538427,0,2.484,-2.45,1.49,1.34,.261),w(2105115,0,2.588,-2.282,1.161,.932,.121);for(let e=-2;e<=2;e++){let i=e*.219;w(e%2?vi:5850421,i,2.555,-2.17,.18,.744,.16);for(let r=0;r<6;r++)w(r%2?Ut:Y,i,2.25+r*.094,-2.064,.145,.048,.082)}for(let e of[-1,1])Gr(e===1?Ut:Eo,[[e*.457,2.11,-1.98],[e*.612,2.56,-2.03],[e*.544,3.07,-2.04],[e*.344,3.32,-1.885],[e*.27,3.55,-1.31]],.046);w(Gt,0,1.995,-2.183,1.37,.184,.312),n%2===0&&w(16773071,0,2.013,-1.997,.788,.121,.087,0,0,0,!0)})}for(let n=2;n<=26;n++)Ot(0,0,0,n*Ee/28,()=>{if(![7,14,24.5].some(t=>sn(n-t)<1.48)){w(3749685,0,2.19,-5.33,1.28,3.93,.264);for(let t of[-1,1])w(6643282,t*.553,2.084,-5.097,.127,3.921,.281);if(n%5===0||n===14)for(let t=0;t<5;t++)w(8484454,0,.538+t*.49,-4.944,.957,.457,.415),w(2631973,0,.592+t*.49,-4.705,.443,.096,.061),w(Y,0,.59+t*.49,-4.666,.382,.045,.047);else if(n%3===0){Ot(0,1.4,-4.75,0,()=>ls(0,0,0,.927,1.314)),w(Gt,0,.84,-4.62,1.042,.382,.684);for(let t=0;t<4;t++)w(Y,0,.726+t*.072,-4.259,.755,.029,.081)}else{for(let t=0;t<3;t++)Pe(un,t%2?9735551:8419435,0,.764+t*.751,-4.973,1.01,.71,.284);for(let t=0;t<6;t++)w(Gt,0,2.753+t*.05,-4.891,.874,.023,.227)}if(n%4===0)for(let t=0;t<3;t++){let e=-.424+t*.093;Gr(t===1?9003078:Nn,[[e,.2,-4.52],[e,.94,-4.648],[e+.204,1.59,-4.505],[e,2.708,-4.585],[e,3.221,-4.235],[e,3.58,-2.401]],.045)}w(Gt,0,3.208,-4.801,1.21,.338,.335),n%3===1&&w(16772556,0,3.17,-4.615,.763,.14,.056,0,0,0,!0),w(4275511,0,3.814,-4.462,1.251,.196,1.556,.57),w(4341560,0,4.043,-2.653,.216,.354,4.186)}});for(let n=0;n<5;n++)be(0,3.383+n*.111,0,4.371-n*.139,.062,n===2?Eo:Nn);for(let n of[.24,1.042,2.4,3.58,4.75,5.44])Ot(0,0,0,n,()=>{for(let t=-2;t<=2;t++)Gr(t===1?Eo:3748910,[[t*.121,3.797,-1.46],[t*.127,3.682,-2.85],[t*.159,3.427,-3.542],[t*.168,2.637,-4.521]],.057);for(let t=0;t<6;t++)w(Y,0,3.72-t*.041,-1.764-t*.284,.711,.117,.052)});It(3355957,0,0,0,5.51,.18);It(7236710,0,4.48,0,6,.34);Xn(En);var ui=Ee/16,ni=Math.tan(ui/2),Ds=5.54,$i=8.14,uc=6.84,Ku=[0,4,8,14],Ao=9.45,Co=3.62,fi=[["\u524D\u90E8\u8D27\u68AF","FREIGHT LIFT",16762470,12.38],["\u4E8C\u53F7\u524D\u8D27\u8231","CARGO 02",16755796,13.22],["\u9A7E\u9A76\u8231","FLIGHT DECK",7723263,13.24],["\u751F\u547D\u7EF4\u6301\u8231","LIFE SUPPORT",7924681,12.22],["\u53F3\u8237\u6C14\u95F8","STBD AIRLOCK",16757601,12.65],["\u767B\u8239\u5761\u9053","BOARDING",16757601,12.27],["\u4E09\u53F7\u540E\u8D27\u8231","CARGO 03",16756051,12.22],["\u5DE5\u7A0B\u63A7\u5236\u5BA4","ENGINEERING",6607359,12.22],["\u8D85\u7A7A\u95F4\u5F15\u64CE\u8231","HYPERDRIVE",6667007,12.31],["\u9003\u751F\u8231","ESCAPE POD",16740680,12.18],["\u8239\u5458\u8231\u4E0E\u53A8\u623F","CREW / GALLEY",16764047,12.25],["\u76E5\u6D17\u4E0E\u6C34\u5FAA\u73AF","WATER SYSTEMS",8314858,12.16],["\u5DE6\u8237\u6C14\u95F8","PORT AIRLOCK",16759926,12.65],["\u52A8\u529B\u6838\u5FC3\u8231","POWER CORE",16745807,12.24],["\u901A\u8BAF\u4E0E\u7535\u8DEF\u8231","COMMS / RELAY",6604543,12.2],["\u4E00\u53F7\u524D\u8D27\u8231","CARGO 01",16757606,13.22]],Ii=(n,t,e=0)=>[Yt(ui*n)*t+de(ui*n)*e,-de(ui*n)*t+Yt(ui*n)*e];function cs(n,t){let e=(Math.round(Math.atan2(n,-t)/ui)+16)%16,i=ui*e;return[e,n*Yt(i)-t*de(i),n*de(i)+t*Yt(i)]}var wc=[];var Qd=new Map,vr=6972505,gf=3949638,Tp=(n,t)=>{let e=n+t;if(!Qd.has(e)){let i=Hn[n];Qd.set(e,new ln({map:i,bumpMap:i,bumpScale:.024,roughness:n==="lining"?.85:.61,metalness:n==="lining"?.035:.38,color:t,side:ti}))}return Qd.get(e)};function xc(n,t,e,i,r,s,o,a=0,c=0,l=16777215,h=1,u=1){let f=new Mn(s,o),d=f.attributes.uv;for(let x=0;x<4;x++)d.setXY(x,d.getX(x)*h,d.getY(x)*u);let g=we(n,f,Tp(t,l),e,i,r);return g.rotation.set(c,a,0,"YXZ"),g}function di(n,t,e,i,r,s,o,a=0,c="#f9e3bc"){let l=document.createElement("canvas");l.width=640,l.height=104;let h=l.getContext("2d");h.fillStyle="#141b20",h.fillRect(0,0,640,104),h.fillStyle=c,h.fillRect(8,10,9,84),h.fillRect(622,10,9,84),h.font="bold 54px monospace",h.textAlign="center",h.fillText(t,320,72,571);let u=new Qn(l);u.colorSpace=$e,u.anisotropy=4,we(n,new Mn(s,o),new Ye({map:u}),e,i,r).rotation.y=a}function $u(n,t,e,i,r,s=16777215){let o=new ke,a=[],c=[];for(let[l,h]of[[t,-1],[t,1],[e,1],[e,-1]])a.push(l*ni*h,i,-l),c.push(l*ni*h/2.1,(l-t)/2.1);o.setAttribute("position",new ce(a,3)),o.setAttribute("uv",new ce(c,2)),o.setIndex([0,1,2,2,3,0]),o.computeVertexNormals(),we(n,o,Tp(r,s))}function gM(n,t,e,i,r){w(Gt,n,t,e,i+.087,.107,.074),w(r,n,t,e+.048,i,.056,.044,0,0,0,!0)}function h1(n,t,e,i,r,s,o=!1){let c=i?1.045:0;for(let l of[-1,1]){let h=e/2-c;if(w(Nn,l*(c+h/2),3.42*.5,-t,h+.04,3.42,.146),h>.15)for(let u of[1,-1])xc(n,"lining",l*(c+h/2),1.48,-t+u*.078,h,2.67,u>0?0:wt,0,12039085,.52,1)}if(i){w(5591892,0,2.986,-t,2.13,.873,.18);for(let l of[-1,1]){w(Ut,l*1.005,1.122,-t,.147,2.15,.283),w(vi,l*.956,1.15,-t,.072,2.049,.307);for(let h of[-1,1]){w(r,l*.989,1.713,-t+h*.164,.036,.571,.029,0,0,0,!0);for(let u=0;u<4;u++)w(u%2?Wn:ks,l*1.029,.344+u*.114,-t+h*.171,.115,.078,.017,0,0,.35)}w(vr,l*.821,2.332,-t,.566,.16,.289,0,0,-l*.805)}w(Y,0,2.532,-t,1.427,.121,.285),w(ks,0,2.803,-t,1.87,.396,.253),di(n,s,0,2.8,-t+(o?-.146:.146),1.78,.278,o?wt:0,"#"+r.toString(16).padStart(6,"0")),di(n,o?"RING   /   01":"MAIN RING",0,2.8,-t+(o?.146:-.146),1.78,.278,o?0:wt)}}var ks=1382944;function u1(n,t,e,i,r,s,o){w(o,n,t+r*.5,e,i,r,s);for(let a of[-1,1]){w(ks,n,t+r*.5,e+a*s*.509,i*.85,r*.77,.027),w(o,n,t+r*.5,e+a*s*.534,i*.78,r*.69,.043);for(let c of[-1,1])w(gf,n+c*i*.321,t+r*.5,e,i*.07,r+.061,s+.129),w(Y,n+c*i*.321,t+r*.148,e+a*(s*.5+.077),i*.12,.08,.034);w(ks,n,t+r*.72,e+a*(s*.5+.074),i*.36,.071,.027),w(Wn,n-i*.068,t+r*.35,e+a*(s*.5+.074),i*.218,.117,.022)}}function xM(n,t,e){let i=[7569017,10314304,7628377,10263173,6845310];for(let r of[-1,1]){for(let s=0;s<3;s++){let o=1+(s+t+(r===1?1:0))%3;for(let a=0;a<o;a++)u1(r*(1.217+s*.14),.151+a*.716,-9.316-s*1.04,.882,.653,.891,i[(s+a+t)%5])}for(let s of[.36,1.59,2.51])w(Y,r*1.772,s,-10.38,.067,.082,3.81,0,-r*.183)}u1(-.28,.142,-e+.667,1.25,.736,1.009,11570260);for(let r=0;r<3;r++){It(6510665,.81+r*.38,.614,-e+.511,.172,.945);for(let s of[.26,.848])It(vi,.81+r*.38,s,-e+.511,.18,.055)}di(n,"CARGO  /  "+(t===15?"01":t===1?"02":"03"),0,2.29,-e+.12,1.96,.33)}function cp(n,t,e,i,r){It(i,n,.157+e*.5,t,.312,e);for(let s of[.226,e*.48,e+.069])It(Nn,n,s,t,.342,.087);for(let s of[.321,e-.115])It(r,n,s,t,.324,.069);It(Y,n,e+.19,t,.158,.13),_e(vi,[n,e+.19,t],[n,2.994,t],.053)}function _M(n,t,e,i){It(ks,0,1.47,t,1.376,.13,wt/2);for(let r=0;r<3;r++)be(0,1.47,t+.079+r*.066,1.336-r*.172,.089,r===1?vr:Y,0);for(let r=-5;r<=5;r++)w(r%2?8551019:6841437,r*.168,1.47,t+.116,.159,2*Math.sqrt(.974-r*r*.028),.087);for(let r of[-1,1])w(Nn,r*.103,1.47,t+.186,.12,1.857,.096),gM(r*.623,1.46,t+.224,.316,e);be(0,1.47,t+.31,.309,.036,Wn,0);for(let r=0;r<3;r++)w(Y,0,1.47,t+.294,.553,.042,.051,0,0,r*wt/3);di(n,i,0,2.928,t+.12,1.99,.271)}function yM(n,t,e,i){let r=t===8?.836:.632;for(let o of[-1,1])for(let a=0;a<3;a++){let c=-9.44-a*.83,l=o*(1.291+a*.131);if(t===13||t===8){Gr(a===1?Eo:Y,[[l,.14,c],[l,1.33,c],[l*.9,2.33,c],[l*.53,2.79,c-.16],[.14*o,2.926,c-.36]],.089);for(let h=0;h<6;h++)It(Ut,l,.53+.192*h,c,.118,.054)}else cp(l,c,1.67+.16*a,a%2?vr:vi,i)}let s=-e+1.08;for(let o=0;o<10;o++)Ot(0,0,s,o*Ee/10,()=>{let a=r+.172;for(let c of[.385,2.283]){w(Y,0,c,a,.185,.245,.129),w(ks,0,c,a+.073,.135,.144,.039);for(let l of[-1,1])w(l===1?i:Bo,l*.03,c,a+.098,.022,.086,.022,0,0,0,!0)}_e(8743497,[0,.46,a],[0,2.209,a],.025)});for(let o of[.64,2.14])kr(n,0,o,s+r+.18,i,1.6,.235);for(let o=0;o<18;o++){let a=.265+o*.143;It(o%4===0?Y:Nn,0,a,s,r*(o%4===0?1.13:1),.11),It(i,0,a+.075,s,r*.983,.037,0,0,0,!0)}for(let o=0;o<8;o++)Ot(0,0,s,o*Ee/8,()=>{w(4671816,0,1.496,r+.03,.093,2.543,.136);for(let a of[.521,1.565,2.411])w(Ht,0,a,r+.109,.184,.134,.075)});for(let o of[-1,1])Ot(o*1.21,1.466,-9.646,-o*1.34,()=>ls(0,0,0,1.026,.54));di(n,fi[t][1],0,2.886,s+.31,2,.254)}function vM(n){for(let t=0;t<2;t++){let e=.451+t*1.108;w(4868162,-1.373,e,-10.62,1.075,.134,2.48),Pe(un,14735041,-1.37,e+.154,-10.62,.937,.184,2.26),Pe(un,12497822,-1.37,e+.315,-11.404,.83,.167,.451),Pe(un,6509891,-1.35,e+.284,-10.242,.92,.132,1.413),_e(Y,[-.827,e+.354,-9.442],[-.827,e+.354,-10.802],.029),w(16769970,-1.579,e+.855,-10.63,.067,.045,1.484,0,0,0,!0)}for(let t of[-1,1])_e(Y,[-.782,.16,-9.86+t*.215],[-.782,2.19,-9.86+t*.215],.025);for(let t=0;t<7;t++)w(Y,-.781,.334+t*.261,-9.86,.06,.037,.46);w(8682858,1.343,.607,-10.374,.843,.932,2.35),w(Y,1.296,1.096,-10.37,.998,.076,2.416);for(let t=0;t<4;t++)w(ks,.91,.59,-9.57-t*.536,.053,.67,.484),w(Ht,.866,.753,-9.57-t*.536,.053,.061,.274),It(t%2?yn:Y,1.11,1.244,-9.67-t*.271,.094,.216),It(Gt,1.11,1.354,-9.67-t*.271,.075,.012);It(Gt,1.239,1.14,-11.061,.302,.026),Gr(Y,[[1.54,1.15,-11.141],[1.54,1.46,-11.141],[1.33,1.45,-11.141],[1.33,1.391,-11.141]],.025);for(let t=-2;t<=2;t++){w(vr,t*.669,1.383,-11.932,.642,2.445,.35),w(ks,t*.669,1.75,-11.741,.396,.127,.031),w(Y,t*.669,1.75,-11.712,.226,.061,.047),w(t===1?Bo:qs,t*.669+.153,1.75,-11.714,.038,.068,.034,0,0,0,!0),_e(Y,[t*.669+.196,1.106,-11.676],[t*.669+.196,1.406,-11.676],.023);for(let e of[1.112,1.401])w(Ut,t*.669+.196,e,-11.711,.077,.06,.084);di(n,"LKR  0"+(t+3),t*.669,2.192,-11.74,.397,.097);for(let e=0;e<5;e++)w(Ut,t*.669,.462+e*.062,-11.736,.445,.028,.034)}di(n,"MESS   /   CREW",0,2.744,-11.69,2,.299)}function MM(n,t,e){for(let i of[-1,1])Ot(i*1.387,1.571,-10.12,-i*1.361,()=>{w(Ut,0,0,-.15,2.541,2.712,.302);for(let r of[-.626,.626])ls(r,.166,0,1.16,.791);w(Y,0,-.447,.136,2.5,.089,.328);for(let r=0;r<12;r++)w(Ht,(r-5.5)*.186,.962,.034,.133,.208,.123)});w(Nn,0,.721,-e+.818,2.628,1.128,1.24),w(Y,0,1.316,-e+.818,2.777,.089,1.318);for(let i of[-1,1])Mp(n,i*.616,1.828,-e+.606,1.152,.695);di(n,t===14?"RELAY  /  14":"ENGINEERING",0,2.498,-e+.661,2.39,.351);for(let i=0;i<6;i++){let r=(i-2.5)*.328;w(Gt,r,1.372,-e+1.15,.269,.053,.338);for(let s=0;s<3;s++)w(s===0?qs:Bo,r+(s-1)*.065,1.41,-e+1.14,.037,.021,.078,0,0,0,!0)}}function SM(n,t,e,i){if(t===0){for(let r=0;r<9;r++)w(10385745,0,.143,-9.58-r*.254,2.526,.053,.224);for(let r of[-1,1]){for(let s=0;s<4;s++)w(s%2?Gt:Wn,r*1.228,.168,-9.71-s*.54,.163,.022,.49);w(Y,r*1.56,1.58,-10.581,.161,2.961,.215);for(let s=0;s<10;s++)w(Gt,r*1.56,.423+s*.242,-10.581,.186,.083,.234)}di(n,"FREIGHT   /   01",0,2.44,-e+.207,2.334,.369);for(let r=0;r<11;r++)w(r%2?vi:vr,0,.33+r*.178,-e+.198,3.238,.172,.16)}else if(t===11){for(let r=0;r<3;r++)cp(-1.381,-9.74-r*.915,1.938,9151916,i);w(Ht,1.46,.625,-10.19,.789,.976,1.832),w(Y,1.428,1.127,-10.19,.909,.092,1.939),It(Gt,1.376,1.189,-10.162,.311,.016),Gr(vi,[[1.621,1.173,-10.142],[1.61,1.525,-10.13],[1.357,1.49,-10.11],[1.355,1.412,-10.11]],.031),w(5862275,1.752,1.914,-10.275,.052,.948,1.253),w(15399679,1.694,2.45,-10.29,.059,.083,1.275,0,0,0,!0),Pe(un,yn,0,.445,-11.594,.81,.59,.734),It(3290164,0,.754,-11.55,.313,.03),be(0,.807,-11.55,.281,.053,Ht),di(n,"WATER RECOVERY",0,2.16,-e+.23,2,.253)}else if(t===5){for(let r=0;r<17;r++)w(gf,0,.125,-8.55-r*.2,1.969,.045,.178);for(let r of[-1,1]){_e(Y,[r*1.185,.97,-8.78],[r*1.185,.97,-11.976],.044);for(let s=0;s<4;s++)_e(vi,[r*1.185,.12,-8.885-s*.95],[r*1.185,.97,-8.885-s*.95],.033);w(Bo,r*.934,.163,-10.304,.053,.025,3.336,0,0,0,!0)}w(Nn,0,1.427,-e+.16,3.447,2.651,.21);for(let r of[-1,1]){w(vr,r*.761,1.476,-e+.311,1.469,2.257,.137);for(let s=0;s<7;s++)w(s%2?Gt:Wn,r*.627,.81+s*.186,-e+.398,.399,.154,.023,0,0,-.31*r)}di(n,"RAMP  /  SEALED",0,2.807,-e+.394,2.342,.286)}else{_M(n,-e+.215,i,t===9?"POD   /  09":t===4?"STBD   /   04":"PORT   /   12");for(let r of[-1,1])if(t===9)for(let s=0;s<2;s++){let o=-9.746-s*.946;Pe(un,vr,r*1.347,.66,o,.779,.341,.873),Pe(un,Eo,r*1.633,1.32,o,.233,1.16,.825);for(let a of[-1,1])w(Gt,r*1.468,1.35,o+a*.194,.091,1.106,.079)}else cp(r*1.416,-10.931,1.816,vi,Wn),Ot(r*1.33,1.632,-9.463,-r*1.35,()=>ls(0,0,0,.722,.778))}}function bM(n,t){let[e,i,r,s]=fi[t],o=s-$i;$u(n,$i-.03,s,.121,"grating"),$u(n,$i,s,3.26,"alloy",11117464);for(let a of[-1,1]){let c=-(s+$i)/2;Ot(-a*c*ni,0,c,-a*ui/2,()=>{w(vr,0,1.708,0,.105,3.369,o*1.052),w(vi,-a*.093,2.835,0,.168,.198,o);for(let l=0;l<3;l++)It(l===1?7955284:Ut,-a*(.229+l*.103),2.888,0,.053,o,wt/2)}),xc(n,"alloy",-a*c*ni-a*.074,1.428,c,o,2.631,-a*(wt/2+ui/2),0,14274235,1.84,1),w(Gt,a*.713,3.112,c,.297,.169,o*.746),w(r,a*.713,3.007,c,.154,.039,o*.653,0,0,0,!0)}w(gf,0,1.612,-s,s*ni*2+.07,3.42,.143),xc(n,"alloy",0,1.582,-s+.077,s*ni*2,2.905,0,0,12959413,2,1),[1,6,15].includes(t)?xM(n,t,s):t===10?vM(n):[8,13,3].includes(t)?yM(n,t,s,r):t===7||t===14?MM(n,t,s):SM(n,t,s,r)}function TM(n){for(let[t,e]of[[.119,"grating"],[3.26,"lining"]]){let i=new ke,r=[],s=[];for(let[o,a]of[[-1.51,8.1],[1.51,8.1],[1.51,13.95],[.5,14.96],[-1.51,12.95]])r.push(o,t,-a),s.push(o/2,a/2);i.setAttribute("position",new ce(r,3)),i.setAttribute("uv",new ce(s,2)),i.setIndex([0,1,2,0,2,3,0,3,4]),i.computeVertexNormals(),we(n,i,Tp(e,12761781))}for(let t of[-1,1]){let i=(t===-1?12.94:14)-8.049,r=-8.05-i/2;w(Ut,t*1.508,1.575,r,.172,3.467,i),xc(n,"lining",t*1.415,1.526,r,i,2.912,-t*wt/2,0,11577753,i*.5,1);for(let s of[.386,2.578])w(Y,t*1.332,s,r,.146,.116,i)}Ot(1.01,0,-14.45,wt/4,()=>{w(Y,0,1.61,0,.174,3.41,1.54);for(let t=0;t<8;t++)w(t%2?Ut:Wn,-.108,.58+.133*t,0,.062,.086,1.19,.24);w(Gt,-.128,1.94,0,.111,.54,1.301)}),di(n,"\u25C0 FLIGHT DECK",.855,1.942,-14.31,1.206,.244,-wt/4);for(let t of[-8.797,-9.85,-10.91,-12.01,-13.11])w(Gt,0,3.066,t,2.921,.191,.338),w(16771270,0,2.955,t,1.768,.048,.157,0,0,0,!0)}var wM=new Ye({map:$a,color:197897,transparent:!0,opacity:.91,depthWrite:!1});function Va(n,t,e,i,r,s=.131){we(n,new Mn(i,r),wM,t,s,e).rotation.x=-wt/2}var wp=[];for(let n=0;n<16;n++){let t=Ke(En),e=n*ui,[i,r,s,o]=fi[n],a=Ku.includes(n);if(t.name=i,t.rotation.y=-e,wc.push(t),$u(t,Ds-.1,$i+.003,.115,"grating",16447474),$u(t,Ds,$i,3.246,"lining",11643291),h1(t,Ds,Ds*2*ni,a,16767894,"MAIN HOLD",!0),h1(t,$i,$i*2*ni,!0,s,String(n+1).padStart(2,"0")+" "+r),a){xc(t,"grating",0,.111,-4.919,2.186,1.394,0,-wt/2);for(let f of[-1,1])w(Y,f*1.127,1.813,-5.045,.134,3.56,1.096)}for(let f of[-1,1]){let d=uc+f*.951;w(Gt,0,.122,-d,2*d*ni,.019,.137);for(let g=-3;g<=3;g++)w(g===0?s:vi,g*d*ni/3.5,.136,-d,.222,.017,.048,0,0,0,g===0);w(vr,0,2.989,-d,.41+2*d*ni,.415,.526,-f*.637),w(Gt,0,2.918,-d+f*.246,2*d*ni,.133,.108),w(n%4===0?16769198:15727615,0,2.859,-d+f*.29,1.02,.074,.116,0,0,0,!0);for(let g=0;g<3;g++)It(g===1?Eo:Nn,0,3.047,-uc+f*(.23+g*.122),.052,2*d*ni,0,0,wt/2)}for(let f of[-1,1]){let d=f*1.383;w(Nn,d,1.67,-7.912,.211,2.99,.211),w(Y,d,1.823,-7.775,.152,.788,.106);for(let g=0;g<4;g++)w(s,d,1.529+g*.102,-7.702,.069,.062,.029,0,0,0,!0)}if(Ot(0,0,0,ui/2,()=>{for(let f=-5;f<=5;f++){let d=f*.291;w(f%2?8943975:6774354,0,1.505+1.497*de(d),-6.967+1.178*Yt(d),.265,.134,.433,d)}w(Y,0,1.031,-5.823,.266,1.186,.123),w(Y,0,1.031,-8.114,.266,1.186,.123)}),!a){for(let f=0;f<3;f++){let d=.344+f*.106;It([Nn,Eo,Y][f],0,d,-5.731,.045,2.218,0,0,wt/2);for(let g of[-.86,-.36,.36,.86])It(g<0?vi:Ut,g,d,-5.731,.06,.066,0,0,wt/2)}for(let f of[-1,1])w(Gt,f*.61,.775,-5.662,.59,.133,.085),w(16766368,f*.61,.779,-5.72,.443,.054,.037,0,0,0,!0),kr(t,f*.61,.774,-5.81,16760433,.69,.19)}for(let f of[-1,1])Va(t,f*1.076,-9.872,2.86,5.49),Va(t,f*1.291,-7.86,1.09,1.141),kr(t,f*.937,1.976,-7.938,s,.664,.143);n!==2&&Va(t,0,-o+.34,4.82,3.54),[8,13,3].includes(n)&&Va(t,0,-o+1.08,3.826,3.826),n===2?TM(t):bM(t,n);let[c,l]=Ii(n,uc),[h,u]=Ii(n,10.284);wp.push([c,2.49,l,n%4===0?16764567:12444415,5.22],[h,2.682,u,s,10.92]),Xn(t)}var Ep=Ke(En);Ep.name="Central access";for(let n=0;n<14;n++){let t=n*ui+1.5*ui;Ot(0,0,0,t,()=>{w(gf,0,1.781,1.004,.421,3.441,.136);for(let e of[.435,1.45,2.678])w(vr,0,e,1.085,.328,.713,.083);w(9758207,0,2.917,1.132,.218,.049,.02,0,0,0,!0)})}for(let n of[-1,1])_e(Y,[n*.304,.126,-.41],[n*.304,3.482,-.41],.048),w(Wn,n*.566,1.48,.869,.069,2.715,.112);for(let n=0;n<12;n++)w(Y,0,.267+.275*n,-.421,.61,.042,.069);It(Nn,0,.116,0,.948,.052);be(0,.159,0,.87,.027,Wn);di(Ep,"01   /   LIFT",0,2.987,1.144,1.07,.187);Xn(Ep);var hp=[],w1=[];wo.update({dt:0,time:0,pan:0,tilt:0,heat:0,hits:0,kick:0,assist:1,power:1,bank:1});for(let n of[1,-1]){let t=Ke(En,0,n*4.52,0);t.name=n>0?"Upper station":"Lower station",hp.push(t);let e=Ke(t,0,1.627,-.307);e.scale.setScalar(.806);for(let i of wo.banks)e.add(i.clone());en.idleHelm(e,0,-.413,-.696),w1.push(e);for(let i of[-1,1])_e(Gt,[i*.604,.805,-1.375],[i*.604,1.592,-1.375],.058),_e(Y,[0,1.235,-1.186],[i*.604,1.235,-1.375],.035);w(Gt,0,.882,-1.18,.342,.823,.179);for(let i=0;i<6;i++)w(Y,0,.738+.08*i,-1.078,.248,.034,.041);It(Nn,0,.043,0,1.872,.16),It(Y,0,2.88,0,1.86,.21);for(let i=0;i<16;i++)Ot(0,0,0,i*ui,()=>{w(vr,0,1.473,-1.808,.098,2.741,.114),w(Nn,0,.466,-1.746,.752,.78,.176),w(Y,0,2.635,-1.753,.728,.39,.164),w(i%2?qs:Bo,0,2.43,-1.63,.352,.033,.041,0,0,0,!0),i%4===0&&ls(0,1.009,-1.493,.662,.354)});for(let i of[.87,2.407])be(0,i,0,1.735,.075,Y);be(0,.154,0,.912,.028,Wn),di(t,n===1?"UPPER DECK":"LOWER DECK",0,2.645,-1.615,1.17,.157),Xn(t)}var Ga=Array.from({length:3},()=>{let n=new ai(16768423,0,5.22);return En.add(n),n});wp.push([0,2.4,0,16768424,5.3],[9.45,2.73,-10.45,16764821,6.6],[9.45,2.9,-13.79,qs,7.3]);function EM(n,t){let e=wp.map(i=>[i,(n-i[0])**2+(t-i[2])**2]).sort((i,r)=>i[1]-r[1]);Ga.forEach((i,r)=>{let[[s,o,a,c,l],h]=e[r];i.position.set(s,o,a),i.color.setHex(c),i.intensity=Ie?0:l*Qe(1-h/19,0,1)*Qe((e[3][1]-h)/2.35,0,1)}),Ie&&(Ga[0].position.set(.2,4.52*Ie+2.39,0),Ga[0].color.setHex(11722495),Ga[0].intensity=6)}var Qa=Ke(En,Ao,0,Co);Qa.name="Cockpit";for(let n of[-13.82]){be(0,1.52,n,1.59,.235,Ut,0),be(0,1.52,n+.21,1.56,.104,Ht,0),be(0,1.52,n-.21,1.56,.104,Ht,0);for(let t=0;t<20;t++){let e=Ee*t/20;Ot(0,1.52,n,0,()=>{w(t%5?yn:Wn,0,1.528,0,.426,.224,.55),w(Ut,0,1.421,0,.298,.043,.18)},0,e)}w(Y,0,3.78,n,4.62,1.07,.33);for(let t of[-1,1]){w(Y,t*2.15,1.65,n,1.49,3.42,.352);for(let e=0;e<9;e++)w(e%2?Wn:Gt,t*1.469,1.1+e*.132,n+.23,.15,.083,.073,0,0,.38)}}w(Ut,0,.01,-17.38,5,.191,6.94);for(let n=0;n<32;n++)w(n%5?Y:Ht,0,.111,-14.1-n*.209,4.88,.028,.198);for(let n=0;n<12;n++)Ot(0,1.81,-15.52,0,()=>{w(Y,0,2.478,0,1.39,.21,3.76),w(Ut,0,2.341,0,1.17,.177,3.43);for(let t=0;t<6;t++)w(5921106,0,2.229,t*.52-1.39,1.123,.084,.46);(n===1||n===11||n===0)&&w(16773596,0,2.163,0,.126,.068,3.29,0,0,0,!0)},0,n*Ee/12);for(let n of[-1,1]){for(let t=0;t<3;t++){let e=-14.95-t*1.22;Ot(n*2.152,1.68,e,-n*wt/2,()=>{w(Gt,0,0,0,1.23,1.94,.264),ls(0,.38,.141,1.077,.68),ls(0,-.397,.141,1.077,.64)}),Mp(Qa,n*1.89,1.257,e,1.06,.451,-n*wt/2)}for(let t=0;t<2;t++){let e=n*(t?.959:1.219),i=t?-17.93:-15.68,r=t?9661770:5332319;It(Gt,e,.261,i,.376,.291),It(Y,e,.47,i,.165,.31),w(2500651,e,.59,i,.808,.166,.866);for(let s of[-1,1]){_e(Ut,[e+s*.369,.52,i+.478],[e+s*.369,1.59,i+.565],.03);for(let o=0;o<4;o++)w(Ht,e+s*.282,.969+o*.15,i+.567,.032,.034,.034)}for(let s=0;s<5;s++)w(Gt,e-.18+.09*s,1.072,i+.544,.043,.154,.057);Pe(un,r,e,.733,i,.762,.186,.797),w(Ut,e,1.158,i+.353,.859,1.072,.201,.122);for(let s=0;s<5;s++)Pe(un,r,e,.9+.162*s,i+.228+s*.021,.721,.147,.242,.122);Pe(un,r,e,1.73,i+.418,.651,.333,.31);for(let s of[-1,1])w(Gt,e+s*.413,.886,i,.085,.374,.558),w(r,e+s*.413,1.081,i,.124,.091,.693);for(let s=0;s<3;s++)w(Y,e,1.46-s*.094,i+.536,.496,.039,.04);w(Y,e,1.072,i+.49,.55,.29,.082)}}var Ap=Ke(Qa,0,1.81,-18.74);for(let n of zr.children)!n.isLight&&n!==en.yoke&&Ap.add(n.clone());for(let n of[-1,1])en.idleHelm(Ap,n*.652,-.479,-.722);Pe(new kn(2.86,2.86,6.6,48,1,!0),Gt,0,1.81,-17.27,1,1,1,wt/2);w(Gt,0,.463,-20.57,4.23,1.376,.32);w(Y,0,.642,-20.29,3.74,.571,.067);for(let n of[-1,1]){w(Gt,n*2.333,1.81,-13.921,1.89,5.47,.21);for(let t=0;t<3;t++)_e(t%2?Y:Ut,[n*(1.44+.08*t),2.995,-14],[n*(1.44+.08*t),2.995,-17.98],.059)}for(let n=0;n<12;n++)Ot(0,1.81,-17.44,0,()=>{w(Ut,0,2.23,0,1.18,.119,.24),w(Ht,0,2.164,0,.72,.034,.062)},0,n*Ee/12);Xn(Qa);It(Gt,0,3.98,0,1.51,.341);It(Y,0,3.751,0,1.32,.127);It(16769983,0,3.665,0,1.147,.067,0,0,0,!0);for(let n=0;n<4;n++)be(0,3.625,0,.31+n*.238,.016,Ut);for(let n=0;n<14;n++)Ot(0,0,0,Ee*n/14,()=>{_e(Y,[0,3.612,0],[0,3.612,1.21],.018),w(Ut,0,4.06,-2.55,.271,.156,1.97);for(let t=-1;t<2;t++)_e(t===0?Ht:Ut,[t*.091,3.947,-1.49],[t*.091,3.947,-3.48],.046)});function AM(){let n=document.createElement("canvas");n.width=n.height=1024;let t=n.getContext("2d");t.fillStyle="#15191e",t.fillRect(0,0,1024,1024);for(let s=0;s<4;s++)for(let o=0;o<3;o++){let a=s*256,c=o*342;t.fillStyle="#70747a",t.fillRect(a+3,c+3,250,336),t.fillStyle=["#45494e","#494c52","#4a5058"][(s+o)%3],t.fillRect(a+8,c+8,242,326);for(let l=0;l<11;l++)for(let h=0;h<3;h++){let u=a+21+h*74,f=c+24+l*27;t.fillStyle="#747579",t.fillRect(u,f,62,13),t.fillStyle="#252b31",t.fillRect(u,f,62,10)}for(let l of[15,241])for(let h of[16,324])t.fillStyle="#1d2227",t.beginPath(),t.arc(a+l,c+h,5,0,Ee),t.fill(),t.fillStyle="#878380",t.fillRect(a+l-2,c+h-2,4,4)}for(let s=0;s<13e4;s++)t.fillStyle=ie()<.5?"#fff1":"#0002",t.fillRect(ie()*1024,ie()*1024,2,2);let e=new Qn(n);e.colorSpace=$e,e.wrapS=e.wrapT=Ms,e.repeat.set(3,3),e.anisotropy=4;let i=new ln({map:e,roughness:.74,metalness:.26}),r=we(En,new Dl(5.17,70),i,0,.112,0);r.rotation.x=-wt/2;for(let s=0;s<3;s++)be(0,.115,0,2.21+s*1.057,.022,Y)}AM();for(let n=0;n<4;n++){let t=new Ye({map:$a,transparent:!0,color:527119,depthWrite:!1,opacity:.88}),e=we(Qa,new Mn(2.96,2.96),t,n<2?-1.1:1.1,.139,n%2?-15.68:-17.93);e.rotation.x=-wt/2}we(En,new Mn(5.9,5.9),new Ye({map:$a,color:0,transparent:!0,depthWrite:!1}),Fi,.143,Bi).rotation.x=-wt/2;Xn(En);kr(En,Fi,1.145,Bi+.541,3579391,.36,.51);var xf=new ai(7719167,.64,1.9);xf.position.set(Fi+.5,1.32,Bi+.52);En.add(xf);for(let n of[-2,2]){let t=new ai(n<0?16760179:10078970,n<0?14:8,8);t.position.set(n,2.98,.33),En.add(t)}var tl=[],Cp=new Ta(1,2),tp=Cp.attributes.position;for(let n=0;n<tp.count;n++){let t=new xn().fromBufferAttribute(tp,n),e=.95+.16*Yt(t.x*7+t.z)*Yt(t.y*6)+.083*Yt(t.z*31+t.x*12);t.multiplyScalar(e),tp.setXYZ(n,t.x,t.y,t.z)}Cp.computeVertexNormals();var CM=new ln({color:6906724,map:Hn.metal,flatShading:!0});for(let n=0;n<99;n++){let t=n*2.4,e=85+ie()*370,i=1.1+ie()**3*13,r=we(Qi,Cp,CM,de(t)*e,(ie()-.5)*247,Yt(t)*e);r.scale.set(i*1.21,i*.78,i),r.rotation.set(ie()*4,ie()*5,ie()*6),tl.push(r)}var E1=tl.map(n=>{let t=n.position.clone();return t.z<0&&Math.hypot(t.x,t.y)<n.scale.x*1.3-t.z*.067&&(t.x+=(t.x<0?-1:1)*(.17*-t.z+n.scale.x)),t}),Rp=new Wi;Pe(new Ta(3.6,2),Ut,0,0,0);be(0,0,2.42,2.63,.39,Y,0);be(0,0,2.95,2.13,.18,Wn,0);for(let n=0;n<12;n++)Ot(0,0,0,0,()=>{w(Ht,0,2.651,2.628,.317,.58,.45),w(n%2?qs:Bo,0,2.655,2.888,.195,.284,.093,0,0,0,!0)},0,Ee*n/12);for(let n=0;n<3;n++)Ot(0,0,0,0,()=>{w(Y,0,4.06,0,1.26,3.81,1.89),w(Vr,0,5.63,0,3.21,1.39,3.89),w(16728884,0,6.28,0,2.73,.28,3.08,0,0,0,!0)},0,n*Ee/3);It(16730406,0,0,3.08,1.82,1.22,wt/2,0,0,!0);It(16764828,0,0,3.719,.83,.152,wt/2,0,0,!0);Xn(Rp);kr(Rp,0,0,3.7,16721920,12);var up=ct("hud"),Ip=up.getContext("2d"),he="model",ji=2.55,Li=.55,Ui=1,Oe=!0,mn,cn,wn=!1,Rn=!1,Mr=0,ci=100,el=0,Ro=1,lc=0,Hr=0,Pp=0,_c=0,Br=0,Ha=1,Wa=0,Me={},pi=!1,tr=[0,0],gr=[],Lp=[],Xa=[],qa=!0,hi=null,ue=!1,Sn=new xn,Fr=new xn,os=new xn,Ec=new xn,yo=new Ei,RM=new kn(.123,.103,11.9,16),IM=Ja(9825791),PM=Ja(16740399),LM=new Yl(1),DM=Ja(16759890);function Ve(n,t,e,i=.055,r="sine"){if(!qa||!hi)return;let s=hi.createOscillator(),o=hi.createGain(),a=hi.currentTime;s.type=r,s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(t,a+e),o.gain.setValueAtTime(i,a),o.gain.exponentialRampToValueAtTime(1e-4,a+e),s.connect(o).connect(hi.destination),s.start(a),s.stop(a+e)}function Mi(){!hi&&window.AudioContext&&(hi=new AudioContext),hi?.resume()}var mi=Ke(En),Io=Ke(mi),te=Ke(Io,0,.86,0),Di=13523230,Ni=2170396,Or=3754321,fc=new Map;function _f(n,t,e,i,r,s,o,a,c){fc.has(e)||fc.set(e,new ln({color:e,roughness:.63,metalness:.083}));let l=we(n,t,fc.get(e),i,r,s);return l.scale.set(o,a,c),l}var _i=(n,...t)=>_f(n,df,...t),tn=(n,...t)=>_f(n,xp,...t),Cn=(n,...t)=>_f(n,_p,...t);_i(te,Di,0,.27,0,.233,.359,.164);_i(te,Di,0,.415,0,.269,.143,.175);_i(te,Or,0,.024,0,.194,.129,.15);Cn(te,Ni,0,.088,0,.213,.074,.171);Cn(te,Y,0,.545,0,.165,.091,.148);Cn(te,Gt,0,.59,0,.15,.053,.154);var hn=Ke(te,0,.741,0);_i(hn,yn,0,0,0,.197,.203,.195);_i(hn,Gt,0,-.006,-.061,.195,.144,.177);tn(hn,Ut,0,-.089,-.197,.174,.098,.089);for(let n of[-1,1]){Cn(hn,Y,n*.188,-.026,0,.069,.031,.068).rotation.z=wt/2,Cn(hn,Di,n*.206,-.026,0,.049,.02,.049).rotation.z=wt/2;for(let t=-3;t<11;t++){let e=t*.178;tn(hn,Di,n*.041,.189*Yt(e),.189*de(e),.036,.039,.012).rotation.x=-e}tn(te,yn,n*.132,.337,.135,.069,.414,.064).rotation.z=-n*.084,tn(te,Ht,n*.142,.33,-.137,.064,.343,.067).rotation.z=-n*.115,tn(te,Or,n*.193,.071,.016,.084,.134,.159)}tn(te,Gt,0,.324,.179,.29,.354,.113);tn(te,Ht,0,.317,.244,.265,.318,.045);tn(te,3555401,0,.347,.272,.207,.196,.021);for(let n=0;n<4;n++)tn(te,n===3?Bo:Y,0,.289+n*.036,.29,.164,.013,.012);for(let n=0;n<3;n++)tn(te,[Vr,yn,qs][n],(n-1)*.052,.207,.269,.036,.034,.02);tn(te,Or,0,.319,-.165,.244,.243,.091);for(let n=0;n<5;n++)tn(te,n%2?Y:yn,(n-2)*.041,.33,-.219,.025,.094,.03);var Ac=[];for(let n of[-1,1]){let t=Ke(Io,n*.099,.888,0),e=Ke(t,0,-.403,0),i=Ke(te,n*.233,.425,0),r=Ke(i,0,-.282,0);_i(t,Di,0,-.179,0,.104,.259,.117),Cn(t,Or,0,-.237,0,.108,.058,.111),tn(t,Di,n*.085,-.172,.018,.069,.168,.139),_i(e,Di,0,-.093,0,.086,.179,.093),tn(e,Or,0,-.02,-.076,.145,.148,.064),Cn(e,Ni,0,-.292,0,.087,.277,.086),Cn(e,Or,0,-.179,0,.097,.074,.097),_i(e,Ni,0,-.423,-.041,.093,.068,.152),tn(e,Gt,0,-.461,-.045,.155,.036,.24),_i(i,Di,n*.025,-.12,0,.089,.197,.09),Cn(i,yn,n*.025,-.077,0,.107,.043,.112),_i(r,Di,n*.03,-.068,0,.074,.158,.078),Cn(r,Ni,n*.03,-.199,0,.073,.12,.074),_i(r,Ni,n*.03,-.276,0,.067,.101,.068),t.name="Thigh "+n,e.name="Calf "+n,i.name="Arm "+n,r.name="Forearm "+n,Ac.push({leg:t,shin:e,arm:i,hand:r,s:n})}var fp=new ln({color:3422005,roughness:.65,metalness:.21});function Sr(n,t,e,i=fp){we(n,new ws(new Qr(t.map(r=>new xn(...r))),19,e,7,!1),i)}for(let n of[-1,1]){Sr(te,[[n*.135,.31,.177],[n*.167,.49,.119],[n*.155,.538,0],[n*.148,.457,-.123],[n*.121,.306,-.162]],.026,new ln({color:15590608})),tn(te,Ni,n*.126,.408,.237,.035,.162,.026),tn(te,Y,n*.127,.447,.26,.021,.021,.021),tn(te,Y,n*.127,.37,.26,.021,.021,.021),tn(te,Ni,n*.109,.091,.173,.077,.111,.054),tn(te,Y,n*.111,.091,.203,.06,.039,.012),Cn(hn,Gt,n*.221,-.026,0,.035,.016,.035).rotation.z=wt/2,Cn(hn,Y,n*.231,-.026,0,.018,.014,.018).rotation.z=wt/2;for(let t=0;t<4;t++){let e=.624+.106*t;tn(hn,Ut,n*.151*Yt(e),-.061,.173*de(e),.011,.032,.021).rotation.y=n*e}}Sr(te,[[.15,.7,.028],[.214,.59,.071],[.234,.432,.188],[.183,.27,.231],[.133,.241,.212]],.016);Sr(te,[[-.144,.288,-.155],[-.216,.113,-.168],[-.187,-.022,-.099],[-.186,.066,.04]],.024);for(let n=0;n<5;n++)tn(te,n%2?Wn:Ni,-.072+n*.032,.445,.285,.018,.011,.009);for(let n=0;n<3;n++)tn(te,Gt,0,.236+n*.016,.292,.064,.006,.009);for(let{leg:n,arm:t,hand:e,s:i}of Ac){for(let r=0;r<4;r++)Cn(n,r%2?10109212:Di,0,-.331-r*.018,0,.082,.021,.094).rotation.z=i*(r%2?-.051:.053),Cn(e,r%2?9912605:Di,i*.029,-.036-r*.024,0,.076,.027,.076).rotation.x=r*.075;tn(t,Or,i*.071,-.155,.061,.079,.091,.028),tn(t,Ht,i*.071,-.146,.08,.054,.044,.013),tn(t,Vr,i*.071,-.152,.09,.049,.016,.012)}var Qu=document.createElement("canvas");Qu.width=Qu.height=256;var tf=Qu.getContext("2d");tf.fillStyle="#eeeeee";tf.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)for(let t=0;t<256;t+=4)tf.fillStyle=(t+n)%8?"#c5c3c2":"#ffffff",tf.fillRect(t,n,2,3);var Po=new Qn(Qu);Po.wrapS=Po.wrapT=Ms;Po.repeat.set(2,2);Po.anisotropy=4;Po.colorSpace=$e;for(let[n,t]of fc)[Di,Or,Ni].includes(n)&&(t.map=Po,t.bumpMap=Po,t.bumpScale=.0014,t.roughness=.78),[yn,Ht,Y].includes(n)&&(t.map=Hn.metal,t.roughness=.42,t.metalness=.363);var UM=new ln({color:8008218,roughness:.93}),NM=new ln({color:16759939,roughness:.77}),yc=new ln({color:1580065,roughness:.41,metalness:.38});function Te(n,t,e,i,r,s,o,a){return _f(n,un,t,e,i,r,s,o,a)}for(let{leg:n,shin:t,arm:e,hand:i,s:r}of Ac){for(let s=0;s<4;s++)Cn(t,s%2?8007705:10305563,0,-.013-.016*s,0,.09,.014,.091).rotation.z=r*.065,Te(t,1250841,0,-.491,.058-s*.052,.157,.023,.037),Te(t,5328201,0,-.263-s*.026,-.081,.099,.01,.012);Te(t,3223345,0,-.06,-.089,.116,.113,.049),Te(t,6842211,0,-.061,-.118,.084,.068,.019);for(let s=0;s<3;s++)Te(t,Gt,0,-.075+.016*s,-.13,.061,.006,.008);for(let s of[-1,1])Sr(n,[[r*.088,-.023,s*.04],[r*.116,-.163,s*.04],[r*.103,-.251,s*.04],[r*.071,-.382,s*.036]],.004,UM),Sr(e,[[r*.07,.003,s*.059],[r*.097,-.108,s*.058],[r*.074,-.207,s*.053]],.004,NM);Te(n,8600093,r*.103,-.208,0,.054,.151,.138),Te(n,11620390,r*.135,-.171,0,.027,.051,.138),Cn(n,Or,0,-.272,0,.108,.024,.111),Te(e,4795941,r*.112,-.125,0,.027,.109,.105),Te(e,yn,r*.131,-.114,0,.016,.029,.081),Te(e,13735500,r*.131,-.145,0,.016,.019,.081);for(let s=0;s<4;s++){let o=(s-1.5)*.022;_i(i,2434600,r*.034,-.332+.006*sn(s-2),o,.029,.046-.003*sn(s-2),.016),Te(i,1579548,r*.046,-.322,o,.028,.01,.024)}_i(i,2369066,-r*.009,-.292,-.046,.025,.047,.023).rotation.x=.48,Cn(i,Ht,r*.03,-.203,0,.083,.022,.082),Te(i,3158586,r*.093,-.148,0,.049,.093,.09),Te(i,r>0?Wn:8239804,r*.123,-.151,0,.012,.051,.062)}var Cc=new wa({color:8471330,roughness:.148,metalness:.47,clearcoat:1,clearcoatRoughness:.12}),FM=we(hn,new Cr(.207,48,20,wt*1.14,wt*.72,1.13,.846),Cc,0,.004,-.033);FM.scale.y=.991;for(let n of[-1,1]){let t=[];for(let i=0;i<=20;i++){let r=(i/20-.5)*2.37;t.push([.19*Yt(r),n*.085+.004*de(r),-.036-.193*de(r)])}Sr(hn,t,.011,yc);let e=[];for(let i=0;i<=12;i++){let r=-.263+i*.212;e.push([n*.106,.173*Yt(r),.171*de(r)])}Sr(hn,e,.008,yc);for(let i=0;i<5;i++)Te(hn,i%2?Or:Y,n*.126,-.083,.139-i*.018,.044,.012,.021).rotation.y=n*.708;Te(hn,Y,n*.064,-.112,-.171,.058,.067,.063).rotation.z=-n*.19,Cn(hn,Gt,n*.233,-.026,.001,.031,.015,.032).rotation.z=wt/2,Te(hn,yn,n*.242,-.026,.001,.015,.013,.049)}Te(hn,3487803,0,-.124,-.214,.117,.081,.066);for(let n=0;n<4;n++)Te(hn,9012861,0,-.15+n*.015,-.251,.08,.007,.008);Sr(te,[[.021,.612,-.17],[.146,.488,-.191],[.234,.288,-.174],[.215,.157,-.111],[.128,.129,-.145]],.026,yc);for(let n=0;n<5;n++)Cn(te,n%2?Y:Ni,.232,.327-n*.023,-.169,.029,.015,.03).rotation.z=.078;for(let n of[-1,1]){Te(te,1382684,n*.152,.271,-.142,.056,.241,.038),Te(te,Ht,n*.153,.218,-.17,.06,.056,.033);for(let t=0;t<4;t++)Te(te,Ni,n*.151,.202+.011*t,-.19,.037,.003,.012);Te(te,5256996,n*.202,.116,.026,.075,.114,.096),Te(te,Wn,n*.219,.138,.075,.068,.026,.017);for(let t=0;t<3;t++)Te(te,t===1?Vr:Ht,n*.171,.413+t*.021,.165,.028,.014,.034)}Te(te,1778213,0,.302,-.202,.236,.212,.068);Te(te,9342083,0,.305,-.242,.204,.178,.022);Te(te,1516073,0,.322,-.259,.183,.112,.021);for(let n=0;n<5;n++){Te(te,n%2?9671822:11619372,(n-2)*.036,.248,-.264,.03,.023,.018);for(let t=0;t<3;t++)Te(te,[7584725,10197905,14981432][t],(n-2)*.032,.291+t*.031,-.274,.022,.014,.01)}var yf=document.createElement("canvas");yf.width=384;yf.height=128;var Oo=yf.getContext("2d");Oo.fillStyle="#161b1e";Oo.fillRect(0,0,384,128);Oo.textAlign="center";Oo.font="bold 69px monospace";Oo.fillStyle="#cbc3ac";Oo.fillText("YT / 07",192,77);for(let n=0;n<60;n++)Oo.fillRect(13+n*6,93,1+n*3%5,18);var A1=new Qn(yf);A1.colorSpace=$e;we(te,new Mn(.137,.046),new ln({map:A1}),0,.361,.3);function ep(n,t,e,i,r,s){let o=new kn(1,1,1,40,31,!0),a=o.attributes.position;for(let c=0;c<a.count;c++){let l=.5-a.getY(c),h=Math.atan2(a.getX(c),a.getZ(c)),u=l*26+.72*Yt(h*3+l*3.4)+Yt(h+l*7)*.787,f=.039*Yt(u)+.018*Yt(1.82*u)+.039*de(h*6+.74*de(l*5)),d=.82+.23*Yt(l*wt)+f-.09*l;a.setXYZ(c,a.getX(c)*r*d,a.getY(c)*i,a.getZ(c)*s*d)}o.computeVertexNormals(),we(n,o,fc.get(Di),t,e,0)}for(let{leg:n,shin:t,arm:e,hand:i,s:r}of Ac){ep(n,0,-.197,.389,.112,.128),ep(e,r*.023,-.139,.291,.1,.101),ep(i,r*.024,-.068,.227,.081,.092),n.position.x=r*.109,n.rotation.z=r*.039,e.rotation.z=r*.115,i.rotation.x=.214,Cn(n,4469802,0,-.244,0,.119,.057,.125).rotation.z=-r*.072,Te(n,Y,r*.056,-.251,-.111,.058,.046,.02),Te(n,Ni,r*.056,-.251,-.123,.035,.026,.01);for(let o of[-1,1]){Sr(t,[[o*.068,-.377,.032],[o*.078,-.394,-.07],[o*.056,-.403,-.152],[o*.01,-.416,-.189]],.003,fp);for(let a=0;a<4;a++)Te(t,4800313,o*.053,-.263-.023*a,-.074,.019,.017,.021),Sr(t,[[o*.053,-.261-.023*a,-.087],[.011,-.272-.023*a,-.101],[-o*.053,-.282-.023*a,-.087]],.004,yc)}let s=[[r*.134,.463,-.136],[r*.177,.277,-.111],[r*.169,.127,-.093],[r*.105,.066,-.155],[r*.039,.054,-.161]];for(let o=-3;o<=3;o++)Sr(te,s.map(([a,c,l])=>[a+o*.007,c+o*.004,l-.016]),.006,o===0?fp:yc);Te(te,Ni,r*.14,.085,-.15,.092,.107,.072),Te(te,8413767,r*.14,.102,-.192,.088,.043,.018),Te(te,Wn,r*.14,.099,-.203,.02,.017,.007)}_i(te,9845529,0,.013,0,.203,.134,.161);Te(te,Ht,0,.068,-.182,.108,.072,.028);Te(te,Gt,0,.068,-.2,.073,.043,.014);Te(te,Y,0,.068,-.21,.028,.019,.009);var vf=document.createElement("canvas");vf.width=1024;vf.height=512;var Pr=vf.getContext("2d");Pr.fillStyle="#0e1115";Pr.fillRect(0,0,1024,512);for(let n=0;n<16;n++){Pr.fillStyle=n%3?"#51463d":"#8ba5b9",Pr.fillRect(n*64+2,162,60,118),Pr.fillStyle="#ffc781",Pr.fillRect(n*64+2,294,61,6),Pr.fillStyle="#effcff",Pr.fillRect(n*64+3,143,57,13);for(let t=0;t<11;t++)Pr.fillStyle=["#ffaa56","#fff3da","#3ab7ea","#ff3404"][t%4],Pr.fillRect(n*64+4+t*5,307+(n+t*5)%4*6,3,5)}var Dp=new Qn(vf);Dp.colorSpace=$e;Dp.mapping=Ra;Cc.envMap=Dp;Cc.envMapIntensity=1.4;Cc.metalness=.765;Cc.roughness=.102;hn.scale.set(.766,.775,.792);hn.position.y=.72;Io.scale.set(.865,1,.936);var zo=new ur;zo.background=new me(659477);zo.add(new Cs(11852031,7096891,1.47));for(let[n,t,e,i,r]of[[-3,4,-3,16772047,3.37],[2,1,2,9098751,3.14],[1,1,-2,16759687,.836]]){let s=new Ca(i,r);s.position.set(n,t,e),zo.add(s)}te.name="Torso";hn.name="Helmet";var Up=Io.clone();Up.name="Flight crew";zo.add(Up);Up.children.filter(n=>n.isGroup&&n.position.y>.88).forEach(n=>{n.rotation.z=n.position.x*.382,n.rotation.y=-n.position.x*1.17,n.rotation.x=n.position.x*.498});we(zo,new kn(.563,.56,.078,64),new ln({color:3159352,metalness:.52,roughness:.51}),0,-.03,0);we(zo,new Ts(.527,.006,5,64),Ja(13015638),0,.013,0).rotation.x=wt/2;var Np=Ke(zr),Us=Io.clone();Np.add(Us);Us.position.set(-.551,-1.718,-.137);var np=Us.getObjectByName("Torso"),BM=Us.getObjectByName("Helmet"),C1=[];for(let n of[-1,1]){let t=Us.getObjectByName("Thigh "+n);t.rotation.x=1.508,Us.getObjectByName("Calf "+n).rotation.x=-1.37,C1.push([n,Us.getObjectByName("Arm "+n),Us.getObjectByName("Forearm "+n)]),Ot(n*.551,-.955,-.095,0,()=>{It(Ut,0,-.336,0,.136,.64),w(Gt,0,-.101,0,.722,.113,.682),Pe(un,8934962,0,-.015,0,.667,.141,.624),Ot(0,.263,.347,0,()=>{Pe(un,Gt,0,0,0,.714,.707,.136);for(let e=-2;e<=2;e++)Pe(un,8671538,0,e*.125,-.087,.63,.12,.139);for(let e of[-1,1]){_e(Y,[e*.308,-.319,.052],[e*.308,.287,.057],.021);for(let i of[-.19,.18])w(Ht,e*.305,i,.066,.053,.073,.027);w(Gt,e*.305,.31,.013,.084,.167,.131)}w(5854805,0,0,.079,.464,.492,.041),w(3814706,0,0,.106,.412,.445,.014);for(let e=0;e<7;e++)w(Gt,0,.112-e*.034,.116,.337,.017,.014)},.174);for(let e of[-1,1])w(Ut,e*.324,.104,-.019,.039,.263,.102),Pe(un,3747368,e*.324,.242,-.058,.092,.067,.476)})}Xn(Np);var f1=new xn(0,-1,0);function OM(n){if(Np.visible=n,en.gloves.visible=!n,en.yoke.position.x=n?-.551:0,!!n){np.rotation.set(-.078+xr*.026,-Ki*.084,Br*.073),BM.rotation.set(rs*.22,-Ki*.299,-Br*.17),en.yoke.updateWorldMatrix(!0,!1),np.updateWorldMatrix(!0,!1);for(let[t,e,i]of C1){let r=new xn(t*.213,.059,.054).applyMatrix4(en.yoke.matrixWorld),s=np.worldToLocal(r).sub(e.position),o=s.clone().normalize(),a=Qe(s.length(),.04,.553),c=.282,l=.281,h=(c*c-l*l+a*a)/(2*a),u=new xn(.27*t,-1,.131);u.addScaledVector(o,-o.dot(u)).normalize();let f=u.multiplyScalar(Math.sqrt(on(0,c*c-h*h))).addScaledVector(o,h),d=s.sub(f).normalize();e.quaternion.setFromUnitVectors(f1,f.normalize()),i.quaternion.setFromUnitVectors(f1,d.applyQuaternion(e.quaternion.clone().invert()))}}}var Be=en.state,R1=[];en.deck.traverse(n=>{(n.name.startsWith("Control ")||n.name.startsWith("Needle ")||n.name.startsWith("Preset ")||n.name.startsWith("Utility "))&&R1.push([n,Ap.getObjectByName(n.name)])});var fs=!1,Se=!1,So=-1,ef=-1,dp=0,bo=0,Ya=0,xr=0,yi=0,li=!1,Pi=0,Xu=0,d1=0,qu=0,Yu=0,dc=0,nf=0,Ki=0,rs=0,vc=0,_r=!1,as=0,Vs=Ke(En,Fi,1.177,Bi);Vs.name="Holotable";var zM=new so({color:8972543,transparent:!0,opacity:.78,depthWrite:!1});for(let n=0;n<4;n++){let t=new ke().setFromPoints(Array.from({length:81},(e,i)=>new xn(.295*de(i*wt/40),n*.024,.295*Yt(i*wt/40))));Vs.add(new ya(t,zM))}var I1=Ke(Vs,0,.377,0);I1.rotation.x=.777;var hs=Ke(I1);hs.scale.setScalar(.021);var nl=new zn({transparent:!0,depthWrite:!1,side:ti,vertexShader:`varying vec3 N;
 void main(){N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 N;
 void main(){
 vec3 n=normalize(N);
 float facing=abs(n.z);
 float stripe=.77+.23*cos(gl_FragCoord.y*2.32);
 float r=.26+.26*abs(n.y)+.45*(1.-facing);
 gl_FragColor=vec4(vec3(.053,.66,1.)*stripe*r,.54);
 }`});for(let n of an.children)n.isMesh&&!n.isInstancedMesh&&n.material.map===Hn.armor&&(we(hs,n.geometry,nl),hs.add(new oo(new Nl(n.geometry,25),new so({color:12382207,transparent:!0,opacity:.526}))));var kM=we(hs,new kn(1.76,1.76,5.8,16),nl,11,0,-9.46);kM.rotation.x=wt/2;we(hs,new kn(1.79,1.01,2.84,16),nl,11,0,-13.53).rotation.x=wt/2;we(hs,new kn(1.55,1.55,7,16),nl,8.21,0,-6.41).rotation.set(wt/2,-.906,0,"YXZ");we(hs,new Cr(3.8,24,8,0,Ee,0,.7),nl,-5.28,1.94,-2.25).rotation.x=2.316;for(let n=0;n<6;n++)we(hs,new kn(1.32,1.38,.38,20),nl,(n%3-1)*3.33,1.986-.816*(n>2),n<3?5.91:9.12);for(let n=0;n<24;n++)Ot(0,0,0,n*Ee/24,()=>w(qs,0,.095,.346,.006,n%3?.024:.05,.041,0,0,0,!0));Xn(Vs);var P1=[];for(let n of[3,8,13]){let t=wc[n],e=fi[n][3]-1.08,i=Ke(t,0,1.43,-e+(n===8?1.105:.919));i.name="Coolant rotor",It(2304304,0,0,0,.305,.049,wt/2),be(0,0,.052,.296,.026,Y,0),be(0,0,.073,.251,.012,Wn,0);for(let r=0;r<9;r++)Ot(0,0,.079,0,()=>w(r%3?Y:Ht,0,.155,0,.063,.178,.036,0,0,.229),0,r*Ee/9);It(Gt,0,0,.091,.108,.109,wt/2),It(Y,0,0,.144,.071,.04,wt/2),Xn(i),P1.push([n,i])}var Vn=o1({hold:En,ship:an,cabinGroups:wc,cabins:fi,gear:bc,dish:pf,group:Ke,mesh:we,disc:It,box:w,add:Pe,local:Ot,bake:Xn,line:_e,ring:be,ball:df,cushion:un,label:di,contact:Va,coords:Ii,glowTex:$a,walkable:ka,navigate:H1,tone:Ve,allowed:To}),br=Vn.state,pp=new Map([[3,0],[7,4],[8,3],[10,0],[11,0],[13,4],[14,1]]),Fp=new Map;for(let[n,t]of pp){let h=function(){let[u,f,d]=en.controlData[t],g=Be[t];l.position.x=(g-1)*.193,o.fillStyle="#071016",o.fillRect(0,0,666,232),o.fillStyle="#a7b6be",o.font="bold 35px monospace",o.fillText("0"+(t+1)+"   /   "+u,21,43),o.fillStyle="#ffb84e",o.fillText("R",601,43),o.font="bold 60px sans-serif",o.fillStyle="#e4eceb",o.fillText(f,22,126),o.fillStyle="#83d8f9",o.fillText(d[g],346,126);for(let x=0;x<3;x++)o.fillStyle=x===g?"#90e8cf":"#354652",o.fillRect(22+211*x,160,191,52),o.fillStyle=x===g?"#062030":"#adc4d6",o.font="bold 33px sans-serif",o.fillText(d[x],58+211*x,198,134);a.needsUpdate=!0},e=[3,8,13].includes(n),i=[7,14].includes(n),r=Ke(wc[n]);r.name="Remote \xB7 "+fi[n][1],e?(r.position.set(.975,1.562,-9.572),r.rotation.y=-1.293):i?r.position.set(0,1.592,-fi[n][3]+1.18):r.position.set(n===10?.628:.88,1.668,n===10?-11.543:-11.794),w(Ut,0,0,-.062,.756,.453,.146),w(Y,0,0,.016,.73,.413,.023),w(Gt,0,0,.033,.698,.381,.023);for(let u of[-1,1])for(let f of[-1,1])It(vi,u*.326,f*.163,.052,.013,.014,wt/2),w(Gt,u*.326,f*.163,.061,.017,.003,.005,0,0,-u*.382);for(let u=0;u<3;u++){let f=(u-1)*.193;w(5526867,f,-.123,.071,.173,.072,.053),w(Nn,f,-.115,.099,.141,.048,.018);for(let d=-3;d<=3;d++)w(Y,f+d*.016,-.115,.109,.004,.044,.006)}Xn(r);let s=document.createElement("canvas");s.width=666,s.height=232;let o=s.getContext("2d"),a=new Qn(s);a.colorSpace=$e,a.anisotropy=4;let c=we(r,new Mn(.591,.199),Ja(16777215),0,.064,.053);c.material.map=a;let l=we(r,new On(.123,.009,.008),Ja(fi[n][2]),0,-.076,.088);h(),Fp.set(n,{face:c,update:h,id:t})}var _n=!1,ip=null,rp=0,gn=0,Lr=0,Ls=0,L1,Zu=0,D1=s1(Za),rf=["\u73AF\u661F\u6E2F","\u7425\u73C0\u661F\u5E26","\u9752\u84DD\u53CC\u661F","\u5317\u5195\u661F\u4E91"],VM=[16777215,16756592,8776447,12689663],Gs=i1({$:ct,state:br,change:N1,command:GM});en.connect(n=>br[Zi[n][0]],n=>{let[t,,e]=Zi[n];N1(t,(br[t]+1)%(t==="lockers"?2:e.length))});function U1(){Ve(286,84,.063,.036,"triangle"),Ve(885,445,.046,.009)}function N1(n,t){Mi(),U1(),n==="light"&&il(0),n==="holo"&&(_r=!!t,Ve(281,t?827:120,.23)),n==="gear"&&he==="model"&&(t?zs(6):Os===6&&zs(0)),n==="dish"&&he==="model"&&t&&zs(3),n==="alarm"&&t&&Ve(682,335,.21,.029),Vn.change(n,t),Oe=!0}function GM(n){if(Mi(),n==="jump"){Ka(!1),Bp();return}n==="test"&&Ve(201,594,.17),n==="done"&&Ve(513,1062,.17,.034),n==="read"&&Ve(632,736,.067,.011)}function Ka(n=!_n){n&&(Se||wn||gn||ct("manual").open||ct("deckMap").open)||(Mi(),_n=n,n&&(he==="hold"&&Gn.length&&Oi(),document.body.classList.remove("clean"),Gs.active(he),Lr>0&&(ct("shortJump").disabled=!0,ct("shortJump").title="\u8DC3\u8FC1\u5F15\u64CE\u51B7\u5374\u4E2D")),ct("systems").setAttribute("aria-expanded",String(n)),document.body.classList.toggle("systemsOpen",n),ct("engineRoom").hidden=!n,Me={},ii.clear(),Do=Uo=0,tr=[0,0],pi=!1,Pi=0,Ve(n?274:440,n?522:198,.092,.031),Tn.style.cursor="",Oe=!0)}ct("systems").onclick=()=>Ka();ct("systemsBack").onclick=()=>Ka(!1);function F1([n,t]){Mi(),U1(),as=.6;let e=Vn.cycle(n,t);Gs.update(),us(e),Oe=!0}function B1(n){if(!(Ge||Ie||Se||he!=="hold"||_n||Gn.length))return Vn.hit(Jt,2*n.clientX/mn-1,1-2*n.clientY/cn,jt)}function HM(n){let{motion:t,lamps:e}=Vn.outside(n,Nr,he),i=he==="hold"&&!Se&&!Ie&&Ge!==4;if(wn||Vn.deck(n,Nr,jt,Jt.position,!i,us),i&&!Ge&&!mp&&(te.position.y=.86+.0051*Yt(Nr*2.51),as===0&&(hn.rotation.y=.092*Yt(Nr*.828))),t&&he==="model"&&(er.shadow.needsUpdate=!0),rp+=n,!document.hidden&&rp>=(i?.072:t?.058:.136)&&((he==="model"&&(t||e)||i||Se||_n)&&(Oe=!0),rp=0),_n||Gs.testing){let r=Vn.rover.position;Gs.refresh(n,{now:Nr,location:Ie?"\u4E3B\u7532\u677F":cf(r.x,r.z),angle:Vn.angle,open:Vn.bayDoors.filter(s=>s.t>.78).length,pinned:Vn.bayDoors.filter(s=>s.pin).length,doorMotion:Vn.bayDoors.filter(s=>s.t>0&&s.t<1).length,cases:Vn.cases.filter(s=>s.open).length,thrust:ue?Mr:0})}if(hi){ip||(ip=r1(hi));let[r,s]=cs(jt.x,jt.z);ip(br,qa&&!document.hidden&&!wn&&(he!=="model"||_n),i&&s>8.24&&[3,8,13].includes(r),i&&jt.distanceTo(Vn.rover.position)<3,!!gn)}}function pc(n){ct("radioLog").hidden=!n,ct("radioLog").textContent=n}function Bp(){!ue||wn||gn||Lr>0||Se||_n||(Mi(),L1=[Rn,fs],Ws(!0,!0),Z1(),tl.forEach(n=>n.visible=!1),pi=!1,tr=[0,0],Me={},ii.clear(),xr=Hr=Pi=0,gn=.001,document.body.classList.add("inTransit"),pc("\u8DC3\u8FC1\u5F15\u64CE\u5145\u80FD\u3000 /\u3000"+rf[(Ls+1)%rf.length]),Ve(42,422,1.364,.128,"triangle"),Ve(78,911,1.759,.044),Oe=!0)}function O1(){gn=0,document.body.classList.remove("inTransit"),D1.cloud.visible=!1,ct("jump").disabled=!1,ct("jump").firstChild.nodeValue="\u8DC3\u8FC1",Zu=Lr=0,pc("")}function WM(n){if(!gn){Zu>0&&(Zu-=n)<=0&&pc(""),Lr>0&&(Lr=on(0,Lr-n),ct("jump").disabled=Lr>0,ct("jump").firstChild.nodeValue=Lr>0?"\u51B7\u5374 "+Math.ceil(Lr)+"s":"\u8DC3\u8FC1");return}let t=gn;if(gn+=n,t<1.415&&gn>=1.415&&(pc(""),Ve(255,37,1.67,.178,"triangle"),Ls=(Ls+1)%rf.length,mc.position.copy(Fr).addScaledVector(os,Ls%2?-.329:.372).addScaledVector(Ec,.136).normalize().multiplyScalar(486),iM.rotation.y=Ls*1.408,mc.scale.setScalar(1.24+.2*Ls),rM.material.uniforms.tint.value.setHex(VM[Ls])),t<3.708&&gn>=3.708&&Ve(372,79,.85,.095,"triangle"),gn>=4.56){O1(),Lr=8,ct("jump").disabled=!0,Zu=2.6,Ws(...L1);for(let[e,i]of tl.entries())i.position.copy(E1[e]).applyQuaternion(yo).add(Sn),i.visible=!0;yi=0,li=!1,Ki=rs=dc=0,tr=[0,0],pi=!1,Me={},qp(),pc("\u5DF2\u62B5\u8FBE\u3000 /\u3000"+rf[Ls]),Ve(460,844,.155,.031)}Oe=!0}ct("jump").onclick=Bp;var sf=new fr;function z1(n){let t=Fp.get(cs(jt.x,jt.z)[0]);return!t||Ge||Se||of()?.[1]!==t.id?!1:(sf.setFromCamera({x:n.clientX/mn*2-1,y:1-n.clientY/cn*2},Jt),sf.intersectObject(t.face.parent,!0).length>0)}function of(){if(he==="hold"&&!Se&&!Ge&&!Gn.length&&Ie)return["\u8C03\u8282\u89C2\u5BDF\u8231\u7167\u660E",0];if(he==="hold"&&!Se&&Ge===1)return[_r?"\u5173\u95ED\u5168\u606F\u56FE":"\u542F\u52A8\u5168\u606F\u56FE",-1];if(!Ie&&he==="hold"&&!Gn.length&&!Ge&&!Se){let[n,t]=cs(jt.x,jt.z);if(Rc())return["\u9A7E\u9A76\u53F0",-2];if(Math.hypot(jt.x-Fi,jt.z-Bi)<3.27)return[_r?"\u5173\u95ED\u5168\u606F\u56FE":"\u542F\u52A8\u5168\u606F\u56FE",-1];if(t>8.78&&n===0)return[Vn.lift.high?"\u964D\u4E0B\u8D27\u68AF":"\u5347\u8D77\u8D27\u68AF",-3,"lift",n];if(t>8.78&&n===5)return["\u5207\u6362\u5761\u9053\u5F15\u5BFC\u706F",-3,"ramp",n];if(t>8.78&&[1,6,15].includes(n))return[Vn.cases.find(e=>e.i===n).open?"\u5408\u4E0A\u8D27\u7BB1":"\u6253\u5F00\u8D27\u7BB1",-3,"case",n];if(t>8.78&&[4,9,12].includes(n))return["\u6C14\u5BC6\u81EA\u68C0",-3,"seal",n];if(t>6.482&&t<8.76&&sn(cs(jt.x,jt.z)[2])<1.11)return[Vn.bayDoors[n].pin?"\u6062\u590D\u611F\u5E94":"\u4FDD\u6301\u8231\u95E8\u5F00\u542F",-3,"door",n];if(t>=8.87&&pp.has(n)){let e=pp.get(n);return[en.controlData[e][1],e]}}return null}function us(n){vc=2.1,ct("feedback").textContent=n,ct("feedback").hidden=!1}function Op(){let n=of();if(!n)return;Mi(),as=.6;let t=n[1];if(t===-3){F1(n.slice(2));return}if(t===-2){as=0,Hs(!0);return}t===-1?(_r=!_r,br.holo=Number(_r),Gs.update(),Vs.rotation.y=0,Ve(310,_r?780:120,.22),us(_r?"\u5168\u606F\u8239\u4F53\u5DF2\u542F\u52A8":"\u5168\u606F\u8239\u4F53\u5DF2\u5173\u95ED")):il(t),Oe=!0}function zp(n){ct("panelReadout").textContent=en.legend(n)}function il(n){Mi(),ef=n;let t=Be[5],e=en.cycle(n);ef=n,V1.forEach(i=>i()),dp=n===37?1.58:.28,Ve(427,126,.042,.048,"triangle"),Ve(667+n*46,698+n*49,.095,.019),br.light=Be[0],Gs.update(),Be[5]!==t&&(Pi=0);for(let i of Fp.values())i.update();Se?zp(n):us(e),Oe=!0}function Hs(n){n&&(wn||!(ue||he==="hold"&&Rc()))||(Se=n,n&&(Oi(),No(),ue&&!Rn&&Ws(!0,!1),document.body.classList.remove("clean"),ct("panelTitle").textContent=ue?"\u9A7E\u9A76\u53F0\u3000/\u3000\u98DE\u884C\u5DF2\u6682\u505C":"\u9A7E\u9A76\u53F0\u3000/\u3000\u505C\u9760",ct("closePanel").textContent=ue?"\u7EE7\u7EED\u98DE\u884C\u3000B":"\u79BB\u5F00\u63A7\u5236\u53F0\u3000B",ct("launch").hidden=ue,zp(-1)),So=-1,ef=-1,Tn.style.cursor="",ii.clear(),Me={},pi=!1,tr=[0,0],Pi=0,ct("feedback").hidden=!0,vc=0,document.body.classList.toggle("console",n),ct("controls").hidden=!n,Ip.clearRect(0,0,mn,cn),Oe=!0,Ve(n?220:470,n?470:220,.104,.028))}function k1(n){return Fs()||_n||gn||!Se&&(!ue||!Rn||fs||wn)?-1:en.pick(Dr,n.clientX/mn*2-1,1-n.clientY/cn*2)}function p1(n){en.animate(n,Ki,rs,ue?Br:0,xr,br.alarm?.39+.36*Yt(Nr*4):Hr,Se,Me.Space||pi,yi,li,Fs());for(let[e,i]of dM)e.intensity=i*[.28,1,1.62][Be[0]];if(he==="hold"){for(let[e,i]of XM)e.intensity=i*[.34,1,1.53][Be[0]];for(let[e,i]of P1)i.rotation.z=Vn.spin*(e===8?1+Be[3]*.62:e===13?.7+.54*Be[4]:.595);Vs.visible=_r&&(Ge===1||!Ie)&&Math.hypot(Jt.position.x-Fi,Jt.position.z-Bi)<8,Vs.rotation.y=Math.atan2(Jt.position.x-Fi,Jt.position.z-Bi),hs.rotation.y=Nr*.463,xf.intensity=_r?2.46:.64}let t=ue?gr.map(e=>{let i=e.o.position.clone().sub(Sn);return[i.dot(os),i.dot(Fr)]}):[];if(en.screens({contacts:t,clock:ue?Wa:Nr,speed:ue?Mr:0,hp:ue?ci:100,boost:ue?Ha:1,heat:ue?yi:0,roll:ue?Br:0,locked:li,wave:ue?Ro:0,kills:ue?el:0,offline:!ue}),!ue)for(let[e,i]of R1)i.rotation.copy(e.rotation),i.position.copy(e.position)}var XM=En.children.filter(n=>n.isLight&&!Ga.includes(n)&&n!==xf).map(n=>[n,n.intensity]),Nr=0,sp=0,Ju=0;ct("focus").onclick=()=>Hs(!0);ct("device").onclick=Op;ct("closePanel").onclick=()=>Hs(!1);ct("launch").onclick=()=>{Hs(!1),Rn=!0,Wr("fly")};var ns;function qM(){if(!hi||!ns&&!ue)return;if(!ns){let e=hi.createGain();e.gain.value=0,e.connect(hi.destination);let i=[1,1.021,2.994].map(()=>{let r=hi.createOscillator();return r.type="triangle",r.connect(e),r.start(),r});ns={gain:e,oscs:i}}let n=hi.currentTime,t=qa&&ue&&!wn&&!Se&&!_n;t===ns.active&&(!t||sn(Mr-ns.speed)<.05)||(ns.active=t,ns.speed=Mr,ns.gain.gain.setTargetAtTime(t?.027:0,n,.08),ns.oscs.forEach((e,i)=>e.frequency.setTargetAtTime((42+Mr*.35)*[1,1.021,2.994][i],n,.104)))}var V1=en.controlData.map(([n,t,e],i)=>{let r=document.createElement("button");return ct("switchList").append(r),r.onclick=()=>il(i),()=>{r.innerHTML=t+"<small>"+e[Be[i]]+"</small>"}});V1.forEach(n=>n());var G1=we(mi,new Mn(1.31,1.24),new Ye({map:$a,color:0,transparent:!0,depthWrite:!1}));G1.rotation.x=-wt/2;G1.position.y=.026;var Jn=0,Bs=.2,Gn=[],mp=!1,Ur=0,m1=0,Lo=!1,af=2.97,Do=0,Uo=0;Va(mi,0,0,1.355,1.769,.017);var jt=mi.position,Ie=0,Mf=null,kp=null,lf=null,op=[0,.39],YM=[-.32,1.48],ZM=[Ao,Co-17.31];function Vp(n,t){return t<-10.03&&sn(n-Ao)<2.11}function To(n,t,e=!1,i=0){let r=(e?.046:.221)+i;if(Ie)return Math.hypot(n,t)<1.41-r&&(t>-.773+r||sn(n)>.783+r);let[s,o,a]=cs(n,t),c=sn(a);if(Vp(n,t)){let l=sn(n-Ao),h=t-Co;if(h<-18.97+r||l>1.895-r)return!1;if(h>-14.4)return l<1.19-r;for(let[u,f]of[[1.219,-15.68],[.959,-17.93]])if(sn(l-u)<.486+r&&sn(h-f)<.553+r)return!1;return!0}return o<Ds-.43?Math.hypot(n,t)<1.149+r&&!(sn(n)<.47-r&&t>-.08)||Math.hypot(n-Fi,t-Bi)<.664+r||n<Fi+.27+r&&sn(t-Bi)<1.92+r?!1:o<4.08-r?!0:Ku.includes(s)&&c<.953-r:o<Ds+.31?Ku.includes(s)&&c<.897-r:o<$i-.339?o>=Ds+.323+r*.54&&o<$i-.296-r*.56||c<.826-r:o<$i+.49?c<.869-r:s===2?c<1.336-r&&n<10.73-r&&t>-10.18:o>fi[s][3]-.252-r||c>o*ni-.182-r?!1:[1,6,15].includes(s)?c<.742-r+on(0,o-9.62)*.111&&o<fi[s][3]-1.376-r:[3,8,13].includes(s)?c<.927-r&&o<fi[s][3]-1.13-(s===8?.91:.712)-r:s===10?a>-.699+r&&a<.75-r&&o<11.672-r:s===11?c<.962-r&&o<11.112-r:s===7||s===14?c<.914-r&&o<10.648-r:s===0?c<1.38-r&&o<11.627-r&&(a>-.841+r||sn(o-10.472)>.532+r):c<(s===9?.851:1.065)-r&&o<fi[s][3]-.632-r}function cf(n,t){if(Ie)return Ie===1?"\u4E0A\u5C42\u89C2\u5BDF\u4F4D":"\u4E0B\u5C42\u89C2\u5BDF\u4F4D";if(Vp(n,t))return"\u9A7E\u9A76\u8231";if(Math.hypot(n,t)<1.29)return"\u4E2D\u592E\u7AD6\u4E95";let[e,i]=cs(n,t);return i<Ds?"\u4E3B\u4F11\u606F\u8231":i<$i?"\u73AF\u5F62\u8D70\u5ECA":e===2?"\u9A7E\u9A76\u8231\u901A\u9053":fi[e][0]}function Rc(){return Ie===0&&Vp(jt.x,jt.z)&&jt.z<Co-15.91}var Sf=fi.map((n,t)=>[n[0],t===2?ZM:Ii(t,t===8?9.55:t===0?10.68:10.03),t===2?0:t*ui]);Sf.push(["\u4E3B\u4F11\u606F\u8231",YM,-1.073],["\u4E2D\u592E\u7AD6\u4E95",op,0],["\u4E0A\u5C42\u89C2\u5BDF\u4F4D",op,0],["\u4E0B\u5C42\u89C2\u5BDF\u4F4D",op,0],["\u73AF\u5ECA\u5DE1\u6E38",Ii(0,uc),wt/2]);function Oi(){Gn=[],Mf=null,kp=null,lf=null,Oe=!0}function hf(n){Ie=n,Ie&&wo.update({dt:.2,time:0,pan:0,tilt:0,heat:0,hits:0,kick:0,burst:Be[5],assist:Be[6],power:Be[0],bank:Ie}),jt.set(0,.152+Ie*4.52,.39),Jn=0,Bs=.154,mi.rotation.y=0,Ie?Lo=!0:Lo=!1,ct("deckFlash").animate([{opacity:.92},{opacity:0}],{duration:510}),Ve(90,442,.39),Oe=!0}function ka(n,t,e=.044){let i=Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/.021);for(let r=1;r<=i;r++)if(!To(n[0]+(t[0]-n[0])*r/i,n[1]+(t[1]-n[1])*r/i,!1,e))return!1;return!0}var Zn=207,uf=.16,JM=(n,t)=>Math.round(n/uf+98)+Zn*Math.round(t/uf+109),Oa=n=>[(n%Zn-98)*uf,(Math.floor(n/Zn)-109)*uf],za;function H1(n,t){if(ka(n,t))return[t];za||(za=Uint8Array.from({length:Zn*Zn},(h,u)=>To(...Oa(u),!1,.072)?1:0));function e(h){let u=JM(...h),f=null,d=1e3;for(let g=-3;g<=3;g++)for(let x=-3;x<=3;x++){let m=u+g+x*Zn;if(!za[m])continue;let p=Oa(m),v=Math.hypot(p[0]-h[0],p[1]-h[1]);v<d&&ka(h,p,0)&&(d=v,f=m)}return f}let i=e(n),r=e(t);if(i==null||r==null)return[];let s=new Int32Array(Zn*Zn).fill(-1),o=[i];s[i]=i;for(let h=0;h<o.length&&s[r]<0;h++){let u=o[h];for(let f of[-1,1,Zn,-Zn,Zn-1,Zn+1,1-Zn,-1-Zn]){let d=u+f;if(!(!za[d]||s[d]>=0)){if(sn(f)!==1&&sn(f)!==Zn){let g=f===Zn-1||f===-Zn-1?-1:1;if(!za[u+g]||!za[d-g])continue}ka(Oa(u),Oa(d))&&(s[d]=u,o.push(d))}}}if(s[r]<0)return[];let a=[t];for(let h=r;h!==i;h=s[h])a.push(Oa(h));a.push(Oa(i));let c=[],l=n;for(;a.length;){let h=a.findIndex(u=>ka(l,u));if(h<0&&(h=a.findIndex(u=>ka(l,u,0))),h<0)return[];l=a[h],c.push(l),a.length=h}return c}function Gp(n){No(),Oi(),Ie&&hf(0);let[t,e,i]=Sf[n],r=H1([jt.x,jt.z],e);if(!r.length){ct("place").textContent="\u8BF7\u79FB\u52A8\u4E00\u6B65\u540E\u91CD\u8BD5";return}if(n===20)for(let s=1;s<=64;s++)r.push(Ii(s/4,uc));(n===18||n===19)&&(kp=()=>hf(n===18?1:-1)),Mf=n,lf=i,Gn=r,Bs=.166,Oe=!0}function jM(){lf!==null&&(Jn=lf,mi.rotation.y=-Jn);let n=kp;Oi(),n&&n()}function Hp(n=!1){if(Mi(),Gn.length){Oi();return}if(Ie){hf(0);return}if(!n&&Rc()){Rn=!0,Wr("fly");return}Gp(n?16:2)}function W1(){if(he!=="hold")return;No(),Oi();let n=ct("deckChart"),t=n.getContext("2d"),e=(l,h)=>[360+l*21,421+h*21];t.clearRect(0,0,720,720),t.strokeStyle="#57779740",t.lineWidth=1;for(let l=-16;l<=16;l++)t.beginPath(),t.moveTo(360+21*l,0),t.lineTo(360+21*l,720),t.stroke(),t.beginPath(),t.moveTo(0,421+21*l),t.lineTo(720,421+21*l),t.stroke();let i=(l,h,u)=>{t.beginPath(),l.forEach((f,d)=>d?t.lineTo(...e(...f)):t.moveTo(...e(...f))),t.closePath(),t.fillStyle=h,t.fill(),t.strokeStyle=u,t.lineWidth=2,t.stroke()},r=(l,h,u,f,d)=>{t.beginPath(),t.arc(...e(l,h),u*21,0,Ee),t.fillStyle=f,t.fill(),t.strokeStyle=d,t.stroke()},s=cf(jt.x,jt.z);r(0,0,8.31,"#203a48","#79bbd8"),r(0,0,5.62,"#112536","#6796a9"),n.points=[];for(let[l,[h,u,f,d]]of fi.entries()){let g="#"+f.toString(16).padStart(6,"0");i([Ii(l,8.2,-1.57),Ii(l,8.2,1.57),Ii(l,d,d*ni-.05),Ii(l,d,.05-d*ni)],s===h?"#886335":g+"23",g),l===2&&i([[7.27,-10.2],[7.27,-15.7],[8.49,-17.87],[10.58,-17.87],[11.62,-15.7],[11.62,-10.2]],"#274456",g);let x=l===2?[9.45,-14.6]:Ii(l,10.29),m=e(...x);n.points.push(m),t.fillStyle=g,t.font="bold 25px monospace",t.textAlign="center",t.fillText(String(l+1).padStart(2,"0"),m[0],m[1]+9)}for(let l of Ku)t.lineWidth=16,t.strokeStyle="#284456",t.beginPath(),t.moveTo(...e(...Ii(l,4.5))),t.lineTo(...e(...Ii(l,6.56))),t.stroke();t.lineWidth=2,r(0,0,1.17,"#283443","#96ccdf"),t.font="23px sans-serif",t.fillStyle="#dfecff",t.fillText("\u4E3B\u4F11\u606F\u8231",360,493),t.fillStyle="#8ad7eb",t.font="18px monospace",t.fillText("\u25B2   BOW   /   \u8230\u9996",360,37);let o=Vn.rover.position;r(o.x,o.z,.329,"#70fdcd","#d3fff7");let[a,c]=e(jt.x,jt.z);t.save(),t.translate(a,c),t.rotate(Jn),t.fillStyle="#ffca65",t.shadowBlur=13,t.shadowColor="#ffaa33",t.beginPath(),t.moveTo(0,-19),t.lineTo(12,12),t.lineTo(0,7),t.lineTo(-12,12),t.fill(),t.restore(),ct("here").textContent=s+"\u3000 \xB7\u3000\u7EFF\u8272\u5706\u70B9\u4E3A\u673A\u52A1\u8F66",ct("places").replaceChildren(),Sf.forEach(([l],h)=>{let u=document.createElement("button");u.innerHTML="<small>"+(h<16?String(h+1).padStart(2,"0"):["H","\u2195","\u2191","\u2193","\u27F3"][h-16])+"</small>"+l,l===s&&(u.className="here"),u.onclick=()=>{Mi(),ct("deckMap").close(),Gp(h)},ct("places").append(u)}),ct("deckMap").open||ct("deckMap").showModal()}ct("deckOpen").onclick=W1;ct("deckClose").onclick=()=>ct("deckMap").close();ct("deckChart").onclick=n=>{let t=n.target.getBoundingClientRect(),e=(n.clientX-t.left)*720/t.width,i=(n.clientY-t.top)*720/t.height,r=n.target.points.findIndex(([s,o])=>Math.hypot(s-e,o-i)<44);r<0&&Math.hypot(e-360,i-421)<109&&(r=16),r>=0&&(ct("deckMap").close(),Gp(r))};function KM(){Ie=0,Oi(),te.position.y=.86,jt.set(-.32,.128,1.48),Jn=-1.073,Bs=.216,Gn=[],Ur=0,Lo=!1,af=3.14,mi.rotation.y=-Jn,Wp(0),Do=Uo=0}function Wp(n){let t=Yt(wt*as/.6);for(let{leg:e,shin:i,arm:r,hand:s,s:o}of Ac){let a=Yt(Ur)*o*n,c=on(0,de(Ur)*o)*n;e.rotation.x=a*.487+c*.31,i.rotation.x=-.755*c;let l=o>0?t:0;r.rotation.x=-.41*a+l*1.15,r.rotation.z=o*(.109+.046*c+l*.11),s.rotation.x=.225+.137*c+.396*l}Io.position.y=-.056*Yt(Ur)**2*n,Io.position.x=.025*de(Ur)*n,te.rotation.x=-.068*n-.054*t,te.rotation.y=Yt(Ur)*.098*n+.13*t,te.rotation.z=de(Ur)*.035*n,hn.rotation.y=Qe(gp(-Jn-mi.rotation.y),-.432,.432)*.63-.12*t,hn.rotation.x=.038*n-.164*t}var gp=n=>Math.atan2(Yt(n),de(n));function $M(n){let t=(Me.KeyW||Me.ArrowUp||0)-(Me.KeyS||Me.ArrowDown||0)+Uo,e=(Me.KeyD||0)-(Me.KeyA||0)+Do,i=(Me.ArrowRight||Me.KeyE||0)-(Me.ArrowLeft||Me.KeyQ||0);(t||e||i)&&Oi(),Jn+=i*n*1.89;let r=Jn+Math.atan2(e,t),s=ri(1,Math.hypot(t,e))*n*(Me.ShiftLeft?3.8:2.31);if(Gn.length){let[c,l]=Gn[0],h=Math.hypot(c-jt.x,l-jt.z);r=Math.atan2(c-jt.x,jt.z-l),s=ri(n*2.41,h),Jn+=gp(r-Jn)*ri(1,n*5.5),Oe=!0,h<=s+1e-5&&Gn.shift()}let o=jt.clone();if(s){let c=Math.ceil(s/.016);for(let l=0;l<c;l++){let h=jt.x+Yt(r)*s/c,u=jt.z-de(r)*s/c;if(To(h,u)){jt.x=h,jt.z=u;continue}To(h,jt.z)&&(jt.x=h),To(jt.x,u)&&(jt.z=u)}mi.rotation.y+=gp(-r-mi.rotation.y)*ri(1,n*15)}let a=jt.distanceTo(o);Gn.length&&a<1e-5&&s>.01&&Oi(),(mp||a||s)&&(Ur+=a*4.57,Wp(ri(1,a/on(1e-4,n*1.68))),Oe=!0,Math.floor(Ur/wt)!==m1&&(m1=Math.floor(Ur/wt),Ve(129,50,.097,.028,"triangle"))),mp=a>1e-4,!Gn.length&&Mf!==null&&jM()}function QM(){if(Ge){let o=of();ct("device").hidden=!o,o&&(ct("device").textContent=o[0]+"\u3000R"),hS();return}let n=0,t=-Yt(Jn),e=de(Jn);for(let o=.05;o<=af;o+=.05){let a=jt.x+t*o,c=jt.z+e*o;if(!To(a,c,!0))break;n=o}mi.visible=!Lo&&n>1.44,mi.visible?(Jt.position.set(jt.x+t*n,Ie*4.52+ri(2.37,1.368+n*Math.tan(Bs)),jt.z+e*n),Jt.rotation.set(-Bs,-Jn,0,"YXZ")):(Jt.position.set(jt.x,1.739+Ie*4.52,jt.z),Jt.rotation.set(.18-Bs,-Jn,0,"YXZ"));let i=of();ct("device").hidden=!i,i&&(ct("device").textContent=i[0]+"\u3000R");let r=cf(jt.x,jt.z);ct("place").textContent=r;let s=Ie?(Ie>0?"UPPER":"LOWER")+"\u3000/\u3000OBS":r==="\u73AF\u5F62\u8D70\u5ECA"?"RING\u3000/\u3000"+String(cs(jt.x,jt.z)[0]+1).padStart(2,"0"):"DECK\u3000/\u300001";if(Gn.length){let o=jt.x,a=jt.z,c=0;for(let[l,h]of Gn)c+=Math.hypot(o-l,a-h),o=l,a=h;s="\u25B8 "+Sf[Mf][0]+"\u3000"+Math.ceil(c)+" m"}ct("routeInfo").textContent=s,ct("sitGun").hidden=!Ie||!!Gn.length,ct("go").textContent=Gn.length?"\u505C\u6B62\u884C\u8D70":Ie?"\u8FD4\u56DE\u4E3B\u7532\u677F":Rc()?"\u5165\u5EA7\u9A7E\u9A76  F":"\u524D\u5F80\u9A7E\u9A76\u8231",ct("back").hidden=Ie!==0||cf(jt.x,jt.z)==="\u4E3B\u4F11\u606F\u8231"||Gn.length>0,ct("pov").textContent=Lo?"\u7B2C\u4E09\u4EBA\u79F0":"\u7B2C\u4E00\u4EBA\u79F0"}var tS=bn.extensions.has("EXT_color_buffer_float")&&bn.extensions.has("OES_texture_float_linear"),ff=new Xi(1,1,{type:tS?Ps:Ri,depthTexture:new ao(1,1),samples:4}),eS=new ho(-1,1,1,-1,0,1),nS=new Mn(2,2);function iS(n,t){return new Ln(nS,new zn({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:n}))}var oc=iS(`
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
}`,{frame:{value:ff.texture},zbuf:{value:ff.depthTexture},px:{value:new At},isRoom:{value:0},isModel:{value:0},viewScale:{value:120}});function rS(){let n=Tn.width,t=Tn.height;oc.material.uniforms.px.value.set(1/n,1/t),oc.material.uniforms.isModel.value=he==="model"?1:0,oc.material.uniforms.viewScale.value=t*(he==="model"?1.58:he==="hold"?.065:.58),oc.material.uniforms.isRoom.value=he==="hold"?1:0,bn.setRenderTarget(null),bn.render(oc,eS)}function sS(n){!n.isMeshStandardMaterial||n.userData.weathered||(n.userData.weathered=!0,n.onBeforeCompile=t=>{t.uniforms.patina={value:Hn.patina},t.vertexShader=`varying vec3 localPoint;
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
  `)},n.customProgramCacheKey=()=>"hull-patina-01")}for(let n of[an,En])n.traverse(t=>{t.isMesh&&[Hn.armor,Hn.metal,Hn.alloy,Hn.grating].includes(t.material.map)&&sS(t.material)});var Os=0,vo=0,Ns=0,oS=new me(526344),X1=Qi.children.filter(n=>n.isLight),aS=X1.map(n=>[n.color.clone(),n.intensity,n.position.clone()]),lS=[[16775921,1.06,0,1,0],[16776693,3.91,-16,37,-20],[14738431,1.48,21,11,7],[16770503,.86,9,-4,14]];function cS(n){Qi.background=n?oS:null,X1.forEach((t,e)=>{if(n){let[i,r,s,o,a]=lS[e];t.color.setHex(i),t.intensity=r,t.position.set(s,o,a)}else{let[i,r,s]=aS[e];t.color.copy(i),t.intensity=r,t.position.copy(s)}});for(let t of an.children)t.isSprite&&(t.visible=!n)}var Mc=[["\u6574\u8239",-.56,-.55,-3.392,75.9,.959,.609],["\u524D\u90E8\u8D27\u53C9",3.6,1,-14.8,29,2.46,.71],["\u9A7E\u9A76\u8231\u5916\u58F3",10.88,.15,-11.1,24,2.41,.31],["\u88C5\u7532\u4E0E\u96F7\u8FBE",-6.45,3.31,-4.8,24,2.97,.64],["\u6563\u70ED\u9635\u5217",0,1.52,7.52,32,.32,.89],["\u79BB\u5B50\u5F15\u64CE",0,0,7.2,56,-.41,.23],["\u8D77\u843D\u67B6",0,-.97,-2.74,78,2.55,-.548]];function zs(n){document.body.classList.toggle("detail",n>0),Os=n,Ui=1,vo=Ns=0,n===6&&(br.gear=1,Gs.update()),er.shadow.needsUpdate=!ue;let t=Mc[n];ji=t[5],Li=t[6],ct("lensName").textContent=t[0],ct("lens").hidden=he==="fly",Oe=!0}var Ge=0;function Xp(){Ge=(Ge+1)%5,Oe=!0,Oi(),Ui=1,ct("closeName").textContent=["\u89D2\u8272\u8DDF\u968F","\u5168\u606F\u68CB\u684C","\u73AF\u5F62\u8D70\u5ECA","\u9A7E\u9A76\u8231","\u98DE\u884C\u5458"][Ge],ji=0,Li=0,document.body.classList.toggle("macro",!!Ge),document.body.classList.toggle("projector",Ge===1),ct("pilot").textContent=Ge===4?"\u8FD4\u56DE\u89D2\u8272\u3000V":"\u67E5\u770B\u98DE\u884C\u5458\u3000V"}function No(){Ge&&(Ge=4,Xp())}function hS(){if(mi.visible=!1,Ge===4){let o=3.62*on(1,.62*cn/mn)*Ui,a=ji+.514,c=Qe(Li+.065,-1.49,1.49),l=.876+on(0,1-Ui)*.868;Jt.fov=36,Jt.position.set(Yt(a)*de(c)*o,l+Yt(c)*o,-de(a)*de(c)*o),Jt.lookAt(0,l,0),Jt.updateProjectionMatrix();return}let[n,t,e,i,r,s]=[[0,0,0,0,0,0],[-.35,1.69,1.356,Fi,1.234,Bi],[.05,1.61,-6.84,3.8,1.57,-6.14],[Ao,1.778,-16.67+Co,Ao,1.65,-20.8+Co]][Ge];Jt.position.set(n,t,e),Jt.lookAt(i,r,s),Jt.rotation.reorder("YXZ"),Jt.rotation.y+=ji,Jt.rotation.x=Qe(Jt.rotation.x-Li,-1.54,1.54),Jt.fov=Qe((mn<cn?72:52)*Ui,21,95),Jt.updateProjectionMatrix()}ct("pilot").onclick=()=>{Ge===4?No():(Ge=3,Xp())};ct("lens").onclick=()=>he==="hold"?Xp():zs((Os+1)%Mc.length);ct("clean").onclick=()=>document.body.classList.toggle("clean");ct("showUI").onclick=()=>document.body.classList.remove("clean");function q1(){mn=innerWidth,cn=innerHeight,bn.setPixelRatio(ri(devicePixelRatio,2)),bn.setSize(mn,cn,!1),ff.setSize(Tn.width,Tn.height),up.width=mn,up.height=cn;for(let n of[Jt,Dr,ac])n.aspect=mn/cn,n.updateProjectionMatrix();Oe=!0}function Y1(){yo.setFromEuler(new Bn(_c,-Pp,0,"YXZ")),Fr.set(0,0,-1).applyQuaternion(yo),os.set(1,0,0).applyQuaternion(yo),Ec.set(0,1,0).applyQuaternion(yo)}function qp(){for(let n=0;n<ri(Ro+3,9);n++){let t=Rp.clone();Qi.add(t),t.position.copy(Sn).addScaledVector(Fr,180+ie()*170).addScaledVector(os,n?Yt(n*2.4)*(62+ie()*102):0).addScaledVector(Ec,n?de(n*2.4)*82:0),gr.push({o:t,life:2,wait:3+ie()*6,phase:n})}}function Z1(){for(let n of[gr,Lp,Xa]){for(let t of n)t.o.removeFromParent(),t.shock&&(t.o.geometry.dispose(),t.o.material.dispose());n.length=0}}function Wr(n){je=ss=Mo=!1,yr=is=Tc=0,document.body.classList.remove("gunnery"),ct("gun").textContent="\u5C04\u51FB\u53F0 T",ct("sitGun").hidden=!0,en.yoke.parent!==zr&&zr.add(en.yoke),_n&&Ka(!1),O1(),n==="fly"&&(br.gear=0,bc.visible=!1,Gs.update()),Se&&Hs(!1),ct("feedback").hidden=!0,vc=0,So=-1,Tn.style.cursor="",as=Hr=xr=yi=Xu=bo=Ya=nf=Pi=Ki=rs=dc=qu=Yu=0,li=!1,he=n,cS(n==="model"),document.body.dataset.mode=n,Oe=!0,ue=n==="fly",wn=!1,Ie=0,Oi(),ct("overlay").hidden=!0,Ip.clearRect(0,0,mn,cn),Z1(),an.position.set(0,0,0),an.rotation.set(0,0,0),Sn.set(0,0,0),ji=2.55,Li=.55,Ui=1,tr=[0,0],pi=!1,Me={},No(),zs(0),document.body.classList.remove("clean"),n==="hold"&&KM();for(let[t,e]of tl.entries())e.position.copy(E1[t]),e.visible=ue;ue&&(Pp=_c=Br=Wa=el=lc=Hr=0,Mr=23,ci=100,Ro=1,Ha=1,Y1(),qp(),Ve(65,310,.94),Ws(Rn,!1),ct("pause").textContent="\u2161")}function Fo(n=!1){Se&&Hs(!1),document.body.classList.remove("clean"),ue&&(wn=!wn,ct("overlay").hidden=!wn,ct("result").textContent=n?"\u62A4\u76FE\u8017\u5C3D":"\u98DE\u884C\u6682\u505C",ct("report").textContent="\u7B2C "+Ro+" \u6CE2\u3000 /\u3000 \u51FB\u7834 "+el+" \u67B6",ct("resume").textContent=n?"\u91CD\u65B0\u51FA\u53D1":"\u7EE7\u7EED\u98DE\u884C",ct("pause").textContent=wn?"\u25B7":"\u2161",pi=Sc=!1,tr=[0,0],ii.clear(),Me={},Oe=!0)}var J1=n=>new Ye({color:n,transparent:!0,opacity:.61,depthWrite:!1,blending:dr}),uS=J1(16337952),fS=J1(2538239),dS=new kn(.095,.014,12.65,20,1,!0);function g1(n,t,e){let i=we(Qi,RM,e?PM:IM);i.position.copy(n),i.quaternion.setFromUnitVectors(y1,t);for(let r of[-1,1])kr(i,0,r*2.86,0,e?16732973:1499135,4.19,.66);we(i,dS,e?uS:fS,0,-3.61,0),Lp.push({o:i,bad:e,v:t.clone().multiplyScalar(e?96:390+Mr),life:e?6:1.9})}function ap(n,t){let e=we(Qi,new bs(.77,1,56),new Ye({color:t>8?16756071:10156799,transparent:!0,opacity:.76,side:ti,depthWrite:!1,blending:dr}));e.position.copy(n),e.quaternion.copy(an.quaternion),Xa.push({o:e,v:new xn,life:.336,shock:t>8?54:21});for(let r=0;r<t;r++){let s=we(Qi,LM,DM);s.position.copy(n),s.scale.setScalar(.3+ie()*1.19),Xa.push({o:s,v:new xn(ie()-.5,ie()-.5,ie()-.5).multiplyScalar(49),life:.17+ie()*.57})}let i=kr(Qi,...n.toArray(),16742938,t*1.66);Xa.push({o:i,v:new xn,life:.32})}function x1(n){Hr>.14||(nf=0,ci=on(0,ci-n),Hr=.45,Ve(141,25,.39,.13,"triangle"),ci||Fo(!0))}function pS(n){Wa+=n;let t=Qe((Me.KeyD||Me.ArrowRight||0)-(Me.KeyA||Me.ArrowLeft||0)+tr[0],-1,1),e=Qe((Me.KeyW||Me.ArrowUp||0)-(Me.KeyS||Me.ArrowDown||0)+tr[1],-1,1),i=Be[2]?1.36:1,r=1-Math.exp(-n*(Be[2]?8.1:5.92));if(Ki+=(t-Ki)*r,rs+=(e-rs)*r,qu=Ki*1.218*i,Yu=rs*1.088*i,je)if((t||e)&&(Mo=!1),Mo){let h=Math.exp(-n*6.4);yr*=h,is*=h,Math.abs(yr)+Math.abs(is)<.005&&(Mo=!1,yr=is=Ki=rs=0)}else{let h=ss?.61:1.41;yr+=qu*n*h,is=Qe(is+Yu*n*h,-1.47,1.47)}else Pp+=qu*n,_c=Qe(_c+Yu*n,-1.51,1.51);let s=(Me.KeyQ||0)-(Me.KeyE||0);je&&(s=0),dc+=(s*.837-dc)*(1-Math.exp(-n*4.6)),Br+=(dc-(je?0:Ki*.536)-Br)*(1-Math.exp(-n*6.2));let o=Me.ShiftLeft||Me.ShiftRight||Me.boost,a=o&&Ha>.01;Ha=Qe(Ha+n*(a?-.37:o?0:[.176,.085,.341][Be[4]]),0,1),nf+=n,nf>3.2&&ci>0&&(ci=ri(100,ci+n*[1.03,4.42,.29][Be[4]])),d1=a?108:Me.KeyX?6:[17,32,56][Be[3]],Mr+=(d1-Mr)*(1-Math.exp(-n*2.637)),Y1(),Sn.addScaledVector(Fr,Mr*n),an.position.copy(Sn),an.quaternion.copy(yo),an.rotateZ(Br),Hr=on(0,Hr-n),lc-=n,bo=on(0,bo-n),Ya=on(0,Ya-n),xr=on(0,xr-n*6.1),je&&T1();let c=je?Sp:Fr,l=Me.Space||pi;if(yi=on(0,yi-n*(li?.49:l?.112:.402)*[.76,1,1.43][br.fans]),li&&yi<.29&&(li=!1,Ve(341,732,.087,.043)),!li&&Be[5]&&l&&lc<=0&&!Pi&&(Pi=3),!li&&lc<=0&&(l||Pi)){let h=.989,u=null;if(Be[6])for(let d of gr){let g=d.o.position.clone().sub(Sn).normalize().dot(c);g>h&&(u=d.o.position,h=g)}let f=u||Sn.clone().addScaledVector(c,250);Xu++;for(let d of[-1,1]){let g=new xn(d*(je?1.87:4),(Xu%2?1:-1)*(je?.68:1.19),je?-11.2:-13.8).applyQuaternion(je?hc:an.quaternion).add(Sn);g1(g,f.clone().sub(g).normalize(),!1)}xr=1,Pi>0&&Pi--,lc=Be[5]?Pi?.093:.436:.167,yi=ri(1,yi+(Be[5]?.083:.072)),yi>=1&&(li=!0,Pi=0,Ve(211,88,.294,.067,"square")),Ve(Xu%2?1238:998,80,.167,.067,"triangle"),Ve(224,43,.139,.063,"sawtooth")}for(let h of gr){let u=Sn.clone().sub(h.o.position),f=u.length();if(f>510){h.o.position.copy(Sn).addScaledVector(Fr,307).addScaledVector(os,(ie()-.5)*240);continue}h.o.lookAt(Sn),h.o.rotateZ(Wa*1.35+h.phase),h.o.position.addScaledVector(u.normalize(),n*(f>137?9:-44)).addScaledVector(os,n*6*Yt(Wa+h.phase)),h.wait-=n,h.wait<0&&f<310&&(g1(h.o.position,u,!0),h.wait=on(2.5,6-Ro*.35)+ie()*3)}for(let h of[Lp,Xa])for(let u=h.length-1;u>=0;u--){let f=h[u],d=f.o.position.clone();if(f.o.position.addScaledVector(f.v,n),f.life-=n,f.shock)f.o.scale.setScalar(1+(.336-f.life)*f.shock),f.o.material.opacity=on(0,f.life*1.9),f.life<=0&&(f.o.material.dispose(),f.o.geometry.dispose());else if(h===Xa)f.o.scale.multiplyScalar(Math.exp(-n*3.1));else{let g=new jl(d,f.o.position);if(f.bad)g.closestPointToPoint(Sn,!0,new xn).distanceTo(Sn)<11&&(x1(12),f.life=0);else for(let x=gr.length-1;x>=0;x--){let m=gr[x];if(g.closestPointToPoint(m.o.position,!0,new xn).distanceTo(m.o.position)<7){f.life=0,m.life--,bo=.206,xr=on(xr,.12),Ve(245,660,.076,.042),m.life?ap(m.o.position,6):(Ya=.56,ap(m.o.position,31),m.o.removeFromParent(),gr.splice(x,1),el++,Ve(119,22,.6,.17,"sawtooth"));break}}}f.life<=0&&(f.o.removeFromParent(),h.splice(u,1))}gr.length||(Ro++,ci=ri(100,ci+18),qp());for(let h of tl){let u=h.position.distanceTo(Sn);u<h.scale.z+7&&(x1(9),ap(h.position,14),u=999),u>485&&h.position.copy(Sn).addScaledVector(Fr,317).addScaledVector(os,(ie()-.5)*588).addScaledVector(Ec,(ie()-.5)*325)}}function mS(){let n=Ip,t=mn,e=cn;n.clearRect(0,0,t,e),Hr&&(n.strokeStyle="rgba(255,72,42,"+Hr+")",n.lineWidth=38,n.strokeRect(0,0,t,e));function i(c){let l=c.clone().project(Jt);return[(1+l.x)*t/2,(1-l.y)*e/2,l.z>1]}let r=je?Sp:Fr,[s,o]=i(Sn.clone().addScaledVector(r,250));if(je){let c=41+xr*9;n.save(),n.translate(s,o),n.strokeStyle=li?"#ff7943":bo?"#ffe2a4":"#ffd590",n.lineWidth=1.4;for(let l=0;l<4;l++)n.beginPath(),n.arc(0,0,c,.17,1.395),n.stroke(),n.rotate(wt/2);n.font="bold 12px monospace",n.textAlign="center",n.fillStyle="#ffdea6",n.fillText((Tc<0?"LOWER":"UPPER")+"  /  "+(ss?"2\xD7":"1\xD7")+"  /  "+(Be[5]?"3X":"RPT"),0,-c-15),n.restore()}n.lineWidth=1.5,n.strokeStyle="#affcff",n.fillStyle="#c9ffff",n.beginPath(),n.arc(s,o,15,0,Ee),n.stroke(),n.fillRect(s-2,o-2,4,4);for(let c=0;c<4;c++){let l=c*wt/2;n.beginPath(),n.moveTo(s+de(l)*10,o+Yt(l)*10),n.lineTo(s+de(l)*24,o+Yt(l)*24),n.stroke()}if(Be[7]){n.save(),n.translate(s,o),n.rotate(je?0:-Br),n.lineWidth=1,n.strokeStyle="#8ac8dba3",n.fillStyle="#c1eff9bc",n.font="10px monospace";let c=ri(108,t*.145);for(let l of[-1,1])for(let h=-3;h<=3;h++){let u=(h-_c*5%1)*18;n.beginPath(),n.moveTo(l*c,u),n.lineTo(l*(c+(h?6:13)),u),n.stroke()}n.restore(),n.beginPath(),n.strokeStyle=li?"#ff7152":yi>.74?"#ffa360":"#80ddea",n.lineWidth=2.8,n.arc(s,o,31,wt*.134,wt*(.134+.73*yi)),n.stroke(),li&&(n.fillStyle="#ffb58c",n.font="bold 13px sans-serif",n.textAlign="center",n.fillText("\u51B7\u5374\u4E2D",s,o+55))}if(bo>0){n.save(),n.translate(s,o),n.strokeStyle=Ya?"#ffbd57":"#f6fcff",n.lineWidth=2.5;for(let c of[-1,1])for(let l of[-1,1])n.beginPath(),n.moveTo(c*5,l*5),n.lineTo(c*12,l*12),n.stroke();n.restore()}Ya>0&&(n.fillStyle="#ffcd70",n.textAlign="center",n.font="bold 14px sans-serif",n.fillText("\u51FB\u7834\u3000+1",s,o+(je?77:-42)));let a=gr.map(c=>{let l=c.o.position.clone().sub(Sn);return[l.dot(je?b1:os),l.dot(r)]});if(Be[7]&&mn>680){let c=[200,500,900][Be[1]],l=40;n.save(),n.translate(t*.047+l,e*.172+l),n.fillStyle="#061522a8",n.beginPath(),n.arc(0,0,l,0,Ee),n.fill(),n.lineWidth=1,n.strokeStyle="#9cdae580";for(let h=1;h<=2;h++)n.beginPath(),n.arc(0,0,l*.5*h,0,Ee),n.stroke();n.beginPath(),n.moveTo(-l,0),n.lineTo(l,0),n.moveTo(0,-l),n.lineTo(0,l),n.stroke(),n.fillStyle="#b5efff",n.font="11px monospace",n.textAlign="center",n.fillText(c+" m",0,l+15),n.fillText("\u25B2",0,4),n.fillStyle="#ff9369";for(let[h,u]of a)Math.hypot(h,u)<c&&n.fillRect(l*h/c-2,-l*u/c-2,4,4);n.restore()}if(Be[7])for(let c of gr){let l=c.o.position,h=l.distanceTo(Sn),[u,f,d]=i(l),g=Qe(2400/h,13,52);if(n.strokeStyle="#ff8563",n.fillStyle="#ffb096",n.textAlign="center",n.font="12px monospace",je){let x=Math.min(t*.445,e*.283),m=u-t/2,p=f-e/2;if(d||Math.hypot(m,p)+g+15>x){let v=Math.atan2(d?-p:p,d?-m:m);n.save(),n.translate(s+x*Math.cos(v),o+x*Math.sin(v)),n.rotate(v),n.beginPath(),n.moveTo(7,0),n.lineTo(-6,-5),n.lineTo(-6,5),n.fill(),n.restore();continue}}if(!je&&(d||sn(u-t/2)>t*.47||sn(f-e/2)>e*.425||Rn&&f+g+15>e*(fs?.654:.622))){let x=Math.atan2((f-e/2)*(d?-1:1),(u-t/2)*(d?-1:1));n.save(),n.translate(t/2+t*.41*de(x),e/2+e*(Rn&&Yt(x)>0?.114:.352)*Yt(x)),n.rotate(x),n.beginPath(),n.moveTo(7,0),n.lineTo(-6,-5),n.lineTo(-6,5),n.fill(),n.restore()}else{Be[6]&&l.clone().sub(Sn).normalize().dot(r)>.989&&(n.fillStyle=n.strokeStyle="#ffda78");for(let x of[-1,1])for(let m of[-1,1])n.beginPath(),n.moveTo(u+x*g*.45,f+m*g),n.lineTo(u+x*g,f+m*g),n.lineTo(u+x*g,f+m*g*.45),n.stroke();n.fillText(Math.round(h)+" m",u,f+g+15)}}ct("temp").style.width=100*yi+"%",ct("temp").style.background=li?"#ff5838":"#f3b968",ct("health").style.width=ci+"%",ct("energy").style.width=Ha*100+"%",ct("speed").textContent=Math.round(Mr),ct("score").textContent="\u7B2C "+Ro+" \u6CE2\u3000 /\u3000 \u51FB\u7834 "+el}function j1(){let n=mn/cn;Jt.view?.enabled&&Jt.clearViewOffset();let t=0,e=0;if(_n&&!ue){let i=ct("engineRoom").getBoundingClientRect();i.width>mn*.56?e=cn-i.top:t=mn-i.left}if(Jt.near=he==="model"?1:.08,Jt.far=he==="model"?1400:1600,Jt.fov=ue?Fs()&&ss?34.72:64:he==="hold"?n<.9?85:71:39,Jt.updateProjectionMatrix(),er.shadow.intensity=ue?0:.83,an.visible=he==="model"||ue&&!Rn,Se)Jt.position.set(0,0,0),Jt.rotation.set(0,0,0);else if(ue)Rn?(Jt.position.copy(Sn),Jt.quaternion.copy(Fs()?hc:an.quaternion)):(Jt.position.copy(Sn).addScaledVector(Fr,-on(36,28/n)).addScaledVector(Ec,on(15,11/n)),Jt.quaternion.copy(yo),Jt.rotateX(-.108),Jt.rotateZ(Br*.237),Jt.position.addScaledVector(os,-Ki*2.23));else if(he==="model"){let[,i,r,s,o]=Mc[Os];Jt.fov=14.35,Jt.updateProjectionMatrix();let a=1.32*Ui*on(o*cn/(cn-e),o*1.54*cn/(mn-t));i+=vo*de(ji)-Ns*Yt(ji)*Yt(Li),r+=Ns*de(Li),s-=vo*Yt(ji)+Ns*de(ji)*Yt(Li),Jt.position.set(i+Yt(ji)*de(Li)*a,r+Yt(Li)*a,s+de(ji)*de(Li)*a),Jt.lookAt(i,r,s)}else QM();if((t||e)&&Jt.setViewOffset(mn,cn,t/2,e/2,mn,cn),bn.setRenderTarget(ff),gn&&D1.show(gn,Jt),ac.copy(Jt),ac.position.set(0,0,0),bn.clear(),he==="hold"&&Ge===4)bn.render(zo,Jt);else if(he==="hold"&&!Se){p1(Ju);let i=Ge?0:Ie;for(let r of En.children)!r.isLight&&r!==mi&&r!==Vs&&(r.visible=!i);if(hp[0].visible=i===1,hp[1].visible=i===-1,!i){let[r,s]=cs(Jt.position.x,Jt.position.z);wc.forEach((o,a)=>{o.visible=s<5.8||sn(r-a)<=4||sn(r-a)>=12}),Qa.visible=Jt.position.x>1&&Jt.position.z<-.3}EM(Jt.position.x,Jt.position.z);for(let r of Ga)r.intensity*=[.59,1,1.52][Be[0]],Be[0]||r.color.setHex(13849134),br.alarm&&(r.color.setHex(16725532),r.intensity*=1.57+1.19*Yt(Nr*4));bn.render(Za,ac),bn.clearDepth(),bn.render(En,Jt)}else if((ue||Se)&&(p1(Ju),bn.render(Za,ac),bn.clearDepth()),Se||bn.render(Qi,Jt),Se||ue&&Rn){bn.clearDepth();let i=fs&&!Se,r=Fs(),s=r?wo.scene:zr;if(en.yoke.parent!==s&&s.add(en.yoke),OM(i),r){let o=wo.update({dt:Ju,time:Wa,pan:yr,tilt:is,trigger:Me.Space||pi,heat:yi,locked:li,hits:el,kick:xr,mark:bo,burst:Be[5],assist:Be[6],zoom:ss,align:Mo,power:Be[0],bank:Tc||1});for(let a=0;a<4;a++)ct("gunKeys").children[a].textContent!==o[a]&&(ct("gunKeys").children[a].textContent=o[a])}i?Dr.position.set(0,.176,on(1.25,1.018/n)):Dr.position.set(0,Se?-.72:-.091,Se?0:.118+on(0,.62/n-.865)),Dr.rotation.set(0,0,0),Dr.fov=Se?2*Math.atan(on(.64,1.086/n))*180/wt:i?65:74,Dr.updateProjectionMatrix(),bn.render(s,Dr)}rS(),ue&&!Se&&!gn&&!_n&&mS(),Oe=!1}function Ws(n,t){Rn=n,fs=t,ct("view").textContent=t?"\u9A7E\u9A76\u8231":Rn?"\u8FFD\u5C3E\u89C6\u89D2":"\u540E\u6392\u89C6\u89D2",So=-1,Tn.style.cursor="",Oe=!0}function K1(){if(je){gc();return}Ws(!Rn||fs,!Rn)}function Yp(){Wr("model")}ct("home").onclick=Yp;ct("exit").onclick=Yp;ct("view").onclick=K1;ct("fly").onclick=()=>{Mi(),Rn=!0,Wr("fly")};ct("room").onclick=()=>{Mi(),Wr("hold")};ct("pause").onclick=()=>{ci&&Fo()};ct("resume").onclick=()=>ci?Fo():Wr("fly");ct("sound").onclick=()=>{Mi(),qa=!qa,ct("sound").classList.toggle("off",!qa),Ve(460,640,.12)};ct("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.fullscreenEnabled||(ct("full").hidden=!0);ct("help").onclick=()=>{ue&&!wn&&Fo(),ct("manual").showModal()};ct("close").onclick=()=>ct("manual").close();ct("reset").onclick=()=>Wr(he);onkeydown=n=>{if(ct("deckMap").open&&n.code==="KeyM"&&!n.repeat){ct("deckMap").close();return}if(!(ct("manual").open||ct("deckMap").open)){if(gn){!n.repeat&&(n.code==="Escape"||n.code==="KeyP")&&ci&&Fo();return}if(!n.repeat&&n.code==="KeyG"&&!Se){Ka(),n.preventDefault();return}if(_n){n.code==="Escape"&&Ka(!1),n.code==="KeyJ"&&ue&&!n.repeat&&ct("shortJump").click();return}if(!n.repeat&&ue&&n.code==="KeyJ"){Bp();return}if(Se){if(n.repeat)return;n.code==="KeyB"||n.code==="Escape"||n.code==="KeyR"?Hs(!1):/^Digit[1-8]$/.test(n.code)?il(Number(n.code.slice(-1))-1):n.code==="KeyF"&&!ue&&ct("launch").click(),n.preventDefault();return}if(!n.repeat&&n.code==="KeyT"&&(ue||he==="hold"&&Ie)){gc();return}if(Fs()&&!n.repeat&&["Digit1","Digit2","Digit3","Digit4"].includes(n.code)){bp(Number(n.code.slice(-1))-1);return}if(!n.repeat&&n.code==="KeyB"&&(ue||he==="hold"&&Rc())){Hs(!0);return}if(!n.repeat&&n.code==="KeyV"&&he==="hold"){ct("pilot").click();return}if(!n.repeat&&n.code==="KeyR"&&he==="hold"){Op();return}if(n.code==="KeyM"&&he==="hold"&&!n.repeat){W1();return}if(he==="model"&&!n.repeat){if(n.code==="Escape"||n.code==="Digit0"){zs(0);return}if(/^Digit[1-6]$/.test(n.code)){zs(Number(n.code.slice(-1)));return}}if(n.code==="KeyH"&&!n.repeat){ct("clean").click();return}if(he==="hold"&&Ge){if(n.code==="Escape"||n.code==="KeyC"){No();return}!n.repeat&&n.code==="KeyF"&&No()}he==="hold"&&!n.repeat&&(n.code==="KeyC"&&ct("pov").click(),n.code==="KeyF"&&Hp()),n.code==="Space"&&n.preventDefault(),n.repeat||(ue?(n.code==="KeyC"&&K1(),n.code==="KeyV"&&(je&&gc(),Ws(!0,!fs)),(n.code==="Escape"||n.code==="KeyP")&&ci&&Fo()):n.code==="Enter"?ct("fly").click():n.code==="Escape"&&Yp()),Me[n.code]=1}};onkeyup=n=>Me[n.code]=0;onblur=()=>{Do=Uo=0,Oi(),Me={},tr=[0,0],pi=!1,ue&&!wn&&!Se&&!_n&&Fo()};var ii=new Map;function $1(n){if(!ue||!Rn||fs||wn||Se||gn||_n)return null;let t=n.clientX/mn*2-1,e=1-n.clientY/cn*2,i=en.gripAt(Dr,t,e);if(i)return i;if(Fs()){let r=wo.pick(Dr,t,e);if(r>=0)return r}return null}Tn.onpointerdown=n=>{if(gn||_n)return;let t=$1(n);if(typeof t=="number"){bp(t);return}if(he==="hold"&&Ie&&!Ge&&n.button===0&&(sf.setFromCamera({x:n.clientX/mn*2-1,y:1-n.clientY/cn*2},Jt),sf.intersectObject(w1[Ie===1?0:1],!0).length)){gc();return}let e=n.button===0&&B1(n);if(e){F1(e);return}if(he==="hold"&&n.button===0&&z1(n)){Op();return}let i=t?-1:k1(n);if(i>=0&&n.button===0){il(i);return}if(Se||wn)return;let r=ue&&n.button===0&&(t==="cap"||!t&&n.pointerType==="mouse");Tn.setPointerCapture(n.pointerId),ii.set(n.pointerId,{x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,shoot:r,grab:t}),t&&(Tn.style.cursor="grabbing"),r&&(pi=!0)};Tn.onpointermove=n=>{if(gn||_n)return;if(he==="hold"&&!Se&&!ii.size&&(Tn.style.cursor=z1(n)||B1(n)?"pointer":""),Se||ue&&Rn&&!ii.size){let r=$1(n),s=r!==null?-2:k1(n);r!==null&&(Tn.style.cursor=r==="grip"?"grab":"pointer",So=-2),s!==So&&s!==-2&&(Tn.style.cursor=s>=0?"pointer":"",So=s,Se?zp(s>=0?s:ef):s>=0&&us(en.brief(s)))}if(Se)return;let t=ii.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(he==="model"&&(n.buttons===2||n.shiftKey)){let r=Ui*Mc[Os][4]*.333/ri(cn,mn/1.54);vo=Qe(vo-e*r,-24,24),Ns=Qe(Ns+i*r,-18,18),t.x=n.clientX,t.y=n.clientY,Oe=!0;return}if(ue){let r=t.grab?Qe(cn*.128,44,111):67;(t.grab!=="cap"||ii.size===1)&&(tr=[Qe((n.clientX-t.sx)/r,-1,1),Qe((t.sy-n.clientY)/r,-1,1)])}else if(he==="hold"&&!Ge)Jn-=e*.005,Bs=Qe(Bs-i*.004,-.42,.64),Oi();else if(ii.size===2){if(he==="model"){let o=Ui*Mc[Os][4]*.165/ri(cn,mn/1.54);vo=Qe(vo-e*o,-24,24),Ns=Qe(Ns+i*o,-18,18)}let r=[...ii.values()].find(o=>o!==t),s=Math.hypot(r.x-t.x,r.y-t.y);Ui=Qe(Ui*s/on(1,Math.hypot(r.x-n.clientX,r.y-n.clientY)),he==="model"&&!Os?.24:.33,1.85)}else ji-=e*.007,Li=Qe(Li+i*.006,-1.565,1.565);t.x=n.clientX,t.y=n.clientY,Oe=!0};var Sc=!1;Tn.onlostpointercapture=n=>{ii.delete(n.pointerId),[...ii.values()].some(t=>t.grab!=="cap")||(tr=[0,0]),pi=Sc||[...ii.values()].some(t=>t.shoot),So=-3,Tn.style.cursor=""};Tn.oncontextmenu=n=>n.preventDefault();Tn.ondblclick=()=>{he==="model"&&zs(0)};Tn.onwheel=n=>{if(!(gn||_n)){if(he==="hold"&&!Ge){af=Qe(af+n.deltaY*.004,1.57,3.94),Oe=!0;return}Ui=Qe(Ui*Math.exp(n.deltaY*.001),he==="model"&&!Os?.24:.33,1.85),Oe=!0}};for(let n of["fire","boost"]){let t=ct(n);t.onpointerdown=e=>{t.setPointerCapture(e.pointerId),n==="fire"?Sc=pi=!0:Me.boost=1},t.onlostpointercapture=()=>{n==="fire"?(Sc=!1,pi=[...ii.values()].some(e=>e.shoot)):Me.boost=0}}ct("go").onclick=()=>Hp();ct("pov").onclick=()=>{Lo=!Lo,Oe=!0};ct("back").onclick=()=>Hp(!0);ct("desk").onclick=()=>{let n=Tc;if(Wr("hold"),n){hf(n);return}jt.set(Ao,.128,Co-17.1),Jn=0,mi.rotation.y=0};var Xs=ct("pad");function Q1(n){let t=Xs.getBoundingClientRect(),e=2*(n.clientX-t.left)/t.width-1,i=2*(n.clientY-t.top)/t.height-1,r=on(1,Math.hypot(e,i));Do=e/r,Uo=-i/r,Xs.firstChild.style.transform="translate("+Do*80+"%,"+-Uo*80+"%)"}Xs.onpointerdown=n=>{Mi(),Xs.setPointerCapture(n.pointerId),Q1(n)};Xs.onpointermove=n=>{Xs.hasPointerCapture(n.pointerId)&&Q1(n)};Xs.onlostpointercapture=()=>{Do=Uo=0,Xs.firstChild.style.transform=""};onresize=q1;q1();Wr("model");mc.position.set(.535,.256,-1).normalize().multiplyScalar(510).applyEuler(new Bn(-.55,2.49,0,"YXZ"));j1();ct("loading").remove();var _1=performance.now();function tg(n){let t=Qe((n-_1)/1e3,0,.155);if(_1=n,Ju=t,Nr+=t,sp+=t,vc>0&&(vc-=t)<=0&&(ct("feedback").hidden=!0),dp>0&&(dp-=t,Oe=!0),HM(t),ue&&!wn&&!Se&&!_n&&WM(t),ue&&!wn&&!Se&&!_n&&!gn){let e=Math.ceil(t/.05);for(let i=0;i<e&&!wn;i++)pS(t/e);Oe=!0}he==="hold"&&!Se&&!_n&&!ct("manual").open&&!ct("deckMap").open&&(Ge||(as>0&&(as=on(0,as-t),Wp(0),Oe=!0),$M(t)),Ge!==4&&(_r&&(Ge===1||Math.hypot(jt.x-Fi,jt.z-Bi)<7)||[3,8,13].includes(cs(jt.x,jt.z)[0])&&Math.hypot(jt.x,jt.z)>8.18)&&sp>.042&&(sp=0,Oe=!0)),qM(),Oe&&j1(),requestAnimationFrame(tg)}requestAnimationFrame(tg);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
