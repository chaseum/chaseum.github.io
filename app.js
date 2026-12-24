var Dc=0,el=1,Uc=2;var nl=1,Nc=2,fn=3,wn=0,Te=1,pn=2,Pn=0,ui=1,il=2,sl=3,rl=4,Fc=5,Xn=100,Oc=101,Bc=102,kc=103,zc=104,Hc=200,Vc=201,Gc=202,Wc=203,Dr=204,Ur=205,Xc=206,qc=207,Yc=208,Zc=209,$c=210,Jc=211,Kc=212,jc=213,Qc=214,ha=0,ua=1,da=2,di=3,fa=4,pa=5,ma=6,ga=7,al=0,th=1,eh=2,Ln=0,nh=1,ih=2,sh=3,rh=4,ah=5,oh=6,lh=7;var ol=300,_i=301,xi=302,_a=303,xa=304,js=306,Nr=1e3,Wn=1001,Fr=1002,be=1003,ch=1004;var Qs=1005;var Ye=1006,ya=1007;var jn=1008;var ln=1009,ll=1010,cl=1011,is=1012,va=1013,Qn=1014,mn=1015,ss=1016,Ma=1017,Sa=1018,rs=1020,hl=35902,ul=35899,dl=1021,fl=1022,Ue=1023,Gi=1026,as=1027,pl=1028,ba=1029,ml=1030,Ea=1031;var Ta=1033,tr=33776,er=33777,nr=33778,ir=33779,wa=35840,Aa=35841,Ra=35842,Ca=35843,Ia=36196,Pa=37492,La=37496,Da=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,ka=37814,za=37815,Ha=37816,Va=37817,Ga=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,$a=36495,Ja=36283,Ka=36284,ja=36285,Qa=36286;var Ts=2300,Or=2301,Lr=2302,Go=2400,Wo=2401,Xo=2402;var hh=3200,uh=3201;var gl=0,dh=1,Dn="",Pe="srgb",fi="srgb-linear",ws="linear",ie="srgb";var ci=7680;var qo=519,fh=512,ph=513,mh=514,_l=515,gh=516,_h=517,xh=518,yh=519,Yo=35044;var xl="300 es",sn=2e3,As=2001;var An=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var go=Math.PI/180,Br=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[i&255]+we[i>>8&255]+we[i>>16&255]+we[i>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function bu(i,t){return(i%t+t)%t}function _o(i,t,e){return(1-e)*i+e*t}function _s(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let f=n[s+0],p=n[s+1],g=n[s+2],l=n[s+3],m=r[a+0],u=r[a+1],x=r[a+2],M=r[a+3];if(o===0){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=l;return}if(o===1){t[e+0]=m,t[e+1]=u,t[e+2]=x,t[e+3]=M;return}if(l!==M||f!==m||p!==u||g!==x){let y=1-o,_=f*m+p*u+g*x+l*M,I=_>=0?1:-1,A=1-_*_;if(A>Number.EPSILON){let D=Math.sqrt(A),C=Math.atan2(D,_*I);y=Math.sin(y*C)/D,o=Math.sin(o*C)/D}let b=o*I;if(f=f*y+m*b,p=p*y+u*b,g=g*y+x*b,l=l*y+M*b,y===1-o){let D=1/Math.sqrt(f*f+p*p+g*g+l*l);f*=D,p*=D,g*=D,l*=D}}t[e]=f,t[e+1]=p,t[e+2]=g,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],f=n[s+1],p=n[s+2],g=n[s+3],l=r[a],m=r[a+1],u=r[a+2],x=r[a+3];return t[e]=o*x+g*l+f*u-p*m,t[e+1]=f*x+g*m+p*l-o*u,t[e+2]=p*x+g*u+o*m-f*l,t[e+3]=g*x-o*l-f*m-p*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,f=Math.sin,p=o(n/2),g=o(s/2),l=o(r/2),m=f(n/2),u=f(s/2),x=f(r/2);switch(a){case"XYZ":this._x=m*g*l+p*u*x,this._y=p*u*l-m*g*x,this._z=p*g*x+m*u*l,this._w=p*g*l-m*u*x;break;case"YXZ":this._x=m*g*l+p*u*x,this._y=p*u*l-m*g*x,this._z=p*g*x-m*u*l,this._w=p*g*l+m*u*x;break;case"ZXY":this._x=m*g*l-p*u*x,this._y=p*u*l+m*g*x,this._z=p*g*x+m*u*l,this._w=p*g*l-m*u*x;break;case"ZYX":this._x=m*g*l-p*u*x,this._y=p*u*l+m*g*x,this._z=p*g*x-m*u*l,this._w=p*g*l+m*u*x;break;case"YZX":this._x=m*g*l+p*u*x,this._y=p*u*l+m*g*x,this._z=p*g*x-m*u*l,this._w=p*g*l-m*u*x;break;case"XZY":this._x=m*g*l-p*u*x,this._y=p*u*l-m*g*x,this._z=p*g*x+m*u*l,this._w=p*g*l+m*u*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],f=e[9],p=e[2],g=e[6],l=e[10],m=n+o+l;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(g-f)*u,this._y=(r-p)*u,this._z=(a-s)*u}else if(n>o&&n>l){let u=2*Math.sqrt(1+n-o-l);this._w=(g-f)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+p)/u}else if(o>l){let u=2*Math.sqrt(1+o-n-l);this._w=(r-p)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(f+g)/u}else{let u=2*Math.sqrt(1+l-n-o);this._w=(a-s)/u,this._x=(r+p)/u,this._y=(f+g)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,f=e._y,p=e._z,g=e._w;return this._x=n*g+a*o+s*p-r*f,this._y=s*g+a*f+r*o-n*p,this._z=r*g+a*p+n*f-s*o,this._w=a*g-n*o-s*f-r*p,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let f=1-o*o;if(f<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let p=Math.sqrt(f),g=Math.atan2(p,o),l=Math.sin((1-e)*g)/p,m=Math.sin(e*g)/p;return this._w=a*l+this._w*m,this._x=n*l+this._x*m,this._y=s*l+this._y*m,this._z=r*l+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,f=t.w,p=2*(a*s-o*n),g=2*(o*e-r*s),l=2*(r*n-a*e);return this.x=e+f*p+a*l-o*g,this.y=n+f*g+o*p-r*l,this.z=s+f*l+r*g-a*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,f=e.z;return this.x=s*f-r*o,this.y=r*a-n*f,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xo.copy(this).projectOnVector(t),this.sub(xo)}reflect(t){return this.sub(xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xo=new B,hc=new Rn,Vt=class i{constructor(t,e,n,s,r,a,o,f,p){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,f,p)}set(t,e,n,s,r,a,o,f,p){let g=this.elements;return g[0]=t,g[1]=s,g[2]=o,g[3]=e,g[4]=r,g[5]=f,g[6]=n,g[7]=a,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],f=n[6],p=n[1],g=n[4],l=n[7],m=n[2],u=n[5],x=n[8],M=s[0],y=s[3],_=s[6],I=s[1],A=s[4],b=s[7],D=s[2],C=s[5],P=s[8];return r[0]=a*M+o*I+f*D,r[3]=a*y+o*A+f*C,r[6]=a*_+o*b+f*P,r[1]=p*M+g*I+l*D,r[4]=p*y+g*A+l*C,r[7]=p*_+g*b+l*P,r[2]=m*M+u*I+x*D,r[5]=m*y+u*A+x*C,r[8]=m*_+u*b+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],f=t[6],p=t[7],g=t[8];return e*a*g-e*o*p-n*r*g+n*o*f+s*r*p-s*a*f}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],f=t[6],p=t[7],g=t[8],l=g*a-o*p,m=o*f-g*r,u=p*r-a*f,x=e*l+n*m+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=l*M,t[1]=(s*p-g*n)*M,t[2]=(o*n-s*a)*M,t[3]=m*M,t[4]=(g*e-s*f)*M,t[5]=(s*r-o*e)*M,t[6]=u*M,t[7]=(n*f-p*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let f=Math.cos(r),p=Math.sin(r);return this.set(n*f,n*p,-n*(f*a+p*o)+a+t,-s*p,s*f,-s*(-p*a+f*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yo=new Vt;function yl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vh(){let i=Rs("canvas");return i.style.display="block",i}var uc={};function Wi(i){i in uc||(uc[i]=!0,console.warn(i))}function Mh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var dc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eu(){let i={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fi]:{primaries:t,whitePoint:n,transfer:ws,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var ee=Eu();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ii,kr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ii===void 0&&(Ii=Rs("canvas")),Ii.width=t.width,Ii.height=t.height;let s=Ii.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Tn(e[n]/255)*255):e[n]=Tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tu=0,Xi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vo(s[a].image)):r.push(vo(s[a]))}else r=vo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wu=0,Mo=new B,De=class i extends An{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Ye,a=jn,o=Ue,f=ln,p=i.DEFAULT_ANISOTROPY,g=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=os(),this.name="",this.source=new Xi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=p,this.format=o,this.internalFormat=null,this.type=f,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mo).x}get height(){return this.source.getSize(Mo).y}get depth(){return this.source.getSize(Mo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=ol;De.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,f=t.elements,p=f[0],g=f[4],l=f[8],m=f[1],u=f[5],x=f[9],M=f[2],y=f[6],_=f[10];if(Math.abs(g-m)<.01&&Math.abs(l-M)<.01&&Math.abs(x-y)<.01){if(Math.abs(g+m)<.1&&Math.abs(l+M)<.1&&Math.abs(x+y)<.1&&Math.abs(p+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(p+1)/2,b=(u+1)/2,D=(_+1)/2,C=(g+m)/4,P=(l+M)/4,L=(x+y)/4;return A>b&&A>D?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=C/n,r=P/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=P/r,s=L/r),this.set(n,s,r,e),this}let I=Math.sqrt((y-x)*(y-x)+(l-M)*(l-M)+(m-g)*(m-g));return Math.abs(I)<.001&&(I=1),this.x=(y-x)/I,this.y=(l-M)/I,this.z=(m-g)/I,this.w=Math.acos((p+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zr=class extends An{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new De(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends zr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cs=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hr=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),dr.subVectors(this.max,xs),Pi.subVectors(t.a,xs),Li.subVectors(t.b,xs),Di.subVectors(t.c,xs),On.subVectors(Li,Pi),Bn.subVectors(Di,Li),ri.subVectors(Pi,Di);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-ri.z,ri.y,On.z,0,-On.x,Bn.z,0,-Bn.x,ri.z,0,-ri.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-ri.y,ri.x,0];return!So(e,Pi,Li,Di,dr)||(e=[1,0,0,0,1,0,0,0,1],!So(e,Pi,Li,Di,dr))?!1:(fr.crossVectors(On,Bn),e=[fr.x,fr.y,fr.z],So(e,Pi,Li,Di,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vn=[new B,new B,new B,new B,new B,new B,new B,new B],tn=new B,ur=new rn,Pi=new B,Li=new B,Di=new B,On=new B,Bn=new B,ri=new B,xs=new B,dr=new B,fr=new B,ai=new B;function So(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ai.fromArray(i,r);let o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),f=t.dot(ai),p=e.dot(ai),g=n.dot(ai);if(Math.max(-Math.max(f,p,g),Math.min(f,p,g))>o)return!1}return!0}var Au=new rn,ys=new B,bo=new B,qi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Au.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(bo)),this.expandByPoint(ys.copy(t.center).sub(bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mn=new B,Eo=new B,pr=new B,kn=new B,To=new B,mr=new B,wo=new B,Vr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eo.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Eo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pr),o=kn.dot(this.direction),f=-kn.dot(pr),p=kn.lengthSq(),g=Math.abs(1-a*a),l,m,u,x;if(g>0)if(l=a*f-o,m=a*o-f,x=r*g,l>=0)if(m>=-x)if(m<=x){let M=1/g;l*=M,m*=M,u=l*(l+a*m+2*o)+m*(a*l+m+2*f)+p}else m=r,l=Math.max(0,-(a*m+o)),u=-l*l+m*(m+2*f)+p;else m=-r,l=Math.max(0,-(a*m+o)),u=-l*l+m*(m+2*f)+p;else m<=-x?(l=Math.max(0,-(-a*r+o)),m=l>0?-r:Math.min(Math.max(-r,-f),r),u=-l*l+m*(m+2*f)+p):m<=x?(l=0,m=Math.min(Math.max(-r,-f),r),u=m*(m+2*f)+p):(l=Math.max(0,-(a*r+o)),m=l>0?r:Math.min(Math.max(-r,-f),r),u=-l*l+m*(m+2*f)+p);else m=a>0?-r:r,l=Math.max(0,-(a*m+o)),u=-l*l+m*(m+2*f)+p;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Eo).addScaledVector(pr,m),u}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);let n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,f=n+a;return f<0?null:o<0?this.at(f,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,f,p=1/this.direction.x,g=1/this.direction.y,l=1/this.direction.z,m=this.origin;return p>=0?(n=(t.min.x-m.x)*p,s=(t.max.x-m.x)*p):(n=(t.max.x-m.x)*p,s=(t.min.x-m.x)*p),g>=0?(r=(t.min.y-m.y)*g,a=(t.max.y-m.y)*g):(r=(t.max.y-m.y)*g,a=(t.min.y-m.y)*g),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),l>=0?(o=(t.min.z-m.z)*l,f=(t.max.z-m.z)*l):(o=(t.max.z-m.z)*l,f=(t.min.z-m.z)*l),n>f||o>s)||((o>n||n!==n)&&(n=o),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,s,r){To.subVectors(e,t),mr.subVectors(n,t),wo.crossVectors(To,mr);let a=this.direction.dot(wo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,t);let f=o*this.direction.dot(mr.crossVectors(kn,mr));if(f<0)return null;let p=o*this.direction.dot(To.cross(kn));if(p<0||f+p>a)return null;let g=-o*kn.dot(wo);return g<0?null:this.at(g/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class i{constructor(t,e,n,s,r,a,o,f,p,g,l,m,u,x,M,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,f,p,g,l,m,u,x,M,y)}set(t,e,n,s,r,a,o,f,p,g,l,m,u,x,M,y){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=f,_[2]=p,_[6]=g,_[10]=l,_[14]=m,_[3]=u,_[7]=x,_[11]=M,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ui.setFromMatrixColumn(t,0).length(),r=1/Ui.setFromMatrixColumn(t,1).length(),a=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),f=Math.cos(s),p=Math.sin(s),g=Math.cos(r),l=Math.sin(r);if(t.order==="XYZ"){let m=a*g,u=a*l,x=o*g,M=o*l;e[0]=f*g,e[4]=-f*l,e[8]=p,e[1]=u+x*p,e[5]=m-M*p,e[9]=-o*f,e[2]=M-m*p,e[6]=x+u*p,e[10]=a*f}else if(t.order==="YXZ"){let m=f*g,u=f*l,x=p*g,M=p*l;e[0]=m+M*o,e[4]=x*o-u,e[8]=a*p,e[1]=a*l,e[5]=a*g,e[9]=-o,e[2]=u*o-x,e[6]=M+m*o,e[10]=a*f}else if(t.order==="ZXY"){let m=f*g,u=f*l,x=p*g,M=p*l;e[0]=m-M*o,e[4]=-a*l,e[8]=x+u*o,e[1]=u+x*o,e[5]=a*g,e[9]=M-m*o,e[2]=-a*p,e[6]=o,e[10]=a*f}else if(t.order==="ZYX"){let m=a*g,u=a*l,x=o*g,M=o*l;e[0]=f*g,e[4]=x*p-u,e[8]=m*p+M,e[1]=f*l,e[5]=M*p+m,e[9]=u*p-x,e[2]=-p,e[6]=o*f,e[10]=a*f}else if(t.order==="YZX"){let m=a*f,u=a*p,x=o*f,M=o*p;e[0]=f*g,e[4]=M-m*l,e[8]=x*l+u,e[1]=l,e[5]=a*g,e[9]=-o*g,e[2]=-p*g,e[6]=u*l+x,e[10]=m-M*l}else if(t.order==="XZY"){let m=a*f,u=a*p,x=o*f,M=o*p;e[0]=f*g,e[4]=-l,e[8]=p*g,e[1]=m*l+M,e[5]=a*g,e[9]=u*l-x,e[2]=x*l-u,e[6]=o*g,e[10]=M*l+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Cu)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),zn.crossVectors(n,Xe),zn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),zn.crossVectors(n,Xe)),zn.normalize(),gr.crossVectors(Xe,zn),s[0]=zn.x,s[4]=gr.x,s[8]=Xe.x,s[1]=zn.y,s[5]=gr.y,s[9]=Xe.y,s[2]=zn.z,s[6]=gr.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],f=n[8],p=n[12],g=n[1],l=n[5],m=n[9],u=n[13],x=n[2],M=n[6],y=n[10],_=n[14],I=n[3],A=n[7],b=n[11],D=n[15],C=s[0],P=s[4],L=s[8],S=s[12],E=s[1],N=s[5],z=s[9],q=s[13],Z=s[2],Y=s[6],X=s[10],rt=s[14],k=s[3],at=s[7],ct=s[11],xt=s[15];return r[0]=a*C+o*E+f*Z+p*k,r[4]=a*P+o*N+f*Y+p*at,r[8]=a*L+o*z+f*X+p*ct,r[12]=a*S+o*q+f*rt+p*xt,r[1]=g*C+l*E+m*Z+u*k,r[5]=g*P+l*N+m*Y+u*at,r[9]=g*L+l*z+m*X+u*ct,r[13]=g*S+l*q+m*rt+u*xt,r[2]=x*C+M*E+y*Z+_*k,r[6]=x*P+M*N+y*Y+_*at,r[10]=x*L+M*z+y*X+_*ct,r[14]=x*S+M*q+y*rt+_*xt,r[3]=I*C+A*E+b*Z+D*k,r[7]=I*P+A*N+b*Y+D*at,r[11]=I*L+A*z+b*X+D*ct,r[15]=I*S+A*q+b*rt+D*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],f=t[9],p=t[13],g=t[2],l=t[6],m=t[10],u=t[14],x=t[3],M=t[7],y=t[11],_=t[15];return x*(+r*f*l-s*p*l-r*o*m+n*p*m+s*o*u-n*f*u)+M*(+e*f*u-e*p*m+r*a*m-s*a*u+s*p*g-r*f*g)+y*(+e*p*l-e*o*u-r*a*l+n*a*u+r*o*g-n*p*g)+_*(-s*o*g-e*f*l+e*o*m+s*a*l-n*a*m+n*f*g)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],f=t[6],p=t[7],g=t[8],l=t[9],m=t[10],u=t[11],x=t[12],M=t[13],y=t[14],_=t[15],I=l*y*p-M*m*p+M*f*u-o*y*u-l*f*_+o*m*_,A=x*m*p-g*y*p-x*f*u+a*y*u+g*f*_-a*m*_,b=g*M*p-x*l*p+x*o*u-a*M*u-g*o*_+a*l*_,D=x*l*f-g*M*f-x*o*m+a*M*m+g*o*y-a*l*y,C=e*I+n*A+s*b+r*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=I*P,t[1]=(M*m*r-l*y*r-M*s*u+n*y*u+l*s*_-n*m*_)*P,t[2]=(o*y*r-M*f*r+M*s*p-n*y*p-o*s*_+n*f*_)*P,t[3]=(l*f*r-o*m*r-l*s*p+n*m*p+o*s*u-n*f*u)*P,t[4]=A*P,t[5]=(g*y*r-x*m*r+x*s*u-e*y*u-g*s*_+e*m*_)*P,t[6]=(x*f*r-a*y*r-x*s*p+e*y*p+a*s*_-e*f*_)*P,t[7]=(a*m*r-g*f*r+g*s*p-e*m*p-a*s*u+e*f*u)*P,t[8]=b*P,t[9]=(x*l*r-g*M*r-x*n*u+e*M*u+g*n*_-e*l*_)*P,t[10]=(a*M*r-x*o*r+x*n*p-e*M*p-a*n*_+e*o*_)*P,t[11]=(g*o*r-a*l*r-g*n*p+e*l*p+a*n*u-e*o*u)*P,t[12]=D*P,t[13]=(g*M*s-x*l*s+x*n*m-e*M*m-g*n*y+e*l*y)*P,t[14]=(x*o*s-a*M*s-x*n*f+e*M*f+a*n*y-e*o*y)*P,t[15]=(a*l*s-g*o*s+g*n*f-e*l*f-a*n*m+e*o*m)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,f=t.z,p=r*a,g=r*o;return this.set(p*a+n,p*o-s*f,p*f+s*o,0,p*o+s*f,g*o+n,g*f-s*a,0,p*f-s*o,g*f+s*a,r*f*f+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,f=e._w,p=r+r,g=a+a,l=o+o,m=r*p,u=r*g,x=r*l,M=a*g,y=a*l,_=o*l,I=f*p,A=f*g,b=f*l,D=n.x,C=n.y,P=n.z;return s[0]=(1-(M+_))*D,s[1]=(u+b)*D,s[2]=(x-A)*D,s[3]=0,s[4]=(u-b)*C,s[5]=(1-(m+_))*C,s[6]=(y+I)*C,s[7]=0,s[8]=(x+A)*P,s[9]=(y-I)*P,s[10]=(1-(m+M))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ui.set(s[0],s[1],s[2]).length(),a=Ui.set(s[4],s[5],s[6]).length(),o=Ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],en.copy(this);let p=1/r,g=1/a,l=1/o;return en.elements[0]*=p,en.elements[1]*=p,en.elements[2]*=p,en.elements[4]*=g,en.elements[5]*=g,en.elements[6]*=g,en.elements[8]*=l,en.elements[9]*=l,en.elements[10]*=l,e.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=sn,f=!1){let p=this.elements,g=2*r/(e-t),l=2*r/(n-s),m=(e+t)/(e-t),u=(n+s)/(n-s),x,M;if(f)x=r/(a-r),M=a*r/(a-r);else if(o===sn)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===As)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=l,p[9]=u,p[13]=0,p[2]=0,p[6]=0,p[10]=x,p[14]=M,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=sn,f=!1){let p=this.elements,g=2/(e-t),l=2/(n-s),m=-(e+t)/(e-t),u=-(n+s)/(n-s),x,M;if(f)x=1/(a-r),M=a/(a-r);else if(o===sn)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===As)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return p[0]=g,p[4]=0,p[8]=0,p[12]=m,p[1]=0,p[5]=l,p[9]=0,p[13]=u,p[2]=0,p[6]=0,p[10]=x,p[14]=M,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ui=new B,en=new me,Ru=new B(0,0,0),Cu=new B(1,1,1),zn=new B,gr=new B,Xe=new B,pc=new me,mc=new Rn,dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],f=s[1],p=s[5],g=s[9],l=s[2],m=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-g,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-a,p)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-a,p));break;case"YZX":this._z=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,p),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-g,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Iu=0,gc=new B,Ni=new Rn,Sn=new me,_r=new B,vs=new B,Pu=new B,Lu=new Rn,_c=new B(1,0,0),xc=new B(0,1,0),yc=new B(0,0,1),vc={type:"added"},Du={type:"removed"},Fi={type:"childadded",child:null},Ao={type:"childremoved",child:null},Re=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new dn,n=new Rn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Vt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_r.copy(t):_r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(vs,_r,this.up):Sn.lookAt(_r,vs,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,Pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Lu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let p=0,g=f.length;p<g;p++){let l=f[p];r(t.shapes,l)}else r(t.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,p=this.material.length;f<p;f++)o.push(r(t.materials,this.material[f]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];s.animations.push(r(t.animations,f))}}if(e){let o=a(t.geometries),f=a(t.materials),p=a(t.textures),g=a(t.images),l=a(t.shapes),m=a(t.skeletons),u=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),f.length>0&&(n.materials=f),p.length>0&&(n.textures=p),g.length>0&&(n.images=g),l.length>0&&(n.shapes=l),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let f=[];for(let p in o){let g=o[p];delete g.metadata,f.push(g)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new B(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=new B,bn=new B,Ro=new B,En=new B,Oi=new B,Bi=new B,Mc=new B,Co=new B,Io=new B,Po=new B,Lo=new fe,Do=new fe,Uo=new fe,Gn=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),bn.subVectors(n,e),Ro.subVectors(t,e);let a=nn.dot(nn),o=nn.dot(bn),f=nn.dot(Ro),p=bn.dot(bn),g=bn.dot(Ro),l=a*p-o*o;if(l===0)return r.set(0,0,0),null;let m=1/l,u=(p*f-o*g)*m,x=(a*g-o*f)*m;return r.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,s,r,a,o,f){return this.getBarycoord(t,e,n,s,En)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,En.x),f.addScaledVector(a,En.y),f.addScaledVector(o,En.z),f)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lo.setScalar(0),Do.setScalar(0),Uo.setScalar(0),Lo.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,n),Uo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lo,r.x),a.addScaledVector(Do,r.y),a.addScaledVector(Uo,r.z),a}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),bn.subVectors(t,e),nn.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),nn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Oi.subVectors(s,n),Bi.subVectors(r,n),Co.subVectors(t,n);let f=Oi.dot(Co),p=Bi.dot(Co);if(f<=0&&p<=0)return e.copy(n);Io.subVectors(t,s);let g=Oi.dot(Io),l=Bi.dot(Io);if(g>=0&&l<=g)return e.copy(s);let m=f*l-g*p;if(m<=0&&f>=0&&g<=0)return a=f/(f-g),e.copy(n).addScaledVector(Oi,a);Po.subVectors(t,r);let u=Oi.dot(Po),x=Bi.dot(Po);if(x>=0&&u<=x)return e.copy(r);let M=u*p-f*x;if(M<=0&&p>=0&&x<=0)return o=p/(p-x),e.copy(n).addScaledVector(Bi,o);let y=g*x-u*l;if(y<=0&&l-g>=0&&u-x>=0)return Mc.subVectors(r,s),o=(l-g)/(l-g+(u-x)),e.copy(s).addScaledVector(Mc,o);let _=1/(y+M+m);return a=M*_,o=m*_,e.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},xr={h:0,s:0,l:0};function No(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=bu(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=No(a,r,t+1/3),this.g=No(a,r,t),this.b=No(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ee.workingToColorSpace(Ae.copy(this),t),Math.round(Zt(Ae.r*255,0,255))*65536+Math.round(Zt(Ae.g*255,0,255))*256+Math.round(Zt(Ae.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ae.copy(this),e);let n=Ae.r,s=Ae.g,r=Ae.b,a=Math.max(n,s,r),o=Math.min(n,s,r),f,p,g=(o+a)/2;if(o===a)f=0,p=0;else{let l=a-o;switch(p=g<=.5?l/(a+o):l/(2-a-o),a){case n:f=(s-r)/l+(s<r?6:0);break;case s:f=(r-n)/l+2;break;case r:f=(n-s)/l+4;break}f/=6}return t.h=f,t.s=p,t.l=g,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Pe){ee.workingToColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,s=Ae.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(xr);let n=_o(Hn.h,xr.h,e),s=_o(Hn.s,xr.s,e),r=_o(Hn.l,xr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Wt;Wt.NAMES=Sh;var Uu=0,qn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=os(),this.name="",this.type="Material",this.blending=ui,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dr,this.blendDst=Ur,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ui&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ur&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let f=r[o];delete f.metadata,a.push(f)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cn=class extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ge=new B,yr=new gt,Nu=0,Le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_s(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_s(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_s(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_s(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yo&&(t.usage=this.usage),t}};var Ps=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ls=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fu=0,je=new me,Fo=new Re,ki=new B,qe=new rn,Ms=new rn,Me=new B,ke=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yl(t)?Ls:Ps)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(qe.min,Ms.min),qe.expandByPoint(Me),Me.addVectors(qe.max,Ms.max),qe.expandByPoint(Me)):(qe.expandByPoint(Ms.min),qe.expandByPoint(Ms.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],f=this.morphTargetsRelative;for(let p=0,g=o.count;p<g;p++)Me.fromBufferAttribute(o,p),f&&(ki.fromBufferAttribute(t,p),Me.add(ki)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],f=[];for(let L=0;L<n.count;L++)o[L]=new B,f[L]=new B;let p=new B,g=new B,l=new B,m=new gt,u=new gt,x=new gt,M=new B,y=new B;function _(L,S,E){p.fromBufferAttribute(n,L),g.fromBufferAttribute(n,S),l.fromBufferAttribute(n,E),m.fromBufferAttribute(r,L),u.fromBufferAttribute(r,S),x.fromBufferAttribute(r,E),g.sub(p),l.sub(p),u.sub(m),x.sub(m);let N=1/(u.x*x.y-x.x*u.y);isFinite(N)&&(M.copy(g).multiplyScalar(x.y).addScaledVector(l,-u.y).multiplyScalar(N),y.copy(l).multiplyScalar(u.x).addScaledVector(g,-x.x).multiplyScalar(N),o[L].add(M),o[S].add(M),o[E].add(M),f[L].add(y),f[S].add(y),f[E].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let L=0,S=I.length;L<S;++L){let E=I[L],N=E.start,z=E.count;for(let q=N,Z=N+z;q<Z;q+=3)_(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let A=new B,b=new B,D=new B,C=new B;function P(L){D.fromBufferAttribute(s,L),C.copy(D);let S=o[L];A.copy(S),A.sub(D.multiplyScalar(D.dot(S))).normalize(),b.crossVectors(C,S);let N=b.dot(f[L])<0?-1:1;a.setXYZW(L,A.x,A.y,A.z,N)}for(let L=0,S=I.length;L<S;++L){let E=I[L],N=E.start,z=E.count;for(let q=N,Z=N+z;q<Z;q+=3)P(t.getX(q+0)),P(t.getX(q+1)),P(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let s=new B,r=new B,a=new B,o=new B,f=new B,p=new B,g=new B,l=new B;if(t)for(let m=0,u=t.count;m<u;m+=3){let x=t.getX(m+0),M=t.getX(m+1),y=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,y),g.subVectors(a,r),l.subVectors(s,r),g.cross(l),o.fromBufferAttribute(n,x),f.fromBufferAttribute(n,M),p.fromBufferAttribute(n,y),o.add(g),f.add(g),p.add(g),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,f.x,f.y,f.z),n.setXYZ(y,p.x,p.y,p.z)}else for(let m=0,u=e.count;m<u;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),g.subVectors(a,r),l.subVectors(s,r),g.cross(l),n.setXYZ(m+0,g.x,g.y,g.z),n.setXYZ(m+1,g.x,g.y,g.z),n.setXYZ(m+2,g.x,g.y,g.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,f){let p=o.array,g=o.itemSize,l=o.normalized,m=new p.constructor(f.length*g),u=0,x=0;for(let M=0,y=f.length;M<y;M++){o.isInterleavedBufferAttribute?u=f[M]*o.data.stride+o.offset:u=f[M]*g;for(let _=0;_<g;_++)m[x++]=p[u++]}return new Le(m,g,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let f=s[o],p=t(f,n);e.setAttribute(o,p)}let r=this.morphAttributes;for(let o in r){let f=[],p=r[o];for(let g=0,l=p.length;g<l;g++){let m=p[g],u=t(m,n);f.push(u)}e.morphAttributes[o]=f}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,f=a.length;o<f;o++){let p=a[o];e.addGroup(p.start,p.count,p.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let p in f)f[p]!==void 0&&(t[p]=f[p]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let f in n){let p=n[f];t.data.attributes[f]=p.toJSON(t.data)}let s={},r=!1;for(let f in this.morphAttributes){let p=this.morphAttributes[f],g=[];for(let l=0,m=p.length;l<m;l++){let u=p[l];g.push(u.toJSON(t.data))}g.length>0&&(s[f]=g,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let p in s){let g=s[p];this.setAttribute(p,g.clone(e))}let r=t.morphAttributes;for(let p in r){let g=[],l=r[p];for(let m=0,u=l.length;m<u;m++)g.push(l[m].clone(e));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let p=0,g=a.length;p<g;p++){let l=a[p];this.addGroup(l.start,l.count,l.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sc=new me,oi=new Vr,vr=new qi,bc=new B,Mr=new B,Sr=new B,br=new B,Oo=new B,Er=new B,Ec=new B,Tr=new B,Ee=class extends Re{constructor(t=new ke,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let f=0,p=r.length;f<p;f++){let g=o[f],l=r[f];g!==0&&(Oo.fromBufferAttribute(l,t),a?Er.addScaledVector(Oo,g):Er.addScaledVector(Oo.sub(e),g))}e.add(Er)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(vr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(vr,bc)===null||oi.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Sc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,f=r.attributes.position,p=r.attributes.uv,g=r.attributes.uv1,l=r.attributes.normal,m=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=m.length;x<M;x++){let y=m[x],_=a[y.materialIndex],I=Math.max(y.start,u.start),A=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let b=I,D=A;b<D;b+=3){let C=o.getX(b),P=o.getX(b+1),L=o.getX(b+2);s=wr(this,_,t,n,p,g,l,C,P,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let y=x,_=M;y<_;y+=3){let I=o.getX(y),A=o.getX(y+1),b=o.getX(y+2);s=wr(this,a,t,n,p,g,l,I,A,b),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(f!==void 0)if(Array.isArray(a))for(let x=0,M=m.length;x<M;x++){let y=m[x],_=a[y.materialIndex],I=Math.max(y.start,u.start),A=Math.min(f.count,Math.min(y.start+y.count,u.start+u.count));for(let b=I,D=A;b<D;b+=3){let C=b,P=b+1,L=b+2;s=wr(this,_,t,n,p,g,l,C,P,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),M=Math.min(f.count,u.start+u.count);for(let y=x,_=M;y<_;y+=3){let I=y,A=y+1,b=y+2;s=wr(this,a,t,n,p,g,l,I,A,b),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function Ou(i,t,e,n,s,r,a,o){let f;if(t.side===Te?f=n.intersectTriangle(a,r,s,!0,o):f=n.intersectTriangle(s,r,a,t.side===wn,o),f===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);let p=e.ray.origin.distanceTo(Tr);return p<e.near||p>e.far?null:{distance:p,point:Tr.clone(),object:i}}function wr(i,t,e,n,s,r,a,o,f,p){i.getVertexPosition(o,Mr),i.getVertexPosition(f,Sr),i.getVertexPosition(p,br);let g=Ou(i,t,e,n,Mr,Sr,br,Ec);if(g){let l=new B;Gn.getBarycoord(Ec,Mr,Sr,br,l),s&&(g.uv=Gn.getInterpolatedAttribute(s,o,f,p,l,new gt)),r&&(g.uv1=Gn.getInterpolatedAttribute(r,o,f,p,l,new gt)),a&&(g.normal=Gn.getInterpolatedAttribute(a,o,f,p,l,new B),g.normal.dot(n.direction)>0&&g.normal.multiplyScalar(-1));let m={a:o,b:f,c:p,normal:new B,materialIndex:0};Gn.getNormal(Mr,Sr,br,m.normal),g.face=m,g.barycoord=l}return g}var Yn=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let f=[],p=[],g=[],l=[],m=0,u=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(g,3)),this.setAttribute("uv",new ae(l,2));function x(M,y,_,I,A,b,D,C,P,L,S){let E=b/P,N=D/L,z=b/2,q=D/2,Z=C/2,Y=P+1,X=L+1,rt=0,k=0,at=new B;for(let ct=0;ct<X;ct++){let xt=ct*N-q;for(let It=0;It<Y;It++){let Ft=It*E-z;at[M]=Ft*I,at[y]=xt*A,at[_]=Z,p.push(at.x,at.y,at.z),at[M]=0,at[y]=0,at[_]=C>0?1:-1,g.push(at.x,at.y,at.z),l.push(It/P),l.push(1-ct/L),rt+=1}}for(let ct=0;ct<L;ct++)for(let xt=0;xt<P;xt++){let It=m+xt+Y*ct,Ft=m+xt+Y*(ct+1),Xt=m+(xt+1)+Y*(ct+1),Kt=m+(xt+1)+Y*ct;f.push(It,Ft,Kt),f.push(Ft,Xt,Kt),k+=6}o.addGroup(u,k,S),u+=k,m+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=yi(i[e]);for(let s in n)t[s]=n[s]}return t}function Bu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var bh={clone:yi,merge:Ce},ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yi(t.uniforms),this.uniformsGroups=Bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ds=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vn=new B,Tc=new gt,wc=new gt,Se=class extends Ds{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,wc),e.subVectors(wc,Tc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,p=a.fullHeight;r+=a.offsetX*s/f,e-=a.offsetY*n/p,s*=a.width/f,n*=a.height/p}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zi=-90,Hi=1,Gr=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Se(zi,Hi,t,e);s.layers=this.layers,this.add(s);let r=new Se(zi,Hi,t,e);r.layers=this.layers,this.add(r);let a=new Se(zi,Hi,t,e);a.layers=this.layers,this.add(a);let o=new Se(zi,Hi,t,e);o.layers=this.layers,this.add(o);let f=new Se(zi,Hi,t,e);f.layers=this.layers,this.add(f);let p=new Se(zi,Hi,t,e);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,f]=e;for(let p of e)this.remove(p);if(t===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let p of e)this.add(p),p.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,f,p,g]=this.children,l=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,f),t.setRenderTarget(n,4,s),t.render(e,p),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,g),t.setRenderTarget(l,m,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Us=class extends De{constructor(t=[],e=_i,n,s,r,a,o,f,p,g){super(t,e,n,s,r,a,o,f,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wr=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Us(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:Pn});r.uniforms.tEquirect.value=e;let a=new Ee(s,r),o=e.minFilter;return e.minFilter===jn&&(e.minFilter=Ye),new Gr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nt=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hu={type:"move"},Yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,f=this._grip,p=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(p&&t.hand){a=!0;for(let M of t.hand.values()){let y=e.getJointPose(M,n),_=this._getHandJoint(p,M);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}let g=p.joints["index-finger-tip"],l=p.joints["thumb-tip"],m=g.position.distanceTo(l.position),u=.02,x=.005;p.inputState.pinching&&m>u+x?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&m<=u-x&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return o!==null&&(o.visible=s!==null),f!==null&&(f.visible=r!==null),p!==null&&(p.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Zi=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $i=class extends De{constructor(t=null,e=1,n=1,s,r,a,o,f,p=be,g=be,l,m){super(null,a,o,f,p,g,s,r,l,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bo=new B,Vu=new B,Gu=new Vt,hn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bo.subVectors(n,e).cross(Vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gu.getNormalMatrix(t),s=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},li=new qi,Wu=new gt(.5,.5),Ar=new B,Ji=class{constructor(t=new hn,e=new hn,n=new hn,s=new hn,r=new hn,a=new hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=sn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],f=r[2],p=r[3],g=r[4],l=r[5],m=r[6],u=r[7],x=r[8],M=r[9],y=r[10],_=r[11],I=r[12],A=r[13],b=r[14],D=r[15];if(s[0].setComponents(p-a,u-g,_-x,D-I).normalize(),s[1].setComponents(p+a,u+g,_+x,D+I).normalize(),s[2].setComponents(p+o,u+l,_+M,D+A).normalize(),s[3].setComponents(p-o,u-l,_-M,D-A).normalize(),n)s[4].setComponents(f,m,y,b).normalize(),s[5].setComponents(p-f,u-m,_-y,D-b).normalize();else if(s[4].setComponents(p-f,u-m,_-y,D-b).normalize(),e===sn)s[5].setComponents(p+f,u+m,_+y,D+b).normalize();else if(e===As)s[5].setComponents(f,m,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){li.center.set(0,0,0);let e=Wu.distanceTo(t.center);return li.radius=.7071067811865476+e,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ns=class extends De{constructor(t,e,n,s,r,a,o,f,p){super(t,e,n,s,r,a,o,f,p),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fs=class extends De{constructor(t,e,n=Qn,s,r,a,o=be,f=be,p,g=Gi,l=1){if(g!==Gi&&g!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:l};super(m,s,r,a,o,f,g,n,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Os=class extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ki=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:f};let p=this;s=Math.floor(s),r=Math.floor(r);let g=[],l=[],m=[],u=[],x=0,M=[],y=n/2,_=0;I(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(g),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(m,3)),this.setAttribute("uv",new ae(u,2));function I(){let b=new B,D=new B,C=0,P=(e-t)/n;for(let L=0;L<=r;L++){let S=[],E=L/r,N=E*(e-t)+t;for(let z=0;z<=s;z++){let q=z/s,Z=q*f+o,Y=Math.sin(Z),X=Math.cos(Z);D.x=N*Y,D.y=-E*n+y,D.z=N*X,l.push(D.x,D.y,D.z),b.set(Y,P,X).normalize(),m.push(b.x,b.y,b.z),u.push(q,1-E),S.push(x++)}M.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let E=M[S][L],N=M[S+1][L],z=M[S+1][L+1],q=M[S][L+1];(t>0||S!==0)&&(g.push(E,N,q),C+=3),(e>0||S!==r-1)&&(g.push(N,z,q),C+=3)}p.addGroup(_,C,0),_+=C}function A(b){let D=x,C=new gt,P=new B,L=0,S=b===!0?t:e,E=b===!0?1:-1;for(let z=1;z<=s;z++)l.push(0,y*E,0),m.push(0,E,0),u.push(.5,.5),x++;let N=x;for(let z=0;z<=s;z++){let Z=z/s*f+o,Y=Math.cos(Z),X=Math.sin(Z);P.x=S*X,P.y=y*E,P.z=S*Y,l.push(P.x,P.y,P.z),m.push(0,E,0),C.x=Y*.5+.5,C.y=X*.5*E+.5,u.push(C.x,C.y),x++}for(let z=0;z<s;z++){let q=D+z,Z=N+z;b===!0?g.push(Z,Z+1,q):g.push(Z+1,Z,q),L+=3}p.addGroup(_,L,b===!0?1:2),_+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},on=class i extends Ki{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xr=class i extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),p(n),g(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(I){let A=new B,b=new B,D=new B;for(let C=0;C<e.length;C+=3)u(e[C+0],A),u(e[C+1],b),u(e[C+2],D),f(A,b,D,I)}function f(I,A,b,D){let C=D+1,P=[];for(let L=0;L<=C;L++){P[L]=[];let S=I.clone().lerp(b,L/C),E=A.clone().lerp(b,L/C),N=C-L;for(let z=0;z<=N;z++)z===0&&L===C?P[L][z]=S:P[L][z]=S.clone().lerp(E,z/N)}for(let L=0;L<C;L++)for(let S=0;S<2*(C-L)-1;S++){let E=Math.floor(S/2);S%2===0?(m(P[L][E+1]),m(P[L+1][E]),m(P[L][E])):(m(P[L][E+1]),m(P[L+1][E+1]),m(P[L+1][E]))}}function p(I){let A=new B;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(I),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function g(){let I=new B;for(let A=0;A<r.length;A+=3){I.x=r[A+0],I.y=r[A+1],I.z=r[A+2];let b=y(I)/2/Math.PI+.5,D=_(I)/Math.PI+.5;a.push(b,1-D)}x(),l()}function l(){for(let I=0;I<a.length;I+=6){let A=a[I+0],b=a[I+2],D=a[I+4],C=Math.max(A,b,D),P=Math.min(A,b,D);C>.9&&P<.1&&(A<.2&&(a[I+0]+=1),b<.2&&(a[I+2]+=1),D<.2&&(a[I+4]+=1))}}function m(I){r.push(I.x,I.y,I.z)}function u(I,A){let b=I*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function x(){let I=new B,A=new B,b=new B,D=new B,C=new gt,P=new gt,L=new gt;for(let S=0,E=0;S<r.length;S+=9,E+=6){I.set(r[S+0],r[S+1],r[S+2]),A.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),C.set(a[E+0],a[E+1]),P.set(a[E+2],a[E+3]),L.set(a[E+4],a[E+5]),D.copy(I).add(A).add(b).divideScalar(3);let N=y(D);M(C,E+0,I,N),M(P,E+2,A,N),M(L,E+4,b,N)}}function M(I,A,b,D){D<0&&I.x===1&&(a[A]=I.x-1),b.x===0&&b.z===0&&(a[A]=D/2/Math.PI+.5)}function y(I){return Math.atan2(I.z,-I.x)}function _(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ze=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,f=r-1,p;for(;o<=f;)if(s=Math.floor(o+(f-o)/2),p=n[s]-a,p<0)o=s+1;else if(p>0)f=s-1;else{f=s;break}if(s=f,n[s]===a)return s/(r-1);let g=n[s],m=n[s+1]-g,u=(a-g)/m;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),f=e||(a.isVector2?new gt:new B);return f.copy(o).sub(a).normalize(),f}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,f=new me;for(let u=0;u<=t;u++){let x=u/t;s[u]=this.getTangentAt(x,new B)}r[0]=new B,a[0]=new B;let p=Number.MAX_VALUE,g=Math.abs(s[0].x),l=Math.abs(s[0].y),m=Math.abs(s[0].z);g<=p&&(p=g,n.set(1,0,0)),l<=p&&(p=l,n.set(0,1,0)),m<=p&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Zt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(f.makeRotationAxis(o,x))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Zt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let x=1;x<=t;x++)r[x].applyMatrix4(f.makeRotationAxis(s[x],u*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ji=class extends Ze{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=f}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,f=this.aX+this.xRadius*Math.cos(o),p=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let g=Math.cos(this.aRotation),l=Math.sin(this.aRotation),m=f-this.aX,u=p-this.aY;f=m*g-u*l+this.aX,p=m*l+u*g+this.aY}return n.set(f,p)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qr=class extends ji{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ml(){let i=0,t=0,e=0,n=0;function s(r,a,o,f){i=r,t=o,e=-3*r+3*a-2*o-f,n=2*r-2*a+o+f}return{initCatmullRom:function(r,a,o,f,p){s(a,o,p*(o-r),p*(f-a))},initNonuniformCatmullRom:function(r,a,o,f,p,g,l){let m=(a-r)/p-(o-r)/(p+g)+(o-a)/g,u=(o-a)/g-(f-a)/(g+l)+(f-o)/l;m*=g,u*=g,s(a,o,m,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Rr=new B,ko=new Ml,zo=new Ml,Ho=new Ml,Yr=class extends Ze{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),f=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:f===0&&o===r-1&&(o=r-2,f=1);let p,g;this.closed||o>0?p=s[(o-1)%r]:(Rr.subVectors(s[0],s[1]).add(s[0]),p=Rr);let l=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?g=s[(o+2)%r]:(Rr.subVectors(s[r-1],s[r-2]).add(s[r-1]),g=Rr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(p.distanceToSquared(l),u),M=Math.pow(l.distanceToSquared(m),u),y=Math.pow(m.distanceToSquared(g),u);M<1e-4&&(M=1),x<1e-4&&(x=M),y<1e-4&&(y=M),ko.initNonuniformCatmullRom(p.x,l.x,m.x,g.x,x,M,y),zo.initNonuniformCatmullRom(p.y,l.y,m.y,g.y,x,M,y),Ho.initNonuniformCatmullRom(p.z,l.z,m.z,g.z,x,M,y)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(p.x,l.x,m.x,g.x,this.tension),zo.initCatmullRom(p.y,l.y,m.y,g.y,this.tension),Ho.initCatmullRom(p.z,l.z,m.z,g.z,this.tension));return n.set(ko.calc(f),zo.calc(f),Ho.calc(f)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ac(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,f=i*o;return(2*e-2*n+r+a)*f+(-3*e+3*n-2*r-a)*o+r*i+e}function Xu(i,t){let e=1-i;return e*e*t}function qu(i,t){return 2*(1-i)*i*t}function Yu(i,t){return i*i*t}function bs(i,t,e,n){return Xu(i,t)+qu(i,e)+Yu(i,n)}function Zu(i,t){let e=1-i;return e*e*e*t}function $u(i,t){let e=1-i;return 3*e*e*i*t}function Ju(i,t){return 3*(1-i)*i*i*t}function Ku(i,t){return i*i*i*t}function Es(i,t,e,n,s){return Zu(i,t)+$u(i,e)+Ju(i,n)+Ku(i,s)}var Bs=class extends Ze{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zr=class extends Ze{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y),Es(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ks=class extends Ze{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Ze{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zs=class extends Ze{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(bs(t,s.x,r.x,a.x),bs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Ze{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(bs(t,s.x,r.x,a.x),bs(t,s.y,r.y,a.y),bs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hs=class extends Ze{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,f=s[a===0?a:a-1],p=s[a],g=s[a>s.length-2?s.length-1:a+1],l=s[a>s.length-3?s.length-1:a+2];return n.set(Ac(o,f.x,p.x,g.x,l.x),Ac(o,f.y,p.y,g.y,l.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:qr,CatmullRomCurve3:Yr,CubicBezierCurve:Bs,CubicBezierCurve3:Zr,EllipseCurve:ji,LineCurve:ks,LineCurve3:$r,QuadraticBezierCurve:zs,QuadraticBezierCurve3:Jr,SplineCurve:Hs}),Kr=class extends Ze{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],f=o.getLength(),p=f===0?0:1-a/f;return o.getPointAt(p,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,f=a.getPoints(o);for(let p=0;p<f.length;p++){let g=f[p];n&&n.equals(g)||(e.push(g),n=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zo[s.type]().fromJSON(s))}return this}},Vs=class extends Kr{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ks(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zs(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Bs(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Hs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(t+o,e+f,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,f){let p=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+p,e+g,n,s,r,a,o,f),this}absellipse(t,e,n,s,r,a,o,f){let p=new ji(t,e,n,s,r,a,o,f);if(this.curves.length>0){let l=p.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(p);let g=p.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},In=class extends Vs{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Vs().fromJSON(s))}return this}};function ju(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Eh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,f,p;if(n&&(r=id(i,t,r,e)),i.length>80*e){o=1/0,f=1/0;let g=-1/0,l=-1/0;for(let m=e;m<s;m+=e){let u=i[m],x=i[m+1];u<o&&(o=u),x<f&&(f=x),u>g&&(g=u),x>l&&(l=x)}p=Math.max(g-o,l-f),p=p!==0?32767/p:0}return Gs(r,a,e,o,f,p,0),a}function Eh(i,t,e,n,s){let r;if(s===pd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Rc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Rc(a/n|0,i[a],i[a+1],r);return r&&Qi(r,r.next)&&(Xs(r),r=r.next),r}function pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qi(e,e.next)||de(e.prev,e,e.next)===0)){if(Xs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ld(i,n,s,r);let o=i;for(;i.prev!==i.next;){let f=i.prev,p=i.next;if(r?td(i,n,s,r):Qu(i)){t.push(f.i,i.i,p.i),Xs(i),i=p.next,o=p.next;continue}if(i=p,i===o){a?a===1?(i=ed(pi(i),t),Gs(i,t,e,n,s,r,2)):a===2&&nd(i,t,e,n,s,r):Gs(pi(i),t,e,n,s,r,1);break}}}function Qu(i){let t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,f=e.y,p=n.y,g=Math.min(s,r,a),l=Math.min(o,f,p),m=Math.max(s,r,a),u=Math.max(o,f,p),x=n.next;for(;x!==t;){if(x.x>=g&&x.x<=m&&x.y>=l&&x.y<=u&&Ss(s,o,r,f,a,p,x.x,x.y)&&de(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function td(i,t,e,n){let s=i.prev,r=i,a=i.next;if(de(s,r,a)>=0)return!1;let o=s.x,f=r.x,p=a.x,g=s.y,l=r.y,m=a.y,u=Math.min(o,f,p),x=Math.min(g,l,m),M=Math.max(o,f,p),y=Math.max(g,l,m),_=$o(u,x,t,e,n),I=$o(M,y,t,e,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=_&&b&&b.z<=I;){if(A.x>=u&&A.x<=M&&A.y>=x&&A.y<=y&&A!==s&&A!==a&&Ss(o,g,f,l,p,m,A.x,A.y)&&de(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=u&&b.x<=M&&b.y>=x&&b.y<=y&&b!==s&&b!==a&&Ss(o,g,f,l,p,m,b.x,b.y)&&de(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=_;){if(A.x>=u&&A.x<=M&&A.y>=x&&A.y<=y&&A!==s&&A!==a&&Ss(o,g,f,l,p,m,A.x,A.y)&&de(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=I;){if(b.x>=u&&b.x<=M&&b.y>=x&&b.y<=y&&b!==s&&b!==a&&Ss(o,g,f,l,p,m,b.x,b.y)&&de(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ed(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qi(n,s)&&wh(n,e,e.next,s)&&Ws(n,s)&&Ws(s,n)&&(t.push(n.i,e.i,s.i),Xs(e),Xs(e.next),e=i=s),e=e.next}while(e!==i);return pi(e)}function nd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ud(a,o)){let f=Ah(a,o);a=pi(a,a.next),f=pi(f,f.next),Gs(a,t,e,n,s,r,0),Gs(f,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function id(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,f=r<a-1?t[r+1]*n:i.length,p=Eh(i,o,f,n,!1);p===p.next&&(p.steiner=!0),s.push(hd(p))}s.sort(sd);for(let r=0;r<s.length;r++)e=rd(s[r],e);return e}function sd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rd(i,t){let e=ad(i,t);if(!e)return t;let n=Ah(e,i);return pi(n,n.next),pi(e,e.next)}function ad(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Qi(i,e))return e;do{if(Qi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let l=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=n&&l>r&&(r=l,a=e.x<e.next.x?e:e.next,l===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,f=a.x,p=a.y,g=1/0;e=a;do{if(n>=e.x&&e.x>=f&&n!==e.x&&Th(s<p?n:r,s,f,p,s<p?r:n,s,e.x,e.y)){let l=Math.abs(s-e.y)/(n-e.x);Ws(e,i)&&(l<g||l===g&&(e.x>a.x||e.x===a.x&&od(a,e)))&&(a=e,g=l)}e=e.next}while(e!==o);return a}function od(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function ld(i,t,e,n){let s=i;do s.z===0&&(s.z=$o(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cd(s)}function cd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let p=0;p<e&&(o++,a=a.nextZ,!!a);p++);let f=e;for(;o>0||f>0&&a;)o!==0&&(f===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function $o(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Th(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ss(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Th(i,t,e,n,s,r,a,o)}function ud(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dd(i,t)&&(Ws(i,t)&&Ws(t,i)&&fd(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||Qi(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qi(i,t){return i.x===t.x&&i.y===t.y}function wh(i,t,e,n){let s=Ir(de(i,t,e)),r=Ir(de(i,t,n)),a=Ir(de(e,n,i)),o=Ir(de(e,n,t));return!!(s!==r&&a!==o||s===0&&Cr(i,e,t)||r===0&&Cr(i,n,t)||a===0&&Cr(e,i,n)||o===0&&Cr(e,t,n))}function Cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ir(i){return i>0?1:i<0?-1:0}function dd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ws(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function fd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ah(i,t){let e=Jo(i.i,i.x,i.y),n=Jo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rc(i,t,e,n){let s=Jo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ko=class{static triangulate(t,e,n=2){return ju(t,e,n)}},hi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cc(t),Ic(n,t);let a=t.length;e.forEach(Cc);for(let f=0;f<e.length;f++)s.push(a),a+=e[f].length,Ic(n,e[f]);let o=Ko.triangulate(n,s);for(let f=0;f<o.length;f+=3)r.push(o.slice(f,f+3));return r}};function Cc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ic(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zn=class i extends ke{constructor(t=new In([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,f=t.length;o<f;o++){let p=t[o];a(p)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let f=[],p=e.curveSegments!==void 0?e.curveSegments:12,g=e.steps!==void 0?e.steps:1,l=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:u-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,I=e.UVGenerator!==void 0?e.UVGenerator:md,A,b=!1,D,C,P,L;_&&(A=_.getSpacedPoints(g),b=!0,m=!1,D=_.computeFrenetFrames(g,!1),C=new B,P=new B,L=new B),m||(y=0,u=0,x=0,M=0);let S=o.extractPoints(p),E=S.shape,N=S.holes;if(!hi.isClockWise(E)){E=E.reverse();for(let ht=0,it=N.length;ht<it;ht++){let st=N[ht];hi.isClockWise(st)&&(N[ht]=st.reverse())}}function q(ht){let st=10000000000000001e-36,j=ht[0];for(let bt=1;bt<=ht.length;bt++){let mt=bt%ht.length,St=ht[mt],Ht=St.x-j.x,d=St.y-j.y,h=Ht*Ht+d*d,c=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(j.x),Math.abs(j.y)),v=st*c*c;if(h<=v){ht.splice(mt,1),bt--;continue}j=St}}q(E),N.forEach(q);let Z=N.length,Y=E;for(let ht=0;ht<Z;ht++){let it=N[ht];E=E.concat(it)}function X(ht,it,st){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(it,st)}let rt=E.length;function k(ht,it,st){let j,bt,mt,St=ht.x-it.x,Ht=ht.y-it.y,d=st.x-ht.x,h=st.y-ht.y,c=St*St+Ht*Ht,v=St*h-Ht*d;if(Math.abs(v)>Number.EPSILON){let T=Math.sqrt(c),F=Math.sqrt(d*d+h*h),R=it.x-Ht/T,W=it.y+St/T,H=st.x-h/F,tt=st.y+d/F,Q=((H-R)*h-(tt-W)*d)/(St*h-Ht*d);j=R+St*Q-ht.x,bt=W+Ht*Q-ht.y;let $=j*j+bt*bt;if($<=2)return new gt(j,bt);mt=Math.sqrt($/2)}else{let T=!1;St>Number.EPSILON?d>Number.EPSILON&&(T=!0):St<-Number.EPSILON?d<-Number.EPSILON&&(T=!0):Math.sign(Ht)===Math.sign(h)&&(T=!0),T?(j=-Ht,bt=St,mt=Math.sqrt(c)):(j=St,bt=Ht,mt=Math.sqrt(c/2))}return new gt(j/mt,bt/mt)}let at=[];for(let ht=0,it=Y.length,st=it-1,j=ht+1;ht<it;ht++,st++,j++)st===it&&(st=0),j===it&&(j=0),at[ht]=k(Y[ht],Y[st],Y[j]);let ct=[],xt,It=at.concat();for(let ht=0,it=Z;ht<it;ht++){let st=N[ht];xt=[];for(let j=0,bt=st.length,mt=bt-1,St=j+1;j<bt;j++,mt++,St++)mt===bt&&(mt=0),St===bt&&(St=0),xt[j]=k(st[j],st[mt],st[St]);ct.push(xt),It=It.concat(xt)}let Ft;if(y===0)Ft=hi.triangulateShape(Y,N);else{let ht=[],it=[];for(let st=0;st<y;st++){let j=st/y,bt=u*Math.cos(j*Math.PI/2),mt=x*Math.sin(j*Math.PI/2)+M;for(let St=0,Ht=Y.length;St<Ht;St++){let d=X(Y[St],at[St],mt);Dt(d.x,d.y,-bt),j===0&&ht.push(d)}for(let St=0,Ht=Z;St<Ht;St++){let d=N[St];xt=ct[St];let h=[];for(let c=0,v=d.length;c<v;c++){let T=X(d[c],xt[c],mt);Dt(T.x,T.y,-bt),j===0&&h.push(T)}j===0&&it.push(h)}}Ft=hi.triangulateShape(ht,it)}let Xt=Ft.length,Kt=x+M;for(let ht=0;ht<rt;ht++){let it=m?X(E[ht],It[ht],Kt):E[ht];b?(P.copy(D.normals[0]).multiplyScalar(it.x),C.copy(D.binormals[0]).multiplyScalar(it.y),L.copy(A[0]).add(P).add(C),Dt(L.x,L.y,L.z)):Dt(it.x,it.y,0)}for(let ht=1;ht<=g;ht++)for(let it=0;it<rt;it++){let st=m?X(E[it],It[it],Kt):E[it];b?(P.copy(D.normals[ht]).multiplyScalar(st.x),C.copy(D.binormals[ht]).multiplyScalar(st.y),L.copy(A[ht]).add(P).add(C),Dt(L.x,L.y,L.z)):Dt(st.x,st.y,l/g*ht)}for(let ht=y-1;ht>=0;ht--){let it=ht/y,st=u*Math.cos(it*Math.PI/2),j=x*Math.sin(it*Math.PI/2)+M;for(let bt=0,mt=Y.length;bt<mt;bt++){let St=X(Y[bt],at[bt],j);Dt(St.x,St.y,l+st)}for(let bt=0,mt=N.length;bt<mt;bt++){let St=N[bt];xt=ct[bt];for(let Ht=0,d=St.length;Ht<d;Ht++){let h=X(St[Ht],xt[Ht],j);b?Dt(h.x,h.y+A[g-1].y,A[g-1].x+st):Dt(h.x,h.y,l+st)}}}nt(),dt();function nt(){let ht=s.length/3;if(m){let it=0,st=rt*it;for(let j=0;j<Xt;j++){let bt=Ft[j];Pt(bt[2]+st,bt[1]+st,bt[0]+st)}it=g+y*2,st=rt*it;for(let j=0;j<Xt;j++){let bt=Ft[j];Pt(bt[0]+st,bt[1]+st,bt[2]+st)}}else{for(let it=0;it<Xt;it++){let st=Ft[it];Pt(st[2],st[1],st[0])}for(let it=0;it<Xt;it++){let st=Ft[it];Pt(st[0]+rt*g,st[1]+rt*g,st[2]+rt*g)}}n.addGroup(ht,s.length/3-ht,0)}function dt(){let ht=s.length/3,it=0;At(Y,it),it+=Y.length;for(let st=0,j=N.length;st<j;st++){let bt=N[st];At(bt,it),it+=bt.length}n.addGroup(ht,s.length/3-ht,1)}function At(ht,it){let st=ht.length;for(;--st>=0;){let j=st,bt=st-1;bt<0&&(bt=ht.length-1);for(let mt=0,St=g+y*2;mt<St;mt++){let Ht=rt*mt,d=rt*(mt+1),h=it+j+Ht,c=it+bt+Ht,v=it+bt+d,T=it+j+d;qt(h,c,v,T)}}}function Dt(ht,it,st){f.push(ht),f.push(it),f.push(st)}function Pt(ht,it,st){Yt(ht),Yt(it),Yt(st);let j=s.length/3,bt=I.generateTopUV(n,s,j-3,j-2,j-1);U(bt[0]),U(bt[1]),U(bt[2])}function qt(ht,it,st,j){Yt(ht),Yt(it),Yt(j),Yt(it),Yt(st),Yt(j);let bt=s.length/3,mt=I.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);U(mt[0]),U(mt[1]),U(mt[3]),U(mt[1]),U(mt[2]),U(mt[3])}function Yt(ht){s.push(f[ht*3+0]),s.push(f[ht*3+1]),s.push(f[ht*3+2])}function U(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zo[s.type]().fromJSON(s)),new i(n,t.options)}},md={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],f=t[n*3+1],p=t[s*3],g=t[s*3+1];return[new gt(r,a),new gt(o,f),new gt(p,g)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],f=t[e*3+2],p=t[n*3],g=t[n*3+1],l=t[n*3+2],m=t[s*3],u=t[s*3+1],x=t[s*3+2],M=t[r*3],y=t[r*3+1],_=t[r*3+2];return Math.abs(o-g)<Math.abs(a-p)?[new gt(a,1-f),new gt(p,1-l),new gt(m,1-x),new gt(M,1-_)]:[new gt(o,1-f),new gt(g,1-l),new gt(u,1-x),new gt(y,1-_)]}};function gd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qs=class i extends Xr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ys=class i extends ke{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);let r=[],a=[],o=[],f=[],p=[],g=1/e,l=new B,m=new gt,u=new B,x=new B,M=new B,y=0,_=0;for(let I=0;I<=t.length-1;I++)switch(I){case 0:y=t[I+1].x-t[I].x,_=t[I+1].y-t[I].y,u.x=_*1,u.y=-y,u.z=_*0,M.copy(u),u.normalize(),f.push(u.x,u.y,u.z);break;case t.length-1:f.push(M.x,M.y,M.z);break;default:y=t[I+1].x-t[I].x,_=t[I+1].y-t[I].y,u.x=_*1,u.y=-y,u.z=_*0,x.copy(u),u.x+=M.x,u.y+=M.y,u.z+=M.z,u.normalize(),f.push(u.x,u.y,u.z),M.copy(x)}for(let I=0;I<=e;I++){let A=n+I*g*s,b=Math.sin(A),D=Math.cos(A);for(let C=0;C<=t.length-1;C++){l.x=t[C].x*b,l.y=t[C].y,l.z=t[C].x*D,a.push(l.x,l.y,l.z),m.x=I/e,m.y=C/(t.length-1),o.push(m.x,m.y);let P=f[3*C+0]*b,L=f[3*C+1],S=f[3*C+0]*D;p.push(P,L,S)}}for(let I=0;I<e;I++)for(let A=0;A<t.length-1;A++){let b=A+I*t.length,D=b,C=b+t.length,P=b+t.length+1,L=b+1;r.push(D,C,L),r.push(P,L,C)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(p,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var mi=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),f=Math.floor(s),p=o+1,g=f+1,l=t/o,m=e/f,u=[],x=[],M=[],y=[];for(let _=0;_<g;_++){let I=_*m-a;for(let A=0;A<p;A++){let b=A*l-r;x.push(b,-I,0),M.push(0,0,1),y.push(A/o),y.push(1-_/f)}}for(let _=0;_<f;_++)for(let I=0;I<o;I++){let A=I+p*_,b=I+p*(_+1),D=I+1+p*(_+1),C=I+1+p*_;u.push(A,b,C),u.push(b,D,C)}this.setIndex(u),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ts=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let f=Math.min(a+o,Math.PI),p=0,g=[],l=new B,m=new B,u=[],x=[],M=[],y=[];for(let _=0;_<=n;_++){let I=[],A=_/n,b=0;_===0&&a===0?b=.5/e:_===n&&f===Math.PI&&(b=-.5/e);for(let D=0;D<=e;D++){let C=D/e;l.x=-t*Math.cos(s+C*r)*Math.sin(a+A*o),l.y=t*Math.cos(a+A*o),l.z=t*Math.sin(s+C*r)*Math.sin(a+A*o),x.push(l.x,l.y,l.z),m.copy(l).normalize(),M.push(m.x,m.y,m.z),y.push(C+b,1-A),I.push(p++)}g.push(I)}for(let _=0;_<n;_++)for(let I=0;I<e;I++){let A=g[_][I+1],b=g[_][I],D=g[_+1][I],C=g[_+1][I+1];(_!==0||a>0)&&u.push(A,b,C),(_!==n-1||f<Math.PI)&&u.push(b,D,C)}this.setIndex(u),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $n=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],f=[],p=[],g=new B,l=new B,m=new B;for(let u=0;u<=n;u++)for(let x=0;x<=s;x++){let M=x/s*r,y=u/n*Math.PI*2;l.x=(t+e*Math.cos(y))*Math.cos(M),l.y=(t+e*Math.cos(y))*Math.sin(M),l.z=e*Math.sin(y),o.push(l.x,l.y,l.z),g.x=t*Math.cos(M),g.y=t*Math.sin(M),m.subVectors(l,g).normalize(),f.push(m.x,m.y,m.z),p.push(x/s),p.push(u/n)}for(let u=1;u<=n;u++)for(let x=1;x<=s;x++){let M=(s+1)*u+x-1,y=(s+1)*(u-1)+x-1,_=(s+1)*(u-1)+x,I=(s+1)*u+x;a.push(M,y,I),a.push(y,_,I)}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zs=class extends qn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Wt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var jr=class extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qr=class extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let f=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ta=class extends gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Go,endingEnd:Go}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],f=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wo:r=t,o=2*e-n;break;case Xo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(f===void 0)switch(this.getSettings_().endingEnd){case Wo:a=t,f=2*n-e;break;case Xo:a=1,f=n+s[1]-s[0];break;default:a=t-1,f=e}let p=(n-e)*.5,g=this.valueSize;this._weightPrev=p/(e-o),this._weightNext=p/(f-n),this._offsetPrev=r*g,this._offsetNext=a*g}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=t*o,p=f-o,g=this._offsetPrev,l=this._offsetNext,m=this._weightPrev,u=this._weightNext,x=(n-e)/(s-e),M=x*x,y=M*x,_=-m*y+2*m*M-m*x,I=(1+m)*y+(-1.5-2*m)*M+(-.5+m)*x+1,A=(-1-u)*y+(1.5+u)*M+.5*x,b=u*y-u*M;for(let D=0;D!==o;++D)r[D]=_*a[g+D]+I*a[p+D]+A*a[f+D]+b*a[l+D];return r}},ea=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=t*o,p=f-o,g=(n-e)/(s-e),l=1-g;for(let m=0;m!==o;++m)r[m]=a[p+m]*l+a[f+m]*g;return r}},na=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$e=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ta(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ts:e=this.InterpolantFactoryMethodDiscrete;break;case Or:e=this.InterpolantFactoryMethodLinear;break;case Lr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Lr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let f=n[o];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,f),t=!1;break}if(a!==null&&a>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,f,a),t=!1;break}a=f}if(s!==void 0&&_d(s))for(let o=0,f=s.length;o!==f;++o){let p=s[o];if(isNaN(p)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,p),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lr,r=t.length-1,a=1;for(let o=1;o<r;++o){let f=!1,p=t[o],g=t[o+1];if(p!==g&&(o!==1||p!==t[0]))if(s)f=!0;else{let l=o*n,m=l-n,u=l+n;for(let x=0;x!==n;++x){let M=e[l+x];if(M!==e[m+x]||M!==e[u+x]){f=!0;break}}}if(f){if(o!==a){t[a]=t[o];let l=o*n,m=a*n;for(let u=0;u!==n;++u)e[m+u]=e[l+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,f=a*n,p=0;p!==n;++p)e[f+p]=e[o+p];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$e.prototype.ValueTypeName="";$e.prototype.TimeBufferType=Float32Array;$e.prototype.ValueBufferType=Float32Array;$e.prototype.DefaultInterpolation=Or;var Jn=class extends $e{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Ts;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}};ia.prototype.ValueTypeName="color";var sa=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="number";var ra=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=(n-e)/(s-e),p=t*o;for(let g=p+o;p!==g;p+=4)Rn.slerpFlat(r,0,a,p-o,a,p,f);return r}},$s=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends $e{constructor(t,e,n){super(t,e,n)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Ts;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="vector";var oa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,f,p=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(g){o++,r===!1&&s.onStart!==void 0&&s.onStart(g,a,o),r=!0},this.itemEnd=function(g){a++,s.onProgress!==void 0&&s.onProgress(g,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return f?f(g):g},this.setURLModifier=function(g){return f=g,this},this.addHandler=function(g,l){return p.push(g,l),this},this.removeHandler=function(g){let l=p.indexOf(g);return l!==-1&&p.splice(l,2),this},this.getHandler=function(g){for(let l=0,m=p.length;l<m;l+=2){let u=p[l],x=p[l+1];if(u.global&&(u.lastIndex=0),u.test(g))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rh=new oa,la=class{constructor(t){this.manager=t!==void 0?t:Rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},es=class extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vo=new me,Pc=new B,Lc=new B,jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ks=class extends Ds{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,f=s-e;if(this.view!==null&&this.view.enabled){let p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=p*this.view.offsetX,a=r+p*this.view.width,o-=g*this.view.offsetY,f=o-g*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qo=class extends jo{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Qo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ca=class extends Se{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Sl="\\[\\]\\.:\\/",xd=new RegExp("["+Sl+"]","g"),bl="[^"+Sl+"]",yd="[^"+Sl.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",bl),Md=/(WCOD+)?/.source.replace("WCOD",yd),Sd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bl),bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bl),Ed=new RegExp("^"+vd+Md+Sd+bd+"$"),Td=["material","materials","bones","map"],tl=class{constructor(t,e,n){let s=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xd,"")}static parseTrackName(t){let e=Ed.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Td.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let f=n(o.children);if(f)return f}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let p=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let g=0;g<t.length;g++)if(t[g].name===p){p=g;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(p!==void 0){if(t[p]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[p]}}let a=t[s];if(a===void 0){let p=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+p+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=tl;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bg=new Float32Array(1);function El(i,t,e,n){let s=wd(n);switch(e){case dl:return i*t;case pl:return i*t/s.components*s.byteLength;case ba:return i*t/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case Ea:return i*t*2/s.components*s.byteLength;case fl:return i*t*3/s.components*s.byteLength;case Ue:return i*t*4/s.components*s.byteLength;case Ta:return i*t*4/s.components*s.byteLength;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ca:return Math.max(i,16)*Math.max(t,8)/4;case wa:case Ra:return Math.max(i,8)*Math.max(t,8)/2;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ya:case Za:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ja:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wd(i){switch(i){case ln:case ll:return{byteLength:1,components:1};case is:case cl:case ss:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case Qn:case va:case mn:return{byteLength:4,components:1};case hl:case ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rd(i){let t=new WeakMap;function e(o,f){let p=o.array,g=o.usage,l=p.byteLength,m=i.createBuffer();i.bindBuffer(f,m),i.bufferData(f,p,g),o.onUploadCallback();let u;if(p instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)u=i.HALF_FLOAT;else if(p instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)u=i.SHORT;else if(p instanceof Uint32Array)u=i.UNSIGNED_INT;else if(p instanceof Int32Array)u=i.INT;else if(p instanceof Int8Array)u=i.BYTE;else if(p instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:m,type:u,bytesPerElement:p.BYTES_PER_ELEMENT,version:o.version,size:l}}function n(o,f,p){let g=f.array,l=f.updateRanges;if(i.bindBuffer(p,o),l.length===0)i.bufferSubData(p,0,g);else{l.sort((u,x)=>u.start-x.start);let m=0;for(let u=1;u<l.length;u++){let x=l[m],M=l[u];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++m,l[m]=M)}l.length=m+1;for(let u=0,x=l.length;u<x;u++){let M=l[u];i.bufferSubData(p,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=t.get(o);f&&(i.deleteBuffer(f.buffer),t.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let g=t.get(o);(!g||g.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let p=t.get(o);if(p===void 0)t.set(o,e(o,f));else if(p.version<o.version){if(p.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,o,f),p.version=o.version}}return{get:s,remove:r,update:a}}var Cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nd=`#ifdef USE_AOMAP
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
#endif`,Fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Od=`#ifdef USE_BATCHING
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
#endif`,Bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jd=`#define PI 3.141592653589793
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
} // validated`,Qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tf=`vec3 transformedNormal = objectNormal;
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
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,af="gl_FragColor = linearToOutputTexel( gl_FragColor );",of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_f=`#ifdef USE_GRADIENTMAP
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
}`,xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Af=`PhysicalMaterial material;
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
#endif`,Rf=`struct PhysicalMaterial {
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
}`,Cf=`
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`#ifdef USE_MORPHTARGETS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jf=`#ifdef USE_NORMALMAP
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
#endif`,Qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pp=`float getShadowMask() {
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
}`,mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ip=`uniform sampler2D t2D;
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,Op=`#define DISTANCE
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
}`,Bp=`#define DISTANCE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#define LAMBERT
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
}`,qp=`#define LAMBERT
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
}`,Yp=`#define MATCAP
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
}`,Zp=`#define MATCAP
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
}`,$p=`#define NORMAL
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
}`,Jp=`#define NORMAL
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
}`,Kp=`#define PHONG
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
}`,jp=`#define PHONG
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
}`,Qp=`#define STANDARD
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
}`,tm=`#define STANDARD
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
}`,em=`#define TOON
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
}`,nm=`#define TOON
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
}`,im=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,am=`uniform vec3 color;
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
}`,om=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Cd,alphahash_pars_fragment:Id,alphamap_fragment:Pd,alphamap_pars_fragment:Ld,alphatest_fragment:Dd,alphatest_pars_fragment:Ud,aomap_fragment:Nd,aomap_pars_fragment:Fd,batching_pars_vertex:Od,batching_vertex:Bd,begin_vertex:kd,beginnormal_vertex:zd,bsdfs:Hd,iridescence_fragment:Vd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:Yd,color_fragment:Zd,color_pars_fragment:$d,color_pars_vertex:Jd,color_vertex:Kd,common:jd,cube_uv_reflection_fragment:Qd,defaultnormal_vertex:tf,displacementmap_pars_vertex:ef,displacementmap_vertex:nf,emissivemap_fragment:sf,emissivemap_pars_fragment:rf,colorspace_fragment:af,colorspace_pars_fragment:of,envmap_fragment:lf,envmap_common_pars_fragment:cf,envmap_pars_fragment:hf,envmap_pars_vertex:uf,envmap_physical_pars_fragment:Sf,envmap_vertex:df,fog_vertex:ff,fog_pars_vertex:pf,fog_fragment:mf,fog_pars_fragment:gf,gradientmap_pars_fragment:_f,lightmap_pars_fragment:xf,lights_lambert_fragment:yf,lights_lambert_pars_fragment:vf,lights_pars_begin:Mf,lights_toon_fragment:bf,lights_toon_pars_fragment:Ef,lights_phong_fragment:Tf,lights_phong_pars_fragment:wf,lights_physical_fragment:Af,lights_physical_pars_fragment:Rf,lights_fragment_begin:Cf,lights_fragment_maps:If,lights_fragment_end:Pf,logdepthbuf_fragment:Lf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:Uf,logdepthbuf_vertex:Nf,map_fragment:Ff,map_pars_fragment:Of,map_particle_fragment:Bf,map_particle_pars_fragment:kf,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Vf,morphcolor_vertex:Gf,morphnormal_vertex:Wf,morphtarget_pars_vertex:Xf,morphtarget_vertex:qf,normal_fragment_begin:Yf,normal_fragment_maps:Zf,normal_pars_fragment:$f,normal_pars_vertex:Jf,normal_vertex:Kf,normalmap_pars_fragment:jf,clearcoat_normal_fragment_begin:Qf,clearcoat_normal_fragment_maps:tp,clearcoat_pars_fragment:ep,iridescence_pars_fragment:np,opaque_fragment:ip,packing:sp,premultiplied_alpha_fragment:rp,project_vertex:ap,dithering_fragment:op,dithering_pars_fragment:lp,roughnessmap_fragment:cp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:dp,shadowmap_vertex:fp,shadowmask_pars_fragment:pp,skinbase_vertex:mp,skinning_pars_vertex:gp,skinning_vertex:_p,skinnormal_vertex:xp,specularmap_fragment:yp,specularmap_pars_fragment:vp,tonemapping_fragment:Mp,tonemapping_pars_fragment:Sp,transmission_fragment:bp,transmission_pars_fragment:Ep,uv_pars_fragment:Tp,uv_pars_vertex:wp,uv_vertex:Ap,worldpos_vertex:Rp,background_vert:Cp,background_frag:Ip,backgroundCube_vert:Pp,backgroundCube_frag:Lp,cube_vert:Dp,cube_frag:Up,depth_vert:Np,depth_frag:Fp,distanceRGBA_vert:Op,distanceRGBA_frag:Bp,equirect_vert:kp,equirect_frag:zp,linedashed_vert:Hp,linedashed_frag:Vp,meshbasic_vert:Gp,meshbasic_frag:Wp,meshlambert_vert:Xp,meshlambert_frag:qp,meshmatcap_vert:Yp,meshmatcap_frag:Zp,meshnormal_vert:$p,meshnormal_frag:Jp,meshphong_vert:Kp,meshphong_frag:jp,meshphysical_vert:Qp,meshphysical_frag:tm,meshtoon_vert:em,meshtoon_frag:nm,points_vert:im,points_frag:sm,shadow_vert:rm,shadow_frag:am,sprite_vert:om,sprite_frag:lm},Et={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},gn={basic:{uniforms:Ce([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ce([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ce([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ce([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ce([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ce([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ce([Et.points,Et.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ce([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ce([Et.common,Et.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ce([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ce([Et.sprite,Et.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ce([Et.common,Et.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ce([Et.lights,Et.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};gn.physical={uniforms:Ce([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var to={r:0,b:0,g:0},vi=new dn,cm=new me;function hm(i,t,e,n,s,r,a){let o=new Wt(0),f=r===!0?0:1,p,g,l=null,m=0,u=null;function x(A){let b=A.isScene===!0?A.background:null;return b&&b.isTexture&&(b=(A.backgroundBlurriness>0?e:t).get(b)),b}function M(A){let b=!1,D=x(A);D===null?_(o,f):D&&D.isColor&&(_(D,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,b){let D=x(b);D&&(D.isCubeTexture||D.mapping===js)?(g===void 0&&(g=new Ee(new Yn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:yi(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(C,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),vi.copy(b.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),g.material.uniforms.envMap.value=D,g.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(vi)),g.material.toneMapped=ee.getTransfer(D.colorSpace)!==ie,(l!==D||m!==D.version||u!==i.toneMapping)&&(g.material.needsUpdate=!0,l=D,m=D.version,u=i.toneMapping),g.layers.enableAll(),A.unshift(g,g.geometry,g.material,0,0,null)):D&&D.isTexture&&(p===void 0&&(p=new Ee(new mi(2,2),new an({name:"BackgroundMaterial",uniforms:yi(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=D,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.toneMapped=ee.getTransfer(D.colorSpace)!==ie,D.matrixAutoUpdate===!0&&D.updateMatrix(),p.material.uniforms.uvTransform.value.copy(D.matrix),(l!==D||m!==D.version||u!==i.toneMapping)&&(p.material.needsUpdate=!0,l=D,m=D.version,u=i.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function _(A,b){A.getRGB(to,vl(i)),n.buffers.color.setClear(to.r,to.g,to.b,b,a)}function I(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),f=b,_(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(A){f=A,_(o,f)},render:M,addToRenderList:y,dispose:I}}function um(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(E,N,z,q,Z){let Y=!1,X=l(q,z,N);r!==X&&(r=X,p(r.object)),Y=u(E,q,z,Z),Y&&x(E,q,z,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,b(E,N,z,q),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function f(){return i.createVertexArray()}function p(E){return i.bindVertexArray(E)}function g(E){return i.deleteVertexArray(E)}function l(E,N,z){let q=z.wireframe===!0,Z=n[E.id];Z===void 0&&(Z={},n[E.id]=Z);let Y=Z[N.id];Y===void 0&&(Y={},Z[N.id]=Y);let X=Y[q];return X===void 0&&(X=m(f()),Y[q]=X),X}function m(E){let N=[],z=[],q=[];for(let Z=0;Z<e;Z++)N[Z]=0,z[Z]=0,q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:q,object:E,attributes:{},index:null}}function u(E,N,z,q){let Z=r.attributes,Y=N.attributes,X=0,rt=z.getAttributes();for(let k in rt)if(rt[k].location>=0){let ct=Z[k],xt=Y[k];if(xt===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(xt=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(xt=E.instanceColor)),ct===void 0||ct.attribute!==xt||xt&&ct.data!==xt.data)return!0;X++}return r.attributesNum!==X||r.index!==q}function x(E,N,z,q){let Z={},Y=N.attributes,X=0,rt=z.getAttributes();for(let k in rt)if(rt[k].location>=0){let ct=Y[k];ct===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(ct=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(ct=E.instanceColor));let xt={};xt.attribute=ct,ct&&ct.data&&(xt.data=ct.data),Z[k]=xt,X++}r.attributes=Z,r.attributesNum=X,r.index=q}function M(){let E=r.newAttributes;for(let N=0,z=E.length;N<z;N++)E[N]=0}function y(E){_(E,0)}function _(E,N){let z=r.newAttributes,q=r.enabledAttributes,Z=r.attributeDivisors;z[E]=1,q[E]===0&&(i.enableVertexAttribArray(E),q[E]=1),Z[E]!==N&&(i.vertexAttribDivisor(E,N),Z[E]=N)}function I(){let E=r.newAttributes,N=r.enabledAttributes;for(let z=0,q=N.length;z<q;z++)N[z]!==E[z]&&(i.disableVertexAttribArray(z),N[z]=0)}function A(E,N,z,q,Z,Y,X){X===!0?i.vertexAttribIPointer(E,N,z,Z,Y):i.vertexAttribPointer(E,N,z,q,Z,Y)}function b(E,N,z,q){M();let Z=q.attributes,Y=z.getAttributes(),X=N.defaultAttributeValues;for(let rt in Y){let k=Y[rt];if(k.location>=0){let at=Z[rt];if(at===void 0&&(rt==="instanceMatrix"&&E.instanceMatrix&&(at=E.instanceMatrix),rt==="instanceColor"&&E.instanceColor&&(at=E.instanceColor)),at!==void 0){let ct=at.normalized,xt=at.itemSize,It=t.get(at);if(It===void 0)continue;let Ft=It.buffer,Xt=It.type,Kt=It.bytesPerElement,nt=Xt===i.INT||Xt===i.UNSIGNED_INT||at.gpuType===va;if(at.isInterleavedBufferAttribute){let dt=at.data,At=dt.stride,Dt=at.offset;if(dt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<k.locationSize;Pt++)_(k.location+Pt,dt.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Pt=0;Pt<k.locationSize;Pt++)y(k.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let Pt=0;Pt<k.locationSize;Pt++)A(k.location+Pt,xt/k.locationSize,Xt,ct,At*Kt,(Dt+xt/k.locationSize*Pt)*Kt,nt)}else{if(at.isInstancedBufferAttribute){for(let dt=0;dt<k.locationSize;dt++)_(k.location+dt,at.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let dt=0;dt<k.locationSize;dt++)y(k.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let dt=0;dt<k.locationSize;dt++)A(k.location+dt,xt/k.locationSize,Xt,ct,xt*Kt,xt/k.locationSize*dt*Kt,nt)}}else if(X!==void 0){let ct=X[rt];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(k.location,ct);break;case 3:i.vertexAttrib3fv(k.location,ct);break;case 4:i.vertexAttrib4fv(k.location,ct);break;default:i.vertexAttrib1fv(k.location,ct)}}}}I()}function D(){L();for(let E in n){let N=n[E];for(let z in N){let q=N[z];for(let Z in q)g(q[Z].object),delete q[Z];delete N[z]}delete n[E]}}function C(E){if(n[E.id]===void 0)return;let N=n[E.id];for(let z in N){let q=N[z];for(let Z in q)g(q[Z].object),delete q[Z];delete N[z]}delete n[E.id]}function P(E){for(let N in n){let z=n[N];if(z[E.id]===void 0)continue;let q=z[E.id];for(let Z in q)g(q[Z].object),delete q[Z];delete z[E.id]}}function L(){S(),a=!0,r!==s&&(r=s,p(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:y,disableUnusedAttributes:I}}function dm(i,t,e){let n;function s(p){n=p}function r(p,g){i.drawArrays(n,p,g),e.update(g,n,1)}function a(p,g,l){l!==0&&(i.drawArraysInstanced(n,p,g,l),e.update(g,n,l))}function o(p,g,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,p,0,g,0,l);let u=0;for(let x=0;x<l;x++)u+=g[x];e.update(u,n,1)}function f(p,g,l,m){if(l===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<p.length;x++)a(p[x],g[x],m[x]);else{u.multiDrawArraysInstancedWEBGL(n,p,0,g,0,m,0,l);let x=0;for(let M=0;M<l;M++)x+=g[M]*m[M];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function fm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Ue&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let L=P===ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ln&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==mn&&!L)}function f(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=e.precision!==void 0?e.precision:"highp",g=f(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);let l=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:p,logarithmicDepthBuffer:l,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:I,maxVaryings:A,maxFragmentUniforms:b,vertexTextures:D,maxSamples:C}}function pm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hn,o=new Vt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(l,m){let u=l.length!==0||m||n!==0||s;return s=m,n=l.length,u},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,m){e=g(l,m,0)},this.setState=function(l,m,u){let x=l.clippingPlanes,M=l.clipIntersection,y=l.clipShadows,_=i.get(l);if(!s||x===null||x.length===0||r&&!y)r?g(null):p();else{let I=r?0:n,A=I*4,b=_.clippingState||null;f.value=b,b=g(x,m,A,u);for(let D=0;D!==A;++D)b[D]=e[D];_.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=I}};function p(){f.value!==e&&(f.value=e,f.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function g(l,m,u,x){let M=l!==null?l.length:0,y=null;if(M!==0){if(y=f.value,x!==!0||y===null){let _=u+M*4,I=m.matrixWorldInverse;o.getNormalMatrix(I),(y===null||y.length<_)&&(y=new Float32Array(_));for(let A=0,b=u;A!==M;++A,b+=4)a.copy(l[A]).applyMatrix4(I,o),a.normal.toArray(y,b),y[b+3]=a.constant}f.value=y,f.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,y}}function mm(i){let t=new WeakMap;function e(a,o){return o===_a?a.mapping=_i:o===xa&&(a.mapping=xi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===_a||o===xa)if(t.has(a)){let f=t.get(a).texture;return e(f,a.mapping)}else{let f=a.image;if(f&&f.height>0){let p=new Wr(f.height);return p.fromEquirectangularTexture(i,a),t.set(a,p),a.addEventListener("dispose",s),e(p.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let f=t.get(o);f!==void 0&&(t.delete(o),f.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var cs=4,Ch=[.125,.215,.35,.446,.526,.582],bi=20,Tl=new Ks,Ih=new Wt,wl=null,Al=0,Rl=0,Cl=!1,Si=(1+Math.sqrt(5))/2,ls=1/Si,Ph=[new B(-Si,ls,0),new B(Si,ls,0),new B(-ls,0,Si),new B(ls,0,Si),new B(0,Si,-ls),new B(0,Si,ls),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],gm=new B,io=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=gm}=r;wl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(t,n,s,f,o),e>0&&this._blur(f,0,0,e),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wl,Al,Rl),this._renderer.xr.enabled=Cl,t.scissorTest=!1,eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_i||t.mapping===xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:ss,format:Ue,colorSpace:fi,depthBuffer:!1},s=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(r)),this._blurMaterial=xm(r,t,e)}return s}_compileMaterial(t){let e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,Tl)}_sceneToCubeUV(t,e,n,s,r){let f=new Se(90,1,e,n),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],l=this._renderer,m=l.autoClear,u=l.toneMapping;l.getClearColor(Ih),l.toneMapping=Ln,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(s),l.clearDepth(),l.setRenderTarget(null));let M=new Cn({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),y=new Ee(new Yn,M),_=!1,I=t.background;I?I.isColor&&(M.color.copy(I),t.background=null,_=!0):(M.color.copy(Ih),_=!0);for(let A=0;A<6;A++){let b=A%3;b===0?(f.up.set(0,p[A],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+g[A],r.y,r.z)):b===1?(f.up.set(0,0,p[A]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+g[A],r.z)):(f.up.set(0,p[A],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+g[A]));let D=this._cubeSize;eo(s,b*D,A>2?D:0,D,D),l.setRenderTarget(s),_&&l.render(y,f),l.render(t,f)}y.geometry.dispose(),y.material.dispose(),l.toneMapping=u,l.autoClear=m,t.background=I}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===_i||t.mapping===xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let f=this._cubeSize;eo(e,0,0,3*f,2*f),n.setRenderTarget(e),n.render(a,Tl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ph[(s-r-1)%Ph.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let f=this._renderer,p=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let g=3,l=new Ee(this._lodPlanes[s],p),m=p.uniforms,u=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*bi-1),M=r/x,y=isFinite(r)?1+Math.floor(g*M):bi;y>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${bi}`);let _=[],I=0;for(let P=0;P<bi;++P){let L=P/M,S=Math.exp(-L*L/2);_.push(S),P===0?I+=S:P<y&&(I+=2*S)}for(let P=0;P<_.length;P++)_[P]=_[P]/I;m.envMap.value=t.texture,m.samples.value=y,m.weights.value=_,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:A}=this;m.dTheta.value=x,m.mipInt.value=A-n;let b=this._sizeLods[s],D=3*b*(s>A-cs?s-A+cs:0),C=4*(this._cubeSize-b);eo(e,D,C,3*b,2*b),f.setRenderTarget(e),f.render(l,Tl)}};function _m(i){let t=[],e=[],n=[],s=i,r=i-cs+1+Ch.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let f=1/o;a>i-cs?f=Ch[a-i+cs-1]:a===0&&(f=0),n.push(f);let p=1/(o-2),g=-p,l=1+p,m=[g,g,l,g,l,l,g,g,l,l,g,l],u=6,x=6,M=3,y=2,_=1,I=new Float32Array(M*x*u),A=new Float32Array(y*x*u),b=new Float32Array(_*x*u);for(let C=0;C<u;C++){let P=C%3*2/3-1,L=C>2?0:-1,S=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];I.set(S,M*x*C),A.set(m,y*x*C);let E=[C,C,C,C,C,C];b.set(E,_*x*C)}let D=new ke;D.setAttribute("position",new Le(I,M)),D.setAttribute("uv",new Le(A,y)),D.setAttribute("faceIndex",new Le(b,_)),t.push(D),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lh(i,t,e){let n=new un(i,t,e);return n.texture.mapping=js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xm(i,t,e){let n=new Float32Array(bi),s=new B(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Dh(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Uh(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function ym(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let f=o.mapping,p=f===_a||f===xa,g=f===_i||f===xi;if(p||g){let l=t.get(o),m=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return e===null&&(e=new io(i)),l=p?e.fromEquirectangular(o,l):e.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),l.texture;if(l!==void 0)return l.texture;{let u=o.image;return p&&u&&u.height>0||g&&u&&s(u)?(e===null&&(e=new io(i)),l=p?e.fromEquirectangular(o):e.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),o.addEventListener("dispose",r),l.texture):null}}}return o}function s(o){let f=0,p=6;for(let g=0;g<p;g++)o[g]!==void 0&&f++;return f===p}function r(o){let f=o.target;f.removeEventListener("dispose",r);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function vm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,t,e,n){let s={},r=new WeakMap;function a(l){let m=l.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id];let u=r.get(m);u&&(t.remove(u),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(l,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,e.memory.geometries++),m}function f(l){let m=l.attributes;for(let u in m)t.update(m[u],i.ARRAY_BUFFER)}function p(l){let m=[],u=l.index,x=l.attributes.position,M=0;if(u!==null){let I=u.array;M=u.version;for(let A=0,b=I.length;A<b;A+=3){let D=I[A+0],C=I[A+1],P=I[A+2];m.push(D,C,C,P,P,D)}}else if(x!==void 0){let I=x.array;M=x.version;for(let A=0,b=I.length/3-1;A<b;A+=3){let D=A+0,C=A+1,P=A+2;m.push(D,C,C,P,P,D)}}else return;let y=new(yl(m)?Ls:Ps)(m,1);y.version=M;let _=r.get(l);_&&t.remove(_),r.set(l,y)}function g(l){let m=r.get(l);if(m){let u=l.index;u!==null&&m.version<u.version&&p(l)}else p(l);return r.get(l)}return{get:o,update:f,getWireframeAttribute:g}}function Sm(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function f(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function p(m,u,x){x!==0&&(i.drawElementsInstanced(n,u,r,m*a,x),e.update(u,n,x))}function g(m,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,x);let y=0;for(let _=0;_<x;_++)y+=u[_];e.update(y,n,1)}function l(m,u,x,M){if(x===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<m.length;_++)p(m[_]/a,u[_],M[_]);else{y.multiDrawElementsInstancedWEBGL(n,u,0,r,m,0,M,0,x);let _=0;for(let I=0;I<x;I++)_+=u[I]*M[I];e.update(_,n,1)}}this.setMode=s,this.setIndex=o,this.render=f,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=l}function bm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Em(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,f){let p=a.morphTargetInfluences,g=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=g!==void 0?g.length:0,m=n.get(o);if(m===void 0||m.count!==l){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],A=0;u===!0&&(A=1),x===!0&&(A=2),M===!0&&(A=3);let b=o.attributes.position.count*A,D=1;b>t.maxTextureSize&&(D=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let C=new Float32Array(b*D*4*l),P=new Cs(C,b,D,l);P.type=mn,P.needsUpdate=!0;let L=A*4;for(let E=0;E<l;E++){let N=y[E],z=_[E],q=I[E],Z=b*D*4*E;for(let Y=0;Y<N.count;Y++){let X=Y*L;u===!0&&(s.fromBufferAttribute(N,Y),C[Z+X+0]=s.x,C[Z+X+1]=s.y,C[Z+X+2]=s.z,C[Z+X+3]=0),x===!0&&(s.fromBufferAttribute(z,Y),C[Z+X+4]=s.x,C[Z+X+5]=s.y,C[Z+X+6]=s.z,C[Z+X+7]=0),M===!0&&(s.fromBufferAttribute(q,Y),C[Z+X+8]=s.x,C[Z+X+9]=s.y,C[Z+X+10]=s.z,C[Z+X+11]=q.itemSize===4?s.w:1)}}m={count:l,texture:P,size:new gt(b,D)},n.set(o,m),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let M=0;M<p.length;M++)u+=p[M];let x=o.morphTargetsRelative?1:1-u;f.getUniforms().setValue(i,"morphTargetBaseInfluence",x),f.getUniforms().setValue(i,"morphTargetInfluences",p)}f.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Tm(i,t,e,n){let s=new WeakMap;function r(f){let p=n.render.frame,g=f.geometry,l=t.get(f,g);if(s.get(l)!==p&&(t.update(l),s.set(l,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),s.get(f)!==p&&(e.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,p))),f.isSkinnedMesh){let m=f.skeleton;s.get(m)!==p&&(m.update(),s.set(m,p))}return l}function a(){s=new WeakMap}function o(f){let p=f.target;p.removeEventListener("dispose",o),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:r,dispose:a}}var Qh=new De,Nh=new Fs(1,1),tu=new Cs,eu=new Hr,nu=new Us,Fh=[],Oh=[],Bh=new Float32Array(16),kh=new Float32Array(9),zh=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),ye(e,n)}}function Pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),ye(e,n)}}function Lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),ye(e,n)}}function Dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function Om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function Hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nh.compareFunction=_l,r=Nh):r=Qh,e.setTexture2D(t||r,s)}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eu,s)}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nu,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tu,s)}function Xm(i){switch(i){case 5126:return wm;case 35664:return Am;case 35665:return Rm;case 35666:return Cm;case 35674:return Im;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return Bm;case 36295:return km;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}function qm(i,t){i.uniform1fv(this.addr,t)}function Ym(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function Zm(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function $m(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function Jm(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Km(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jm(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qm(i,t){i.uniform1iv(this.addr,t)}function t0(i,t){i.uniform2iv(this.addr,t)}function e0(i,t){i.uniform3iv(this.addr,t)}function n0(i,t){i.uniform4iv(this.addr,t)}function i0(i,t){i.uniform1uiv(this.addr,t)}function s0(i,t){i.uniform2uiv(this.addr,t)}function r0(i,t){i.uniform3uiv(this.addr,t)}function a0(i,t){i.uniform4uiv(this.addr,t)}function o0(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Qh,r[a])}function l0(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||eu,r[a])}function c0(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||nu,r[a])}function h0(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tu,r[a])}function u0(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return Zm;case 35666:return $m;case 35674:return Jm;case 35675:return Km;case 35676:return jm;case 5124:case 35670:return Qm;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return r0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}}var Pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xm(e.type)}},Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u0(e.type)}},Dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Il=/(\w+)(\])?(\[|\.)?/g;function Hh(i,t){i.seq.push(t),i.map[t.id]=t}function d0(i,t,e){let n=i.name,s=n.length;for(Il.lastIndex=0;;){let r=Il.exec(n),a=Il.lastIndex,o=r[1],f=r[2]==="]",p=r[3];if(f&&(o=o|0),p===void 0||p==="["&&a+2===s){Hh(e,p===void 0?new Pl(o,i,t):new Ll(o,i,t));break}else{let l=e.map[o];l===void 0&&(l=new Dl(o),Hh(e,l)),e=l}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);d0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],f=n[o.id];f.needsUpdate!==!1&&o.setValue(t,f.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Vh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var f0=37297,p0=0;function m0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gh=new Vt;function g0(i){ee._getMatrix(Gh,ee.workingColorSpace,i);let t=`mat3( ${Gh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case ws:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+m0(i.getShaderSource(t),o)}else return r}function _0(i,t){let e=g0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x0(i,t){let e;switch(t){case nh:e="Linear";break;case ih:e="Reinhard";break;case sh:e="Cineon";break;case rh:e="ACESFilmic";break;case oh:e="AgX";break;case lh:e="Neutral";break;case ah:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var no=new B;function y0(){ee.getLuminanceCoefficients(no);let i=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function M0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function sr(i){return i!==""}function Xh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(b0,T0)}var E0=new Map;function T0(i,t){let e=Gt[t];if(e===void 0){let n=E0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ul(e)}var w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(w0,A0)}function A0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function R0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function C0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _i:case xi:t="ENVMAP_TYPE_CUBE";break;case js:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xi:t="ENVMAP_MODE_REFRACTION";break}return t}function P0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case al:t="ENVMAP_BLENDING_MULTIPLY";break;case th:t="ENVMAP_BLENDING_MIX";break;case eh:t="ENVMAP_BLENDING_ADD";break}return t}function L0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function D0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,f=R0(e),p=C0(e),g=I0(e),l=P0(e),m=L0(e),u=v0(e),x=M0(r),M=s.createProgram(),y,_,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sr).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sr).join(`
`),_.length>0&&(_+=`
`)):(y=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),_=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMap?"#define "+l:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?x0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),a=Ul(a),a=Xh(a,e),a=qh(a,e),o=Ul(o),o=Xh(o,e),o=qh(o,e),a=Yh(a),o=Yh(o),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let A=I+y+a,b=I+_+o,D=Vh(s,s.VERTEX_SHADER,A),C=Vh(s,s.FRAGMENT_SHADER,b);s.attachShader(M,D),s.attachShader(M,C),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function P(N){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(M)||"",q=s.getShaderInfoLog(D)||"",Z=s.getShaderInfoLog(C)||"",Y=z.trim(),X=q.trim(),rt=Z.trim(),k=!0,at=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,D,C);else{let ct=Wh(s,D,"vertex"),xt=Wh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+Y+`
`+ct+`
`+xt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||rt==="")&&(at=!1);at&&(N.diagnostics={runnable:k,programLog:Y,vertexShader:{log:X,prefix:y},fragmentShader:{log:rt,prefix:_}})}s.deleteShader(D),s.deleteShader(C),L=new hs(s,M),S=S0(s,M)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(M,f0)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p0++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=C,this}var U0=0,Nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fl(t),e.set(t,n)),n}},Fl=class{constructor(t){this.id=U0++,this.code=t,this.usedTimes=0}};function N0(i,t,e,n,s,r,a){let o=new Is,f=new Nl,p=new Set,g=[],l=s.logarithmicDepthBuffer,m=s.vertexTextures,u=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(S){return p.add(S),S===0?"uv":`uv${S}`}function y(S,E,N,z,q){let Z=z.fog,Y=q.geometry,X=S.isMeshStandardMaterial?z.environment:null,rt=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),k=rt&&rt.mapping===js?rt.image.height:null,at=x[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let ct=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xt=ct!==void 0?ct.length:0,It=0;Y.morphAttributes.position!==void 0&&(It=1),Y.morphAttributes.normal!==void 0&&(It=2),Y.morphAttributes.color!==void 0&&(It=3);let Ft,Xt,Kt,nt;if(at){let te=gn[at];Ft=te.vertexShader,Xt=te.fragmentShader}else Ft=S.vertexShader,Xt=S.fragmentShader,f.update(S),Kt=f.getVertexShaderID(S),nt=f.getFragmentShaderID(S);let dt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Dt=q.isInstancedMesh===!0,Pt=q.isBatchedMesh===!0,qt=!!S.map,Yt=!!S.matcap,U=!!rt,ht=!!S.aoMap,it=!!S.lightMap,st=!!S.bumpMap,j=!!S.normalMap,bt=!!S.displacementMap,mt=!!S.emissiveMap,St=!!S.metalnessMap,Ht=!!S.roughnessMap,d=S.anisotropy>0,h=S.clearcoat>0,c=S.dispersion>0,v=S.iridescence>0,T=S.sheen>0,F=S.transmission>0,R=d&&!!S.anisotropyMap,W=h&&!!S.clearcoatMap,H=h&&!!S.clearcoatNormalMap,tt=h&&!!S.clearcoatRoughnessMap,Q=v&&!!S.iridescenceMap,$=v&&!!S.iridescenceThicknessMap,ut=T&&!!S.sheenColorMap,Mt=T&&!!S.sheenRoughnessMap,pt=!!S.specularMap,ot=!!S.specularColorMap,Rt=!!S.specularIntensityMap,O=F&&!!S.transmissionMap,yt=F&&!!S.thicknessMap,ft=!!S.gradientMap,_t=!!S.alphaMap,lt=S.alphaTest>0,et=!!S.alphaHash,Tt=!!S.extensions,zt=Ln;S.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(zt=i.toneMapping);let Qt={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:Ft,fragmentShader:Xt,defines:S.defines,customVertexShaderID:Kt,customFragmentShaderID:nt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Pt,batchingColor:Pt&&q._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&q.instanceColor!==null,instancingMorph:Dt&&q.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:fi,alphaToCoverage:!!S.alphaToCoverage,map:qt,matcap:Yt,envMap:U,envMapMode:U&&rt.mapping,envMapCubeUVHeight:k,aoMap:ht,lightMap:it,bumpMap:st,normalMap:j,displacementMap:m&&bt,emissiveMap:mt,normalMapObjectSpace:j&&S.normalMapType===dh,normalMapTangentSpace:j&&S.normalMapType===gl,metalnessMap:St,roughnessMap:Ht,anisotropy:d,anisotropyMap:R,clearcoat:h,clearcoatMap:W,clearcoatNormalMap:H,clearcoatRoughnessMap:tt,dispersion:c,iridescence:v,iridescenceMap:Q,iridescenceThicknessMap:$,sheen:T,sheenColorMap:ut,sheenRoughnessMap:Mt,specularMap:pt,specularColorMap:ot,specularIntensityMap:Rt,transmission:F,transmissionMap:O,thicknessMap:yt,gradientMap:ft,opaque:S.transparent===!1&&S.blending===ui&&S.alphaToCoverage===!1,alphaMap:_t,alphaTest:lt,alphaHash:et,combine:S.combine,mapUv:qt&&M(S.map.channel),aoMapUv:ht&&M(S.aoMap.channel),lightMapUv:it&&M(S.lightMap.channel),bumpMapUv:st&&M(S.bumpMap.channel),normalMapUv:j&&M(S.normalMap.channel),displacementMapUv:bt&&M(S.displacementMap.channel),emissiveMapUv:mt&&M(S.emissiveMap.channel),metalnessMapUv:St&&M(S.metalnessMap.channel),roughnessMapUv:Ht&&M(S.roughnessMap.channel),anisotropyMapUv:R&&M(S.anisotropyMap.channel),clearcoatMapUv:W&&M(S.clearcoatMap.channel),clearcoatNormalMapUv:H&&M(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&M(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&M(S.iridescenceMap.channel),iridescenceThicknessMapUv:$&&M(S.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&M(S.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&M(S.sheenRoughnessMap.channel),specularMapUv:pt&&M(S.specularMap.channel),specularColorMapUv:ot&&M(S.specularColorMap.channel),specularIntensityMapUv:Rt&&M(S.specularIntensityMap.channel),transmissionMapUv:O&&M(S.transmissionMap.channel),thicknessMapUv:yt&&M(S.thicknessMap.channel),alphaMapUv:_t&&M(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(j||d),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Y.attributes.uv&&(qt||_t),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:At,skinning:q.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:qt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===ie,decodeVideoTextureEmissive:mt&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pn,flipSided:S.side===Te,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Tt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&S.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qt.vertexUv1s=p.has(1),Qt.vertexUv2s=p.has(2),Qt.vertexUv3s=p.has(3),p.clear(),Qt}function _(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let N in S.defines)E.push(N),E.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(I(E,S),A(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function I(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function A(S,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),S.push(o.mask)}function b(S){let E=x[S.type],N;if(E){let z=gn[E];N=bh.clone(z.uniforms)}else N=S.uniforms;return N}function D(S,E){let N;for(let z=0,q=g.length;z<q;z++){let Z=g[z];if(Z.cacheKey===E){N=Z,++N.usedTimes;break}}return N===void 0&&(N=new D0(i,E,S,r),g.push(N)),N}function C(S){if(--S.usedTimes===0){let E=g.indexOf(S);g[E]=g[g.length-1],g.pop(),S.destroy()}}function P(S){f.remove(S)}function L(){f.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:b,acquireProgram:D,releaseProgram:C,releaseShaderCache:P,programs:g,dispose:L}}function F0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,f){i.get(a)[o]=f}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(l,m,u,x,M,y){let _=i[t];return _===void 0?(_={id:l.id,object:l,geometry:m,material:u,groupOrder:x,renderOrder:l.renderOrder,z:M,group:y},i[t]=_):(_.id=l.id,_.object=l,_.geometry=m,_.material=u,_.groupOrder=x,_.renderOrder=l.renderOrder,_.z=M,_.group=y),t++,_}function o(l,m,u,x,M,y){let _=a(l,m,u,x,M,y);u.transmission>0?n.push(_):u.transparent===!0?s.push(_):e.push(_)}function f(l,m,u,x,M,y){let _=a(l,m,u,x,M,y);u.transmission>0?n.unshift(_):u.transparent===!0?s.unshift(_):e.unshift(_)}function p(l,m){e.length>1&&e.sort(l||O0),n.length>1&&n.sort(m||$h),s.length>1&&s.sort(m||$h)}function g(){for(let l=t,m=i.length;l<m;l++){let u=i[l];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:f,finish:g,sort:p}}function B0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Jh,i.set(n,[a])):s>=r.length?(a=new Jh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function k0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Wt};break;case"SpotLight":e={position:new B,direction:new B,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function z0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var H0=0;function V0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G0(i){let t=new k0,e=z0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)n.probe.push(new B);let s=new B,r=new me,a=new me;function o(p){let g=0,l=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,x=0,M=0,y=0,_=0,I=0,A=0,b=0,D=0,C=0,P=0;p.sort(V0);for(let S=0,E=p.length;S<E;S++){let N=p[S],z=N.color,q=N.intensity,Z=N.distance,Y=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)g+=z.r*q,l+=z.g*q,m+=z.b*q;else if(N.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(N.sh.coefficients[X],q);P++}else if(N.isDirectionalLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let rt=N.shadow,k=e.get(N);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=Y,n.directionalShadowMatrix[u]=N.shadow.matrix,I++}n.directional[u]=X,u++}else if(N.isSpotLight){let X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(z).multiplyScalar(q),X.distance=Z,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[M]=X;let rt=N.shadow;if(N.map&&(n.spotLightMap[D]=N.map,D++,rt.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[M]=rt.matrix,N.castShadow){let k=e.get(N);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,n.spotShadow[M]=k,n.spotShadowMap[M]=Y,b++}M++}else if(N.isRectAreaLight){let X=t.get(N);X.color.copy(z).multiplyScalar(q),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=X,y++}else if(N.isPointLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let rt=N.shadow,k=e.get(N);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,k.shadowCameraNear=rt.camera.near,k.shadowCameraFar=rt.camera.far,n.pointShadow[x]=k,n.pointShadowMap[x]=Y,n.pointShadowMatrix[x]=N.shadow.matrix,A++}n.point[x]=X,x++}else if(N.isHemisphereLight){let X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(q),X.groundColor.copy(N.groundColor).multiplyScalar(q),n.hemi[_]=X,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=g,n.ambient[1]=l,n.ambient[2]=m;let L=n.hash;(L.directionalLength!==u||L.pointLength!==x||L.spotLength!==M||L.rectAreaLength!==y||L.hemiLength!==_||L.numDirectionalShadows!==I||L.numPointShadows!==A||L.numSpotShadows!==b||L.numSpotMaps!==D||L.numLightProbes!==P)&&(n.directional.length=u,n.spot.length=M,n.rectArea.length=y,n.point.length=x,n.hemi.length=_,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=b+D-C,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,L.directionalLength=u,L.pointLength=x,L.spotLength=M,L.rectAreaLength=y,L.hemiLength=_,L.numDirectionalShadows=I,L.numPointShadows=A,L.numSpotShadows=b,L.numSpotMaps=D,L.numLightProbes=P,n.version=H0++)}function f(p,g){let l=0,m=0,u=0,x=0,M=0,y=g.matrixWorldInverse;for(let _=0,I=p.length;_<I;_++){let A=p[_];if(A.isDirectionalLight){let b=n.directional[l];b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),l++}else if(A.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(y),b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),u++}else if(A.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(y),a.identity(),r.copy(A.matrixWorld),r.premultiply(y),a.extractRotation(r),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let b=n.point[m];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(y),m++}else if(A.isHemisphereLight){let b=n.hemi[M];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(y),M++}}}return{setup:o,setupView:f,state:n}}function Kh(i){let t=new G0(i),e=[],n=[];function s(g){p.camera=g,e.length=0,n.length=0}function r(g){e.push(g)}function a(g){n.push(g)}function o(){t.setup(e)}function f(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:p,setupLights:o,setupLightsView:f,pushLight:r,pushShadow:a}}function W0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Kh(i),t.set(s,[o])):r>=a.length?(o=new Kh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`;function Y0(i,t,e){let n=new Ji,s=new gt,r=new gt,a=new fe,o=new jr({depthPacking:uh}),f=new Qr,p={},g=e.maxTextureSize,l={[wn]:Te,[Te]:wn,[pn]:pn},m=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:X0,fragmentShader:q0}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let x=new ke;x.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ee(x,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let _=this.type;this.render=function(C,P,L){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Pn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let q=_!==fn&&this.type===fn,Z=_===fn&&this.type!==fn;for(let Y=0,X=C.length;Y<X;Y++){let rt=C[Y],k=rt.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let at=k.getFrameExtents();if(s.multiply(at),r.copy(k.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/at.x),s.x=r.x*at.x,k.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/at.y),s.y=r.y*at.y,k.mapSize.y=r.y)),k.map===null||q===!0||Z===!0){let xt=this.type!==fn?{minFilter:be,magFilter:be}:{};k.map!==null&&k.map.dispose(),k.map=new un(s.x,s.y,xt),k.map.texture.name=rt.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let ct=k.getViewportCount();for(let xt=0;xt<ct;xt++){let It=k.getViewport(xt);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),z.viewport(a),k.updateMatrices(rt,xt),n=k.getFrustum(),b(P,L,k.camera,rt,this.type)}k.isPointLightShadow!==!0&&this.type===fn&&I(k,L),k.needsUpdate=!1}_=this.type,y.needsUpdate=!1,i.setRenderTarget(S,E,N)};function I(C,P){let L=t.update(M);m.defines.VSM_SAMPLES!==C.blurSamples&&(m.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new un(s.x,s.y)),m.uniforms.shadow_pass.value=C.map.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,L,m,M,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,L,u,M,null)}function A(C,P,L,S){let E=null,N=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(N!==void 0)E=N;else if(E=L.isPointLight===!0?f:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let z=E.uuid,q=P.uuid,Z=p[z];Z===void 0&&(Z={},p[z]=Z);let Y=Z[q];Y===void 0&&(Y=E.clone(),Z[q]=Y,P.addEventListener("dispose",D)),E=Y}if(E.visible=P.visible,E.wireframe=P.wireframe,S===fn?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:l[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let z=i.properties.get(E);z.light=L}return E}function b(C,P,L,S,E){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&E===fn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);let q=t.update(C),Z=C.material;if(Array.isArray(Z)){let Y=q.groups;for(let X=0,rt=Y.length;X<rt;X++){let k=Y[X],at=Z[k.materialIndex];if(at&&at.visible){let ct=A(C,at,S,E);C.onBeforeShadow(i,C,P,L,q,ct,k),i.renderBufferDirect(L,null,q,ct,C,k),C.onAfterShadow(i,C,P,L,q,ct,k)}}}else if(Z.visible){let Y=A(C,Z,S,E);C.onBeforeShadow(i,C,P,L,q,Y,null),i.renderBufferDirect(L,null,q,Y,C,null),C.onAfterShadow(i,C,P,L,q,Y,null)}}let z=C.children;for(let q=0,Z=z.length;q<Z;q++)b(z[q],P,L,S,E)}function D(C){C.target.removeEventListener("dispose",D);for(let L in p){let S=p[L],E=C.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var Z0={[ha]:ua,[da]:ma,[fa]:ga,[di]:pa,[ua]:ha,[ma]:da,[ga]:fa,[pa]:di};function $0(i,t){function e(){let O=!1,yt=new fe,ft=null,_t=new fe(0,0,0,0);return{setMask:function(lt){ft!==lt&&!O&&(i.colorMask(lt,lt,lt,lt),ft=lt)},setLocked:function(lt){O=lt},setClear:function(lt,et,Tt,zt,Qt){Qt===!0&&(lt*=zt,et*=zt,Tt*=zt),yt.set(lt,et,Tt,zt),_t.equals(yt)===!1&&(i.clearColor(lt,et,Tt,zt),_t.copy(yt))},reset:function(){O=!1,ft=null,_t.set(-1,0,0,0)}}}function n(){let O=!1,yt=!1,ft=null,_t=null,lt=null;return{setReversed:function(et){if(yt!==et){let Tt=t.get("EXT_clip_control");et?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),yt=et;let zt=lt;lt=null,this.setClear(zt)}},getReversed:function(){return yt},setTest:function(et){et?dt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(et){ft!==et&&!O&&(i.depthMask(et),ft=et)},setFunc:function(et){if(yt&&(et=Z0[et]),_t!==et){switch(et){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case di:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=et}},setLocked:function(et){O=et},setClear:function(et){lt!==et&&(yt&&(et=1-et),i.clearDepth(et),lt=et)},reset:function(){O=!1,ft=null,_t=null,lt=null,yt=!1}}}function s(){let O=!1,yt=null,ft=null,_t=null,lt=null,et=null,Tt=null,zt=null,Qt=null;return{setTest:function(te){O||(te?dt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(te){yt!==te&&!O&&(i.stencilMask(te),yt=te)},setFunc:function(te,yn,cn){(ft!==te||_t!==yn||lt!==cn)&&(i.stencilFunc(te,yn,cn),ft=te,_t=yn,lt=cn)},setOp:function(te,yn,cn){(et!==te||Tt!==yn||zt!==cn)&&(i.stencilOp(te,yn,cn),et=te,Tt=yn,zt=cn)},setLocked:function(te){O=te},setClear:function(te){Qt!==te&&(i.clearStencil(te),Qt=te)},reset:function(){O=!1,yt=null,ft=null,_t=null,lt=null,et=null,Tt=null,zt=null,Qt=null}}}let r=new e,a=new n,o=new s,f=new WeakMap,p=new WeakMap,g={},l={},m=new WeakMap,u=[],x=null,M=!1,y=null,_=null,I=null,A=null,b=null,D=null,C=null,P=new Wt(0,0,0),L=0,S=!1,E=null,N=null,z=null,q=null,Z=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,rt=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=rt>=1):k.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=rt>=2);let at=null,ct={},xt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Ft=new fe().fromArray(xt),Xt=new fe().fromArray(It);function Kt(O,yt,ft,_t){let lt=new Uint8Array(4),et=i.createTexture();i.bindTexture(O,et),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<ft;Tt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(yt+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return et}let nt={};nt[i.TEXTURE_2D]=Kt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=Kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(di),st(!1),j(el),dt(i.CULL_FACE),ht(Pn);function dt(O){g[O]!==!0&&(i.enable(O),g[O]=!0)}function At(O){g[O]!==!1&&(i.disable(O),g[O]=!1)}function Dt(O,yt){return l[O]!==yt?(i.bindFramebuffer(O,yt),l[O]=yt,O===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=yt),O===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function Pt(O,yt){let ft=u,_t=!1;if(O){ft=m.get(yt),ft===void 0&&(ft=[],m.set(yt,ft));let lt=O.textures;if(ft.length!==lt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let et=0,Tt=lt.length;et<Tt;et++)ft[et]=i.COLOR_ATTACHMENT0+et;ft.length=lt.length,_t=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ft)}function qt(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let Yt={[Xn]:i.FUNC_ADD,[Oc]:i.FUNC_SUBTRACT,[Bc]:i.FUNC_REVERSE_SUBTRACT};Yt[kc]=i.MIN,Yt[zc]=i.MAX;let U={[Hc]:i.ZERO,[Vc]:i.ONE,[Gc]:i.SRC_COLOR,[Dr]:i.SRC_ALPHA,[$c]:i.SRC_ALPHA_SATURATE,[Yc]:i.DST_COLOR,[Xc]:i.DST_ALPHA,[Wc]:i.ONE_MINUS_SRC_COLOR,[Ur]:i.ONE_MINUS_SRC_ALPHA,[Zc]:i.ONE_MINUS_DST_COLOR,[qc]:i.ONE_MINUS_DST_ALPHA,[Jc]:i.CONSTANT_COLOR,[Kc]:i.ONE_MINUS_CONSTANT_COLOR,[jc]:i.CONSTANT_ALPHA,[Qc]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(O,yt,ft,_t,lt,et,Tt,zt,Qt,te){if(O===Pn){M===!0&&(At(i.BLEND),M=!1);return}if(M===!1&&(dt(i.BLEND),M=!0),O!==Fc){if(O!==y||te!==S){if((_!==Xn||b!==Xn)&&(i.blendEquation(i.FUNC_ADD),_=Xn,b=Xn),te)switch(O){case ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}I=null,A=null,D=null,C=null,P.set(0,0,0),L=0,y=O,S=te}return}lt=lt||yt,et=et||ft,Tt=Tt||_t,(yt!==_||lt!==b)&&(i.blendEquationSeparate(Yt[yt],Yt[lt]),_=yt,b=lt),(ft!==I||_t!==A||et!==D||Tt!==C)&&(i.blendFuncSeparate(U[ft],U[_t],U[et],U[Tt]),I=ft,A=_t,D=et,C=Tt),(zt.equals(P)===!1||Qt!==L)&&(i.blendColor(zt.r,zt.g,zt.b,Qt),P.copy(zt),L=Qt),y=O,S=!1}function it(O,yt){O.side===pn?At(i.CULL_FACE):dt(i.CULL_FACE);let ft=O.side===Te;yt&&(ft=!ft),st(ft),O.blending===ui&&O.transparent===!1?ht(Pn):ht(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let _t=O.stencilWrite;o.setTest(_t),_t&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),mt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(O){E!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),E=O)}function j(O){O!==Dc?(dt(i.CULL_FACE),O!==N&&(O===el?i.cullFace(i.BACK):O===Uc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),N=O}function bt(O){O!==z&&(X&&i.lineWidth(O),z=O)}function mt(O,yt,ft){O?(dt(i.POLYGON_OFFSET_FILL),(q!==yt||Z!==ft)&&(i.polygonOffset(yt,ft),q=yt,Z=ft)):At(i.POLYGON_OFFSET_FILL)}function St(O){O?dt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Ht(O){O===void 0&&(O=i.TEXTURE0+Y-1),at!==O&&(i.activeTexture(O),at=O)}function d(O,yt,ft){ft===void 0&&(at===null?ft=i.TEXTURE0+Y-1:ft=at);let _t=ct[ft];_t===void 0&&(_t={type:void 0,texture:void 0},ct[ft]=_t),(_t.type!==O||_t.texture!==yt)&&(at!==ft&&(i.activeTexture(ft),at=ft),i.bindTexture(O,yt||nt[O]),_t.type=O,_t.texture=yt)}function h(){let O=ct[at];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function c(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function v(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function T(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function F(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function R(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(O){Ft.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ft.copy(O))}function Mt(O){Xt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Xt.copy(O))}function pt(O,yt){let ft=p.get(yt);ft===void 0&&(ft=new WeakMap,p.set(yt,ft));let _t=ft.get(O);_t===void 0&&(_t=i.getUniformBlockIndex(yt,O.name),ft.set(O,_t))}function ot(O,yt){let _t=p.get(yt).get(O);f.get(yt)!==_t&&(i.uniformBlockBinding(yt,_t,O.__bindingPointIndex),f.set(yt,_t))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),g={},at=null,ct={},l={},m=new WeakMap,u=[],x=null,M=!1,y=null,_=null,I=null,A=null,b=null,D=null,C=null,P=new Wt(0,0,0),L=0,S=!1,E=null,N=null,z=null,q=null,Z=null,Ft.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:At,bindFramebuffer:Dt,drawBuffers:Pt,useProgram:qt,setBlending:ht,setMaterial:it,setFlipSided:st,setCullFace:j,setLineWidth:bt,setPolygonOffset:mt,setScissorTest:St,activeTexture:Ht,bindTexture:d,unbindTexture:h,compressedTexImage2D:c,compressedTexImage3D:v,texImage2D:Q,texImage3D:$,updateUBOMapping:pt,uniformBlockBinding:ot,texStorage2D:H,texStorage3D:tt,texSubImage2D:T,texSubImage3D:F,compressedTexSubImage2D:R,compressedTexSubImage3D:W,scissor:ut,viewport:Mt,reset:Rt}}function J0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new gt,g=new WeakMap,l,m=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(h,c){return u?new OffscreenCanvas(h,c):Rs("canvas")}function M(h,c,v){let T=1,F=d(h);if((F.width>v||F.height>v)&&(T=v/Math.max(F.width,F.height)),T<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){let R=Math.floor(T*F.width),W=Math.floor(T*F.height);l===void 0&&(l=x(R,W));let H=c?x(R,W):l;return H.width=R,H.height=W,H.getContext("2d").drawImage(h,0,0,R,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+R+"x"+W+")."),H}else return"data"in h&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),h;return h}function y(h){return h.generateMipmaps}function _(h){i.generateMipmap(h)}function I(h){return h.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?i.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(h,c,v,T,F=!1){if(h!==null){if(i[h]!==void 0)return i[h];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let R=c;if(c===i.RED&&(v===i.FLOAT&&(R=i.R32F),v===i.HALF_FLOAT&&(R=i.R16F),v===i.UNSIGNED_BYTE&&(R=i.R8)),c===i.RED_INTEGER&&(v===i.UNSIGNED_BYTE&&(R=i.R8UI),v===i.UNSIGNED_SHORT&&(R=i.R16UI),v===i.UNSIGNED_INT&&(R=i.R32UI),v===i.BYTE&&(R=i.R8I),v===i.SHORT&&(R=i.R16I),v===i.INT&&(R=i.R32I)),c===i.RG&&(v===i.FLOAT&&(R=i.RG32F),v===i.HALF_FLOAT&&(R=i.RG16F),v===i.UNSIGNED_BYTE&&(R=i.RG8)),c===i.RG_INTEGER&&(v===i.UNSIGNED_BYTE&&(R=i.RG8UI),v===i.UNSIGNED_SHORT&&(R=i.RG16UI),v===i.UNSIGNED_INT&&(R=i.RG32UI),v===i.BYTE&&(R=i.RG8I),v===i.SHORT&&(R=i.RG16I),v===i.INT&&(R=i.RG32I)),c===i.RGB_INTEGER&&(v===i.UNSIGNED_BYTE&&(R=i.RGB8UI),v===i.UNSIGNED_SHORT&&(R=i.RGB16UI),v===i.UNSIGNED_INT&&(R=i.RGB32UI),v===i.BYTE&&(R=i.RGB8I),v===i.SHORT&&(R=i.RGB16I),v===i.INT&&(R=i.RGB32I)),c===i.RGBA_INTEGER&&(v===i.UNSIGNED_BYTE&&(R=i.RGBA8UI),v===i.UNSIGNED_SHORT&&(R=i.RGBA16UI),v===i.UNSIGNED_INT&&(R=i.RGBA32UI),v===i.BYTE&&(R=i.RGBA8I),v===i.SHORT&&(R=i.RGBA16I),v===i.INT&&(R=i.RGBA32I)),c===i.RGB&&(v===i.UNSIGNED_INT_5_9_9_9_REV&&(R=i.RGB9_E5),v===i.UNSIGNED_INT_10F_11F_11F_REV&&(R=i.R11F_G11F_B10F)),c===i.RGBA){let W=F?ws:ee.getTransfer(T);v===i.FLOAT&&(R=i.RGBA32F),v===i.HALF_FLOAT&&(R=i.RGBA16F),v===i.UNSIGNED_BYTE&&(R=W===ie?i.SRGB8_ALPHA8:i.RGBA8),v===i.UNSIGNED_SHORT_4_4_4_4&&(R=i.RGBA4),v===i.UNSIGNED_SHORT_5_5_5_1&&(R=i.RGB5_A1)}return(R===i.R16F||R===i.R32F||R===i.RG16F||R===i.RG32F||R===i.RGBA16F||R===i.RGBA32F)&&t.get("EXT_color_buffer_float"),R}function b(h,c){let v;return h?c===null||c===Qn||c===rs?v=i.DEPTH24_STENCIL8:c===mn?v=i.DEPTH32F_STENCIL8:c===is&&(v=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===Qn||c===rs?v=i.DEPTH_COMPONENT24:c===mn?v=i.DEPTH_COMPONENT32F:c===is&&(v=i.DEPTH_COMPONENT16),v}function D(h,c){return y(h)===!0||h.isFramebufferTexture&&h.minFilter!==be&&h.minFilter!==Ye?Math.log2(Math.max(c.width,c.height))+1:h.mipmaps!==void 0&&h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?c.mipmaps.length:1}function C(h){let c=h.target;c.removeEventListener("dispose",C),L(c),c.isVideoTexture&&g.delete(c)}function P(h){let c=h.target;c.removeEventListener("dispose",P),E(c)}function L(h){let c=n.get(h);if(c.__webglInit===void 0)return;let v=h.source,T=m.get(v);if(T){let F=T[c.__cacheKey];F.usedTimes--,F.usedTimes===0&&S(h),Object.keys(T).length===0&&m.delete(v)}n.remove(h)}function S(h){let c=n.get(h);i.deleteTexture(c.__webglTexture);let v=h.source,T=m.get(v);delete T[c.__cacheKey],a.memory.textures--}function E(h){let c=n.get(h);if(h.depthTexture&&(h.depthTexture.dispose(),n.remove(h.depthTexture)),h.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(c.__webglFramebuffer[T]))for(let F=0;F<c.__webglFramebuffer[T].length;F++)i.deleteFramebuffer(c.__webglFramebuffer[T][F]);else i.deleteFramebuffer(c.__webglFramebuffer[T]);c.__webglDepthbuffer&&i.deleteRenderbuffer(c.__webglDepthbuffer[T])}else{if(Array.isArray(c.__webglFramebuffer))for(let T=0;T<c.__webglFramebuffer.length;T++)i.deleteFramebuffer(c.__webglFramebuffer[T]);else i.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&i.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&i.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let T=0;T<c.__webglColorRenderbuffer.length;T++)c.__webglColorRenderbuffer[T]&&i.deleteRenderbuffer(c.__webglColorRenderbuffer[T]);c.__webglDepthRenderbuffer&&i.deleteRenderbuffer(c.__webglDepthRenderbuffer)}let v=h.textures;for(let T=0,F=v.length;T<F;T++){let R=n.get(v[T]);R.__webglTexture&&(i.deleteTexture(R.__webglTexture),a.memory.textures--),n.remove(v[T])}n.remove(h)}let N=0;function z(){N=0}function q(){let h=N;return h>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+h+" texture units while this GPU supports only "+s.maxTextures),N+=1,h}function Z(h){let c=[];return c.push(h.wrapS),c.push(h.wrapT),c.push(h.wrapR||0),c.push(h.magFilter),c.push(h.minFilter),c.push(h.anisotropy),c.push(h.internalFormat),c.push(h.format),c.push(h.type),c.push(h.generateMipmaps),c.push(h.premultiplyAlpha),c.push(h.flipY),c.push(h.unpackAlignment),c.push(h.colorSpace),c.join()}function Y(h,c){let v=n.get(h);if(h.isVideoTexture&&St(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&v.__version!==h.version){let T=h.image;if(T===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(v,h,c);return}}else h.isExternalTexture&&(v.__webglTexture=h.sourceTexture?h.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,v.__webglTexture,i.TEXTURE0+c)}function X(h,c){let v=n.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&v.__version!==h.version){nt(v,h,c);return}e.bindTexture(i.TEXTURE_2D_ARRAY,v.__webglTexture,i.TEXTURE0+c)}function rt(h,c){let v=n.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&v.__version!==h.version){nt(v,h,c);return}e.bindTexture(i.TEXTURE_3D,v.__webglTexture,i.TEXTURE0+c)}function k(h,c){let v=n.get(h);if(h.version>0&&v.__version!==h.version){dt(v,h,c);return}e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+c)}let at={[Nr]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},ct={[be]:i.NEAREST,[ch]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},xt={[fh]:i.NEVER,[yh]:i.ALWAYS,[ph]:i.LESS,[_l]:i.LEQUAL,[mh]:i.EQUAL,[xh]:i.GEQUAL,[gh]:i.GREATER,[_h]:i.NOTEQUAL};function It(h,c){if(c.type===mn&&t.has("OES_texture_float_linear")===!1&&(c.magFilter===Ye||c.magFilter===ya||c.magFilter===Qs||c.magFilter===jn||c.minFilter===Ye||c.minFilter===ya||c.minFilter===Qs||c.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(h,i.TEXTURE_WRAP_S,at[c.wrapS]),i.texParameteri(h,i.TEXTURE_WRAP_T,at[c.wrapT]),(h===i.TEXTURE_3D||h===i.TEXTURE_2D_ARRAY)&&i.texParameteri(h,i.TEXTURE_WRAP_R,at[c.wrapR]),i.texParameteri(h,i.TEXTURE_MAG_FILTER,ct[c.magFilter]),i.texParameteri(h,i.TEXTURE_MIN_FILTER,ct[c.minFilter]),c.compareFunction&&(i.texParameteri(h,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(h,i.TEXTURE_COMPARE_FUNC,xt[c.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===be||c.minFilter!==Qs&&c.minFilter!==jn||c.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||n.get(c).__currentAnisotropy){let v=t.get("EXT_texture_filter_anisotropic");i.texParameterf(h,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,s.getMaxAnisotropy())),n.get(c).__currentAnisotropy=c.anisotropy}}}function Ft(h,c){let v=!1;h.__webglInit===void 0&&(h.__webglInit=!0,c.addEventListener("dispose",C));let T=c.source,F=m.get(T);F===void 0&&(F={},m.set(T,F));let R=Z(c);if(R!==h.__cacheKey){F[R]===void 0&&(F[R]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,v=!0),F[R].usedTimes++;let W=F[h.__cacheKey];W!==void 0&&(F[h.__cacheKey].usedTimes--,W.usedTimes===0&&S(c)),h.__cacheKey=R,h.__webglTexture=F[R].texture}return v}function Xt(h,c,v){return Math.floor(Math.floor(h/v)/c)}function Kt(h,c,v,T){let R=h.updateRanges;if(R.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,c.width,c.height,v,T,c.data);else{R.sort(($,ut)=>$.start-ut.start);let W=0;for(let $=1;$<R.length;$++){let ut=R[W],Mt=R[$],pt=ut.start+ut.count,ot=Xt(Mt.start,c.width,4),Rt=Xt(ut.start,c.width,4);Mt.start<=pt+1&&ot===Rt&&Xt(Mt.start+Mt.count-1,c.width,4)===ot?ut.count=Math.max(ut.count,Mt.start+Mt.count-ut.start):(++W,R[W]=Mt)}R.length=W+1;let H=i.getParameter(i.UNPACK_ROW_LENGTH),tt=i.getParameter(i.UNPACK_SKIP_PIXELS),Q=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,c.width);for(let $=0,ut=R.length;$<ut;$++){let Mt=R[$],pt=Math.floor(Mt.start/4),ot=Math.ceil(Mt.count/4),Rt=pt%c.width,O=Math.floor(pt/c.width),yt=ot,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Rt,O,yt,ft,v,T,c.data)}h.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,H),i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function nt(h,c,v){let T=i.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(T=i.TEXTURE_2D_ARRAY),c.isData3DTexture&&(T=i.TEXTURE_3D);let F=Ft(h,c),R=c.source;e.bindTexture(T,h.__webglTexture,i.TEXTURE0+v);let W=n.get(R);if(R.version!==W.__version||F===!0){e.activeTexture(i.TEXTURE0+v);let H=ee.getPrimaries(ee.workingColorSpace),tt=c.colorSpace===Dn?null:ee.getPrimaries(c.colorSpace),Q=c.colorSpace===Dn||H===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,c.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,c.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let $=M(c.image,!1,s.maxTextureSize);$=Ht(c,$);let ut=r.convert(c.format,c.colorSpace),Mt=r.convert(c.type),pt=A(c.internalFormat,ut,Mt,c.colorSpace,c.isVideoTexture);It(T,c);let ot,Rt=c.mipmaps,O=c.isVideoTexture!==!0,yt=W.__version===void 0||F===!0,ft=R.dataReady,_t=D(c,$);if(c.isDepthTexture)pt=b(c.format===as,c.type),yt&&(O?e.texStorage2D(i.TEXTURE_2D,1,pt,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,pt,$.width,$.height,0,ut,Mt,null));else if(c.isDataTexture)if(Rt.length>0){O&&yt&&e.texStorage2D(i.TEXTURE_2D,_t,pt,Rt[0].width,Rt[0].height);for(let lt=0,et=Rt.length;lt<et;lt++)ot=Rt[lt],O?ft&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ot.width,ot.height,ut,Mt,ot.data):e.texImage2D(i.TEXTURE_2D,lt,pt,ot.width,ot.height,0,ut,Mt,ot.data);c.generateMipmaps=!1}else O?(yt&&e.texStorage2D(i.TEXTURE_2D,_t,pt,$.width,$.height),ft&&Kt(c,$,ut,Mt)):e.texImage2D(i.TEXTURE_2D,0,pt,$.width,$.height,0,ut,Mt,$.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){O&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,pt,Rt[0].width,Rt[0].height,$.depth);for(let lt=0,et=Rt.length;lt<et;lt++)if(ot=Rt[lt],c.format!==Ue)if(ut!==null)if(O){if(ft)if(c.layerUpdates.size>0){let Tt=El(ot.width,ot.height,c.format,c.type);for(let zt of c.layerUpdates){let Qt=ot.data.subarray(zt*Tt/ot.data.BYTES_PER_ELEMENT,(zt+1)*Tt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,zt,ot.width,ot.height,1,ut,Qt)}c.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,ot.width,ot.height,$.depth,ut,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,pt,ot.width,ot.height,$.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,ot.width,ot.height,$.depth,ut,Mt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,pt,ot.width,ot.height,$.depth,0,ut,Mt,ot.data)}else{O&&yt&&e.texStorage2D(i.TEXTURE_2D,_t,pt,Rt[0].width,Rt[0].height);for(let lt=0,et=Rt.length;lt<et;lt++)ot=Rt[lt],c.format!==Ue?ut!==null?O?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,ot.width,ot.height,ut,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,pt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ft&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ot.width,ot.height,ut,Mt,ot.data):e.texImage2D(i.TEXTURE_2D,lt,pt,ot.width,ot.height,0,ut,Mt,ot.data)}else if(c.isDataArrayTexture)if(O){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,pt,$.width,$.height,$.depth),ft)if(c.layerUpdates.size>0){let lt=El($.width,$.height,c.format,c.type);for(let et of c.layerUpdates){let Tt=$.data.subarray(et*lt/$.data.BYTES_PER_ELEMENT,(et+1)*lt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,$.width,$.height,1,ut,Mt,Tt)}c.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ut,Mt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,$.width,$.height,$.depth,0,ut,Mt,$.data);else if(c.isData3DTexture)O?(yt&&e.texStorage3D(i.TEXTURE_3D,_t,pt,$.width,$.height,$.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ut,Mt,$.data)):e.texImage3D(i.TEXTURE_3D,0,pt,$.width,$.height,$.depth,0,ut,Mt,$.data);else if(c.isFramebufferTexture){if(yt)if(O)e.texStorage2D(i.TEXTURE_2D,_t,pt,$.width,$.height);else{let lt=$.width,et=$.height;for(let Tt=0;Tt<_t;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,pt,lt,et,0,ut,Mt,null),lt>>=1,et>>=1}}else if(Rt.length>0){if(O&&yt){let lt=d(Rt[0]);e.texStorage2D(i.TEXTURE_2D,_t,pt,lt.width,lt.height)}for(let lt=0,et=Rt.length;lt<et;lt++)ot=Rt[lt],O?ft&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ut,Mt,ot):e.texImage2D(i.TEXTURE_2D,lt,pt,ut,Mt,ot);c.generateMipmaps=!1}else if(O){if(yt){let lt=d($);e.texStorage2D(i.TEXTURE_2D,_t,pt,lt.width,lt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Mt,$)}else e.texImage2D(i.TEXTURE_2D,0,pt,ut,Mt,$);y(c)&&_(T),W.__version=R.version,c.onUpdate&&c.onUpdate(c)}h.__version=c.version}function dt(h,c,v){if(c.image.length!==6)return;let T=Ft(h,c),F=c.source;e.bindTexture(i.TEXTURE_CUBE_MAP,h.__webglTexture,i.TEXTURE0+v);let R=n.get(F);if(F.version!==R.__version||T===!0){e.activeTexture(i.TEXTURE0+v);let W=ee.getPrimaries(ee.workingColorSpace),H=c.colorSpace===Dn?null:ee.getPrimaries(c.colorSpace),tt=c.colorSpace===Dn||W===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,c.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,c.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Q=c.isCompressedTexture||c.image[0].isCompressedTexture,$=c.image[0]&&c.image[0].isDataTexture,ut=[];for(let et=0;et<6;et++)!Q&&!$?ut[et]=M(c.image[et],!0,s.maxCubemapSize):ut[et]=$?c.image[et].image:c.image[et],ut[et]=Ht(c,ut[et]);let Mt=ut[0],pt=r.convert(c.format,c.colorSpace),ot=r.convert(c.type),Rt=A(c.internalFormat,pt,ot,c.colorSpace),O=c.isVideoTexture!==!0,yt=R.__version===void 0||T===!0,ft=F.dataReady,_t=D(c,Mt);It(i.TEXTURE_CUBE_MAP,c);let lt;if(Q){O&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Rt,Mt.width,Mt.height);for(let et=0;et<6;et++){lt=ut[et].mipmaps;for(let Tt=0;Tt<lt.length;Tt++){let zt=lt[Tt];c.format!==Ue?pt!==null?O?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,0,0,zt.width,zt.height,pt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,Rt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,0,0,zt.width,zt.height,pt,ot,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,Rt,zt.width,zt.height,0,pt,ot,zt.data)}}}else{if(lt=c.mipmaps,O&&yt){lt.length>0&&_t++;let et=d(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Rt,et.width,et.height)}for(let et=0;et<6;et++)if($){O?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ut[et].width,ut[et].height,pt,ot,ut[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Rt,ut[et].width,ut[et].height,0,pt,ot,ut[et].data);for(let Tt=0;Tt<lt.length;Tt++){let Qt=lt[Tt].image[et].image;O?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,0,0,Qt.width,Qt.height,pt,ot,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,Rt,Qt.width,Qt.height,0,pt,ot,Qt.data)}}else{O?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,pt,ot,ut[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Rt,pt,ot,ut[et]);for(let Tt=0;Tt<lt.length;Tt++){let zt=lt[Tt];O?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,0,0,pt,ot,zt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,Rt,pt,ot,zt.image[et])}}}y(c)&&_(i.TEXTURE_CUBE_MAP),R.__version=F.version,c.onUpdate&&c.onUpdate(c)}h.__version=c.version}function At(h,c,v,T,F,R){let W=r.convert(v.format,v.colorSpace),H=r.convert(v.type),tt=A(v.internalFormat,W,H,v.colorSpace),Q=n.get(c),$=n.get(v);if($.__renderTarget=c,!Q.__hasExternalTextures){let ut=Math.max(1,c.width>>R),Mt=Math.max(1,c.height>>R);F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?e.texImage3D(F,R,tt,ut,Mt,c.depth,0,W,H,null):e.texImage2D(F,R,tt,ut,Mt,0,W,H,null)}e.bindFramebuffer(i.FRAMEBUFFER,h),mt(c)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,T,F,$.__webglTexture,0,bt(c)):(F===i.TEXTURE_2D||F>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,T,F,$.__webglTexture,R),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(h,c,v){if(i.bindRenderbuffer(i.RENDERBUFFER,h),c.depthBuffer){let T=c.depthTexture,F=T&&T.isDepthTexture?T.type:null,R=b(c.stencilBuffer,F),W=c.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=bt(c);mt(c)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,R,c.width,c.height):v?i.renderbufferStorageMultisample(i.RENDERBUFFER,H,R,c.width,c.height):i.renderbufferStorage(i.RENDERBUFFER,R,c.width,c.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,h)}else{let T=c.textures;for(let F=0;F<T.length;F++){let R=T[F],W=r.convert(R.format,R.colorSpace),H=r.convert(R.type),tt=A(R.internalFormat,W,H,R.colorSpace),Q=bt(c);v&&mt(c)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,tt,c.width,c.height):mt(c)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,tt,c.width,c.height):i.renderbufferStorage(i.RENDERBUFFER,tt,c.width,c.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(h,c){if(c&&c.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,h),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let T=n.get(c.depthTexture);T.__renderTarget=c,(!T.__webglTexture||c.depthTexture.image.width!==c.width||c.depthTexture.image.height!==c.height)&&(c.depthTexture.image.width=c.width,c.depthTexture.image.height=c.height,c.depthTexture.needsUpdate=!0),Y(c.depthTexture,0);let F=T.__webglTexture,R=bt(c);if(c.depthTexture.format===Gi)mt(c)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0);else if(c.depthTexture.format===as)mt(c)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0);else throw new Error("Unknown depthTexture format")}function qt(h){let c=n.get(h),v=h.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==h.depthTexture){let T=h.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),T){let F=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,T.removeEventListener("dispose",F)};T.addEventListener("dispose",F),c.__depthDisposeCallback=F}c.__boundDepthTexture=T}if(h.depthTexture&&!c.__autoAllocateDepthBuffer){if(v)throw new Error("target.depthTexture not supported in Cube render targets");let T=h.texture.mipmaps;T&&T.length>0?Pt(c.__webglFramebuffer[0],h):Pt(c.__webglFramebuffer,h)}else if(v){c.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(e.bindFramebuffer(i.FRAMEBUFFER,c.__webglFramebuffer[T]),c.__webglDepthbuffer[T]===void 0)c.__webglDepthbuffer[T]=i.createRenderbuffer(),Dt(c.__webglDepthbuffer[T],h,!1);else{let F=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=c.__webglDepthbuffer[T];i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,R)}}else{let T=h.texture.mipmaps;if(T&&T.length>0?e.bindFramebuffer(i.FRAMEBUFFER,c.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=i.createRenderbuffer(),Dt(c.__webglDepthbuffer,h,!1);else{let F=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=c.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,R)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(h,c,v){let T=n.get(h);c!==void 0&&At(T.__webglFramebuffer,h,h.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),v!==void 0&&qt(h)}function U(h){let c=h.texture,v=n.get(h),T=n.get(c);h.addEventListener("dispose",P);let F=h.textures,R=h.isWebGLCubeRenderTarget===!0,W=F.length>1;if(W||(T.__webglTexture===void 0&&(T.__webglTexture=i.createTexture()),T.__version=c.version,a.memory.textures++),R){v.__webglFramebuffer=[];for(let H=0;H<6;H++)if(c.mipmaps&&c.mipmaps.length>0){v.__webglFramebuffer[H]=[];for(let tt=0;tt<c.mipmaps.length;tt++)v.__webglFramebuffer[H][tt]=i.createFramebuffer()}else v.__webglFramebuffer[H]=i.createFramebuffer()}else{if(c.mipmaps&&c.mipmaps.length>0){v.__webglFramebuffer=[];for(let H=0;H<c.mipmaps.length;H++)v.__webglFramebuffer[H]=i.createFramebuffer()}else v.__webglFramebuffer=i.createFramebuffer();if(W)for(let H=0,tt=F.length;H<tt;H++){let Q=n.get(F[H]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),a.memory.textures++)}if(h.samples>0&&mt(h)===!1){v.__webglMultisampledFramebuffer=i.createFramebuffer(),v.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let H=0;H<F.length;H++){let tt=F[H];v.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,v.__webglColorRenderbuffer[H]);let Q=r.convert(tt.format,tt.colorSpace),$=r.convert(tt.type),ut=A(tt.internalFormat,Q,$,tt.colorSpace,h.isXRRenderTarget===!0),Mt=bt(h);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,ut,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,v.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),h.depthBuffer&&(v.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(v.__webglDepthRenderbuffer,h,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(R){e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture),It(i.TEXTURE_CUBE_MAP,c);for(let H=0;H<6;H++)if(c.mipmaps&&c.mipmaps.length>0)for(let tt=0;tt<c.mipmaps.length;tt++)At(v.__webglFramebuffer[H][tt],h,c,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,tt);else At(v.__webglFramebuffer[H],h,c,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);y(c)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(W){for(let H=0,tt=F.length;H<tt;H++){let Q=F[H],$=n.get(Q),ut=i.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(ut=h.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,$.__webglTexture),It(ut,Q),At(v.__webglFramebuffer,h,Q,i.COLOR_ATTACHMENT0+H,ut,0),y(Q)&&_(ut)}e.unbindTexture()}else{let H=i.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(H=h.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,T.__webglTexture),It(H,c),c.mipmaps&&c.mipmaps.length>0)for(let tt=0;tt<c.mipmaps.length;tt++)At(v.__webglFramebuffer[tt],h,c,i.COLOR_ATTACHMENT0,H,tt);else At(v.__webglFramebuffer,h,c,i.COLOR_ATTACHMENT0,H,0);y(c)&&_(H),e.unbindTexture()}h.depthBuffer&&qt(h)}function ht(h){let c=h.textures;for(let v=0,T=c.length;v<T;v++){let F=c[v];if(y(F)){let R=I(h),W=n.get(F).__webglTexture;e.bindTexture(R,W),_(R),e.unbindTexture()}}}let it=[],st=[];function j(h){if(h.samples>0){if(mt(h)===!1){let c=h.textures,v=h.width,T=h.height,F=i.COLOR_BUFFER_BIT,R=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=n.get(h),H=c.length>1;if(H)for(let Q=0;Q<c.length;Q++)e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer);let tt=h.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let Q=0;Q<c.length;Q++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(F|=i.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(F|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let $=n.get(c[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,v,T,0,0,v,T,F,i.NEAREST),f===!0&&(it.length=0,st.length=0,it.push(i.COLOR_ATTACHMENT0+Q),h.depthBuffer&&h.resolveDepthBuffer===!1&&(it.push(R),st.push(R),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let Q=0;Q<c.length;Q++){e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let $=n.get(c[Q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.resolveDepthBuffer===!1&&f){let c=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[c])}}}function bt(h){return Math.min(s.maxSamples,h.samples)}function mt(h){let c=n.get(h);return h.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function St(h){let c=a.render.frame;g.get(h)!==c&&(g.set(h,c),h.update())}function Ht(h,c){let v=h.colorSpace,T=h.format,F=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||v!==fi&&v!==Dn&&(ee.getTransfer(v)===ie?(T!==Ue||F!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",v)),c}function d(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(p.width=h.naturalWidth||h.width,p.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(p.width=h.displayWidth,p.height=h.displayHeight):(p.width=h.width,p.height=h.height),p}this.allocateTextureUnit=q,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=rt,this.setTextureCube=k,this.rebindTextures=Yt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=mt}function K0(i,t){function e(n,s=Dn){let r,a=ee.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ll)return i.BYTE;if(n===cl)return i.SHORT;if(n===is)return i.UNSIGNED_SHORT;if(n===va)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===dl)return i.ALPHA;if(n===fl)return i.RGB;if(n===Ue)return i.RGBA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===ml)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===tr||n===er||n===nr||n===ir)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Aa||n===Ra||n===Ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===ka||n===za||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===$a)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Ka||n===ja||n===Qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var j0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q0=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Os(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:j0,fragmentShader:Q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends An{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",f=1,p=null,g=null,l=null,m=null,u=null,x=null,M=typeof XRWebGLBinding<"u",y=new Ol,_={},I=e.getContextAttributes(),A=null,b=null,D=[],C=[],P=new gt,L=null,S=new Se;S.viewport=new fe;let E=new Se;E.viewport=new fe;let N=[S,E],z=new ca,q=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let dt=D[nt];return dt===void 0&&(dt=new Yi,D[nt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(nt){let dt=D[nt];return dt===void 0&&(dt=new Yi,D[nt]=dt),dt.getGripSpace()},this.getHand=function(nt){let dt=D[nt];return dt===void 0&&(dt=new Yi,D[nt]=dt),dt.getHandSpace()};function Y(nt){let dt=C.indexOf(nt.inputSource);if(dt===-1)return;let At=D[dt];At!==void 0&&(At.update(nt.inputSource,nt.frame,p||a),At.dispatchEvent({type:nt.type,data:nt.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",rt);for(let nt=0;nt<D.length;nt++){let dt=C[nt];dt!==null&&(C[nt]=null,D[nt].disconnect(dt))}q=null,Z=null,y.reset();for(let nt in _)delete _[nt];t.setRenderTarget(A),u=null,m=null,l=null,s=null,b=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||a},this.setReferenceSpace=function(nt){p=nt},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return l===null&&M&&(l=new XRWebGLBinding(s,e)),l},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",rt),I.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(P),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Dt=null,Pt=null;I.depth&&(Pt=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=I.stencil?as:Gi,Dt=I.stencil?rs:Qn);let qt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};l=this.getBinding(),m=l.createProjectionLayer(qt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),b=new un(m.textureWidth,m.textureHeight,{format:Ue,type:ln,depthTexture:new Fs(m.textureWidth,m.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let At={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new un(u.framebufferWidth,u.framebufferHeight,{format:Ue,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(f),p=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function rt(nt){for(let dt=0;dt<nt.removed.length;dt++){let At=nt.removed[dt],Dt=C.indexOf(At);Dt>=0&&(C[Dt]=null,D[Dt].disconnect(At))}for(let dt=0;dt<nt.added.length;dt++){let At=nt.added[dt],Dt=C.indexOf(At);if(Dt===-1){for(let qt=0;qt<D.length;qt++)if(qt>=C.length){C.push(At),Dt=qt;break}else if(C[qt]===null){C[qt]=At,Dt=qt;break}if(Dt===-1)break}let Pt=D[Dt];Pt&&Pt.connect(At)}}let k=new B,at=new B;function ct(nt,dt,At){k.setFromMatrixPosition(dt.matrixWorld),at.setFromMatrixPosition(At.matrixWorld);let Dt=k.distanceTo(at),Pt=dt.projectionMatrix.elements,qt=At.projectionMatrix.elements,Yt=Pt[14]/(Pt[10]-1),U=Pt[14]/(Pt[10]+1),ht=(Pt[9]+1)/Pt[5],it=(Pt[9]-1)/Pt[5],st=(Pt[8]-1)/Pt[0],j=(qt[8]+1)/qt[0],bt=Yt*st,mt=Yt*j,St=Dt/(-st+j),Ht=St*-st;if(dt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ht),nt.translateZ(St),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Pt[10]===-1)nt.projectionMatrix.copy(dt.projectionMatrix),nt.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let d=Yt+St,h=U+St,c=bt-Ht,v=mt+(Dt-Ht),T=ht*U/h*d,F=it*U/h*d;nt.projectionMatrix.makePerspective(c,v,T,F,d,h),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function xt(nt,dt){dt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(dt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let dt=nt.near,At=nt.far;y.texture!==null&&(y.depthNear>0&&(dt=y.depthNear),y.depthFar>0&&(At=y.depthFar)),z.near=E.near=S.near=dt,z.far=E.far=S.far=At,(q!==z.near||Z!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,Z=z.far),z.layers.mask=nt.layers.mask|6,S.layers.mask=z.layers.mask&3,E.layers.mask=z.layers.mask&5;let Dt=nt.parent,Pt=z.cameras;xt(z,Dt);for(let qt=0;qt<Pt.length;qt++)xt(Pt[qt],Dt);Pt.length===2?ct(z,S,E):z.projectionMatrix.copy(S.projectionMatrix),It(nt,z,Dt)};function It(nt,dt,At){At===null?nt.matrix.copy(dt.matrixWorld):(nt.matrix.copy(At.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(dt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(dt.projectionMatrix),nt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Br*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(m===null&&u===null))return f},this.setFoveation=function(nt){f=nt,m!==null&&(m.fixedFoveation=nt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=nt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)},this.getCameraTexture=function(nt){return _[nt]};let Ft=null;function Xt(nt,dt){if(g=dt.getViewerPose(p||a),x=dt,g!==null){let At=g.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let Dt=!1;At.length!==z.cameras.length&&(z.cameras.length=0,Dt=!0);for(let U=0;U<At.length;U++){let ht=At[U],it=null;if(u!==null)it=u.getViewport(ht);else{let j=l.getViewSubImage(m,ht);it=j.viewport,U===0&&(t.setRenderTargetTextures(b,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(b))}let st=N[U];st===void 0&&(st=new Se,st.layers.enable(U),st.viewport=new fe,N[U]=st),st.matrix.fromArray(ht.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ht.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(it.x,it.y,it.width,it.height),U===0&&(z.matrix.copy(st.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Dt===!0&&z.cameras.push(st)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){l=n.getBinding();let U=l.getDepthInformation(At[0]);U&&U.isValid&&U.texture&&y.init(U,s.renderState)}if(Pt&&Pt.includes("camera-access")&&M){t.state.unbindTexture(),l=n.getBinding();for(let U=0;U<At.length;U++){let ht=At[U].camera;if(ht){let it=_[ht];it||(it=new Os,_[ht]=it);let st=l.getCameraImage(ht);it.sourceTexture=st}}}}for(let At=0;At<D.length;At++){let Dt=C[At],Pt=D[At];Dt!==null&&Pt!==void 0&&Pt.update(Dt,dt,p||a)}Ft&&Ft(nt,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),x=null}let Kt=new jh;Kt.setAnimationLoop(Xt),this.setAnimationLoop=function(nt){Ft=nt},this.dispose=function(){}}},Mi=new dn,tg=new me;function eg(i,t){function e(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function n(y,_){_.color.getRGB(y.fogColor.value,vl(i)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function s(y,_,I,A,b){_.isMeshBasicMaterial||_.isMeshLambertMaterial?r(y,_):_.isMeshToonMaterial?(r(y,_),l(y,_)):_.isMeshPhongMaterial?(r(y,_),g(y,_)):_.isMeshStandardMaterial?(r(y,_),m(y,_),_.isMeshPhysicalMaterial&&u(y,_,b)):_.isMeshMatcapMaterial?(r(y,_),x(y,_)):_.isMeshDepthMaterial?r(y,_):_.isMeshDistanceMaterial?(r(y,_),M(y,_)):_.isMeshNormalMaterial?r(y,_):_.isLineBasicMaterial?(a(y,_),_.isLineDashedMaterial&&o(y,_)):_.isPointsMaterial?f(y,_,I,A):_.isSpriteMaterial?p(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,e(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,e(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Te&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,e(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Te&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,e(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,e(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);let I=t.get(_),A=I.envMap,b=I.envMapRotation;A&&(y.envMap.value=A,Mi.copy(b),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),y.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(Mi)),y.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,y.aoMapTransform))}function a(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,e(_.map,y.mapTransform))}function o(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function f(y,_,I,A){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*I,y.scale.value=A*.5,_.map&&(y.map.value=_.map,e(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function p(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,e(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function g(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function l(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function m(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function u(y,_,I){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Te&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=I.texture,y.transmissionSamplerSize.value.set(I.width,I.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,_){_.matcap&&(y.matcap.value=_.matcap)}function M(y,_){let I=t.get(_).light;y.referencePosition.value.setFromMatrixPosition(I.matrixWorld),y.nearDistance.value=I.shadow.camera.near,y.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ng(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(I,A){let b=A.program;n.uniformBlockBinding(I,b)}function p(I,A){let b=s[I.id];b===void 0&&(x(I),b=g(I),s[I.id]=b,I.addEventListener("dispose",y));let D=A.program;n.updateUBOMapping(I,D);let C=t.render.frame;r[I.id]!==C&&(m(I),r[I.id]=C)}function g(I){let A=l();I.__bindingPointIndex=A;let b=i.createBuffer(),D=I.__size,C=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,D,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,b),b}function l(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(I){let A=s[I.id],b=I.uniforms,D=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let C=0,P=b.length;C<P;C++){let L=Array.isArray(b[C])?b[C]:[b[C]];for(let S=0,E=L.length;S<E;S++){let N=L[S];if(u(N,C,S,D)===!0){let z=N.__offset,q=Array.isArray(N.value)?N.value:[N.value],Z=0;for(let Y=0;Y<q.length;Y++){let X=q[Y],rt=M(X);typeof X=="number"||typeof X=="boolean"?(N.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,z+Z,N.__data)):X.isMatrix3?(N.__data[0]=X.elements[0],N.__data[1]=X.elements[1],N.__data[2]=X.elements[2],N.__data[3]=0,N.__data[4]=X.elements[3],N.__data[5]=X.elements[4],N.__data[6]=X.elements[5],N.__data[7]=0,N.__data[8]=X.elements[6],N.__data[9]=X.elements[7],N.__data[10]=X.elements[8],N.__data[11]=0):(X.toArray(N.__data,Z),Z+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(I,A,b,D){let C=I.value,P=A+"_"+b;if(D[P]===void 0)return typeof C=="number"||typeof C=="boolean"?D[P]=C:D[P]=C.clone(),!0;{let L=D[P];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return D[P]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function x(I){let A=I.uniforms,b=0,D=16;for(let P=0,L=A.length;P<L;P++){let S=Array.isArray(A[P])?A[P]:[A[P]];for(let E=0,N=S.length;E<N;E++){let z=S[E],q=Array.isArray(z.value)?z.value:[z.value];for(let Z=0,Y=q.length;Z<Y;Z++){let X=q[Z],rt=M(X),k=b%D,at=k%rt.boundary,ct=k+at;b+=at,ct!==0&&D-ct<rt.storage&&(b+=D-ct),z.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=rt.storage}}}let C=b%D;return C>0&&(b+=D-C),I.__size=b,I.__cache={},this}function M(I){let A={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(A.boundary=4,A.storage=4):I.isVector2?(A.boundary=8,A.storage=8):I.isVector3||I.isColor?(A.boundary=16,A.storage=12):I.isVector4?(A.boundary=16,A.storage=16):I.isMatrix3?(A.boundary=48,A.storage=48):I.isMatrix4?(A.boundary=64,A.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),A}function y(I){let A=I.target;A.removeEventListener("dispose",y);let b=a.indexOf(A.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let I in s)i.deleteBuffer(s[I]);a=[],s={},r={}}return{bind:f,update:p,dispose:_}}var rr=class{constructor(t={}){let{canvas:e=vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let x=new Uint32Array(4),M=new Int32Array(4),y=null,_=null,I=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,D=!1;this._outputColorSpace=Pe;let C=0,P=0,L=null,S=-1,E=null,N=new fe,z=new fe,q=null,Z=new Wt(0),Y=0,X=e.width,rt=e.height,k=1,at=null,ct=null,xt=new fe(0,0,X,rt),It=new fe(0,0,X,rt),Ft=!1,Xt=new Ji,Kt=!1,nt=!1,dt=new me,At=new B,Dt=new fe,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Yt(){return L===null?k:1}let U=n;function ht(w,V){return e.getContext(w,V)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",lt,!1),U===null){let V="webgl2";if(U=ht(V,w),U===null)throw ht(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let it,st,j,bt,mt,St,Ht,d,h,c,v,T,F,R,W,H,tt,Q,$,ut,Mt,pt,ot,Rt;function O(){it=new vm(U),it.init(),pt=new K0(U,it),st=new fm(U,it,t,pt),j=new $0(U,it),st.reversedDepthBuffer&&m&&j.buffers.depth.setReversed(!0),bt=new bm(U),mt=new F0,St=new J0(U,it,j,mt,st,pt,bt),Ht=new mm(b),d=new ym(b),h=new Rd(U),ot=new um(U,h),c=new Mm(U,h,bt,ot),v=new Tm(U,c,h,bt),$=new Em(U,st,St),H=new pm(mt),T=new N0(b,Ht,d,it,st,ot,H),F=new eg(b,mt),R=new B0,W=new W0(it),Q=new hm(b,Ht,d,j,v,u,f),tt=new Y0(b,v,st),Rt=new ng(U,bt,st,j),ut=new dm(U,it,bt),Mt=new Sm(U,it,bt),bt.programs=T.programs,b.capabilities=st,b.extensions=it,b.properties=mt,b.renderLists=R,b.shadowMap=tt,b.state=j,b.info=bt}O();let yt=new Bl(b,U);this.xr=yt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=it.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=it.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(X,rt,!1))},this.getSize=function(w){return w.set(X,rt)},this.setSize=function(w,V,J=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,rt=V,e.width=Math.floor(w*k),e.height=Math.floor(V*k),J===!0&&(e.style.width=w+"px",e.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(X*k,rt*k).floor()},this.setDrawingBufferSize=function(w,V,J){X=w,rt=V,k=J,e.width=Math.floor(w*J),e.height=Math.floor(V*J),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,V,J,K){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,V,J,K),j.viewport(N.copy(xt).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(It)},this.setScissor=function(w,V,J,K){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,V,J,K),j.scissor(z.copy(It).multiplyScalar(k).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(w){j.setScissorTest(Ft=w)},this.setOpaqueSort=function(w){at=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,J=!0){let K=0;if(w){let G=!1;if(L!==null){let vt=L.texture.format;G=vt===Ta||vt===Ea||vt===ba}if(G){let vt=L.texture.type,wt=vt===ln||vt===Qn||vt===is||vt===rs||vt===Ma||vt===Sa,Lt=Q.getClearColor(),Ct=Q.getClearAlpha(),Bt=Lt.r,kt=Lt.g,Ut=Lt.b;wt?(x[0]=Bt,x[1]=kt,x[2]=Ut,x[3]=Ct,U.clearBufferuiv(U.COLOR,0,x)):(M[0]=Bt,M[1]=kt,M[2]=Ut,M[3]=Ct,U.clearBufferiv(U.COLOR,0,M))}else K|=U.COLOR_BUFFER_BIT}V&&(K|=U.DEPTH_BUFFER_BIT),J&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Q.dispose(),R.dispose(),W.dispose(),mt.dispose(),Ht.dispose(),d.dispose(),v.dispose(),ot.dispose(),Rt.dispose(),T.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",cn),yt.removeEventListener("sessionend",sc),ii.stop()};function ft(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let w=bt.autoReset,V=tt.enabled,J=tt.autoUpdate,K=tt.needsUpdate,G=tt.type;O(),bt.autoReset=w,tt.enabled=V,tt.autoUpdate=J,tt.needsUpdate=K,tt.type=G}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){let V=w.target;V.removeEventListener("dispose",et),Tt(V)}function Tt(w){zt(w),mt.remove(w)}function zt(w){let V=mt.get(w).programs;V!==void 0&&(V.forEach(function(J){T.releaseProgram(J)}),w.isShaderMaterial&&T.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,J,K,G,vt){V===null&&(V=Pt);let wt=G.isMesh&&G.matrixWorld.determinant()<0,Lt=_u(w,V,J,K,G);j.setMaterial(K,wt);let Ct=J.index,Bt=1;if(K.wireframe===!0){if(Ct=c.getWireframeAttribute(J),Ct===void 0)return;Bt=2}let kt=J.drawRange,Ut=J.attributes.position,jt=kt.start*Bt,se=(kt.start+kt.count)*Bt;vt!==null&&(jt=Math.max(jt,vt.start*Bt),se=Math.min(se,(vt.start+vt.count)*Bt)),Ct!==null?(jt=Math.max(jt,0),se=Math.min(se,Ct.count)):Ut!=null&&(jt=Math.max(jt,0),se=Math.min(se,Ut.count));let pe=se-jt;if(pe<0||pe===1/0)return;ot.setup(G,K,Lt,J,Ct);let le,re=ut;if(Ct!==null&&(le=h.get(Ct),re=Mt,re.setIndex(le)),G.isMesh)K.wireframe===!0?(j.setLineWidth(K.wireframeLinewidth*Yt()),re.setMode(U.LINES)):re.setMode(U.TRIANGLES);else if(G.isLine){let Ot=K.linewidth;Ot===void 0&&(Ot=1),j.setLineWidth(Ot*Yt()),G.isLineSegments?re.setMode(U.LINES):G.isLineLoop?re.setMode(U.LINE_LOOP):re.setMode(U.LINE_STRIP)}else G.isPoints?re.setMode(U.POINTS):G.isSprite&&re.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Wi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))re.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ot=G._multiDrawStarts,he=G._multiDrawCounts,ne=G._multiDrawCount,Ge=Ct?h.get(Ct).bytesPerElement:1,Ci=mt.get(K).currentProgram.getUniforms();for(let We=0;We<ne;We++)Ci.setValue(U,"_gl_DrawID",We),re.render(Ot[We]/Ge,he[We])}else if(G.isInstancedMesh)re.renderInstances(jt,pe,G.count);else if(J.isInstancedBufferGeometry){let Ot=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,he=Math.min(J.instanceCount,Ot);re.renderInstances(jt,pe,he)}else re.render(jt,pe)};function Qt(w,V,J){w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=Te,w.needsUpdate=!0,hr(w,V,J),w.side=wn,w.needsUpdate=!0,hr(w,V,J),w.side=pn):hr(w,V,J)}this.compile=function(w,V,J=null){J===null&&(J=w),_=W.get(J),_.init(V),A.push(_),J.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),w!==J&&w.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights();let K=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let vt=G.material;if(vt)if(Array.isArray(vt))for(let wt=0;wt<vt.length;wt++){let Lt=vt[wt];Qt(Lt,J,G),K.add(Lt)}else Qt(vt,J,G),K.add(vt)}),_=A.pop(),K},this.compileAsync=function(w,V,J=null){let K=this.compile(w,V,J);return new Promise(G=>{function vt(){if(K.forEach(function(wt){mt.get(wt).currentProgram.isReady()&&K.delete(wt)}),K.size===0){G(w);return}setTimeout(vt,10)}it.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let te=null;function yn(w){te&&te(w)}function cn(){ii.stop()}function sc(){ii.start()}let ii=new jh;ii.setAnimationLoop(yn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(w){te=w,yt.setAnimationLoop(w),w===null?ii.stop():ii.start()},yt.addEventListener("sessionstart",cn),yt.addEventListener("sessionend",sc),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(V),V=yt.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,V,L),_=W.get(w,A.length),_.init(V),A.push(_),dt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Xt.setFromProjectionMatrix(dt,sn,V.reversedDepth),nt=this.localClippingEnabled,Kt=H.init(this.clippingPlanes,nt),y=R.get(w,I.length),y.init(),I.push(y),yt.enabled===!0&&yt.isPresenting===!0){let vt=b.xr.getDepthSensingMesh();vt!==null&&po(vt,V,-1/0,b.sortObjects)}po(w,V,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(at,ct),qt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,qt&&Q.addToRenderList(y,w),this.info.render.frame++,Kt===!0&&H.beginShadows();let J=_.state.shadowsArray;tt.render(J,w,V),Kt===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=y.opaque,G=y.transmissive;if(_.setupLights(),V.isArrayCamera){let vt=V.cameras;if(G.length>0)for(let wt=0,Lt=vt.length;wt<Lt;wt++){let Ct=vt[wt];ac(K,G,w,Ct)}qt&&Q.render(w);for(let wt=0,Lt=vt.length;wt<Lt;wt++){let Ct=vt[wt];rc(y,w,Ct,Ct.viewport)}}else G.length>0&&ac(K,G,w,V),qt&&Q.render(w),rc(y,w,V);L!==null&&P===0&&(St.updateMultisampleRenderTarget(L),St.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(b,w,V),ot.resetDefaultState(),S=-1,E=null,A.pop(),A.length>0?(_=A[A.length-1],Kt===!0&&H.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,I.pop(),I.length>0?y=I[I.length-1]:y=null};function po(w,V,J,K){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Xt.intersectsSprite(w)){K&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(dt);let wt=v.update(w),Lt=w.material;Lt.visible&&y.push(w,wt,Lt,J,Dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Xt.intersectsObject(w))){let wt=v.update(w),Lt=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Dt.copy(wt.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(dt)),Array.isArray(Lt)){let Ct=wt.groups;for(let Bt=0,kt=Ct.length;Bt<kt;Bt++){let Ut=Ct[Bt],jt=Lt[Ut.materialIndex];jt&&jt.visible&&y.push(w,wt,jt,J,Dt.z,Ut)}}else Lt.visible&&y.push(w,wt,Lt,J,Dt.z,null)}}let vt=w.children;for(let wt=0,Lt=vt.length;wt<Lt;wt++)po(vt[wt],V,J,K)}function rc(w,V,J,K){let G=w.opaque,vt=w.transmissive,wt=w.transparent;_.setupLightsView(J),Kt===!0&&H.setGlobalState(b.clippingPlanes,J),K&&j.viewport(N.copy(K)),G.length>0&&cr(G,V,J),vt.length>0&&cr(vt,V,J),wt.length>0&&cr(wt,V,J),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function ac(w,V,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[K.id]===void 0&&(_.state.transmissionRenderTarget[K.id]=new un(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?ss:ln,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let vt=_.state.transmissionRenderTarget[K.id],wt=K.viewport||N;vt.setSize(wt.z*b.transmissionResolutionScale,wt.w*b.transmissionResolutionScale);let Lt=b.getRenderTarget(),Ct=b.getActiveCubeFace(),Bt=b.getActiveMipmapLevel();b.setRenderTarget(vt),b.getClearColor(Z),Y=b.getClearAlpha(),Y<1&&b.setClearColor(16777215,.5),b.clear(),qt&&Q.render(J);let kt=b.toneMapping;b.toneMapping=Ln;let Ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),_.setupLightsView(K),Kt===!0&&H.setGlobalState(b.clippingPlanes,K),cr(w,J,K),St.updateMultisampleRenderTarget(vt),St.updateRenderTargetMipmap(vt),it.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let se=0,pe=V.length;se<pe;se++){let le=V[se],re=le.object,Ot=le.geometry,he=le.material,ne=le.group;if(he.side===pn&&re.layers.test(K.layers)){let Ge=he.side;he.side=Te,he.needsUpdate=!0,oc(re,J,K,Ot,he,ne),he.side=Ge,he.needsUpdate=!0,jt=!0}}jt===!0&&(St.updateMultisampleRenderTarget(vt),St.updateRenderTargetMipmap(vt))}b.setRenderTarget(Lt,Ct,Bt),b.setClearColor(Z,Y),Ut!==void 0&&(K.viewport=Ut),b.toneMapping=kt}function cr(w,V,J){let K=V.isScene===!0?V.overrideMaterial:null;for(let G=0,vt=w.length;G<vt;G++){let wt=w[G],Lt=wt.object,Ct=wt.geometry,Bt=wt.group,kt=wt.material;kt.allowOverride===!0&&K!==null&&(kt=K),Lt.layers.test(J.layers)&&oc(Lt,V,J,Ct,kt,Bt)}}function oc(w,V,J,K,G,vt){w.onBeforeRender(b,V,J,K,G,vt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(b,V,J,K,w,vt),G.transparent===!0&&G.side===pn&&G.forceSinglePass===!1?(G.side=Te,G.needsUpdate=!0,b.renderBufferDirect(J,V,K,G,w,vt),G.side=wn,G.needsUpdate=!0,b.renderBufferDirect(J,V,K,G,w,vt),G.side=pn):b.renderBufferDirect(J,V,K,G,w,vt),w.onAfterRender(b,V,J,K,G,vt)}function hr(w,V,J){V.isScene!==!0&&(V=Pt);let K=mt.get(w),G=_.state.lights,vt=_.state.shadowsArray,wt=G.state.version,Lt=T.getParameters(w,G.state,vt,V,J),Ct=T.getProgramCacheKey(Lt),Bt=K.programs;K.environment=w.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(w.isMeshStandardMaterial?d:Ht).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",et),Bt=new Map,K.programs=Bt);let kt=Bt.get(Ct);if(kt!==void 0){if(K.currentProgram===kt&&K.lightsStateVersion===wt)return cc(w,Lt),kt}else Lt.uniforms=T.getUniforms(w),w.onBeforeCompile(Lt,b),kt=T.acquireProgram(Lt,Ct),Bt.set(Ct,kt),K.uniforms=Lt.uniforms;let Ut=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=H.uniform),cc(w,Lt),K.needsLights=yu(w),K.lightsStateVersion=wt,K.needsLights&&(Ut.ambientLightColor.value=G.state.ambient,Ut.lightProbe.value=G.state.probe,Ut.directionalLights.value=G.state.directional,Ut.directionalLightShadows.value=G.state.directionalShadow,Ut.spotLights.value=G.state.spot,Ut.spotLightShadows.value=G.state.spotShadow,Ut.rectAreaLights.value=G.state.rectArea,Ut.ltc_1.value=G.state.rectAreaLTC1,Ut.ltc_2.value=G.state.rectAreaLTC2,Ut.pointLights.value=G.state.point,Ut.pointLightShadows.value=G.state.pointShadow,Ut.hemisphereLights.value=G.state.hemi,Ut.directionalShadowMap.value=G.state.directionalShadowMap,Ut.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ut.spotShadowMap.value=G.state.spotShadowMap,Ut.spotLightMatrix.value=G.state.spotLightMatrix,Ut.spotLightMap.value=G.state.spotLightMap,Ut.pointShadowMap.value=G.state.pointShadowMap,Ut.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=kt,K.uniformsList=null,kt}function lc(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=hs.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function cc(w,V){let J=mt.get(w);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function _u(w,V,J,K,G){V.isScene!==!0&&(V=Pt),St.resetTextureUnits();let vt=V.fog,wt=K.isMeshStandardMaterial?V.environment:null,Lt=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:fi,Ct=(K.isMeshStandardMaterial?d:Ht).get(K.envMap||wt),Bt=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,kt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ut=!!J.morphAttributes.position,jt=!!J.morphAttributes.normal,se=!!J.morphAttributes.color,pe=Ln;K.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(pe=b.toneMapping);let le=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,re=le!==void 0?le.length:0,Ot=mt.get(K),he=_.state.lights;if(Kt===!0&&(nt===!0||w!==E)){let Ie=w===E&&K.id===S;H.setState(K,w,Ie)}let ne=!1;K.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==he.state.version||Ot.outputColorSpace!==Lt||G.isBatchedMesh&&Ot.batching===!1||!G.isBatchedMesh&&Ot.batching===!0||G.isBatchedMesh&&Ot.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ot.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ot.instancing===!1||!G.isInstancedMesh&&Ot.instancing===!0||G.isSkinnedMesh&&Ot.skinning===!1||!G.isSkinnedMesh&&Ot.skinning===!0||G.isInstancedMesh&&Ot.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ot.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ot.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ot.instancingMorph===!1&&G.morphTexture!==null||Ot.envMap!==Ct||K.fog===!0&&Ot.fog!==vt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==H.numPlanes||Ot.numIntersection!==H.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==kt||Ot.morphTargets!==Ut||Ot.morphNormals!==jt||Ot.morphColors!==se||Ot.toneMapping!==pe||Ot.morphTargetsCount!==re)&&(ne=!0):(ne=!0,Ot.__version=K.version);let Ge=Ot.currentProgram;ne===!0&&(Ge=hr(K,V,G));let Ci=!1,We=!1,gs=!1,ue=Ge.getUniforms(),Je=Ot.uniforms;if(j.useProgram(Ge.program)&&(Ci=!0,We=!0,gs=!0),K.id!==S&&(S=K.id,We=!0),Ci||E!==w){j.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ue.setValue(U,"projectionMatrix",w.projectionMatrix),ue.setValue(U,"viewMatrix",w.matrixWorldInverse);let Oe=ue.map.cameraPosition;Oe!==void 0&&Oe.setValue(U,At.setFromMatrixPosition(w.matrixWorld)),st.logarithmicDepthBuffer&&ue.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ue.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),E!==w&&(E=w,We=!0,gs=!0)}if(G.isSkinnedMesh){ue.setOptional(U,G,"bindMatrix"),ue.setOptional(U,G,"bindMatrixInverse");let Ie=G.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ue.setValue(U,"boneTexture",Ie.boneTexture,St))}G.isBatchedMesh&&(ue.setOptional(U,G,"batchingTexture"),ue.setValue(U,"batchingTexture",G._matricesTexture,St),ue.setOptional(U,G,"batchingIdTexture"),ue.setValue(U,"batchingIdTexture",G._indirectTexture,St),ue.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ue.setValue(U,"batchingColorTexture",G._colorsTexture,St));let Ke=J.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&$.update(G,J,Ge),(We||Ot.receiveShadow!==G.receiveShadow)&&(Ot.receiveShadow=G.receiveShadow,ue.setValue(U,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Je.envMap.value=Ct,Je.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(Je.envMapIntensity.value=V.environmentIntensity),We&&(ue.setValue(U,"toneMappingExposure",b.toneMappingExposure),Ot.needsLights&&xu(Je,gs),vt&&K.fog===!0&&F.refreshFogUniforms(Je,vt),F.refreshMaterialUniforms(Je,K,k,rt,_.state.transmissionRenderTarget[w.id]),hs.upload(U,lc(Ot),Je,St)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(hs.upload(U,lc(Ot),Je,St),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ue.setValue(U,"center",G.center),ue.setValue(U,"modelViewMatrix",G.modelViewMatrix),ue.setValue(U,"normalMatrix",G.normalMatrix),ue.setValue(U,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Ie=K.uniformsGroups;for(let Oe=0,mo=Ie.length;Oe<mo;Oe++){let si=Ie[Oe];Rt.update(si,Ge),Rt.bind(si,Ge)}}return Ge}function xu(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function yu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,V,J){let K=mt.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),mt.get(w.texture).__webglTexture=V,mt.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){let J=mt.get(w);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0};let vu=U.createFramebuffer();this.setRenderTarget=function(w,V=0,J=0){L=w,C=V,P=J;let K=!0,G=null,vt=!1,wt=!1;if(w){let Ct=mt.get(w);if(Ct.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(U.FRAMEBUFFER,null),K=!1;else if(Ct.__webglFramebuffer===void 0)St.setupRenderTarget(w);else if(Ct.__hasExternalTextures)St.rebindTextures(w,mt.get(w.texture).__webglTexture,mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ut=w.depthTexture;if(Ct.__boundDepthTexture!==Ut){if(Ut!==null&&mt.has(Ut)&&(w.width!==Ut.image.width||w.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(w)}}let Bt=w.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(wt=!0);let kt=mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[V])?G=kt[V][J]:G=kt[V],vt=!0):w.samples>0&&St.useMultisampledRTT(w)===!1?G=mt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?G=kt[J]:G=kt,N.copy(w.viewport),z.copy(w.scissor),q=w.scissorTest}else N.copy(xt).multiplyScalar(k).floor(),z.copy(It).multiplyScalar(k).floor(),q=Ft;if(J!==0&&(G=vu),j.bindFramebuffer(U.FRAMEBUFFER,G)&&K&&j.drawBuffers(w,G),j.viewport(N),j.scissor(z),j.setScissorTest(q),vt){let Ct=mt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ct.__webglTexture,J)}else if(wt){let Ct=V;for(let Bt=0;Bt<w.textures.length;Bt++){let kt=mt.get(w.textures[Bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Bt,kt.__webglTexture,J,Ct)}}else if(w!==null&&J!==0){let Ct=mt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ct.__webglTexture,J)}S=-1},this.readRenderTargetPixels=function(w,V,J,K,G,vt,wt,Lt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct){j.bindFramebuffer(U.FRAMEBUFFER,Ct);try{let Bt=w.textures[Lt],kt=Bt.format,Ut=Bt.type;if(!st.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-K&&J>=0&&J<=w.height-G&&(w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Lt),U.readPixels(V,J,K,G,pt.convert(kt),pt.convert(Ut),vt))}finally{let Bt=L!==null?mt.get(L).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,V,J,K,G,vt,wt,Lt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct)if(V>=0&&V<=w.width-K&&J>=0&&J<=w.height-G){j.bindFramebuffer(U.FRAMEBUFFER,Ct);let Bt=w.textures[Lt],kt=Bt.format,Ut=Bt.type;if(!st.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Lt),U.readPixels(V,J,K,G,pt.convert(kt),pt.convert(Ut),0);let se=L!==null?mt.get(L).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,se);let pe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Mh(U,pe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.deleteBuffer(jt),U.deleteSync(pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,J=0){let K=Math.pow(2,-J),G=Math.floor(w.image.width*K),vt=Math.floor(w.image.height*K),wt=V!==null?V.x:0,Lt=V!==null?V.y:0;St.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,wt,Lt,G,vt),j.unbindTexture()};let Mu=U.createFramebuffer(),Su=U.createFramebuffer();this.copyTextureToTexture=function(w,V,J=null,K=null,G=0,vt=null){vt===null&&(G!==0?(Wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=G,G=0):vt=0);let wt,Lt,Ct,Bt,kt,Ut,jt,se,pe,le=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(J!==null)wt=J.max.x-J.min.x,Lt=J.max.y-J.min.y,Ct=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,kt=J.min.y,Ut=J.isBox3?J.min.z:0;else{let Ke=Math.pow(2,-G);wt=Math.floor(le.width*Ke),Lt=Math.floor(le.height*Ke),w.isDataArrayTexture?Ct=le.depth:w.isData3DTexture?Ct=Math.floor(le.depth*Ke):Ct=1,Bt=0,kt=0,Ut=0}K!==null?(jt=K.x,se=K.y,pe=K.z):(jt=0,se=0,pe=0);let re=pt.convert(V.format),Ot=pt.convert(V.type),he;V.isData3DTexture?(St.setTexture3D(V,0),he=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(St.setTexture2DArray(V,0),he=U.TEXTURE_2D_ARRAY):(St.setTexture2D(V,0),he=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let ne=U.getParameter(U.UNPACK_ROW_LENGTH),Ge=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ci=U.getParameter(U.UNPACK_SKIP_PIXELS),We=U.getParameter(U.UNPACK_SKIP_ROWS),gs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,le.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ut);let ue=w.isDataArrayTexture||w.isData3DTexture,Je=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){let Ke=mt.get(w),Ie=mt.get(V),Oe=mt.get(Ke.__renderTarget),mo=mt.get(Ie.__renderTarget);j.bindFramebuffer(U.READ_FRAMEBUFFER,Oe.__webglFramebuffer),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,mo.__webglFramebuffer);for(let si=0;si<Ct;si++)ue&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.get(w).__webglTexture,G,Ut+si),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.get(V).__webglTexture,vt,pe+si)),U.blitFramebuffer(Bt,kt,wt,Lt,jt,se,wt,Lt,U.DEPTH_BUFFER_BIT,U.NEAREST);j.bindFramebuffer(U.READ_FRAMEBUFFER,null),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||mt.has(w)){let Ke=mt.get(w),Ie=mt.get(V);j.bindFramebuffer(U.READ_FRAMEBUFFER,Mu),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,Su);for(let Oe=0;Oe<Ct;Oe++)ue?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ke.__webglTexture,G,Ut+Oe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ke.__webglTexture,G),Je?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.__webglTexture,vt,pe+Oe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,vt),G!==0?U.blitFramebuffer(Bt,kt,wt,Lt,jt,se,wt,Lt,U.COLOR_BUFFER_BIT,U.NEAREST):Je?U.copyTexSubImage3D(he,vt,jt,se,pe+Oe,Bt,kt,wt,Lt):U.copyTexSubImage2D(he,vt,jt,se,Bt,kt,wt,Lt);j.bindFramebuffer(U.READ_FRAMEBUFFER,null),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Je?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(he,vt,jt,se,pe,wt,Lt,Ct,re,Ot,le.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(he,vt,jt,se,pe,wt,Lt,Ct,re,le.data):U.texSubImage3D(he,vt,jt,se,pe,wt,Lt,Ct,re,Ot,le):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,vt,jt,se,wt,Lt,re,Ot,le.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,vt,jt,se,le.width,le.height,re,le.data):U.texSubImage2D(U.TEXTURE_2D,vt,jt,se,wt,Lt,re,Ot,le);U.pixelStorei(U.UNPACK_ROW_LENGTH,ne),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ge),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ci),U.pixelStorei(U.UNPACK_SKIP_ROWS,We),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gs),vt===0&&V.generateMipmaps&&U.generateMipmap(he),j.unbindTexture()},this.initRenderTarget=function(w){mt.get(w).__webglFramebuffer===void 0&&St.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?St.setTextureCube(w,0):w.isData3DTexture?St.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?St.setTexture2DArray(w,0):St.setTexture2D(w,0),j.unbindTexture()},this.resetState=function(){C=0,P=0,L=null,j.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};async function iu(i,t=[]){try{await Promise.all([document.fonts.load("900 40px Nunito"),document.fonts.load('900 40px "M PLUS Rounded 1c"')])}catch{}let e;try{if(e=new rr({canvas:document.createElement("canvas"),antialias:!1,alpha:!0}),!e.getContext())return null}catch{return null}let n={bg:1318936,deep:2175783,mid:3494465,sage:11913626,matcha:13623720,mint:15332827,cream:15263699,pink:15118274,ink:725518,tan:14272928,dark:989715},s=1,r=()=>{s|=0,s=s+1831565813|0;let d=Math.imul(s^s>>>15,1|s);return d=d+Math.imul(d^d>>>7,61|d)^d,((d^d>>>14)>>>0)/4294967296},a=new $i(new Uint8Array([115,115,115,255,170,170,170,255,225,225,225,255,255,255,255,255]),4,1,Ue);a.minFilter=a.magFilter=be,a.needsUpdate=!0;let o=new $i(Uint8Array.from({length:1024*4},(d,h)=>h%4===3?255:226+(h>>2)*7919%30),32,32,Ue);o.minFilter=o.magFilter=Ye,o.needsUpdate=!0;let f=new Zs({vertexColors:!0,gradientMap:a,map:o}),p=new Cn({color:725518,side:Te});p.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position * 1.025 + normalize(position) * 0.012;")};function g(d,h,c=.05,v){let T=d.index?d.toNonIndexed():d;T.computeVertexNormals();let F=T.attributes.position.count,R=T.attributes.normal,W=new Float32Array(F*3),H=new Wt(h),tt=new Wt(v??h),Q=new Wt;for(let $=0;$<F;$+=3){Q.copy(v!==void 0&&Math.abs(R.getZ($))<.8?tt:H).offsetHSL(0,0,0);for(let ut=0;ut<3;ut++)W[($+ut)*3]=Q.r,W[($+ut)*3+1]=Q.g,W[($+ut)*3+2]=Q.b}return T.setAttribute("color",new Le(W,3)),T}let l=(d,h,c,v=0,T=0,F=0,R,W)=>{let H=new Ee(g(h,c,R,W),f);return H.position.set(v,T,F),d.add(H),H},m=(d,h,c,v=0,T=0,F=0)=>{let R=new Ee(h,new Cn({color:c}));return R.position.set(v,T,F),d.add(R),R},u=(d,h,c)=>new Yn(d,h,c),x=(d,h,c,v=8)=>new Ki(d,h,c,v),M=(d,h=0)=>new qs(d,h);function y(d,h=1){let c=[[0,.85],[.2,.84],[.38,.76],[.5,.6],[.52,.42],[.44,.22],[.34,.08],[.33,-.04],[.4,-.2],[.54,-.36],[.62,-.55],[.58,-.74],[.4,-.85],[.18,-.88],[0,-.88]],v=[...c.map(([Q,$])=>new gt(Q,$)),...c.slice(1,-1).reverse().map(([Q,$])=>new gt(-Q,$))],T=new Zn(new In(v),{depth:.26,bevelEnabled:!1,curveSegments:1});T.translate(0,0,-.13);let F=new Nt;F.scale.setScalar(h),d.add(F);let R=10902060,W=6961440,H=1511693;l(F,T,R,0,0,0,.05,W),l(F,u(.15,1.2,.13),W,0,1.35,0),l(F,u(.17,1.55,.05),H,0,1.1,.18,0);for(let Q of[-1,1]){let $=l(F,u(.045,.3,.02),H,Q*.2,-.05,.2,0);$.rotation.z=Q*.18}l(F,u(.22,.34,.15),W,0,2.08,0);for(let Q of[1.98,2.1])for(let $ of[-1,1])l(F,u(.09,.06,.07),H,$*.13,Q,0,0);l(F,M(.17),R,0,2.3,0,0),l(F,u(.3,.05,.12),n.cream,0,-.2,.25,0),l(F,u(.15,.42,.05),H,0,-.62,.2,0),l(F,new ts(.16,6,4),H,-.28,-.7,.22,0);let tt=l(F,u(.04,2.3,.04),4860952,.72,.15,.24,0);return tt.rotation.z=.1,m(F,u(.02,2,.02),n.cream,.71,.15,.27).rotation.z=.1,F}let _={viola:d=>y(d),successor:d=>{l(d,u(3,.14,1.5),n.mid,0,.07,0),l(d,u(.5,.12,.4),n.dark,-.6,.2,.1,0),l(d,u(1.9,1.3,.22),n.deep,-.55,1.45,-.2),m(d,u(1.65,1.05,.04),n.dark,-.55,1.45,-.08);for(let c=0;c<4;c++)m(d,u(1-c*.15,.1,.02),c===3?n.pink:n.matcha,-.85+(.5-c*.08)*0-0+(1-c*.15)*0-0,1.75-c*.24,-.05);l(d,u(.3,.5,.25),n.mid,-.55,.6,-.2),l(d,u(.9,.1,.5),n.mid,-.55,.18,-.2);let h=new Nt;h.position.set(1.05,.14,.1),h.rotation.y=-.5,d.add(h),l(h,u(.6,.7,.42),n.sage,0,.7,0,.03),l(h,u(.7,.5,.5),n.matcha,0,1.3,0,.03),m(h,u(.14,.16,.04),n.dark,-.16,1.34,.26),m(h,u(.14,.16,.04),n.dark,.16,1.34,.26),m(h,u(.3,.05,.04),n.pink,0,1.14,.26),l(h,x(.03,.03,.35,5),n.deep,0,1.72,0,0),l(h,M(.08),n.pink,0,1.94,0,0);for(let c of[-1,1])l(h,u(.14,.55,.16),n.sage,c*.4,.75,0,0),l(h,u(.2,.3,.24),n.mid,c*.17,.15,0,0)},teraton:d=>{l(d,u(2.2,1.9,1.5),n.tan,0,1.15,0),l(d,u(1.5,1.3,1),n.tan,0,1.1,-1.1,.06),m(d,u(1.75,1.45,.05),n.dark,0,1.25,.78),m(d,M(.28),n.matcha,0,1.55,.82),m(d,x(.22,.3,.6,6),n.matcha,0,1,.82),m(d,u(1.4,.05,.02),n.pink,0,.68,.82),l(d,x(.08,.08,.08,6),n.pink,.85,.35,.78),l(d,u(2.4,.2,1.7),n.mid,0,.1,0),l(d,u(1.9,.12,.6),n.cream,0,.26,1.3,0),m(d,u(1.6,.04,.3),n.dark,0,.33,1.3);for(let[h,c,v]of[[0,1.25,1.95],[0,2.18,1.95]])l(d,u(v,.1,1.62),n.tan,h,c+(c>2?0:-1.2),0,0)},gym:d=>{l(d,u(3,.12,1.8),n.mid,0,.06,0),l(d,u(2.8,.04,.08),14726730,0,.13,.75,0);for(let c of[-.7,.7]){l(d,u(.12,.75,.16),n.dark,c,.5,-.35,0);let v=l(d,u(.3,.08,.2),n.dark,c,.92,-.35,0)}let h=new Nt;h.position.set(0,1.1,-.35),d.add(h),l(h,x(.09,.09,2,8),n.cream,0,0,0,0).rotation.z=Math.PI/2;for(let c of[-1,1])l(h,x(.46,.46,.46,6),n.deep,c*.95,0,0,0).rotation.z=Math.PI/2,l(h,x(.34,.34,.14,6),n.matcha,c*1.24,0,0,0).rotation.z=Math.PI/2,l(h,x(.47,.47,.06,6),n.pink,c*.66,0,0,0).rotation.z=Math.PI/2;l(d,M(.42,1),n.pink,.9,.5,.5,.03),l(d,new $n(.22,.06,5,8),n.pink,.9,1,.5,0)},paws:d=>{l(d,M(.95,1),n.pink,0,.9,0,.05).scale.set(1,.8,.9),[[-.95,1.65,.3],[-.38,2,.36],[.38,2,.36],[.95,1.65,.3]].forEach(([h,c,v],T)=>l(d,M(v,1),n.pink,h,c-.35,0,.05).scale.set(1,1.2,.9)),l(d,x(1.2,1.3,.14,8),n.mid,0,.07,0)},shield:d=>{let h=new In([new gt(0,1.3),new gt(1,1),new gt(1,.1),new gt(.55,-.6),new gt(0,-1.1),new gt(-.55,-.6),new gt(-1,.1),new gt(-1,1)]),c=new Zn(h,{depth:.3,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:1,curveSegments:1});c.translate(0,0,-.15),l(d,c,n.matcha,0,1.6,0,.05,n.sage),m(d,x(.22,.22,.1,8),n.dark,0,1.85,.42).rotation.x=Math.PI/2,m(d,u(.14,.5,.06),n.dark,0,1.45,.42),l(d,x(1.1,1.2,.14,8),n.mid,0,.07,0)},face:d=>{l(d,M(1.05,1),n.cream,0,1.4,0,.04),m(d,u(.22,.3,.06),n.dark,-.38,1.65,.98),m(d,u(.22,.3,.06),n.dark,.38,1.65,.98),[[-.5,1],[-.25,.88],[0,.84],[.25,.88],[.5,1]].forEach(([h,c])=>m(d,u(.2,.12,.06),n.pink,h,c+.05,.98));for(let[h,c]of[[-1,1],[1,1],[-1,-1],[1,-1]])m(d,u(.5,.08,.06),n.matcha,h*1.1-h*.2,1.4+c*1.15,1.05),m(d,u(.08,.5,.06),n.matcha,h*1.3,1.4+c*.95,1.05);l(d,x(.9,1,.14,8),n.mid,0,.07,0)},vinyl:d=>{l(d,u(2.8,.3,2.3),n.deep,0,.15,0),l(d,x(1.05,1.05,.08,16),n.mid,-.1,.34,.05,0),l(d,x(.98,.98,.05,16),n.dark,-.1,.4,.05,0);for(let v of[.78,.58])m(d,new $n(v,.012,3,20),n.deep,-.1,.43,.05).rotation.x=Math.PI/2;l(d,x(.33,.33,.05,12),n.pink,-.1,.44,.05,0),m(d,x(.05,.05,.1,6),n.cream,-.1,.5,.05);let h=new Nt;h.position.set(1.05,.3,-.8),h.rotation.y=.75,d.add(h),l(h,x(.16,.2,.2,8),n.cream,0,.1,0,0),l(h,u(.06,.06,1.35),n.cream,0,.3,.62,0),l(h,u(.16,.05,.22),n.pink,0,.28,1.35,0);let c=l(d,u(1.35,1.35,.06),n.cream,-.75,1,-1,0);c.rotation.set(-.12,.3,0),m(c,x(.5,.5,.02,14),n.dark,0,0,.04).rotation.x=Math.PI/2,m(c,x(.17,.17,.03,10),n.pink,0,0,.05).rotation.x=Math.PI/2},ship:d=>{let h=new In;h.moveTo(-1.7,-.4),h.lineTo(1,-.42),h.lineTo(1.9,0),h.lineTo(1,.42),h.lineTo(-1.7,.4),h.closePath();let c=new Zn(h,{depth:.5,bevelEnabled:!1});c.rotateX(-Math.PI/2),l(d,c,n.sage,0,.12,0,.04,n.mid),l(d,u(3.4,.1,.7),n.pink,0,.2,0,0),l(d,u(3,.05,.6),n.tan,-.1,.64,0,0);for(let[v,T]of[[1,1],[-1.15,-1]]){l(d,x(.3,.34,.2,8),n.mid,v,.76,0,0);for(let F of[-.1,.1])l(d,u(.75,.07,.07),n.deep,v+T*.45,.84,F,0)}l(d,u(.8,.5,.55),n.cream,-.15,.92,0),l(d,u(.6,.4,.45),n.cream,-.15,1.37,0),l(d,u(.4,.3,.5),n.mint,-.15,1.7,0),m(d,u(.5,.08,.02),n.dark,-.15,1.4,.24),l(d,x(.03,.03,.6,4),n.deep,-.15,2.1,0,0),l(d,u(.3,.05,.05),n.deep,-.15,1.95,0,0),m(d,u(.3,.18,.02),n.pink,0,2.3,0),l(d,x(.15,.19,.5,6),n.deep,-.75,.95,0,0),l(d,u(4,.06,1.7),n.mid,0,.03,0);for(let v=-1;v<=1;v++)m(d,u(.02,.02,1.6),n.matcha,v*1.2,.07,0)},clip:d=>{l(d,u(1.7,2.3,.14),n.tan,0,1.4,0),l(d,u(1.45,2,.08),n.cream,0,1.4,.1,.03),l(d,u(.7,.3,.16),n.deep,0,2.5,.08,0),m(d,u(.15,.5,.04),n.matcha,-.3,1.85,.18).rotation.z=-.7,m(d,u(.15,.9,.04),n.matcha,.08,1.95,.18).rotation.z=.6;for(let h=0;h<3;h++)m(d,u(1-h*.15,.1,.02),h===2?n.pink:n.mid,0,1.2-h*.3,.17);l(d,x(1,1.1,.12,8),n.mid,0,.06,0)},cup:d=>{let h=[[0,0],[.5,0],[.58,.1],[1,.32],[1.2,.72],[1.22,1],[1.14,1],[0,1]].map(([c,v])=>new gt(c,v));l(d,new Ys(h,10),n.cream,0,.1,0,.04,n.sage),l(d,x(1.12,1.12,.04,10),9679967,0,1,0,0),m(d,new $n(1.17,.04,3,10),n.mint,0,1.1,0).rotation.x=Math.PI/2,m(d,x(.35,.35,.02,8),12047492,-.2,1.13,.1),l(d,x(.1,.12,.7,8),n.tan,1.65,.45,.3,.03),l(d,x(.38,.13,.6,10),n.tan,1.65,1.05,.3,.03),l(d,M(.3,1),n.tan,1.65,1.35,.3,0).scale.y=.5,l(d,x(.3,.32,.05,8),n.mid,1.65,.02,.3,0),l(d,M(.12),n.pink,-1.2,1.7,.3,0)},lab:d=>{l(d,x(1.3,1.4,.14,8),n.mid,0,.07,0);let h=l(d,M(.8,1),n.cream,-.5,1,0,.04);h.scale.y=1.1,l(d,x(.3,.4,.4,6),n.cream,-.5,.35,0,.03);let c=new Ee(g(new ts(.84,9,5,0,6.283,0,1.25),n.sage,.03),f);c.position.set(-.5,1,0),c.scale.y=1.1,d.add(c),m(d,u(.14,.18,.04),n.dark,-.78,1.05,.78),m(d,u(.14,.18,.04),n.dark,-.22,1.05,.78),m(d,u(.26,.05,.04),n.pink,-.5,.8,.78);for(let v=0;v<7;v++){let T=v/7*6.28,F=v?.66:0,R=l(d,M(.07),n.pink,-.5+Math.cos(T)*F*.8,1+Math.sqrt(Math.max(.01,.71-F*F))*1.1*(v?.85:1)+.04,Math.sin(T)*F*.8,0)}l(d,u(1.2,.9,.12),n.deep,1.2,1.15,-.2),m(d,u(1.05,.75,.02),n.dark,1.2,1.15,-.13),l(d,u(.2,.35,.15),n.mid,1.2,.5,-.2),l(d,u(.7,.08,.4),n.mid,1.2,.3,-.2),[.15,.35,.2,.5,.3,.12,.4].forEach((v,T)=>m(d,u(.07,v,.02),T%3?n.matcha:n.pink,.82+T*.12,1.15-.1,-.12))},thesis:d=>{y(d,1),l(d,u(1.3,.95,.1),n.deep,1.45,1.1,-.1),m(d,u(1.15,.8,.02),n.dark,1.45,1.1,-.04),l(d,u(.2,.35,.15),n.mid,1.45,.45,-.1),l(d,u(.7,.08,.4),n.mid,1.45,.25,-.1),[.15,.35,.2,.5,.3,.12,.4].forEach((h,c)=>m(d,u(.07,h,.02),c%3?n.matcha:n.pink,1.1+c*.12,1.1,-.03))},chase:d=>{let h=y(d,.92);h.position.x=-.6;let c=new Nt;c.position.set(-.6,2.65,0),c.rotation.z=.12,d.add(c),l(c,u(.7,.06,.7),n.dark,0,.12,0,0),l(c,x(.22,.26,.16,6),n.dark,0,0,0,0),m(c,x(.03,.03,.35,4),n.pink,.3,0,.3),l(d,u(1.3,.08,.9),n.cream,1.1,.12,.3,0);let v=l(d,u(1.3,.85,.06),n.deep,1.1,.6,-.15,0);v.rotation.x=-.2,m(v,u(1.15,.7,.02),n.dark,0,0,.04),m(v,u(.5,.06,.02),n.matcha,-.2,.15,.05),m(v,u(.7,.06,.02),n.pink,-.1,-.05,.05)},emotion:d=>{l(d,x(1,1.1,.14,8),n.mid,0,.07,0),l(d,x(.08,.1,.7,6),n.deep,0,.5,-.1);let h=l(d,M(1,1),n.tan,0,1.6,0,.04);h.scale.y=1.05,m(d,u(.2,.26,.06),n.dark,-.38,1.72,.94),m(d,u(.2,.26,.06),n.dark,.38,1.72,.94);for(let c of[-1,1])m(d,u(.34,.06,.06),n.dark,c*.38,2.02,.9).rotation.z=c*-.35;for(let[c,v]of[[-.45,1.2],[-.25,1.08],[0,1.04],[.25,1.08],[.45,1.2]])m(d,u(.2,.1,.06),n.dark,c,v,.96);l(d,u(.55,.22,.3),n.deep,0,2.9,0),m(d,x(.08,.08,.1,8),n.matcha,0,2.9,.17).rotation.x=Math.PI/2,[[-1.4,2,n.pink],[1.4,2.2,n.matcha],[-1.2,.9,10473927],[1.3,1,14726730]].forEach(([c,v,T])=>l(d,M(.14),T,c,v,.2,0))},profcheck:d=>{l(d,u(2.4,1.8,.14),n.cream,0,1.25,0),l(d,u(2.4,.3,.16),n.mid,0,2,0);for(let[h,c]of[[-1,n.pink],[-.8,n.matcha],[-.6,n.mint]])m(d,x(.06,.06,.02,8),c,h,2,.09).rotation.x=Math.PI/2;m(d,u(1.2,.12,.02),n.dark,.3,2,.09);for(let h=0;h<3;h++){m(d,u(.9-h*.15,.09,.02),n.deep,-.55,1.55-h*.35,.09);for(let c=0;c<5;c++)m(d,u(.1,.1,.02),c<4-h%2?14726730:13619128,.35+c*.17,1.55-h*.35,.09)}l(d,u(.5,.5,.14),n.pink,1.3,2.4,0),l(d,M(.13),n.pink,1.3,2.75,0,0),l(d,M(.13),n.pink,1.6,2.4,0,0),l(d,x(1.2,1.3,.14,8),n.mid,0,.07,0),l(d,u(.2,.4,.1),n.deep,0,.35,-.1)},tips:d=>{l(d,u(2.7,.14,1.7),n.mid,0,.15,0);for(let h of[-1,1]){let c=l(d,u(1.2,.1,1.5),n.cream,h*.62,.26,0,0);c.rotation.z=h*-.08;for(let v=0;v<4;v++)m(c,u(.8-v*.1,.04,.02),v===3?n.pink:n.deep,0,.06,-.4+v*.25).rotation.x=Math.PI/2}for(let[h,c]of[[-.9,1],[.9,-1]])for(let v of[1,-1]){let T=m(d,u(.1,.5,.1),n.matcha,h+c*.06,1.65+v*.2,0);T.rotation.z=c*v*-.6}m(d,u(.1,.9,.1),n.pink,0,1.65,0).rotation.z=.35,l(d,u(.18,.6,.04),n.pink,1.2,.2,.85,0)},intern:d=>{l(d,x(1.5,1.6,.14,8),n.mid,0,.07,0),l(d,u(1.5,2.6,1.2),n.cream,0,1.45,0),l(d,u(1.6,.15,1.3),n.deep,0,2.8,0,0),l(d,x(.03,.03,.5,4),n.deep,.4,3.1,0,0),l(d,M(.08),n.pink,.4,3.4,0,0);for(let h=0;h<5;h++)for(let c=0;c<3;c++)m(d,u(.3,.26,.02),(h+c)%3?n.dark:n.matcha,-.45+c*.45,.95+h*.42,.62);l(d,u(.7,.1,.35),n.pink,0,.6,.75,0),m(d,u(.4,.5,.02),n.dark,0,.38,.62),l(d,u(.3,.4,.04),n.pink,1.1,.6,.55,0),m(d,u(.02,.5,.02),n.deep,1.1,1,.55)},mail:d=>{l(d,u(.22,1.7,.22),n.tan,0,.85,0),l(d,u(1.5,.9,1),n.pink,0,2,0,.05),l(d,u(1.4,.15,.9),n.pink,0,2.52,0,.05),m(d,u(1,.1,.05),n.dark,0,2.1,.52);let h=l(d,u(.08,.7,.3),n.matcha,.85,2.35,0,0);h.rotation.z=-.2,l(d,x(.9,1,.14,8),n.mid,0,.07,0),l(d,u(.5,.06,.36),n.cream,-1.1,1.3,.3,0).rotation.z=.3}},I={Experience:d=>{l(d,u(.95,.6,.12),n.mid,0,.55,.2),l(d,u(.4,.14,.12),n.mid,0,.95,.2)},Hackathons:d=>{l(d,u(.24,.72,.1),n.mid,.1,.85,.2).rotation.z=.45,l(d,u(.24,.72,.1),n.mid,-.1,.42,.2).rotation.z=.45},Tools:d=>{l(d,u(.22,1.05,.12),n.mid,-.1,.6,.2).rotation.z=.6,l(d,x(.32,.32,.12,6),n.mid,.32,.95,.2).rotation.x=Math.PI/2}},A=Object.fromEntries(i.map(d=>[d.i,d.model])),b=Object.fromEntries(i.map(d=>[d.i,_[d.model]])),D=1.5,C=d=>(d/6.2832%1+1)%1,P={mail:{ground:15127490,scatter:"cherry",land:"windmill",cart:"cart"},intern:{ground:12175754,scatter:"hedge",land:"tower",cart:"cart"},lab:{ground:n.mint,scatter:"dish",land:"globe",cart:"none"},thesis:{ground:n.sage,scatter:"stand",land:"lantern",cart:"none"},chase:{ground:129e5,scatter:"stand",land:"speakers",cart:"cart"},profcheck:{ground:n.matcha,scatter:"shelf",land:"lantern",cart:"cart"},tips:{ground:11126159,scatter:"shelf",land:"mast",cart:"none"},face:{ground:9416326,scatter:"pine",land:"camera",cart:"none",under:6969925},emotion:{ground:14276256,scatter:"crystal",land:"camera",cart:"none"},successor:{ground:8364170,scatter:"block",land:"mast",cart:"none",under:4938322},teraton:{ground:14272928,scatter:"cactus",land:"globe",cart:"cart",under:11045466},gym:{ground:n.mint,scatter:"plate",land:"pullup",cart:"cart"},paws:{ground:15785163,scatter:"cherry",land:"fountain",cart:"cart"},shield:{ground:10860687,scatter:"crystal",land:"arch",cart:"none",under:6254438},vinyl:{ground:9085071,scatter:"speaker",land:"speakers",cart:"none",under:4938322},ship:{ground:14272928,scatter:"container",land:"lighthouse",cart:"boat",under:7307146},cup:{ground:12113034,scatter:"bamboo",land:"torii",cart:"none"},clip:{ground:n.matcha,scatter:"shelf",land:"windmill",cart:"cart"},viola:{ground:n.sage,scatter:"stand",land:"lantern",cart:"none"}},L={pine:(d,h)=>(l(d,u(.14*h,.4*h,.14*h),n.tan,0,.2*h,0,0),l(d,new on(.4*h,.85*h,6),n.mid,0,.75*h,0,0)),cherry:(d,h)=>(l(d,u(.12*h,.5*h,.12*h),n.tan,0,.25*h,0,0),l(d,M(.42*h),n.pink,0,.78*h,0,0)),bamboo:(d,h)=>{let c=new Nt;d.add(c);for(let v=0;v<3;v++)l(c,x(.05*h,.05*h,(1+v*.25)*h,5),10273914,(v-1)*.14,(.5+v*.12)*h,v%2*.1,0);return c},crystal:(d,h)=>{let c=new Nt;return d.add(c),l(c,new on(.2*h,.9*h,5),n.mint,0,.45*h,0,0),l(c,new on(.14*h,.6*h,5),n.pink,.25*h,.3*h,.1,0).rotation.z=-.3,c},block:(d,h)=>{let c=new Nt;d.add(c),l(c,u(.5*h,(.9+h*.3)*h,.5*h),n.mid,0,.5*h,0,0);for(let v=0;v<3;v++)m(c,u(.3*h,.07,.02),n.matcha,0,(.35+v*.3)*h,.26*h);return c},stand:(d,h)=>{l(d,x(.025,.025,.7*h,4),n.deep,0,.35*h,0,0);let c=l(d,u(.45*h,.3*h,.03),n.cream,0,.8*h,0,0);return c.rotation.x=-.3,c},dish:(d,h)=>{l(d,x(.04,.04,.6*h,5),n.deep,0,.3*h,0,0);let c=l(d,new on(.3*h,.2*h,8),n.cream,0,.68*h,0,0);return c.rotation.x=Math.PI*.75,c},shelf:(d,h)=>{let c=new Nt;return d.add(c),l(c,u(.6*h,.8*h,.2*h),n.tan,0,.4*h,0,0),[n.pink,n.matcha,n.mint].forEach((v,T)=>m(c,u(.5*h,.1*h,.02),v,0,(.2+T*.25)*h,.11*h)),c},speaker:(d,h)=>{let c=new Nt;return d.add(c),l(c,u(.45*h,.7*h,.35*h),n.dark,0,.35*h,0,0),m(c,x(.14*h,.14*h,.02,8),n.pink,0,.2*h,.18*h).rotation.x=Math.PI/2,m(c,x(.09*h,.09*h,.02,8),n.mid,0,.5*h,.18*h).rotation.x=Math.PI/2,c},container:(d,h)=>{let c=new Nt;return d.add(c),l(c,u(.7*h,.35*h,.35*h),[n.pink,n.matcha,n.tan][Math.floor(h*10)%3],0,.18*h,0,0),l(c,u(.6*h,.3*h,.3*h),n.mid,0,.5*h,0,0),c},plate:(d,h)=>{let c=new Nt;d.add(c);for(let v=0;v<3;v++)l(c,x((.4-v*.08)*h,(.4-v*.08)*h,.1*h,8),v%2?n.pink:n.deep,0,(.06+v*.11)*h,0,0);return c},cactus:(d,h)=>{let c=new Nt;return d.add(c),l(c,x(.1*h,.12*h,.8*h,6),8234602,0,.4*h,0,0),l(c,u(.3*h,.08*h,.08*h),8234602,-.2*h,.5*h,0,0),l(c,u(.08*h,.25*h,.08*h),8234602,-.33*h,.62*h,0,0),c},hedge:(d,h)=>(l(d,u(.5*h,.2*h,.5*h),n.tan,0,.1*h,0,0),l(d,M(.38*h,1),8826479,0,.5*h,0,0))},S={windmill:d=>{l(d,x(.16,.26,.8,6),n.cream,0,.4,0,0),l(d,new on(.26,.3,6),n.mid,0,.95,0,0);let h=new Nt;return h.position.set(0,.75,.22),d.add(h),l(h,u(.08,.95,.03),n.mint,0,0,0,0),l(h,u(.95,.08,.03),n.mint,0,0,0,0),c=>{h.rotation.z=c*2}},lighthouse:d=>{l(d,x(.2,.32,1.3,8),n.cream,0,.65,0,0);for(let c of[.35,.85])l(d,x(.24-c*.08,.27-c*.08,.18,8),n.pink,0,c,0,0);l(d,x(.3,.3,.1,8),n.deep,0,1.35,0,0),m(d,x(.15,.15,.25,6),n.matcha,0,1.5,0),l(d,new on(.28,.3,8),n.deep,0,1.78,0,0);let h=new Nt;return h.position.y=1.5,d.add(h),m(h,u(.9,.06,.12),n.matcha,.55,0,0),c=>{h.rotation.y=c*2}},mast:d=>{l(d,x(.04,.1,1.6,5),n.deep,0,.8,0,0);for(let c of[.6,1,1.3])l(d,u(.5-c*.2,.04,.04),n.cream,0,c,0,0);let h=l(d,M(.1),n.pink,0,1.7,0,0);return c=>h.scale.setScalar(.8+.5*Math.abs(Math.sin(2*c)))},fountain:d=>{l(d,x(.55,.6,.16,10),n.cream,0,.08,0,0),l(d,x(.1,.14,.5,6),n.cream,0,.4,0,0),l(d,x(.3,.1,.1,8),n.cream,0,.68,0,0);let h=[0,1,2].map(()=>l(d,M(.05),n.mint,0,.8,0,0));return c=>h.forEach((v,T)=>{let F=.18+.1*Math.sin(2*c+T*2.1);v.position.set(Math.cos(c+T*2.1)*F,.8+.35*Math.abs(Math.sin(2*c+T*2.1)),Math.sin(c+T*2.1)*F)})},lantern:d=>{l(d,x(.04,.05,1.2,5),n.deep,0,.6,0,0),l(d,u(.25,.04,.04),n.deep,.1,1.25,0,0);let h=new Nt;return h.position.set(.2,1.15,0),d.add(h),l(h,u(.2,.26,.2),n.cream,0,0,0,0),m(h,u(.12,.18,.12),n.matcha,0,0,0),c=>{h.rotation.z=Math.sin(2*c)*.15}},tower:d=>{l(d,u(.8,1.4,.7),n.mid,0,.7,0,0),l(d,u(.6,.8,.55),n.deep,0,1.8,0,0);for(let c=0;c<4;c++)m(d,u(.5,.07,.02),c%2?n.matcha:n.pink,0,.3+c*.3,.36);l(d,x(.02,.02,.5,4),n.cream,0,2.4,0,0);let h=l(d,M(.07),n.pink,0,2.7,0,0);return c=>h.scale.setScalar(.8+.5*Math.abs(Math.sin(3*c)))},torii:d=>{for(let c of[-.5,.5])l(d,x(.07,.09,1.2,6),n.pink,c,.6,0,0);l(d,u(1.5,.12,.14),n.pink,0,1.25,0,0),l(d,u(1.2,.08,.1),n.pink,0,1,0,0);let h=l(d,M(.1),n.matcha,0,.7,0,0);return c=>{h.position.y=.7+.1*Math.sin(2*c)}},arch:d=>{for(let c of[-.55,.55])l(d,u(.25,1.3,.25),n.cream,c,.65,0,0);l(d,u(1.4,.25,.3),n.cream,0,1.4,0,0),m(d,x(.1,.1,.05,6),n.dark,0,1.45,.17).rotation.x=Math.PI/2;let h=l(d,M(.12),n.matcha,0,.9,0,0);return c=>{h.position.y=.9+.15*Math.sin(2*c),h.rotation.y=c}},pullup:d=>{for(let c of[-.6,.6])l(d,x(.05,.06,1.5,5),n.deep,c,.75,0,0);l(d,x(.04,.04,1.3,5),n.cream,0,1.45,0,0).rotation.z=Math.PI/2;let h=new Nt;return h.position.set(0,.9,0),d.add(h),l(h,u(.14,.5,.1),n.pink,0,0,0,0),l(h,M(.1),n.pink,0,.32,0,0),c=>{h.position.y=.8+.15*Math.sin(2*c)}},camera:d=>{l(d,x(.03,.05,1,5),n.deep,0,.5,0,0);let h=new Nt;return h.position.y=1.1,d.add(h),l(h,u(.5,.3,.3),n.deep,0,0,0,0),m(h,x(.1,.1,.12,8),n.matcha,0,0,.2).rotation.x=Math.PI/2,c=>{h.rotation.y=Math.sin(c)*.7}},speakers:d=>{for(let[c,v]of[[-.3,1],[.3,.8]])l(d,u(.5,v,.4),n.dark,c,v/2,0,0),m(d,x(.15,.15,.02,8),n.pink,c,v*.3,.21).rotation.x=Math.PI/2,m(d,x(.09,.09,.02,8),n.mid,c,v*.75,.21).rotation.x=Math.PI/2;let h=l(d,M(.2,1),n.cream,0,1.4,0,0);return c=>{h.rotation.y=c*2,h.position.y=1.4+.05*Math.sin(2*c)}},globe:d=>{l(d,x(.08,.14,.8,6),n.deep,0,.4,0,0);let h=new Nt;return h.position.y=.95,d.add(h),l(h,new on(.5,.25,10),n.cream,0,0,0,0).rotation.x=Math.PI*.7,c=>{h.rotation.y=c*2}}};function E(d,h){let c=P[h]||P.mail,v=new Nt;d.add(v),l(v,x(2.3,2.1,.4,10),c.ground,0,0,0,0).scale.x=D,l(v,x(2.1,.5,1.5,10),c.under||9071171,0,-.95,0,0).scale.x=D,l(v,M(.4),7230004,1.1*D,-.9,.35,0),l(v,M(.32),7230004,-.8*D,-1,-.7,0);let T=null;if(c.cart!=="none"){let Mt=l(v,new $n(1.6,c.cart==="boat"?.12:.04,4,28),c.cart==="boat"?8368312:n.tan,0,.2,0,0);Mt.rotation.x=Math.PI/2,Mt.scale.x=D,T=new Nt,v.add(T),c.cart==="boat"?(l(T,u(.5,.14,.22),n.cream,0,.3,0,0),l(T,u(.03,.4,.03),n.deep,0,.55,0,0),l(T,u(.02,.3,.22),n.pink,0,.55,0,0)):(l(T,u(.3,.14,.2),n.mid,0,.3,0,0),l(T,M(.09),n.pink,0,.43,0,0))}let F=new Nt;F.position.set(-1.5*D,.2,-1.2),v.add(F);let R=S[c.land](F),W=new Nt;W.position.set(1.4*D,.2,1.1),v.add(W),l(W,x(.025,.025,.95,4),n.deep,0,.47,0,0);let H=new Nt;H.position.set(0,.8,0),W.add(H),l(H,u(.42,.22,.02),n.pink,.21,0,0,0);let tt=[[-1.9,.5,1],[1.85,-.6,.9],[-.8,-1.85,.8],[.9,-1.75,1],[-3.2,-.2,.9],[3.1,.6,1]].map(([Mt,pt,ot])=>{let Rt=new Nt;return Rt.position.set(Mt,.2,pt),v.add(Rt),{f:L[c.scatter](Rt,ot),ph:r()*6.28}});for(let Mt=0;Mt<9;Mt++){let pt=r()*6.28,ot=1.05+r()*.35;l(v,M(.07),Mt%2?n.pink:n.cream,Math.cos(pt)*ot*D,.22,Math.sin(pt)*ot,0)}let Q=new Nt;v.add(Q),l(Q,M(.2,1),n.pink,0,0,0,0);let $=[0,1].map(Mt=>{let pt=new Nt;v.add(pt);let ot=[-1,1].map(Rt=>{let O=new Nt;return pt.add(O),l(O,u(.22,.02,.09),n.cream,Rt*.11,0,0,0),O});return{b:pt,w:ot,ph:Mt*3.1}}),ut=[0,1,2].map(Mt=>{let pt=new Nt;return v.add(pt),l(pt,M(.26),n.cream,0,0,0,0),l(pt,M(.19),n.cream,.26,-.04,0,0),l(pt,M(.17),n.cream,-.24,-.05,0,0),{c:pt,ph:Mt*2.09,y:1.4+Mt*.6}});return v.userData.extra=[],v.userData.tick=Mt=>{v.position.y=Math.sin(Mt)*.08,T&&(T.position.set(Math.cos(Mt)*1.6*D,0,Math.sin(Mt)*1.6),T.rotation.y=-Mt),R?.(Mt),H.rotation.y=Math.sin(2*Mt)*.4,Q.position.y=3.5+Math.sin(2*Mt)*.12,Q.rotation.y=Mt;for(let pt of tt)pt.f.rotation.z=Math.sin(2*Mt+pt.ph)*.07;for(let pt of $){let ot=Mt+pt.ph;pt.b.position.set(Math.cos(ot)*2.3*D,2.6+Math.sin(2*ot)*.15,Math.sin(ot)*1.8),pt.b.rotation.y=-ot,pt.w[0].rotation.z=Math.sin(8*Mt)*.6,pt.w[1].rotation.z=-Math.sin(8*Mt)*.6}for(let pt of ut){let ot=Mt+pt.ph;pt.c.position.set(Math.cos(ot)*2.45*D,pt.y,Math.sin(ot)*1.3-.3)}for(let pt of v.userData.extra)pt(Mt)},v.userData.tick(0),v}let N={viola:(d,h,c)=>{l(d,x(.03,.03,.8,5),n.deep,h[0],.6,h[1]),l(d,u(.5,.36,.04),n.cream,h[0],1,h[1]).rotation.x=-.3;let v=l(d,u(.14,.14,.14),n.pink,c[0],.9,c[1]);return T=>{v.position.y=.9+Math.sin(2*T)*.15,v.rotation.y=T*2}},successor:(d,h,c)=>{for(let T of[h,c])l(d,u(.36,.8,.3),n.mid,T[0],.6,T[1]),l(d,u(.3,.06,.02),n.matcha,T[0],.75,T[1]+.16);let v=l(d,u(.1,.06,.02),n.pink,h[0],.55,h[1]+.16);return T=>v.scale.setScalar(Math.sin(4*T)>0?1:.3)},teraton:(d,h,c)=>{l(d,u(.4,.7,.32),n.mid,h[0],.55,h[1]),l(d,x(.02,.02,.6,4),n.cream,c[0],.5,c[1]);let v=l(d,M(.09),n.pink,c[0],.85,c[1]);return T=>v.scale.setScalar(1+Math.sin(4*T)*.4)},gym:(d,h,c)=>{let v=new Nt;v.position.set(h[0],.3,h[1]),d.add(v),l(v,x(.04,.04,.6,5),n.deep,0,0,0).rotation.z=Math.PI/2;for(let T of[-1,1])l(v,x(.16,.16,.08,6),n.mid,T*.3,0,0).rotation.z=Math.PI/2;return l(d,u(.3,.3,.3),n.tan,c[0],.35,c[1]),T=>{v.position.y=.3+Math.abs(Math.sin(2*T))*.35}},paws:(d,h,c)=>{let v=new Nt;v.position.set(h[0],.3,h[1]),d.add(v),l(v,u(.5,.1,.1),n.cream,0,0,0);for(let T of[-1,1])l(v,M(.1),n.cream,T*.27,0,0);return l(d,x(.1,.1,.03,6),n.pink,c[0],.22,c[1]),T=>{v.position.y=.3+Math.abs(Math.sin(3*T))*.25}},shield:(d,h,c)=>{for(let T=0;T<3;T++)l(d,u(.08,.5,.08),n.tan,h[0]+T*.28-.28,.45,h[1]);l(d,u(.8,.07,.05),n.tan,h[0],.55,h[1]);let v=l(d,M(.14),n.deep,c[0],.45,c[1]);return T=>{v.rotation.y=T*2,v.position.y=.45+Math.sin(2*T)*.08}},face:(d,h,c)=>{l(d,x(.03,.03,.7,5),n.deep,h[0],.55,h[1]);let v=new Nt;return v.position.set(h[0],.95,h[1]),d.add(v),l(v,u(.3,.22,.22),n.deep,0,0,0),l(v,M(.08),n.sage,0,0,.14),l(d,u(.2,.2,.03),n.pink,c[0],.35,c[1]),l(d,u(.2,.2,.03),n.cream,c[0]+.22,.33,c[1]+.1),T=>{v.rotation.y=Math.sin(T)*.8}},vinyl:(d,h,c)=>{l(d,u(.4,.6,.3),n.deep,h[0],.5,h[1]);let v=l(d,u(.1,.1,.1),n.pink,c[0],.7,c[1]),T=l(d,u(.1,.1,.1),n.matcha,c[0]+.2,.9,c[1]);return F=>{v.position.y=.7+Math.sin(2*F)*.15,T.position.y=.9+Math.cos(2*F)*.15}},ship:(d,h,c)=>{let v=new Nt;return v.position.set(h[0],.3,h[1]),d.add(v),l(v,u(.5,.14,.24),n.tan,0,0,0),l(v,x(.02,.02,.5,4),n.deep,0,.3,0),l(v,u(.02,.3,.26),n.cream,0,.32,.02),l(d,x(.25,.25,.04,8),n.mid,h[0],.2,h[1]),T=>{v.position.y=.3+Math.sin(2*T)*.05,v.rotation.z=Math.sin(2*T)*.1}},clip:(d,h,c)=>{let v=[];for(let T=0;T<3;T++)v.push(l(d,u(.42,.03,.3),T%2?n.cream:n.mint,h[0],.24+T*.04,h[1]));return T=>{v[2].rotation.y=T,v[2].position.y=.32+Math.sin(2*T)*.04}},cup:(d,h,c)=>{for(let T of[h,c])l(d,x(.13,.1,.22,8),n.cream,T[0],.32,T[1]),l(d,x(.11,.11,.02,8),n.tan,T[0],.43,T[1]);let v=l(d,M(.07),n.mint,h[0],.6,h[1]);return T=>{let F=C(T);v.position.y=.5+F*.5,v.scale.setScalar(1-F*.7)}},lab:(d,h,c)=>{l(d,x(.12,.12,.3,8),n.mint,h[0],.36,h[1]),l(d,x(.05,.1,.4,6),n.mint,c[0],.4,c[1]);let v=l(d,M(.06),n.pink,c[0],.6,c[1]);return T=>{let F=C(T);v.position.y=.5+F*.6,v.scale.setScalar(1-F*.6)}},mail:(d,h,c)=>{l(d,u(.3,.03,.2),n.cream,h[0],.22,h[1]);let v=l(d,u(.24,.03,.16),n.pink,c[0],.6,c[1]);return T=>{v.position.y=.7+Math.sin(2*T)*.2,v.rotation.y=T,v.rotation.z=Math.sin(T)*.3}}};Object.assign(N,{thesis:N.viola,chase:N.viola,emotion:N.lab,intern:N.successor,profcheck:(d,h,c)=>{let v=[0,1,2].map(T=>l(d,M(.1),14726730,h[0]+T*.28-.28,.9,h[1],0));return l(d,x(.03,.03,.7,5),n.deep,c[0],.4,c[1],0),l(d,u(.5,.3,.04),n.cream,c[0],.8,c[1],0),T=>v.forEach((F,R)=>{F.position.y=.9+.12*Math.sin(2*T+R*1.4),F.rotation.y=T})},tips:(d,h,c)=>{for(let T=0;T<3;T++)l(d,u(.5-T*.06,.12,.36),[n.pink,n.matcha,n.cream][T],h[0],.2+T*.12,h[1],0);let v=l(d,u(.16,.16,.04),n.mint,c[0],.8,c[1],0);return T=>{v.position.y=.8+.15*Math.sin(2*T),v.rotation.z=T}}});function z(d,h){let c=new Nt;h(c);let v=new rn().setFromObject(c),T=v.getSize(new B),F=v.getCenter(new B),R=new Nt;R.add(c),c.position.set(-F.x,-v.min.y,-F.z),R.scale.setScalar(Math.min(2.8/Math.max(T.x,T.z),3/T.y)),R.position.set(0,.2,0),d.add(R)}let q=Object.fromEntries(i.map(d=>[d.i,parseInt(d.color.slice(1),16)])),Z=(d,h)=>c=>{let v=new Nt;v.rotation.set(.02,.45,0),c.add(v);let T=n.sage,F=n.matcha,R=10729861,W=3.2,H=new Nt;v.add(H);let tt=new Nt;tt.rotation.x=-.32,H.add(tt),l(tt,u(W,2.1,.06),T,0,1.05,0,.02),l(tt,u(1.1,.26,.06),R,.85,2.23,0,.02),l(H,u(W,.12,.16),R,0,.04,0,0);let Q=Math.min(h.length,6),$={};h.slice(0,Q).forEach((ft,_t)=>{$[Math.floor((_t+.5)*6/Q)]=ft});let ut=[n.mint,n.pink,n.tan,n.cream,n.sage,n.mint],Mt=[0,1,2,3,4,5].map(ft=>{let _t=ft%3,lt=1.75-_t*.38,et=$[ft],Tt=new Nt;Tt.position.set(-1.12+ft*.45,.08,.1+_t*.12),Tt.rotation.z=(ft%2?1:-1)*.03,tt.add(Tt);let zt=et!==void 0?q[et]:ut[ft];if(l(Tt,u(.88,lt,.04),et!==void 0?n.cream:zt,0,lt/2,0,0),l(Tt,u(.4,.16,.04),zt,(ft*37%5-2)*.1,lt+.06,0,0),et!==void 0&&At[et]){let Qt=new Ns(At[et]);Qt.colorSpace=Pe,Qt.magFilter=be;let te=new Ee(new mi(.78,.61),new Cn({map:Qt,toneMapped:!1}));te.position.set(0,lt-.4,.03),Tt.add(te),m(Tt,u(.7,.05,.02),n.deep,0,lt-.85,.03),m(Tt,u(.5,.05,.02),n.mid,-.08,lt-.98,.03)}else{for(let Qt=0;Qt<4;Qt++)m(Tt,u(.62-Qt%2*.14,.05,.02),n.mid,-.05,lt-.4-Qt*.2,.03);l(Tt,M(.09),n.pink,.25,lt-.22,.04,0)}return{card:Tt,y0:Tt.position.y,k:ft,kid:et!==void 0}});l(tt,u(.34,.16,.1),10473927,-1,1.9,.5,0),l(tt,u(.34,.16,.1),n.pink,.55,1.9,.5,0);let pt=h.slice(0,4).map((ft,_t,lt)=>{let et=Y(ft,null,!0);return et.scale.multiplyScalar(.36),et.position.set((_t-(lt.length-1)/2)*.85,1.9,.3),v.add(et),{m:et,x:et.position.x,ph:_t*1.7}}),ot=new In;ot.moveTo(-W/2,0),ot.lineTo(-W/2,1.15),ot.lineTo(-.7,1.15),ot.lineTo(-.55,1.32),ot.lineTo(.2,1.32),ot.lineTo(.35,1.15),ot.lineTo(W/2,1.15),ot.lineTo(W/2,0),ot.closePath();let Rt=new Nt;H.add(Rt),l(Rt,new Zn(ot,{depth:.06,bevelEnabled:!1}),F,0,0,0,.02);let O=new Nt;O.position.set(0,-.12,.07),Rt.add(O),(I[d]||I.Tools)(O);let yt=[0,1,2,3].map(ft=>({m:l(v,M(.07),ft%2?n.pink:n.cream,0,0,.3),ph:ft*1.6}));c.userData.tick=ft=>{Rt.rotation.x=.72+Math.sin(2*ft)*.03;for(let _t of pt){let lt=.5+.5*Math.sin(ft+_t.ph);_t.m.position.set(_t.x,1.9+lt*1.2,.3),_t.m.rotation.z=Math.sin(2*ft+_t.ph)*.12,_t.m.rotation.y=Math.sin(ft+_t.ph)*.4}for(let _t of Mt){let lt=.5+.5*Math.sin(ft+_t.k*1.1);_t.card.position.y=_t.y0+(_t.kid?lt*.22:lt*.08),_t.card.rotation.z=(_t.k%2?1:-1)*.03+Math.sin(2*ft+_t.k)*.015}for(let _t of yt){let lt=3*ft+_t.ph;_t.m.position.set(Math.cos(lt)*1.7,3.6+Math.sin(2*lt)*.3,.3),_t.m.scale.setScalar(.7+.5*Math.sin(lt))}}};function Y(d,h,c,v=2.5){s=100+d*17;let T=new Nt,F=h||b[d];if(c)F(T);else{let ut=E(T,A[d]);z(T,F);let Mt=N[A[d]]?.(ut,[.9*D,.75],[-1*D,.65]);Mt&&ut.userData.extra.push(Mt),T.userData.tick=ut.userData.tick}let R=T.userData.tick,W=new rn;for(let ut=0;ut<8;ut++)R?.(ut*.785),T.updateMatrixWorld(!0),W.expandByObject(T);R?.(0);let H=W.getSize(new B),tt=W.getCenter(new B),Q=new Nt;Q.add(T),T.position.set(-tt.x,-W.min.y,-tt.z);let $=new Nt;return $.add(Q),$.userData.tick=T.userData.tick,$.scale.setScalar(c?2.2/Math.max(H.y,H.x*1.05,H.z*1.05):Math.min(v/Math.max(H.x,H.z),2.4/H.y)),$}let X=new Zi;X.add(new es(15332827,2175783,1.8));let rt=new ns(16773328,2.4);rt.position.set(-3,6,6),X.add(rt);let k=new Se(28,1,.1,50);k.position.set(1.4,2.5,5.2),k.lookAt(0,1.15,0),e.setClearColor(0,0);let at=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function ct(d,h,c,v=c){let T=d.getImageData(h,0,c,v),F=T.data;for(let R=0;R<F.length;R+=4){let W=(R>>2)%c,H=(R>>2)/c|0,tt=at[(H&3)*4+(W&3)]/16-.5;F[R+3]=F[R+3]>100?255:0;for(let Q=0;Q<3;Q++)F[R+Q]=Math.max(0,Math.min(255,Math.round(F[R+Q]/8+tt*.5)*8))}d.putImageData(T,h,0)}let xt=128,It=16,Ft=128,Xt=100,Kt=[],nt=[],dt=[],At=[],Dt='"M PLUS Rounded 1c", Nunito, sans-serif',Pt={work:"WORK",hacks:"HACKATHON",tools:"TOOLS",featured:"PROJECT",me:"ABOUT"},qt=(d,h)=>{let c=parseInt(d.slice(1),16);return`rgba(${c>>16},${c>>8&255},${c&255},${h})`},Yt=(d,h,c,v,T)=>{let F=d.createLinearGradient(0,0,0,c);F.addColorStop(0,v),F.addColorStop(1,T),d.fillStyle=F,d.fillRect(0,0,h,c)},U=(d,h,c,v,T)=>{d.fillStyle=v,d.fillRect(0,c*.82,h,c),d.fillStyle=T,d.fillRect(0,c*.93,h,c),d.fillStyle="rgba(11,18,14,.28)",d.beginPath(),d.ellipse(h/2,c*.87,h*.22,c*.045,0,0,7),d.fill()},ht=(d,h,c,v,T,F="#fff")=>{d.fillStyle=F;for(let R=0;R<5;R++){let W=1.5+1.5*Math.abs(Math.sin(T+R*1.3)),H=(R*29+v.i*11)%(h-16)+8,tt=c*(.3+R*37%40/100);d.fillRect(H-W,tt-.5,W*2+1,1.5),d.fillRect(H-.5,tt-W,1.5,W*2+1)}},it=(d,h,c,v,T,F,R)=>{d.fillStyle=v,d.beginPath(),d.moveTo(0,c);for(let W=0;W<=h;W+=4)d.lineTo(W,c*T+F*Math.sin(W/14+R));d.lineTo(h,c),d.fill()},st=(d,h,c,v,T="#fff")=>{d.fillStyle=T,d.beginPath(),d.arc(h,c,5*v,0,7),d.arc(h+6*v,c+1,4*v,0,7),d.arc(h-6*v,c+1,4*v,0,7),d.fill()},j={sun:(d,h,c,v,T,F)=>{let R=h*.5,W=c*.66;Yt(d,h,c,qt(v.color,1),"#f4f1dc"),d.fillStyle="rgba(255,255,255,.35)";for(let H=0;H<14;H+=2){let tt=F/7+H*Math.PI/7,Q=tt+Math.PI/14;d.beginPath(),d.moveTo(R,W),d.lineTo(R+Math.cos(tt)*h,W+Math.sin(tt)*h),d.lineTo(R+Math.cos(Q)*h,W+Math.sin(Q)*h),d.fill()}it(d,h,c,"#6f9a5c",.78,3,v.i),U(d,h,c,"#6f9a5c","#355241"),ht(d,h,c,v,F)},city:(d,h,c,v,T,F)=>{let R=v.model==="successor";Yt(d,h,c,R?"#213327":"#cfe1a8",R?"#e6afc2":"#f4f1dc"),d.fillStyle=R?"#f4f1dc":"#fff",d.beginPath(),d.arc(h*.78,c*.3,9,0,7),d.fill(),R||st(d,(T/It*(h+40)+20)%(h+40)-20,c*.22,1.2);for(let W=0;W<9;W++){let H=14+W*7%9,tt=W*15-4,Q=c*(.3+W*37%30/100);d.fillStyle=R?"#142018":"#7da38a",d.fillRect(tt,c*.85-Q,H,Q),d.fillStyle=R?"#e8e7d3":"#e9f5db";for(let $=c*.85-Q+4;$<c*.8;$+=7)for(let ut=tt+3;ut<tt+H-3;ut+=5)(ut*7+$*3)%3&&!(R&&(ut+$)%5===0&&Math.sin(F+ut)>.4)&&d.fillRect(ut,$,2,3)}U(d,h,c,R?"#213327":"#5d8a63","#142018")},crt:(d,h,c,v,T,F)=>{Yt(d,h,c,"#0b120e","#213327"),d.fillStyle="#cfe1a8",d.beginPath(),d.arc(h/2,c*.55,22,Math.PI,0),d.fill(),d.fillStyle="#0b120e";for(let R=c*.36;R<c*.55;R+=4)d.fillRect(h/2-24,R+T/It*4,48,1.6+(R-c*.36)/14);d.fillStyle="#142018",d.fillRect(0,c*.55,h,c),d.strokeStyle="rgba(207,225,168,.7)",d.lineWidth=1;for(let R=-6;R<=6;R++)d.beginPath(),d.moveTo(h/2,c*.55),d.lineTo(h/2+R*h*.22,c),d.stroke();for(let R=0;R<6;R++){let W=(R+T/It)%6/6,H=c*.55+W*W*c*.45;d.beginPath(),d.moveTo(0,H),d.lineTo(h,H),d.stroke()}d.fillStyle="rgba(11,18,14,.25)";for(let R=0;R<c;R+=3)d.fillRect(0,R,h,1)},night:(d,h,c,v,T,F)=>{Yt(d,h,c,"#142018","#355241"),d.fillStyle="#f4f1dc",d.beginPath(),d.arc(h*.74,c*.3,13,0,7),d.fill(),d.fillStyle="#d9d6b8",d.beginPath(),d.arc(h*.7,c*.27,3,0,7),d.arc(h*.78,c*.36,2,0,7),d.fill(),ht(d,h,c,v,F,"#e9f5db"),it(d,h,c,"#213327",.74,4,v.i),it(d,h,c,"#142018",.84,3,v.i+2),U(d,h,c,"#142018","#0b120e")},mood:(d,h,c,v,T,F)=>{let R=["#e6afc2","#cfe1a8","#9fd1c7","#e0b64a"],W=h/2,H=c*.6;for(let tt=0;tt<8;tt++){let Q=tt*Math.PI/4+T/It*Math.PI/2,$=Q+Math.PI/4;d.fillStyle=R[tt%4],d.beginPath(),d.moveTo(W,H),d.lineTo(W+Math.cos(Q)*h,H+Math.sin(Q)*h),d.lineTo(W+Math.cos($)*h,H+Math.sin($)*h),d.fill()}d.fillStyle="rgba(255,255,255,.25)",d.beginPath(),d.arc(W,H,30+3*Math.sin(F),0,7),d.fill(),U(d,h,c,"#a8c97f","#355241"),ht(d,h,c,v,F)},track:(d,h,c,v,T,F)=>{Yt(d,h,c,"#e9f5db","#cfe1a8"),d.fillStyle="rgba(255,255,255,.85)";for(let R of[.15,.4,.65,.88])d.beginPath(),d.arc(h*R,c*.13,4+Math.sin(F+R*9)*.8,0,7),d.fill();it(d,h,c,"#6f9a5c",.5,2,1),d.fillStyle="#e6afc2",d.beginPath(),d.moveTo(h*.42,c*.52),d.lineTo(h*.58,c*.52),d.lineTo(h*1.1,c),d.lineTo(-h*.1,c),d.fill(),d.strokeStyle="#fff",d.lineWidth=1.2;for(let R=-2;R<=2;R++)d.beginPath(),d.moveTo(h/2+R*h*.035,c*.52),d.lineTo(h/2+R*h*.3,c),d.stroke();U(d,h,c,"rgba(0,0,0,0)","rgba(0,0,0,0)")},meadow:(d,h,c,v,T,F)=>{Yt(d,h,c,"#f2c9d7","#fdf3e0");for(let R=0;R<3;R++)st(d,(R*50+T/It*(h+60))%(h+60)-30,c*(.18+R*.09),1.1);it(d,h,c,"#b8d48a",.66,4,1),it(d,h,c,"#8fb872",.78,3,3);for(let R=0;R<16;R++)d.fillStyle=R%2?"#fff":"#e6afc2",d.fillRect(R*37%h,c*(.84+R*13%10/100),2,2);U(d,h,c,"#6f9a5c","#355241"),ht(d,h,c,v,F)},sky:(d,h,c,v,T,F)=>{Yt(d,h,c,"#cfe1a8","#fdf3e0");for(let R=0;R<3;R++)st(d,(R*55+T/It*(h+70))%(h+70)-35,c*(.2+R*.15),1.6);for(let R=0;R<3;R++){let W=18+R*42,H=c*(.3+R*.08)+3*Math.sin(F+R*2);d.fillStyle="#fff",d.fillRect(W,H,14,9),d.fillStyle="#e6afc2",d.beginPath(),d.moveTo(W,H),d.lineTo(W+7,H+5),d.lineTo(W+14,H),d.fill()}it(d,h,c,"#8fb872",.8,3,2),U(d,h,c,"#6f9a5c","#355241")},tiles:(d,h,c,v,T,F)=>{d.fillStyle="#213327",d.fillRect(0,0,h,c);let R=T/It*16;for(let H=-1;H<9;H++)for(let tt=-1;tt<10;tt++){d.fillStyle=H+tt&1?"#355241":"#2c4636";let Q=tt*16+R+(H&1)*8-8,$=H*12;d.beginPath(),d.moveTo(Q,$),d.lineTo(Q+8,$+6),d.lineTo(Q,$+12),d.lineTo(Q-8,$+6),d.fill()}let W=d.createRadialGradient(h/2,c*.5,5,h/2,c*.5,h*.6);W.addColorStop(0,"rgba(233,245,219,.35)"),W.addColorStop(1,"rgba(233,245,219,0)"),d.fillStyle=W,d.fillRect(0,0,h,c),U(d,h,c,"#142018","#0b120e")},stage:(d,h,c,v,T,F)=>{Yt(d,h,c,"#0b120e","#355241");for(let R=0;R<3;R++){let W=h*(.2+R*.3),H=W+Math.sin(F+R*2.1)*34;d.fillStyle="rgba(233,245,219,.17)",d.beginPath(),d.moveTo(W-2,0),d.lineTo(W+2,0),d.lineTo(H+16,c*.85),d.lineTo(H-16,c*.85),d.fill(),d.fillStyle="#e6afc2",d.fillRect(W-3,0,6,3)}d.fillStyle="#e8e7d3";for(let R=0;R<6;R++)d.fillRect((R*23+9)%h,c*(.5+R%3*.06),2,2);U(d,h,c,"#213327","#0b120e")},sea:(d,h,c,v,T,F)=>{Yt(d,h,c,"#f2c9d7","#f4f1dc"),d.fillStyle="#fff3c4",d.beginPath(),d.arc(h*.7,c*.42,11,0,7),d.fill(),["#7fb0b8","#5d8f9c","#3d6f7c"].forEach((R,W)=>{d.fillStyle=R,d.beginPath(),d.moveTo(0,c);for(let H=0;H<=h;H+=4)d.lineTo(H,c*(.62+W*.1)+3*Math.sin(H/10-F+W));d.lineTo(h,c),d.fill()})},bamboo:(d,h,c,v,T,F)=>{Yt(d,h,c,"#f4f1dc","#cfe1a8"),d.fillStyle="rgba(255,255,255,.7)",d.beginPath(),d.arc(h/2,c*.55,24,0,7),d.fill();for(let R=0;R<9;R++){let W=R*16+4+R%2*3;d.fillStyle=R%2?"#7da66a":"#9cc47a",d.fillRect(W,0,5,c),d.fillStyle="#4b7a4f";for(let H=6+R*11%18;H<c;H+=22)d.fillRect(W-1,H,7,2)}d.fillStyle="rgba(255,255,255,.35)",d.fillRect(0,c*.5+3*Math.sin(F),h,10),U(d,h,c,"#6f9a5c","#355241")},shelves:(d,h,c,v,T,F)=>{let R=v.model==="tips";d.fillStyle=R?"#213327":"#355241",d.fillRect(0,0,h,c);let W=R?["#cfe1a8","#9fd1c7","#e9f5db","#b5c99a"]:["#e6afc2","#cfe1a8","#d9c9a0","#e0b64a"];for(let tt=0;tt<3;tt++){let Q=c*(.3+tt*.24);d.fillStyle="#8a6a43",d.fillRect(0,Q,h,3);for(let $=2,ut=0;$<h;ut++){let Mt=5+(ut*7+tt*3)%4,pt=12+(ut*5+tt*7)%9;d.fillStyle=W[(ut+tt)%4],d.fillRect($,Q-pt,Mt,pt),$+=Mt+1}}let H=d.createRadialGradient(h*.85,c*.1,2,h*.85,c*.1,50);H.addColorStop(0,`rgba(255,240,200,${.45+.08*Math.sin(F)})`),H.addColorStop(1,"rgba(255,240,200,0)"),d.fillStyle=H,d.fillRect(0,0,h,c),U(d,h,c,"#213327","#142018")},lab:(d,h,c,v,T,F)=>{Yt(d,h,c,"#142018","#213327"),d.strokeStyle="#355241",d.lineWidth=1;for(let R=0;R<h;R+=16)d.beginPath(),d.moveTo(R,0),d.lineTo(R,c),d.stroke();for(let R=0;R<c;R+=16)d.beginPath(),d.moveTo(0,R),d.lineTo(h,R),d.stroke();[["#cfe1a8",.3,0],["#e6afc2",.45,2]].forEach(([R,W,H])=>{d.strokeStyle=R,d.lineWidth=1.6,d.beginPath();for(let tt=0;tt<=h;tt+=2){let Q=Math.sin(tt/7-F+H)*6*Math.sin(tt/31+H);tt?d.lineTo(tt,c*W+Q):d.moveTo(tt,c*W+Q)}d.stroke()}),d.strokeStyle="rgba(233,245,219,.3)";for(let R=1;R<4;R++)d.beginPath(),d.arc(h*.85,c*.75,R*9+2*Math.sin(F),0,7),d.stroke();U(d,h,c,"#213327","#0b120e")}};Object.assign(j,{successor:j.city,intern:j.city,teraton:j.crt,face:j.night,emotion:j.mood,gym:j.track,paws:j.meadow,mail:j.sky,shield:j.tiles,vinyl:j.stage,chase:j.stage,ship:j.sea,cup:j.bamboo,profcheck:j.shelves,tips:j.shelves,clip:j.shelves,lab:j.lab});let bt=(d,h,c,v,T)=>{d.save(),d.beginPath(),d.rect(0,0,h,c),d.clip(),(j[v.model]||j.sun)(d,h,c,v,T,T/It*Math.PI*2),d.restore()};function mt(d,h,c,v){let T=v.title.toLowerCase()===v.short.toLowerCase(),F=(T?v.cat==="me"?v.short.toUpperCase():Pt[v.cat]||"CB":v.title).split(" "),R=[];for(let H=10;H<=18;H+=2){R.length=0;for(let tt of F){let Q=R[R.length-1];Q&&(Q+" "+tt).length<=H?R[R.length-1]=Q+" "+tt:R.push(tt)}if(R.length<=2)break}let W=19;for(d.font=`900 ${W}px ${Dt}`;W>9&&Math.max(...R.map(H=>d.measureText(H).width))>h*.86;)d.font=`900 ${--W}px ${Dt}`;d.save(),d.translate(h/2,c*(.1+R.length*.075)),d.rotate(-.05),d.textAlign="center",d.textBaseline="middle",d.lineJoin="round",R.forEach((H,tt)=>{let Q=(tt-(R.length-1)/2)*W*1;d.lineWidth=W*.3,d.strokeStyle="#0b120e",d.strokeText(H,1,Q+2),d.strokeText(H,0,Q);let $=d.createLinearGradient(0,Q-W/2,0,Q+W/2);$.addColorStop(0,"#fff"),$.addColorStop(1,v.color),d.fillStyle=$,d.fillText(H,0,Q)}),d.restore()}for(let d of i){let h=Y(d.i,null,!0);h.scale.multiplyScalar(.9),X.add(h),e.setSize(Ft,Xt,!1),k.aspect=Ft/Xt,k.updateProjectionMatrix(),k.position.set(1,1.6,4.8),k.lookAt(0,1.05,0);let c=document.createElement("canvas");c.width=Ft*It,c.height=Xt;let v=c.getContext("2d",{willReadFrequently:!0});for(let R=0;R<It;R++){let W=R/It*Math.PI*2;h.rotation.y=-.5+Math.sin(W)*.45,h.position.y=Math.sin(2*W)*.04,v.save(),v.translate(R*Ft,0),bt(v,Ft,Xt,d,R),v.restore();let H=document.createElement("canvas");H.width=Ft,H.height=Xt;let tt=H.getContext("2d",{willReadFrequently:!0});e.render(X,k),tt.drawImage(e.domElement,0,0),ct(tt,0,Ft,Xt),v.drawImage(H,R*Ft,0),v.save(),v.translate(R*Ft,0),mt(v,Ft,Xt,d),v.restore()}dt.push(c.toDataURL("image/png")),X.remove(h);let T=document.createElement("canvas");T.width=Ft,T.height=Xt,T.getContext("2d").drawImage(c,0,0);let F=T.toDataURL("image/png");nt.push(F),Kt.push(F),At[d.i]=T}k.aspect=1,k.updateProjectionMatrix(),k.position.set(1.4,2.5,5.2),k.lookAt(0,1.15,0);let St={};for(let d of t){let h=Y(0,Z(d.title,d.kids.map(T=>T.i)),!0);X.add(h),e.setSize(xt,xt,!1);let c=document.createElement("canvas");c.width=xt*It,c.height=xt;let v=c.getContext("2d",{willReadFrequently:!0});for(let T=0;T<It;T++)h.userData.tick?.(T/It*Math.PI*2),e.render(X,k),v.drawImage(e.domElement,T*xt,0),ct(v,T*xt,xt,xt);St[d.title]=c.toDataURL("image/png"),X.remove(h)}e.dispose();function Ht(d){let h;try{h=new rr({canvas:d,antialias:!1,alpha:!0})}catch{return null}let c=new Zi;c.add(new es(15332827,2175783,1.8));let v=new ns(16773328,2.4);v.position.set(-3,6,6),c.add(v);let T=new Se(28,1,.1,50);T.position.set(1.4,2.5,5.2),T.lookAt(0,1.15,0);let F=matchMedia("(prefers-reduced-motion: reduce)").matches,R=null,W=0,H=0,tt=0,Q=0,$=[];function ut(){let ot=d.clientWidth||300,Rt=d.clientHeight||300;h.setSize(Math.max(1,Math.round(ot/2)),Math.max(1,Math.round(Rt/2)),!1),T.aspect=ot/Rt,T.updateProjectionMatrix()}function Mt(ot){if(!R)return;let Rt=(ot-W)/1e3;for(let O of $)O(F?.7:Rt*1.05);R.rotation.y=-.25+(F?0:Math.sin(Rt*.6)*.22)+H*.3,R.rotation.x=tt*.12,R.position.y=F?0:Math.sin(Rt*2.2)*.05,R.scale.setScalar(F?1:1-Math.exp(-Rt*7)*Math.cos(Rt*13)),h.render(c,T)}function pt(ot){Q=document.hidden?0:requestAnimationFrame(pt),Mt(ot)}return document.addEventListener("visibilitychange",()=>{!document.hidden&&!F&&!Q&&(Q=requestAnimationFrame(pt))}),{size:ut,show(ot,Rt){R&&c.remove(R),R=new Nt,$=[];let O=Rt?Y(0,Z(Rt,ot),!0):Y(ot[0],null,!1,2.35*T.aspect);R.add(O),O.userData.tick&&$.push(O.userData.tick),R.position.x=.1,c.add(R),W=performance.now(),ut(),F?Mt(W):Q||(Q=requestAnimationFrame(pt))},point(ot,Rt){H=ot,tt=Rt}}}return{icon:Kt,art:nt,strip:dt,fstrip:St,makeStage:Ht}}var ze=[["Languages","#d98fa9"],["Backend & Cloud","#7fa65a"],["ML & Vision","#b89a55"],["Apps & Web","#5f8f8a"],["Research & Sensing","#9a7bb0"]],sg=["CED Intern","Optometry RA","Thesis"],rg=[["Python",0,null,["Optometry RA","Thesis","Memento","Emotion","Sifter","PocketPaws"]],["C#",0,null,["CED Intern"]],["JavaScript",0,null,["ProfCheck","Successor","Teraton"]],["TypeScript",0,null,["CED Intern","PocketPaws"]],["SQL",0,null,["CED Intern","Memento"]],["Java",0,null,["Battleship"]],[".NET",1,null,["CED Intern"]],["SQL Server",1,null,["CED Intern"]],["AWS",1,null,["CED Intern","PocketPaws"]],["SNS/SQS",1,"AWS",["CED Intern"]],["S3",1,"AWS",["CED Intern","PocketPaws"]],["CloudWatch",1,"AWS",["CED Intern"]],["Docker",1,null,["CED Intern"]],["FastAPI",1,null,["Sifter","PocketPaws"]],["REST APIs",1,null,["CED Intern","PocketPaws"]],["Supabase",1,null,["Teraton"]],["Vercel",1,null,["Gym&I"]],["OpenCV",2,null,["Memento","Thesis","Emotion"]],["YOLO",2,"OpenCV",["Memento","Thesis"]],["TensorFlow",2,null,["Emotion"]],["scikit-learn",2,null,["Sifter"]],["React",3,null,["CED Intern","PocketPaws"]],["Next.js",3,"React",["SeKeyity"]],["SwiftUI",3,null,["Gym&I","PocketPaws"]],["three.js",3,null,["Successor","Teraton"]],["Web Audio",3,null,["Successor"]],["JavaFX",3,null,["Battleship"]],["Chrome extension APIs",3,null,["ProfCheck"]],["OptiTrack",4,null,["Optometry RA"]],["Motive",4,"OptiTrack",["Optometry RA"]],["Pupil Labs Neon",4,null,["Optometry RA"]],["Lab Streaming Layer",4,null,["Optometry RA"]],["EEG",4,null,["Thesis"]],["Raspberry Pi",4,null,["Gym&I"]]],Ne=rg.map(([i,t,e,n])=>({name:i,cat:t,parent:e,projects:n,tier:n.some(s=>sg.includes(s))?"work":"project"})),Un=Object.fromEntries(Ne.map(i=>[i.name,i]));Ne.forEach(i=>{i.kids=Ne.filter(t=>t.parent===i.name)});var ag="http://www.w3.org/2000/svg",ve=(i,t={},e,n)=>{let s=document.createElementNS(ag,i);for(let r in t)s.setAttribute(r,t[r]);return n!=null&&(s.textContent=n),e&&e.append(s),s},oe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},og={work:"Used on the job or in research",project:"Used in a project"};function su(i){let t="wheel",e=null,n="all",s=oe("div","sk live"),r=oe("div","sk-bar"),a=oe("div","sk-views");[["wheel","Wheel"],["tree","Tree"]].forEach(([C,P])=>{let L=oe("button","sk-chip",P);L.type="button",L.dataset.view=C,a.append(L)});let o=oe("div","sk-views");[["all","All"],["work","Job & research"],["project","Projects"]].forEach(([C,P])=>{let L=oe("button","sk-chip",P);L.type="button",L.dataset.tier=C,o.append(L)}),r.append(a,o);let f=oe("div","sk-cats");ze.forEach(([C,P],L)=>{let S=oe("button","sk-chip sk-cat",C);S.type="button",S.dataset.t="cat",S.dataset.k=String(L),S.style.setProperty("--c",P),f.append(S)});let p=oe("div","sk-stage"),g=oe("div","sk-detail");g.setAttribute("aria-live","polite"),s.append(r,f,p,g);let l=()=>{if(!e)return null;let C=new Set,P=S=>{for(;S;)C.add(S.name),S=Un[S.parent]},L=S=>S.kids.forEach(E=>{C.add(E.name),L(E)});return e.t==="skill"?(P(Un[e.k]),L(Un[e.k])):e.t==="project"?Ne.filter(S=>S.projects.includes(e.k)).forEach(P):Ne.filter(S=>S.cat===+e.k).forEach(S=>C.add(S.name)),C},m=()=>{let C=l(),P=L=>(!C||C.has(L.name))&&(n==="all"||L.tier===n);p.querySelectorAll("[data-k]").forEach(L=>{let S=Un[L.dataset.k];L.classList.toggle("dim",!P(S)),L.classList.toggle("sel",!!e&&e.t==="skill"&&e.k===S.name)}),p.querySelectorAll("[data-e]").forEach(L=>L.classList.toggle("dim",!P(Un[L.dataset.e])||Un[L.dataset.e].parent&&!P(Un[Un[L.dataset.e].parent]))),s.querySelectorAll("[data-view]").forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.view===t))),s.querySelectorAll("[data-tier]").forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.tier===n))),s.querySelectorAll(".sk-cat").forEach(L=>L.setAttribute("aria-pressed",String(!!e&&e.t==="cat"&&e.k===L.dataset.k))),x()},u=C=>{let P=i[C]||{title:C,color:"#cfe1a8"},L=oe("button","sk-pj",P.title);return L.type="button",L.dataset.t="project",L.dataset.k=C,L.style.setProperty("--c",P.color),L},x=()=>{if(g.replaceChildren(),!e){g.append(oe("p","sk-hint","Select a skill to see where I used it, or a project to see what it used. Dark ring: used on the job or in research."));return}let C=oe("p","sk-head");if(e.t==="skill"){let L=Un[e.k];C.append(oe("b","",L.name),` \xB7 ${ze[L.cat][0]} \xB7 ${og[L.tier]}`),g.append(C),L.parent&&g.append(oe("p","sk-note",`Part of ${L.parent}`));let S=oe("p","sk-row");S.append(oe("span","sk-lab","Used in")),L.projects.forEach(E=>S.append(u(E))),g.append(S)}else if(e.t==="project"){let L=i[e.k]||{title:e.k};C.append(oe("b","",L.title)," \xB7 skills used"),g.append(C);let S=oe("p","sk-row");Ne.filter(E=>E.projects.includes(e.k)).forEach(E=>{let N=oe("button","sk-pj",E.name);N.type="button",N.dataset.t="skill",N.dataset.k=E.name,N.style.setProperty("--c",ze[E.cat][1]),S.append(N)}),g.append(S)}else C.append(oe("b","",ze[+e.k][0]),` \xB7 ${Ne.filter(L=>L.cat===+e.k).length} skills`),g.append(C);let P=oe("button","sk-chip","Clear");P.type="button",P.dataset.t="clear",g.append(P)},M=C=>6+2.4*Math.min(C.projects.length,4),y=(C,P,L,S,E)=>{let N=ve("g",{class:"sknode","data-k":P.name,"data-t":"skill",tabindex:0,role:"button","aria-label":`${P.name}, ${ze[P.cat][0]}, used in ${P.projects.length} project${P.projects.length>1?"s":""}`},C);return ve("circle",{cx:L,cy:S,r:M(P),fill:ze[P.cat][1],class:P.tier==="work"?"work":""},N),E(N),N},_=()=>{let C=ve("svg",{viewBox:"40 30 700 700",role:"group","aria-label":"Skill wheel",class:"wheel"}),P=390,L=380,S=80,E=[150,205];ze.forEach(([,z],q)=>{let Z=(-90+q*72)*Math.PI/180,Y=Z+72*Math.PI/180,X=52,rt=312,k=(at,ct)=>`${P+at*Math.cos(ct)} ${L+at*Math.sin(ct)}`;ve("path",{d:`M${k(X,Z)}L${k(rt,Z)}A${rt} ${rt} 0 0 1 ${k(rt,Y)}L${k(X,Y)}A${X} ${X} 0 0 0 ${k(X,Z)}Z`,fill:z,"fill-opacity":.1},C)});let N={};return ze.forEach(([,z],q)=>{let Z=Ne.filter(ct=>ct.cat===q),Y=-90+q*72,X=(Y+36)*Math.PI/180,rt=P+S*Math.cos(X),k=L+S*Math.sin(X);N["cat"+q]=[rt,k,z],ve("line",{x1:P,y1:L,x2:rt,y2:k,stroke:z,"stroke-width":3,"stroke-opacity":.5},C);let at=[];Z.filter(ct=>!ct.parent).forEach(ct=>{at.push(ct,...Z.filter(xt=>xt.parent===ct.name))}),at.forEach((ct,xt)=>{let It=(Y+(xt+.5)*72/at.length)*Math.PI/180,Ft=E[xt%2];N[ct.name]=[P+Ft*Math.cos(It),L+Ft*Math.sin(It),It,z]})}),Ne.forEach(z=>{let[q,Z,,Y]=N[z.name],[X,rt]=z.parent?N[z.parent]:N["cat"+z.cat];ve("line",{x1:X,y1:rt,x2:q,y2:Z,stroke:Y,"stroke-width":2,"stroke-opacity":.55,"data-e":z.name},C)}),ze.forEach((z,q)=>{let[Z,Y,X]=N["cat"+q];ve("circle",{cx:Z,cy:Y,r:13,fill:X,class:"hub"},C)}),Ne.forEach(z=>{let[q,Z,Y]=N[z.name],X=Y*180/Math.PI,rt=Math.cos(Y)<0,k=M(z)+7;y(C,z,q,Z,at=>{let ct=ve("text",{transform:`translate(${q} ${Z}) rotate(${rt?X+180:X})`,x:rt?-k:k,y:5,"text-anchor":rt?"end":"start"},at,z.name)})}),ve("circle",{cx:P,cy:L,r:40,class:"core"},C),ve("text",{x:P,y:L+5,"text-anchor":"middle",class:"core-t"},C,"Chase"),C},I=()=>{let P=[48,190,360,520],L=0,S={},E={},N=(k,at)=>{E[k.name]=at,k.kids.length?(k.kids.forEach(ct=>N(ct,at+1)),S[k.name]=(S[k.kids[0].name]+S[k.kids[k.kids.length-1].name])/2):S[k.name]=L++*27},z={};ze.forEach((k,at)=>{Ne.filter(xt=>xt.cat===at&&!xt.parent).forEach(xt=>N(xt,2));let ct=Ne.filter(xt=>xt.cat===at&&!xt.parent);z[at]=(S[ct[0].name]+S[ct[ct.length-1].name])/2,L+=.6});let q=L*27+20,Z=ve("svg",{viewBox:`0 0 700 ${q+20}`,role:"group","aria-label":"Skill tree"}),Y=ve("g",{transform:"translate(0 20)"},Z),X=(k,at,ct,xt,It,Ft)=>ve("path",{d:`M${k} ${at}C${(k+ct)/2} ${at} ${(k+ct)/2} ${xt} ${ct} ${xt}`,fill:"none",stroke:It,"stroke-width":2,"stroke-opacity":.6,...Ft?{"data-e":Ft}:{}},Y),rt=(z[0]+z[4])/2;return ze.forEach(([,k],at)=>{X(P[0],rt,P[1],z[at],k)}),Ne.forEach(k=>{let at=E[k.name],ct=ze[k.cat][1];at===2?X(P[1],z[k.cat],P[2],S[k.name],ct,k.name):X(P[at-1],S[k.parent],P[at],S[k.name],ct,k.name)}),ze.forEach(([k,at],ct)=>{ve("circle",{cx:P[1],cy:z[ct],r:10,fill:at,class:"hub"},Y);let xt=ve("g",{"data-cat":ct,class:"catlab"},Y);ve("text",{x:P[1]-16,y:z[ct]+5,"text-anchor":"end"},xt,k.split(" & ")[0].replace("Research","Research"))}),ve("circle",{cx:P[0],cy:rt,r:24,class:"core"},Y),ve("text",{x:P[0],y:rt+5,"text-anchor":"middle",class:"core-t"},Y,"Chase"),Ne.forEach(k=>{let at=E[k.name];y(Y,k,P[at],S[k.name],ct=>ve("text",{x:P[at]+M(k)+7,y:S[k.name]+5},ct,k.name))}),Z},A=()=>{p.replaceChildren(t==="wheel"?_():I()),m()},b=(C,P)=>{e=e&&e.t===C&&e.k===P?null:{t:C,k:P},m()};s.addEventListener("click",C=>{let P=C.target.closest("[data-view],[data-tier],[data-t]");!P||!s.contains(P)||(P.dataset.view?(t=P.dataset.view,A()):P.dataset.tier?(n=P.dataset.tier,m()):P.dataset.t==="clear"?(e=null,m()):b(P.dataset.t,P.dataset.k))}),s.addEventListener("keydown",C=>{(C.key==="Enter"||C.key===" ")&&C.target.closest?.(".sknode")&&(C.preventDefault(),C.stopPropagation(),C.target.closest(".sknode").dispatchEvent(new Event("click",{bubbles:!0})))}),A();let D=oe("div","sk-list");return ze.forEach(([C],P)=>{let L=oe("p","chips");L.append(oe("b","sk-lab",C)),Ne.filter(S=>S.cat===P).forEach(S=>L.append(oe("span","",S.name))),D.append(L)}),{graph:s,list:D}}var Jt=(i,t=document)=>t.querySelector(i),lg=document.getElementById("reach"),$t=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},cg=[...document.querySelectorAll("#s-works .proj"),Jt("#s-about"),Jt("#s-contact")],Nn=cg.map((i,t)=>({i:t,el:i,model:i.dataset.model,title:i.dataset.name||i.querySelector("h3").textContent,short:i.dataset.short,color:i.dataset.color||"#cfe1a8",cat:i.dataset.cat||"me",meta:i.dataset.meta||i.querySelector(".meta")?.textContent||"",blurb:i.dataset.blurb||"",link:i.dataset.link||i.querySelector(".links a.btn")?.href||""})),lo=i=>Nn.find(t=>t.el.id===i),hg=100,ug={Experience:'<path d="M3 8h18v12H3zM9 8V5h6v3M3 13h18"/>',Hackathons:'<path d="M13 2 5 14h6l-1 8 9-13h-6z"/>',Tools:'<path d="M14.5 3.5a5 5 0 0 0-4.7 6.6L3 17l4 4 6.9-6.8a5 5 0 0 0 6.6-4.7l-3.4 3.4-3-1-1-3z"/>'},dg='<svg class="fshape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q0 0 8 0H36Q41 0 43 5L46 13H92Q100 13 100 21V92Q100 100 92 100H8Q0 100 0 92Z" fill="#8fb07a" stroke="#6f8f66" stroke-width="1.4"/><rect x="0" y="21" width="100" height="79" rx="8" fill="#cfe1a8" stroke="#6f8f66" stroke-width="1.4"/><rect x="10" y="28" width="30" height="5" rx="2.5" fill="#6f8f66" fill-opacity=".55"/></svg>',zl=(i,t,e,n="projects")=>({folder:!0,icon:ug[i],i:hg++,title:i,short:i,color:e,kids:t,meta:`${t.length} ${n}`,blurb:t.map(s=>s.short).join(" \xB7 ")}),ps=[lo("s-about"),zl("Experience",Nn.filter(i=>i.cat==="work"),"#E6AFC2","roles"),...Nn.filter(i=>i.cat==="featured"),zl("Hackathons",Nn.filter(i=>i.cat==="hacks"),"#E6AFC2"),zl("Tools",Nn.filter(i=>i.cat==="tools"),"#CFE1A8"),lo("s-contact")],ti=null,ds=null,Fe=!1;try{Fe=localStorage.getItem("mute")==="1"}catch{}function Zl(){return ti||(ti=new(window.AudioContext||window.webkitAudioContext),ds=ti.createGain(),ds.gain.value=Fe?0:1,ds.connect(ti.destination)),ti.state==="suspended"&&ti.resume(),ti}function Ti(i,t,e,n,s,r="triangle"){let a=Zl(),o=a.createOscillator(),f=a.createGain(),p=a.currentTime+e;o.type=r,o.frequency.setValueAtTime(i,p),o.frequency.exponentialRampToValueAtTime(t,p+n*.8),f.gain.setValueAtTime(1e-4,p),f.gain.exponentialRampToValueAtTime(s,p+.006),f.gain.exponentialRampToValueAtTime(1e-4,p+n),o.connect(f).connect(ds),o.start(p),o.stop(p+n+.03)}function ru(i,t,e=.6,n=.09){Ti(i,i*.998,t,e,n,"sine"),Ti(i*4,i*4,t,e*.12,n*.4,"sine")}var $l={boot(){[659,784,988,1319].forEach((i,t)=>ru(i,t*.12,.7))},tick(){Ti(1e3,1e3,0,.03,.05,"square")},snap(){Ti(1250,950,0,.06,.07)},select(){Ti(700,1050,0,.09,.09),Ti(1050,1400,.08,.12,.08),ru(1568,.17,.5,.05)},back(){Ti(900,560,0,.12,.08)}},Fn=i=>{!Fe&&ti&&$l[i]()},au=!1;function hu(){au||(au=!0,Fe||(Zl(),$l.boot()))}addEventListener("pointerdown",hu,{once:!0});addEventListener("keydown",hu,{once:!0});var ar=Jt("#dash"),Ai=Jt("#topscr"),Qe=Jt("#banner"),_e=Jt("#manual"),ao=Jt("#mframe"),wi=Jt("#list"),co=Jt("#body"),oo=Jt("#toc"),ro=Jt("#bubble"),ei=(i,t="currentColor")=>`<svg viewBox="0 0 24 24" fill="${t}" aria-hidden="true">${i}</svg>`,Jl=[],Kl=[],Vl=[],Gl={},or=null,_n="row",Ri=null,Ve=0,xn="home",He=ps,lr=()=>5,Wl=(i,t)=>{let e=new Image;return e.alt="",e.src=i,t&&(e.className=t),e},fg=i=>Kl[i.i],ou=i=>Jl[i.i],ni=$t("div","toast");ni.setAttribute("role","status");Jt("#applets").closest(".screen").append(ni);var uu=()=>{let i=window.open("","_blank");return i&&(i.opener=null),t=>{if(!i){location.href=t;return}i.location.href=t,t.startsWith("mailto")&&setTimeout(()=>i.close(),900)}},Xl,Hl=!1,lu=(i,t)=>{if(Hl)return;Hl=!0;let e=uu();ni.textContent=i,ni.classList.add("on"),clearTimeout(Xl),setTimeout(()=>{Hl=!1,ni.classList.remove("on"),e(t)},450)},pg=[["Settings and help","#cfe1a8",ei('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),()=>mu()],["Chase Beeler","#e6afc2",ei('<circle cx="12" cy="12" r="10"/><circle cx="8.6" cy="10" r="1.5" fill="#142018"/><circle cx="15.4" cy="10" r="1.5" fill="#142018"/><path d="M7.5 14.5c1.2 2.4 7.8 2.4 9 0" stroke="#142018" stroke-width="1.8" fill="none" stroke-linecap="round"/>'),()=>yg(0)],["Skills","#bdea9b",ei('<path d="M12 12 12 4.5M12 12 5.5 16.5M12 12 18.5 16.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4.5" r="2.2"/><circle cx="5.5" cy="16.5" r="2.2"/><circle cx="18.5" cy="16.5" r="2.2"/><circle cx="12" cy="20.5" r="1.4"/>'),()=>Sg()],["Resume","#f4d9a0",ei('<path d="M6 2h9l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm2 9v2h9v-2zm0 4v2h9v-2zm0-8v2h4V7z" fill-rule="evenodd"/>'),()=>pu()],["Email","#9fd7e6",ei('<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.5 2.2 7.5 5.6 7.5-5.6" fill-rule="evenodd"/>'),()=>lu("Opening your mail app\u2026",lo("s-contact").el.querySelector('a[href^="mailto:"]').href)],["GitHub","#b5c99a",ei('<path d="M8 6 2.5 12 8 18M16 6l5.5 6L16 18M14 4l-4 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),()=>lu("Opening GitHub\u2026","https://github.com/chaseum")],["Sound on","#f4f1dc",ei('<path d="M3 9v6h4l5 4V5L7 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),()=>nc()]],mg='<path d="M3 9v6h4l5 4V5L7 9zM16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',gg='<path d="M3 9v6h4l5 4V5L7 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',Ei;pg.forEach(([i,t,e,n])=>{let s=$t("button","applet");s.type="button",s.ariaLabel=i,s.dataset.tip=i,s.style.setProperty("--c",t),s.innerHTML=e,(i==="Email"||i==="GitHub")&&(s.classList.add("wide"),s.append($t("span","lbl",i))),s.addEventListener("click",r=>{if(i.startsWith("Sound")){n();return}r.detail>1||(Fn("select"),n())}),i.startsWith("Sound")&&(Ei=s),Jt("#applets").append(s)});Jt("#vRow").addEventListener("click",()=>jl("row"));Jt("#vGrid").addEventListener("click",()=>jl("grid"));function ms(){let i=wi.contains(document.activeElement)||document.activeElement===Jt("#back");wi.replaceChildren(),wi.className="list "+_n;let t=lr(),e=_n==="grid"?Math.max(t*3,Math.ceil(He.length/t)*t):He.length;for(let n=0;n<e;n++){let s=$t("li");if(n<He.length){let r=He[n],a=$t("button","tile"+(r.folder?" folder":""));if(a.type="button",a.style.setProperty("--c",r.color),a.style.setProperty("--i",n),a.setAttribute("aria-label",r.title),r.folder&&Gl[r.title]){let o=$t("span","spr");o.style.backgroundImage=`url(${Gl[r.title]})`,a.append(o)}else if(r.folder){a.insertAdjacentHTML("beforeend",dg);let o=$t("span","ficon");o.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${r.icon}</svg>`,a.append(o)}else if(Vl.length){let o=$t("span","spr");o.style.backgroundImage=`url(${Vl[r.i]})`,a.append(o),a.append($t("span","rib",r.short),$t("span","badge",(r.cat||"me")[0].toUpperCase()),$t("span","seal"),$t("span","code",`CB-${r.short.replace(/[^A-Za-z0-9]/g,"").toUpperCase()}-USA`))}else a.append(Kl.length?Wl(fg(r)):$t("span","ph",r.short[0]));a.addEventListener("click",()=>n===Ve?Ql(r):fs(n)),a.addEventListener("pointerenter",o=>{o.pointerType==="mouse"&&!Yl&&n!==Ve&&fs(n,!1)}),s.append(a)}else s.className="ghost";wi.append(s)}wi.style.setProperty("--cols",t),Jt("#back").hidden=!Ri;for(let[n,s]of[[Jt("#vRow"),"row"],[Jt("#vGrid"),"grid"]])n.classList.toggle("on",_n===s),n.setAttribute("aria-pressed",String(_n===s));fs(Math.min(Ve,He.length-1),i,!0)}var ho=()=>[...wi.querySelectorAll(".tile")];function fs(i,t=!0,e=!1){if(i<0||i>=He.length)return;!e&&i!==Ve&&Fn("snap"),Ve=i,ho().forEach((s,r)=>{s.classList.toggle("on",r===i),s.tabIndex=r===i?0:-1}),co.style.setProperty("--sel",i),wi.style.setProperty("--sel",i),e||(ro.classList.remove("swing"),ro.offsetWidth,ro.classList.add("swing"));let n=He[i];Jt("#bt").textContent=n.title,Jt("#bs").textContent=n.meta,Jt("#more").hidden=!!n.folder,ro.hidden=!1,co.classList.toggle("gridv",_n==="grid"),Jt("#edgeL").classList.toggle("off",i===0),Jt("#edgeR").classList.toggle("off",i===He.length-1),_g(n),t&&ho()[i]?.focus({preventScroll:!0})}var du=$t("canvas","stage");function _g(i){Qe.replaceChildren(),Qe.style.setProperty("--c",i.color),Qe.classList.add("isfolder");let t=$t("div","logo"),e=$t("h2");i.title.split(" ").reduce((s,r)=>{let a=s[s.length-1];return a&&(a+" "+r).length<=11?s[s.length-1]=a+" "+r:s.push(r),s},[]).forEach((s,r)=>{r&&e.append(document.createElement("br")),e.append(s)});let n=$t("p","",i.blurb);n.prepend($t("b","tag",i.short));for(let s of["d1","d2","d3","d4"]){let r=$t("i",s);r.setAttribute("aria-hidden","true"),n.append(r)}if(t.append(e,n),i===ps[0]&&t.append(lg),Qe.append($t("div","glow"),t),or)Qe.append(du),or.show(i.folder?i.kids.slice(0,4).map(s=>s.i):[i.i],i.folder?i.title:null);else if(i.folder){let s=$t("div","collage");i.kids.forEach(r=>s.append(Wl(ou(r)))),Qe.append(s)}else Jl.length&&Qe.append(Wl(ou(i),"art"));Qe.classList.remove("pop"),Qe.offsetWidth,Qe.classList.add("pop")}function jl(i){xn==="manual"&&fo(),i!==_n&&(_n=i,Fn("tick"),ms())}function xg(i){Ri=i,He=i.kids,Ve=0,Fn("select"),ms()}function fu(){if(xn==="manual")return fo();if(!Ri)return;let i=Ri;Ri=null,He=ps,Ve=ps.indexOf(i),Fn("back"),ms()}function yg(i){xn==="manual"&&fo(),Ri=null,He=ps,Ve=i,ms()}function Ql(i=He[Ve]){if(xn==="home"){if(i.folder)return xg(i);if(!i.link)return tc(i);vg(i)}}function vg(i){if(Ai.classList.contains("flash"))return;let t=uu(),e=ho()[He.indexOf(i)];Fn("select"),e?.classList.add("launch"),Ai.classList.add("flash"),setTimeout(()=>{Ai.classList.remove("flash"),e?.classList.remove("launch"),t(i.link)},420)}var ql=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";function Mg(i){let t=i.el,e=[];if(t.classList.contains("proj")){e.push({t:"Overview",n:[...t.querySelectorAll(":scope > p:not(.meta):not(.links), :scope > ul.impact")]}),t.querySelectorAll(".case dl > div").forEach(s=>e.push({t:s.querySelector("dt").textContent,n:[s.querySelector("dd")]}));let n=t.querySelector(".links");n&&e.push({t:"Links",n:[n]})}else{let n={t:"Overview",n:[]};e.push(n),[...t.children].forEach(s=>{s.tagName!=="H2"&&(s.tagName==="H3"?(n={t:s.textContent,n:[]},e.push(n)):n.n.push(s))})}return e.filter(n=>n.n.length)}function uo(i,t,e,n){if(xn="manual",Ai.classList.add("reading"),ar.classList.add("reading"),_e.replaceChildren(),_e.classList.remove("skillmap","resume"),_e.hidden=!1,ao.hidden=!1,Qe.hidden=!0,_e.style.setProperty("--c",n||"#e6afc2"),ao.style.setProperty("--c",n||"#e6afc2"),_e.append($t("h2","",i)),t){let r=$t("p","meta");t.split(" \xB7 ").forEach(a=>r.append($t("span","",a))),_e.append(r)}oo.replaceChildren($t("p","tochead","Table of contents")),e.forEach((r,a)=>{let o=$t("section");o.id="sec"+a,o.style.setProperty("--k",a),(r.t!=="Overview"||e.length>1)&&o.append($t("h3","",r.t));let f=$t("div","bub");r.n.forEach(g=>f.append(g.isConnected?g.cloneNode(!0):g)),o.append(f),_e.append(o);let p=$t("button","tocrow",r.t);p.type="button",p.addEventListener("click",()=>{Fn("tick"),_e.scrollTo({top:o.offsetTop-_e.offsetTop-6,behavior:ql()}),f.classList.remove("pulse"),f.offsetWidth,f.classList.add("pulse")}),oo.append(p)});let s=()=>ao.classList.toggle("more",_e.scrollHeight-_e.scrollTop-_e.clientHeight>8);_e.onscroll=s,setTimeout(s,60),_e.scrollTop=0,co.hidden=!0,oo.hidden=!1,Jt("#open").hidden=!0,Jt("#back").hidden=!1,Fn("select"),_e.focus({preventScroll:!0})}function tc(i=He[Ve]){i.folder||xn!=="home"||uo(i.title,i.meta,Mg(i),i.color)}function Sg(){if(xn!=="home")return;let i=Object.fromEntries(Nn.filter(e=>e.el.classList.contains("proj")).map(e=>[e.short,{title:e.title,color:e.color}])),t=su(i);uo("Skills","",[{t:"Skill map",n:[t.graph]},{t:"All skills",n:[t.list]}],"#bdea9b"),_e.classList.add("skillmap")}function pu(){if(xn!=="home")return;let i=s=>{let r=$t("div","job");return r.append($t("h4","",s.el.querySelector("h3").textContent),$t("p","when",s.el.querySelector(".meta").textContent),s.el.querySelector(".impact").cloneNode(!0)),r},t=Nn.filter(s=>s.el.querySelector(".impact")),e=[...lo("s-about").el.querySelectorAll("h3")].find(s=>s.textContent==="Education"),n=$t("div","job");for(let s=e.nextElementSibling;s&&s.tagName==="P";s=s.nextElementSibling)n.append(s.cloneNode(!0));uo("Resume","",[{t:"Experience",n:t.filter(s=>s.cat==="work").map(i)},{t:"Projects",n:t.filter(s=>s.cat!=="work").map(i)},{t:"Other work",n:[...document.querySelectorAll("#s-jobs .job")]},{t:"Education",n:[n]}],"#f4d9a0"),_e.classList.add("resume"),history.replaceState(null,"","#resume")}function fo(){location.hash==="#resume"&&history.replaceState(null,"",location.pathname+location.search),xn="home",Ai.classList.remove("reading"),ar.classList.remove("reading"),_e.hidden=!0,ao.hidden=!0,Qe.hidden=!1,co.hidden=!1,oo.hidden=!0,Jt("#open").hidden=!1,Jt("#back").hidden=!Ri,Fn("back"),ho()[Ve]?.focus({preventScroll:!0})}function mu(){let i=$t("ul","keys");[["Arrows or WASD","Move"],["Enter","Open"],["M","Details"],["Esc / B","Back"],["V","Row or grid view"],["N","Sound on/off"]].forEach(([n,s])=>{let r=$t("li");r.append($t("b","",n),s),i.append(r)});let t=$t("button","btn");t.type="button",t.id="sndh",t.addEventListener("click",nc);let e=$t("div");e.append(t),uo("Settings and help","",[{t:"Controls",n:[i]},{t:"Sound",n:[e]}]),ec()}function ec(){let i=Jt("#sndh");if(i&&(i.textContent=Fe?"Sound: off":"Sound: on"),!Ei)return;let t=Fe?"Sound off":"Sound on";Ei.ariaLabel=t,Ei.dataset.tip=t,Ei.setAttribute("aria-pressed",String(!Fe)),Ei.classList.toggle("muted",Fe),Ei.innerHTML=ei(Fe?mg:gg)}function nc(){Fe=!Fe;try{localStorage.setItem("mute",Fe?"1":"0")}catch{}ds&&(ds.gain.value=Fe?0:1),Fe||(Zl(),$l.select()),ec(),ni.textContent=Fe?"Sound off":"Sound on",ni.classList.add("on"),clearTimeout(Xl),Xl=setTimeout(()=>ni.classList.remove("on"),900)}ec();Jt("#open").addEventListener("click",()=>Ql());Jt("#more").addEventListener("click",()=>tc());Jt("#back").addEventListener("click",fu);Jt("#edgeL").addEventListener("click",()=>fs(Ve-1));Jt("#edgeR").addEventListener("click",()=>fs(Ve+1));var Yl=!1,ic=i=>{Yl!==i&&(Yl=i,document.body.classList.toggle("kbd",i))};addEventListener("pointerdown",()=>ic(!1),!0);addEventListener("keydown",i=>{if(!i.metaKey&&!i.ctrlKey&&!i.altKey&&i.key.length>0&&i.key!=="Shift"&&i.key!=="Control"&&i.key!=="Alt"&&i.key!=="Meta"&&ic(!0),ar.hidden||i.metaKey||i.ctrlKey||i.altKey)return;let t=i.key;if(i.repeat&&!/^(Arrow|[wasd]$)/i.test(t)){(t==="Enter"||t===" ")&&i.target.closest?.("button, a")&&i.preventDefault();return}if(t==="n"||t==="N"){nc();return}if(xn==="manual"){t==="Escape"||t==="Backspace"||t==="b"||t==="B"?(i.preventDefault(),fo()):t==="ArrowDown"||t==="s"||t==="S"?(i.preventDefault(),_e.scrollBy({top:60,behavior:ql()})):(t==="ArrowUp"||t==="w"||t==="W")&&(i.preventDefault(),_e.scrollBy({top:-60,behavior:ql()}));return}let e=lr(),n={w:"ArrowUp",a:"ArrowLeft",s:"ArrowDown",d:"ArrowRight"}[t.toLowerCase()]||t,s={ArrowRight:1,ArrowLeft:-1,ArrowDown:_n==="grid"?e:0,ArrowUp:_n==="grid"?-e:0}[n];if(s!==void 0)i.preventDefault(),s&&fs(Ve+s);else if(t==="Enter"||t===" "){if(i.target.closest?.("button, a")&&!i.target.classList.contains("tile"))return;i.preventDefault(),Ql()}else t==="m"||t==="M"?tc():t==="v"||t==="V"?jl(_n==="row"?"grid":"row"):t==="Escape"||t==="Backspace"||t==="b"||t==="B"?(i.preventDefault(),fu()):(t==="?"||t==="h"||t==="H")&&mu()});addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(i.movementX||i.movementY)&&ic(!1),Ai.style.setProperty("--px",((i.clientX/innerWidth-.5)*2).toFixed(3)),Ai.style.setProperty("--py",((i.clientY/innerHeight-.5)*2).toFixed(3)),or?.point((i.clientX/innerWidth-.5)*2,(i.clientY/innerHeight-.5)*2)});var cu=lr();addEventListener("resize",()=>{or?.size(),lr()!==cu&&(cu=lr(),ms())});var gu=()=>{let i=new Date;Jt("#time").textContent=`${String(i.getHours()).padStart(2,"0")} ${String(i.getMinutes()).padStart(2,"0")}`,Jt("#date").textContent=`${i.getMonth()+1}/${i.getDate()} (${i.toLocaleDateString("en",{weekday:"short"})})`};gu();setInterval(gu,2e4);Jt("#coins").textContent=Nn.length;(async()=>{let i;addEventListener("pointerdown",()=>i?.(),{once:!0}),addEventListener("keydown",()=>i?.(),{once:!0});let[t]=await Promise.all([iu(Nn,ps.filter(n=>n.folder)),new Promise(n=>{i=n,setTimeout(n,1500)})]);t&&(Kl=t.icon,Jl=t.art,Vl=t.strip,Gl=t.fstrip,or=t.makeStage(du)),ms(),ar.hidden=!1,document.documentElement.classList.add("dash-on"),requestAnimationFrame(()=>ar.classList.add("in")),location.hash==="#resume"&&pu();let e=Jt("#boot");e&&(e.classList.add("done"),setTimeout(()=>e.remove(),600))})().catch(i=>{console.error(i),document.documentElement.classList.add("plain-view")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
