var Wl=0,pc=1,Xl=2;var mc=1,ql=2,xn=3,In=0,Re=1,yn=2,Fn=0,mi=1,gc=2,_c=3,xc=4,Yl=5,Kn=100,Zl=101,$l=102,Jl=103,Kl=104,jl=200,Ql=201,th=202,eh=203,Wr=204,Xr=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,ch=212,lh=213,hh=214,Ma=0,Sa=1,ba=2,gi=3,Ea=4,Ta=5,wa=6,Aa=7,yc=0,uh=1,dh=2,On=0,fh=1,ph=2,mh=3,gh=4,_h=5,xh=6,yh=7;var vc=300,Mi=301,Si=302,Ra=303,Ca=304,cr=306,qr=1e3,Jn=1001,Yr=1002,we=1003,vh=1004;var lr=1005;var je=1006,Ia=1007;var ii=1008;var pn=1009,Mc=1010,Sc=1011,hs=1012,Pa=1013,si=1014,vn=1015,us=1016,La=1017,Da=1018,ds=1020,bc=35902,Ec=35899,Tc=1021,wc=1022,ze=1023,Ji=1026,fs=1027,Ac=1028,Ua=1029,Rc=1030,Na=1031;var Fa=1033,hr=33776,ur=33777,dr=33778,fr=33779,Oa=35840,Ba=35841,ka=35842,za=35843,Ha=36196,Va=37492,Ga=37496,Wa=37808,Xa=37809,qa=37810,Ya=37811,Za=37812,$a=37813,Ja=37814,Ka=37815,ja=37816,Qa=37817,to=37818,eo=37819,no=37820,io=37821,so=36492,ro=36494,ao=36495,oo=36283,co=36284,lo=36285,ho=36286;var Ns=2300,Zr=2301,Gr=2302,nc=2400,ic=2401,sc=2402;var Mh=3200,Sh=3201;var Cc=0,bh=1,Bn="",Oe="srgb",_i="srgb-linear",Fs="linear",se="srgb";var fi=7680;var rc=519,Eh=512,Th=513,wh=514,Ic=515,Ah=516,Rh=517,Ch=518,Ih=519,ac=35044;var Pc="300 es",un=2e3,Os=2001;var Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Co=Math.PI/180,$r=180/Math.PI;function ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Uu(i,t){return(i%t+t)%t}function Io(i,t,e){return(1-e)*i+e*t}function As(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let d=n[s+0],u=n[s+1],m=n[s+2],c=n[s+3],p=r[a+0],h=r[a+1],x=r[a+2],M=r[a+3];if(o===0){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=c;return}if(o===1){t[e+0]=p,t[e+1]=h,t[e+2]=x,t[e+3]=M;return}if(c!==M||d!==p||u!==h||m!==x){let y=1-o,_=d*p+u*h+m*x+c*M,C=_>=0?1:-1,A=1-_*_;if(A>Number.EPSILON){let N=Math.sqrt(A),D=Math.atan2(N,_*C);y=Math.sin(y*D)/N,o=Math.sin(o*D)/N}let b=o*C;if(d=d*y+p*b,u=u*y+h*b,m=m*y+x*b,c=c*y+M*b,y===1-o){let N=1/Math.sqrt(d*d+u*u+m*m+c*c);d*=N,u*=N,m*=N,c*=N}}t[e]=d,t[e+1]=u,t[e+2]=m,t[e+3]=c}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],d=n[s+1],u=n[s+2],m=n[s+3],c=r[a],p=r[a+1],h=r[a+2],x=r[a+3];return t[e]=o*x+m*c+d*h-u*p,t[e+1]=d*x+m*p+u*c-o*h,t[e+2]=u*x+m*h+o*p-d*c,t[e+3]=m*x-o*c-d*p-u*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,d=Math.sin,u=o(n/2),m=o(s/2),c=o(r/2),p=d(n/2),h=d(s/2),x=d(r/2);switch(a){case"XYZ":this._x=p*m*c+u*h*x,this._y=u*h*c-p*m*x,this._z=u*m*x+p*h*c,this._w=u*m*c-p*h*x;break;case"YXZ":this._x=p*m*c+u*h*x,this._y=u*h*c-p*m*x,this._z=u*m*x-p*h*c,this._w=u*m*c+p*h*x;break;case"ZXY":this._x=p*m*c-u*h*x,this._y=u*h*c+p*m*x,this._z=u*m*x+p*h*c,this._w=u*m*c-p*h*x;break;case"ZYX":this._x=p*m*c-u*h*x,this._y=u*h*c+p*m*x,this._z=u*m*x-p*h*c,this._w=u*m*c+p*h*x;break;case"YZX":this._x=p*m*c+u*h*x,this._y=u*h*c+p*m*x,this._z=u*m*x-p*h*c,this._w=u*m*c-p*h*x;break;case"XZY":this._x=p*m*c-u*h*x,this._y=u*h*c-p*m*x,this._z=u*m*x+p*h*c,this._w=u*m*c+p*h*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],d=e[9],u=e[2],m=e[6],c=e[10],p=n+o+c;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(m-d)*h,this._y=(r-u)*h,this._z=(a-s)*h}else if(n>o&&n>c){let h=2*Math.sqrt(1+n-o-c);this._w=(m-d)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+u)/h}else if(o>c){let h=2*Math.sqrt(1+o-n-c);this._w=(r-u)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(d+m)/h}else{let h=2*Math.sqrt(1+c-n-o);this._w=(a-s)/h,this._x=(r+u)/h,this._y=(d+m)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,d=e._y,u=e._z,m=e._w;return this._x=n*m+a*o+s*u-r*d,this._y=s*m+a*d+r*o-n*u,this._z=r*m+a*u+n*d-s*o,this._w=a*m-n*o-s*d-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let d=1-o*o;if(d<=Number.EPSILON){let h=1-e;return this._w=h*a+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let u=Math.sqrt(d),m=Math.atan2(u,o),c=Math.sin((1-e)*m)/u,p=Math.sin(e*m)/u;return this._w=a*c+this._w*p,this._x=n*c+this._x*p,this._y=s*c+this._y*p,this._z=r*c+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ml.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,d=t.w,u=2*(a*s-o*n),m=2*(o*e-r*s),c=2*(r*n-a*e);return this.x=e+d*u+a*c-o*m,this.y=n+d*m+o*u-r*c,this.z=s+d*c+r*m-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,d=e.z;return this.x=s*d-r*o,this.y=r*a-n*d,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Po=new G,Ml=new Ln,qt=class i{constructor(t,e,n,s,r,a,o,d,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,d,u)}set(t,e,n,s,r,a,o,d,u){let m=this.elements;return m[0]=t,m[1]=s,m[2]=o,m[3]=e,m[4]=r,m[5]=d,m[6]=n,m[7]=a,m[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],d=n[6],u=n[1],m=n[4],c=n[7],p=n[2],h=n[5],x=n[8],M=s[0],y=s[3],_=s[6],C=s[1],A=s[4],b=s[7],N=s[2],D=s[5],k=s[8];return r[0]=a*M+o*C+d*N,r[3]=a*y+o*A+d*D,r[6]=a*_+o*b+d*k,r[1]=u*M+m*C+c*N,r[4]=u*y+m*A+c*D,r[7]=u*_+m*b+c*k,r[2]=p*M+h*C+x*N,r[5]=p*y+h*A+x*D,r[8]=p*_+h*b+x*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],d=t[6],u=t[7],m=t[8];return e*a*m-e*o*u-n*r*m+n*o*d+s*r*u-s*a*d}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],d=t[6],u=t[7],m=t[8],c=m*a-o*u,p=o*d-m*r,h=u*r-a*d,x=e*c+n*p+s*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=c*M,t[1]=(s*u-m*n)*M,t[2]=(o*n-s*a)*M,t[3]=p*M,t[4]=(m*e-s*d)*M,t[5]=(s*r-o*e)*M,t[6]=h*M,t[7]=(n*d-u*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let d=Math.cos(r),u=Math.sin(r);return this.set(n*d,n*u,-n*(d*a+u*o)+a+t,-s*u,s*d,-s*(-u*a+d*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lo=new qt;function Lc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ph(){let i=Bs("canvas");return i.style.display="block",i}var Sl={};function Ki(i){i in Sl||(Sl[i]=!0,console.warn(i))}function Lh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bl=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nu(){let i={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ki("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ki("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_i]:{primaries:t,whitePoint:n,transfer:Fs,toXYZ:bl,fromXYZ:El,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:se,toXYZ:bl,fromXYZ:El,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var te=Nu();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oi,Jr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oi===void 0&&(Oi=Bs("canvas")),Oi.width=t.width,Oi.height=t.height;let s=Oi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fu=0,ji=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Do(s[a].image)):r.push(Do(s[a]))}else r=Do(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Do(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ou=0,Uo=new G,ke=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=je,a=ii,o=ze,d=pn,u=i.DEFAULT_ANISOTROPY,m=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=ps(),this.name="",this.source=new ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=d,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qr:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qr:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=vc;ke.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,d=t.elements,u=d[0],m=d[4],c=d[8],p=d[1],h=d[5],x=d[9],M=d[2],y=d[6],_=d[10];if(Math.abs(m-p)<.01&&Math.abs(c-M)<.01&&Math.abs(x-y)<.01){if(Math.abs(m+p)<.1&&Math.abs(c+M)<.1&&Math.abs(x+y)<.1&&Math.abs(u+h+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(u+1)/2,b=(h+1)/2,N=(_+1)/2,D=(m+p)/4,k=(c+M)/4,H=(x+y)/4;return A>b&&A>N?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=D/n,r=k/n):b>N?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=D/s,r=H/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=k/r,s=H/r),this.set(n,s,r,e),this}let C=Math.sqrt((y-x)*(y-x)+(c-M)*(c-M)+(p-m)*(p-m));return Math.abs(C)<.001&&(C=1),this.x=(y-x)/C,this.y=(c-M)/C,this.z=(p-m)/C,this.w=Math.acos((u+h+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kr=class extends Pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new ke(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ji(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Kr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ks=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jr=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),br.subVectors(this.max,Rs),Bi.subVectors(t.a,Rs),ki.subVectors(t.b,Rs),zi.subVectors(t.c,Rs),Gn.subVectors(ki,Bi),Wn.subVectors(zi,ki),li.subVectors(Bi,zi);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-li.z,li.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,li.z,0,-li.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-li.y,li.x,0];return!No(e,Bi,ki,zi,br)||(e=[1,0,0,0,1,0,0,0,1],!No(e,Bi,ki,zi,br))?!1:(Er.crossVectors(Gn,Wn),e=[Er.x,Er.y,Er.z],No(e,Bi,ki,zi,br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new G,new G,new G,new G,new G,new G,new G,new G],cn=new G,Sr=new dn,Bi=new G,ki=new G,zi=new G,Gn=new G,Wn=new G,li=new G,Rs=new G,br=new G,Er=new G,hi=new G;function No(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);let o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),d=t.dot(hi),u=e.dot(hi),m=n.dot(hi);if(Math.max(-Math.max(d,u,m),Math.min(d,u,m))>o)return!1}return!0}var Bu=new dn,Cs=new G,Fo=new G,Qi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);let e=Cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(Fo)),this.expandByPoint(Cs.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tn=new G,Oo=new G,Tr=new G,Xn=new G,Bo=new G,wr=new G,ko=new G,Qr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oo.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Oo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Tr),o=Xn.dot(this.direction),d=-Xn.dot(Tr),u=Xn.lengthSq(),m=Math.abs(1-a*a),c,p,h,x;if(m>0)if(c=a*d-o,p=a*o-d,x=r*m,c>=0)if(p>=-x)if(p<=x){let M=1/m;c*=M,p*=M,h=c*(c+a*p+2*o)+p*(a*c+p+2*d)+u}else p=r,c=Math.max(0,-(a*p+o)),h=-c*c+p*(p+2*d)+u;else p=-r,c=Math.max(0,-(a*p+o)),h=-c*c+p*(p+2*d)+u;else p<=-x?(c=Math.max(0,-(-a*r+o)),p=c>0?-r:Math.min(Math.max(-r,-d),r),h=-c*c+p*(p+2*d)+u):p<=x?(c=0,p=Math.min(Math.max(-r,-d),r),h=p*(p+2*d)+u):(c=Math.max(0,-(a*r+o)),p=c>0?r:Math.min(Math.max(-r,-d),r),h=-c*c+p*(p+2*d)+u);else p=a>0?-r:r,c=Math.max(0,-(a*p+o)),h=-c*c+p*(p+2*d)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Oo).addScaledVector(Tr,p),h}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,d=n+a;return d<0?null:o<0?this.at(d,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,d,u=1/this.direction.x,m=1/this.direction.y,c=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,s=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,s=(t.min.x-p.x)*u),m>=0?(r=(t.min.y-p.y)*m,a=(t.max.y-p.y)*m):(r=(t.max.y-p.y)*m,a=(t.min.y-p.y)*m),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(t.min.z-p.z)*c,d=(t.max.z-p.z)*c):(o=(t.max.z-p.z)*c,d=(t.min.z-p.z)*c),n>d||o>s)||((o>n||n!==n)&&(n=o),(d<s||s!==s)&&(s=d),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){Bo.subVectors(e,t),wr.subVectors(n,t),ko.crossVectors(Bo,wr);let a=this.direction.dot(ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,t);let d=o*this.direction.dot(wr.crossVectors(Xn,wr));if(d<0)return null;let u=o*this.direction.dot(Bo.cross(Xn));if(u<0||d+u>a)return null;let m=-o*Xn.dot(ko);return m<0?null:this.at(m/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class i{constructor(t,e,n,s,r,a,o,d,u,m,c,p,h,x,M,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,d,u,m,c,p,h,x,M,y)}set(t,e,n,s,r,a,o,d,u,m,c,p,h,x,M,y){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=d,_[2]=u,_[6]=m,_[10]=c,_[14]=p,_[3]=h,_[7]=x,_[11]=M,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),a=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),d=Math.cos(s),u=Math.sin(s),m=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){let p=a*m,h=a*c,x=o*m,M=o*c;e[0]=d*m,e[4]=-d*c,e[8]=u,e[1]=h+x*u,e[5]=p-M*u,e[9]=-o*d,e[2]=M-p*u,e[6]=x+h*u,e[10]=a*d}else if(t.order==="YXZ"){let p=d*m,h=d*c,x=u*m,M=u*c;e[0]=p+M*o,e[4]=x*o-h,e[8]=a*u,e[1]=a*c,e[5]=a*m,e[9]=-o,e[2]=h*o-x,e[6]=M+p*o,e[10]=a*d}else if(t.order==="ZXY"){let p=d*m,h=d*c,x=u*m,M=u*c;e[0]=p-M*o,e[4]=-a*c,e[8]=x+h*o,e[1]=h+x*o,e[5]=a*m,e[9]=M-p*o,e[2]=-a*u,e[6]=o,e[10]=a*d}else if(t.order==="ZYX"){let p=a*m,h=a*c,x=o*m,M=o*c;e[0]=d*m,e[4]=x*u-h,e[8]=p*u+M,e[1]=d*c,e[5]=M*u+p,e[9]=h*u-x,e[2]=-u,e[6]=o*d,e[10]=a*d}else if(t.order==="YZX"){let p=a*d,h=a*u,x=o*d,M=o*u;e[0]=d*m,e[4]=M-p*c,e[8]=x*c+h,e[1]=c,e[5]=a*m,e[9]=-o*m,e[2]=-u*m,e[6]=h*c+x,e[10]=p-M*c}else if(t.order==="XZY"){let p=a*d,h=a*u,x=o*d,M=o*u;e[0]=d*m,e[4]=-c,e[8]=u*m,e[1]=p*c+M,e[5]=a*m,e[9]=h*c-x,e[2]=x*c-h,e[6]=o*m,e[10]=M*c+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ku,t,zu)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),qn.crossVectors(n,Je),qn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),qn.crossVectors(n,Je)),qn.normalize(),Ar.crossVectors(Je,qn),s[0]=qn.x,s[4]=Ar.x,s[8]=Je.x,s[1]=qn.y,s[5]=Ar.y,s[9]=Je.y,s[2]=qn.z,s[6]=Ar.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],d=n[8],u=n[12],m=n[1],c=n[5],p=n[9],h=n[13],x=n[2],M=n[6],y=n[10],_=n[14],C=n[3],A=n[7],b=n[11],N=n[15],D=s[0],k=s[4],H=s[8],R=s[12],S=s[1],I=s[5],U=s[9],B=s[13],V=s[2],K=s[6],j=s[10],lt=s[14],J=s[3],st=s[7],dt=s[11],xt=s[15];return r[0]=a*D+o*S+d*V+u*J,r[4]=a*k+o*I+d*K+u*st,r[8]=a*H+o*U+d*j+u*dt,r[12]=a*R+o*B+d*lt+u*xt,r[1]=m*D+c*S+p*V+h*J,r[5]=m*k+c*I+p*K+h*st,r[9]=m*H+c*U+p*j+h*dt,r[13]=m*R+c*B+p*lt+h*xt,r[2]=x*D+M*S+y*V+_*J,r[6]=x*k+M*I+y*K+_*st,r[10]=x*H+M*U+y*j+_*dt,r[14]=x*R+M*B+y*lt+_*xt,r[3]=C*D+A*S+b*V+N*J,r[7]=C*k+A*I+b*K+N*st,r[11]=C*H+A*U+b*j+N*dt,r[15]=C*R+A*B+b*lt+N*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],d=t[9],u=t[13],m=t[2],c=t[6],p=t[10],h=t[14],x=t[3],M=t[7],y=t[11],_=t[15];return x*(+r*d*c-s*u*c-r*o*p+n*u*p+s*o*h-n*d*h)+M*(+e*d*h-e*u*p+r*a*p-s*a*h+s*u*m-r*d*m)+y*(+e*u*c-e*o*h-r*a*c+n*a*h+r*o*m-n*u*m)+_*(-s*o*m-e*d*c+e*o*p+s*a*c-n*a*p+n*d*m)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],d=t[6],u=t[7],m=t[8],c=t[9],p=t[10],h=t[11],x=t[12],M=t[13],y=t[14],_=t[15],C=c*y*u-M*p*u+M*d*h-o*y*h-c*d*_+o*p*_,A=x*p*u-m*y*u-x*d*h+a*y*h+m*d*_-a*p*_,b=m*M*u-x*c*u+x*o*h-a*M*h-m*o*_+a*c*_,N=x*c*d-m*M*d-x*o*p+a*M*p+m*o*y-a*c*y,D=e*C+n*A+s*b+r*N;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=C*k,t[1]=(M*p*r-c*y*r-M*s*h+n*y*h+c*s*_-n*p*_)*k,t[2]=(o*y*r-M*d*r+M*s*u-n*y*u-o*s*_+n*d*_)*k,t[3]=(c*d*r-o*p*r-c*s*u+n*p*u+o*s*h-n*d*h)*k,t[4]=A*k,t[5]=(m*y*r-x*p*r+x*s*h-e*y*h-m*s*_+e*p*_)*k,t[6]=(x*d*r-a*y*r-x*s*u+e*y*u+a*s*_-e*d*_)*k,t[7]=(a*p*r-m*d*r+m*s*u-e*p*u-a*s*h+e*d*h)*k,t[8]=b*k,t[9]=(x*c*r-m*M*r-x*n*h+e*M*h+m*n*_-e*c*_)*k,t[10]=(a*M*r-x*o*r+x*n*u-e*M*u-a*n*_+e*o*_)*k,t[11]=(m*o*r-a*c*r-m*n*u+e*c*u+a*n*h-e*o*h)*k,t[12]=N*k,t[13]=(m*M*s-x*c*s+x*n*p-e*M*p-m*n*y+e*c*y)*k,t[14]=(x*o*s-a*M*s-x*n*d+e*M*d+a*n*y-e*o*y)*k,t[15]=(a*c*s-m*o*s+m*n*d-e*c*d-a*n*p+e*o*p)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,d=t.z,u=r*a,m=r*o;return this.set(u*a+n,u*o-s*d,u*d+s*o,0,u*o+s*d,m*o+n,m*d-s*a,0,u*d-s*o,m*d+s*a,r*d*d+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,d=e._w,u=r+r,m=a+a,c=o+o,p=r*u,h=r*m,x=r*c,M=a*m,y=a*c,_=o*c,C=d*u,A=d*m,b=d*c,N=n.x,D=n.y,k=n.z;return s[0]=(1-(M+_))*N,s[1]=(h+b)*N,s[2]=(x-A)*N,s[3]=0,s[4]=(h-b)*D,s[5]=(1-(p+_))*D,s[6]=(y+C)*D,s[7]=0,s[8]=(x+A)*k,s[9]=(y-C)*k,s[10]=(1-(p+M))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hi.set(s[0],s[1],s[2]).length(),a=Hi.set(s[4],s[5],s[6]).length(),o=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);let u=1/r,m=1/a,c=1/o;return ln.elements[0]*=u,ln.elements[1]*=u,ln.elements[2]*=u,ln.elements[4]*=m,ln.elements[5]*=m,ln.elements[6]*=m,ln.elements[8]*=c,ln.elements[9]*=c,ln.elements[10]*=c,e.setFromRotationMatrix(ln),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=un,d=!1){let u=this.elements,m=2*r/(e-t),c=2*r/(n-s),p=(e+t)/(e-t),h=(n+s)/(n-s),x,M;if(d)x=r/(a-r),M=a*r/(a-r);else if(o===un)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Os)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=m,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=c,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=un,d=!1){let u=this.elements,m=2/(e-t),c=2/(n-s),p=-(e+t)/(e-t),h=-(n+s)/(n-s),x,M;if(d)x=1/(a-r),M=a/(a-r);else if(o===un)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Os)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=m,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=c,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=x,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hi=new G,ln=new _e,ku=new G(0,0,0),zu=new G(1,1,1),qn=new G,Ar=new G,Je=new G,Tl=new _e,wl=new Ln,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],d=s[1],u=s[5],m=s[9],c=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-m,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(d,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-c,h),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(d,r));break;case"ZYX":this._y=Math.asin(-$t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(d,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-m,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hu=0,Al=new G,Vi=new Ln,wn=new _e,Rr=new G,Is=new G,Vu=new G,Gu=new Ln,Rl=new G(1,0,0),Cl=new G(0,1,0),Il=new G(0,0,1),Pl={type:"added"},Wu={type:"removed"},Gi={type:"childadded",child:null},zo={type:"childremoved",child:null},Le=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new _n,n=new Ln,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new qt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Rl,t)}rotateY(t){return this.rotateOnAxis(Cl,t)}rotateZ(t){return this.rotateOnAxis(Il,t)}translateOnAxis(t,e){return Al.copy(t).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rl,t)}translateY(t){return this.translateOnAxis(Cl,t)}translateZ(t){return this.translateOnAxis(Il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Is,Rr,this.up):wn.lookAt(Rr,Is,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(wn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wu),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,Vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Gu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,d){return o[d.uuid]===void 0&&(o[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let d=o.shapes;if(Array.isArray(d))for(let u=0,m=d.length;u<m;u++){let c=d[u];r(t.shapes,c)}else r(t.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let d=0,u=this.material.length;d<u;d++)o.push(r(t.materials,this.material[d]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let d=this.animations[o];s.animations.push(r(t.animations,d))}}if(e){let o=a(t.geometries),d=a(t.materials),u=a(t.textures),m=a(t.images),c=a(t.shapes),p=a(t.skeletons),h=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),d.length>0&&(n.materials=d),u.length>0&&(n.textures=u),m.length>0&&(n.images=m),c.length>0&&(n.shapes=c),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let d=[];for(let u in o){let m=o[u];delete m.metadata,d.push(m)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Le.DEFAULT_UP=new G(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new G,An=new G,Ho=new G,Rn=new G,Wi=new G,Xi=new G,Ll=new G,Vo=new G,Go=new G,Wo=new G,Xo=new me,qo=new me,Yo=new me,$n=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),An.subVectors(n,e),Ho.subVectors(t,e);let a=hn.dot(hn),o=hn.dot(An),d=hn.dot(Ho),u=An.dot(An),m=An.dot(Ho),c=a*u-o*o;if(c===0)return r.set(0,0,0),null;let p=1/c,h=(u*d-o*m)*p,x=(a*m-o*d)*p;return r.set(1-h-x,x,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,a,o,d){return this.getBarycoord(t,e,n,s,Rn)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(r,Rn.x),d.addScaledVector(a,Rn.y),d.addScaledVector(o,Rn.z),d)}static getInterpolatedAttribute(t,e,n,s,r,a){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,n),Yo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xo,r.x),a.addScaledVector(qo,r.y),a.addScaledVector(Yo,r.z),a}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),An.subVectors(t,e),hn.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),hn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),Vo.subVectors(t,n);let d=Wi.dot(Vo),u=Xi.dot(Vo);if(d<=0&&u<=0)return e.copy(n);Go.subVectors(t,s);let m=Wi.dot(Go),c=Xi.dot(Go);if(m>=0&&c<=m)return e.copy(s);let p=d*c-m*u;if(p<=0&&d>=0&&m<=0)return a=d/(d-m),e.copy(n).addScaledVector(Wi,a);Wo.subVectors(t,r);let h=Wi.dot(Wo),x=Xi.dot(Wo);if(x>=0&&h<=x)return e.copy(r);let M=h*u-d*x;if(M<=0&&u>=0&&x<=0)return o=u/(u-x),e.copy(n).addScaledVector(Xi,o);let y=m*x-h*c;if(y<=0&&c-m>=0&&h-x>=0)return Ll.subVectors(r,s),o=(c-m)/(c-m+(h-x)),e.copy(s).addScaledVector(Ll,o);let _=1/(y+M+p);return a=M*_,o=p*_,e.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Uu(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zo(a,r,t+1/3),this.g=Zo(a,r,t),this.b=Zo(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return te.workingToColorSpace(Pe.copy(this),t),Math.round($t(Pe.r*255,0,255))*65536+Math.round($t(Pe.g*255,0,255))*256+Math.round($t(Pe.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Pe.copy(this),e);let n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),d,u,m=(o+a)/2;if(o===a)d=0,u=0;else{let c=a-o;switch(u=m<=.5?c/(a+o):c/(2-a-o),a){case n:d=(s-r)/c+(s<r?6:0);break;case s:d=(r-n)/c+2;break;case r:d=(n-s)/c+4;break}d/=6}return t.h=d,t.s=u,t.l=m,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Oe){te.workingToColorSpace(Pe.copy(this),t);let e=Pe.r,n=Pe.g,s=Pe.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(Cr);let n=Io(Yn.h,Cr.h,e),s=Io(Yn.s,Cr.s,e),r=Io(Yn.l,Cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new Zt;Zt.NAMES=Dh;var Xu=0,jn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=mi,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wr,this.blendDst=Xr,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wr&&(n.blendSrc=this.blendSrc),this.blendDst!==Xr&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let d=r[o];delete d.metadata,a.push(d)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Dn=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ye=new G,Ir=new vt,qu=0,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=As(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=As(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=As(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=As(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=As(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),t}};var Hs=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vs=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yu=0,rn=new _e,$o=new Le,qi=new G,Ke=new dn,Ps=new dn,be=new G,We=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lc(t)?Vs:Hs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return $o.lookAt(t),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(Ke.min,Ps.min),Ke.expandByPoint(be),be.addVectors(Ke.max,Ps.max),Ke.expandByPoint(be)):(Ke.expandByPoint(Ps.min),Ke.expandByPoint(Ps.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],d=this.morphTargetsRelative;for(let u=0,m=o.count;u<m;u++)be.fromBufferAttribute(o,u),d&&(qi.fromBufferAttribute(t,u),be.add(qi)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],d=[];for(let H=0;H<n.count;H++)o[H]=new G,d[H]=new G;let u=new G,m=new G,c=new G,p=new vt,h=new vt,x=new vt,M=new G,y=new G;function _(H,R,S){u.fromBufferAttribute(n,H),m.fromBufferAttribute(n,R),c.fromBufferAttribute(n,S),p.fromBufferAttribute(r,H),h.fromBufferAttribute(r,R),x.fromBufferAttribute(r,S),m.sub(u),c.sub(u),h.sub(p),x.sub(p);let I=1/(h.x*x.y-x.x*h.y);isFinite(I)&&(M.copy(m).multiplyScalar(x.y).addScaledVector(c,-h.y).multiplyScalar(I),y.copy(c).multiplyScalar(h.x).addScaledVector(m,-x.x).multiplyScalar(I),o[H].add(M),o[R].add(M),o[S].add(M),d[H].add(y),d[R].add(y),d[S].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let H=0,R=C.length;H<R;++H){let S=C[H],I=S.start,U=S.count;for(let B=I,V=I+U;B<V;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let A=new G,b=new G,N=new G,D=new G;function k(H){N.fromBufferAttribute(s,H),D.copy(N);let R=o[H];A.copy(R),A.sub(N.multiplyScalar(N.dot(R))).normalize(),b.crossVectors(D,R);let I=b.dot(d[H])<0?-1:1;a.setXYZW(H,A.x,A.y,A.z,I)}for(let H=0,R=C.length;H<R;++H){let S=C[H],I=S.start,U=S.count;for(let B=I,V=I+U;B<V;B+=3)k(t.getX(B+0)),k(t.getX(B+1)),k(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let s=new G,r=new G,a=new G,o=new G,d=new G,u=new G,m=new G,c=new G;if(t)for(let p=0,h=t.count;p<h;p+=3){let x=t.getX(p+0),M=t.getX(p+1),y=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,y),m.subVectors(a,r),c.subVectors(s,r),m.cross(c),o.fromBufferAttribute(n,x),d.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),o.add(m),d.add(m),u.add(m),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,d.x,d.y,d.z),n.setXYZ(y,u.x,u.y,u.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),m.subVectors(a,r),c.subVectors(s,r),m.cross(c),n.setXYZ(p+0,m.x,m.y,m.z),n.setXYZ(p+1,m.x,m.y,m.z),n.setXYZ(p+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,d){let u=o.array,m=o.itemSize,c=o.normalized,p=new u.constructor(d.length*m),h=0,x=0;for(let M=0,y=d.length;M<y;M++){o.isInterleavedBufferAttribute?h=d[M]*o.data.stride+o.offset:h=d[M]*m;for(let _=0;_<m;_++)p[x++]=u[h++]}return new Be(p,m,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let d=s[o],u=t(d,n);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let d=[],u=r[o];for(let m=0,c=u.length;m<c;m++){let p=u[m],h=t(p,n);d.push(h)}e.morphAttributes[o]=d}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,d=a.length;o<d;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let u in d)d[u]!==void 0&&(t[u]=d[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let d in n){let u=n[d];t.data.attributes[d]=u.toJSON(t.data)}let s={},r=!1;for(let d in this.morphAttributes){let u=this.morphAttributes[d],m=[];for(let c=0,p=u.length;c<p;c++){let h=u[c];m.push(h.toJSON(t.data))}m.length>0&&(s[d]=m,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let m=s[u];this.setAttribute(u,m.clone(e))}let r=t.morphAttributes;for(let u in r){let m=[],c=r[u];for(let p=0,h=c.length;p<h;p++)m.push(c[p].clone(e));this.morphAttributes[u]=m}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,m=a.length;u<m;u++){let c=a[u];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dl=new _e,ui=new Qr,Pr=new Qi,Ul=new G,Lr=new G,Dr=new G,Ur=new G,Jo=new G,Nr=new G,Nl=new G,Fr=new G,Ae=class extends Le{constructor(t=new We,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Nr.set(0,0,0);for(let d=0,u=r.length;d<u;d++){let m=o[d],c=r[d];m!==0&&(Jo.fromBufferAttribute(c,t),a?Nr.addScaledVector(Jo,m):Nr.addScaledVector(Jo.sub(e),m))}e.add(Nr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(Pr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Pr,Ul)===null||ui.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Dl.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,d=r.attributes.position,u=r.attributes.uv,m=r.attributes.uv1,c=r.attributes.normal,p=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=p.length;x<M;x++){let y=p[x],_=a[y.materialIndex],C=Math.max(y.start,h.start),A=Math.min(o.count,Math.min(y.start+y.count,h.start+h.count));for(let b=C,N=A;b<N;b+=3){let D=o.getX(b),k=o.getX(b+1),H=o.getX(b+2);s=Or(this,_,t,n,u,m,c,D,k,H),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,h.start),M=Math.min(o.count,h.start+h.count);for(let y=x,_=M;y<_;y+=3){let C=o.getX(y),A=o.getX(y+1),b=o.getX(y+2);s=Or(this,a,t,n,u,m,c,C,A,b),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(d!==void 0)if(Array.isArray(a))for(let x=0,M=p.length;x<M;x++){let y=p[x],_=a[y.materialIndex],C=Math.max(y.start,h.start),A=Math.min(d.count,Math.min(y.start+y.count,h.start+h.count));for(let b=C,N=A;b<N;b+=3){let D=b,k=b+1,H=b+2;s=Or(this,_,t,n,u,m,c,D,k,H),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,h.start),M=Math.min(d.count,h.start+h.count);for(let y=x,_=M;y<_;y+=3){let C=y,A=y+1,b=y+2;s=Or(this,a,t,n,u,m,c,C,A,b),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function Zu(i,t,e,n,s,r,a,o){let d;if(t.side===Re?d=n.intersectTriangle(a,r,s,!0,o):d=n.intersectTriangle(s,r,a,t.side===In,o),d===null)return null;Fr.copy(o),Fr.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Fr);return u<e.near||u>e.far?null:{distance:u,point:Fr.clone(),object:i}}function Or(i,t,e,n,s,r,a,o,d,u){i.getVertexPosition(o,Lr),i.getVertexPosition(d,Dr),i.getVertexPosition(u,Ur);let m=Zu(i,t,e,n,Lr,Dr,Ur,Nl);if(m){let c=new G;$n.getBarycoord(Nl,Lr,Dr,Ur,c),s&&(m.uv=$n.getInterpolatedAttribute(s,o,d,u,c,new vt)),r&&(m.uv1=$n.getInterpolatedAttribute(r,o,d,u,c,new vt)),a&&(m.normal=$n.getInterpolatedAttribute(a,o,d,u,c,new G),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let p={a:o,b:d,c:u,normal:new G,materialIndex:0};$n.getNormal(Lr,Dr,Ur,p.normal),m.face=p,m.barycoord=c}return m}var Qn=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let d=[],u=[],m=[],c=[],p=0,h=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(d),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(m,3)),this.setAttribute("uv",new le(c,2));function x(M,y,_,C,A,b,N,D,k,H,R){let S=b/k,I=N/H,U=b/2,B=N/2,V=D/2,K=k+1,j=H+1,lt=0,J=0,st=new G;for(let dt=0;dt<j;dt++){let xt=dt*I-B;for(let Ct=0;Ct<K;Ct++){let St=Ct*S-U;st[M]=St*C,st[y]=xt*A,st[_]=V,u.push(st.x,st.y,st.z),st[M]=0,st[y]=0,st[_]=D>0?1:-1,m.push(st.x,st.y,st.z),c.push(Ct/k),c.push(1-dt/H),lt+=1}}for(let dt=0;dt<H;dt++)for(let xt=0;xt<k;xt++){let Ct=p+xt+K*dt,St=p+xt+K*(dt+1),Dt=p+(xt+1)+K*(dt+1),Tt=p+(xt+1)+K*dt;d.push(Ct,St,Tt),d.push(St,Dt,Tt),J+=6}o.addGroup(h,J,R),h+=J,p+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function De(i){let t={};for(let e=0;e<i.length;e++){let n=bi(i[e]);for(let s in n)t[s]=n[s]}return t}function $u(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Uh={clone:bi,merge:De},Ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ju,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bi(t.uniforms),this.uniformsGroups=$u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gs=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new G,Fl=new vt,Ol=new vt,Te=class extends Gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Fl,Ol),e.subVectors(Ol,Fl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let d=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/d,e-=a.offsetY*n/u,s*=a.width/d,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yi=-90,Zi=1,ta=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Te(Yi,Zi,t,e);s.layers=this.layers,this.add(s);let r=new Te(Yi,Zi,t,e);r.layers=this.layers,this.add(r);let a=new Te(Yi,Zi,t,e);a.layers=this.layers,this.add(a);let o=new Te(Yi,Zi,t,e);o.layers=this.layers,this.add(o);let d=new Te(Yi,Zi,t,e);d.layers=this.layers,this.add(d);let u=new Te(Yi,Zi,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,d]=e;for(let u of e)this.remove(u);if(t===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,d,u,m]=this.children,c=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,d),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,m),t.setRenderTarget(c,p,h),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ws=class extends ke{constructor(t=[],e=Mi,n,s,r,a,o,d,u,m){super(t,e,n,s,r,a,o,d,u,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ea=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ws(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:Fn});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=je),new ta(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vt=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},ju={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,d=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let M of t.hand.values()){let y=e.getJointPose(M,n),_=this._getHandJoint(u,M);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}let m=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],p=m.position.distanceTo(c.position),h=.02,x=.005;u.inputState.pinching&&p>h+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=h-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else d!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(d.matrix.fromArray(r.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,r.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(r.linearVelocity)):d.hasLinearVelocity=!1,r.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(r.angularVelocity)):d.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ju)))}return o!==null&&(o.visible=s!==null),d!==null&&(d.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var es=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ns=class extends ke{constructor(t=null,e=1,n=1,s,r,a,o,d,u=we,m=we,c,p){super(null,a,o,d,u,m,s,r,c,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ko=new G,Qu=new G,td=new qt,mn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ko.subVectors(n,e).cross(Qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||td.getNormalMatrix(t),s=this.coplanarPoint(Ko).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new Qi,ed=new vt(.5,.5),Br=new G,is=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],d=r[2],u=r[3],m=r[4],c=r[5],p=r[6],h=r[7],x=r[8],M=r[9],y=r[10],_=r[11],C=r[12],A=r[13],b=r[14],N=r[15];if(s[0].setComponents(u-a,h-m,_-x,N-C).normalize(),s[1].setComponents(u+a,h+m,_+x,N+C).normalize(),s[2].setComponents(u+o,h+c,_+M,N+A).normalize(),s[3].setComponents(u-o,h-c,_-M,N-A).normalize(),n)s[4].setComponents(d,p,y,b).normalize(),s[5].setComponents(u-d,h-p,_-y,N-b).normalize();else if(s[4].setComponents(u-d,h-p,_-y,N-b).normalize(),e===un)s[5].setComponents(u+d,h+p,_+y,N+b).normalize();else if(e===Os)s[5].setComponents(d,p,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){di.center.set(0,0,0);let e=ed.distanceTo(t.center);return di.radius=.7071067811865476+e,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Br.x=s.normal.x>0?t.max.x:t.min.x,Br.y=s.normal.y>0?t.max.y:t.min.y,Br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xs=class extends ke{constructor(t,e,n,s,r,a,o,d,u){super(t,e,n,s,r,a,o,d,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},qs=class extends ke{constructor(t,e,n=si,s,r,a,o=we,d=we,u,m=Ji,c=1){if(m!==Ji&&m!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:c};super(p,s,r,a,o,d,m,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ys=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ss=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:d};let u=this;s=Math.floor(s),r=Math.floor(r);let m=[],c=[],p=[],h=[],x=0,M=[],y=n/2,_=0;C(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(m),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(p,3)),this.setAttribute("uv",new le(h,2));function C(){let b=new G,N=new G,D=0,k=(e-t)/n;for(let H=0;H<=r;H++){let R=[],S=H/r,I=S*(e-t)+t;for(let U=0;U<=s;U++){let B=U/s,V=B*d+o,K=Math.sin(V),j=Math.cos(V);N.x=I*K,N.y=-S*n+y,N.z=I*j,c.push(N.x,N.y,N.z),b.set(K,k,j).normalize(),p.push(b.x,b.y,b.z),h.push(B,1-S),R.push(x++)}M.push(R)}for(let H=0;H<s;H++)for(let R=0;R<r;R++){let S=M[R][H],I=M[R+1][H],U=M[R+1][H+1],B=M[R][H+1];(t>0||R!==0)&&(m.push(S,I,B),D+=3),(e>0||R!==r-1)&&(m.push(I,U,B),D+=3)}u.addGroup(_,D,0),_+=D}function A(b){let N=x,D=new vt,k=new G,H=0,R=b===!0?t:e,S=b===!0?1:-1;for(let U=1;U<=s;U++)c.push(0,y*S,0),p.push(0,S,0),h.push(.5,.5),x++;let I=x;for(let U=0;U<=s;U++){let V=U/s*d+o,K=Math.cos(V),j=Math.sin(V);k.x=R*j,k.y=y*S,k.z=R*K,c.push(k.x,k.y,k.z),p.push(0,S,0),D.x=K*.5+.5,D.y=j*.5*S+.5,h.push(D.x,D.y),x++}for(let U=0;U<s;U++){let B=N+U,V=I+U;b===!0?m.push(V,V+1,B):m.push(V+1,V,B),H+=3}u.addGroup(_,H,b===!0?1:2),_+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qe=class i extends ss{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},na=class i extends We{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),u(n),m(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(C){let A=new G,b=new G,N=new G;for(let D=0;D<e.length;D+=3)h(e[D+0],A),h(e[D+1],b),h(e[D+2],N),d(A,b,N,C)}function d(C,A,b,N){let D=N+1,k=[];for(let H=0;H<=D;H++){k[H]=[];let R=C.clone().lerp(b,H/D),S=A.clone().lerp(b,H/D),I=D-H;for(let U=0;U<=I;U++)U===0&&H===D?k[H][U]=R:k[H][U]=R.clone().lerp(S,U/I)}for(let H=0;H<D;H++)for(let R=0;R<2*(D-H)-1;R++){let S=Math.floor(R/2);R%2===0?(p(k[H][S+1]),p(k[H+1][S]),p(k[H][S])):(p(k[H][S+1]),p(k[H+1][S+1]),p(k[H+1][S]))}}function u(C){let A=new G;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(C),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function m(){let C=new G;for(let A=0;A<r.length;A+=3){C.x=r[A+0],C.y=r[A+1],C.z=r[A+2];let b=y(C)/2/Math.PI+.5,N=_(C)/Math.PI+.5;a.push(b,1-N)}x(),c()}function c(){for(let C=0;C<a.length;C+=6){let A=a[C+0],b=a[C+2],N=a[C+4],D=Math.max(A,b,N),k=Math.min(A,b,N);D>.9&&k<.1&&(A<.2&&(a[C+0]+=1),b<.2&&(a[C+2]+=1),N<.2&&(a[C+4]+=1))}}function p(C){r.push(C.x,C.y,C.z)}function h(C,A){let b=C*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function x(){let C=new G,A=new G,b=new G,N=new G,D=new vt,k=new vt,H=new vt;for(let R=0,S=0;R<r.length;R+=9,S+=6){C.set(r[R+0],r[R+1],r[R+2]),A.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),D.set(a[S+0],a[S+1]),k.set(a[S+2],a[S+3]),H.set(a[S+4],a[S+5]),N.copy(C).add(A).add(b).divideScalar(3);let I=y(N);M(D,S+0,C,I),M(k,S+2,A,I),M(H,S+4,b,I)}}function M(C,A,b,N){N<0&&C.x===1&&(a[A]=C.x-1),b.x===0&&b.z===0&&(a[A]=N/2/Math.PI+.5)}function y(C){return Math.atan2(C.z,-C.x)}function _(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,d=r-1,u;for(;o<=d;)if(s=Math.floor(o+(d-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)d=s-1;else{d=s;break}if(s=d,n[s]===a)return s/(r-1);let m=n[s],p=n[s+1]-m,h=(a-m)/p;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),d=e||(a.isVector2?new vt:new G);return d.copy(o).sub(a).normalize(),d}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],o=new G,d=new _e;for(let h=0;h<=t;h++){let x=h/t;s[h]=this.getTangentAt(x,new G)}r[0]=new G,a[0]=new G;let u=Number.MAX_VALUE,m=Math.abs(s[0].x),c=Math.abs(s[0].y),p=Math.abs(s[0].z);m<=u&&(u=m,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos($t(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(d.makeRotationAxis(o,x))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos($t(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let x=1;x<=t;x++)r[x].applyMatrix4(d.makeRotationAxis(s[x],h*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},rs=class extends tn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=d}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,d=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let m=Math.cos(this.aRotation),c=Math.sin(this.aRotation),p=d-this.aX,h=u-this.aY;d=p*m-h*c+this.aX,u=p*c+h*m+this.aY}return n.set(d,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ia=class extends rs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let i=0,t=0,e=0,n=0;function s(r,a,o,d){i=r,t=o,e=-3*r+3*a-2*o-d,n=2*r-2*a+o+d}return{initCatmullRom:function(r,a,o,d,u){s(a,o,u*(o-r),u*(d-a))},initNonuniformCatmullRom:function(r,a,o,d,u,m,c){let p=(a-r)/u-(o-r)/(u+m)+(o-a)/m,h=(o-a)/m-(d-a)/(m+c)+(d-o)/c;p*=m,h*=m,s(a,o,p,h)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var kr=new G,jo=new Uc,Qo=new Uc,tc=new Uc,sa=class extends tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),d=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:d===0&&o===r-1&&(o=r-2,d=1);let u,m;this.closed||o>0?u=s[(o-1)%r]:(kr.subVectors(s[0],s[1]).add(s[0]),u=kr);let c=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?m=s[(o+2)%r]:(kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),m=kr),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,x=Math.pow(u.distanceToSquared(c),h),M=Math.pow(c.distanceToSquared(p),h),y=Math.pow(p.distanceToSquared(m),h);M<1e-4&&(M=1),x<1e-4&&(x=M),y<1e-4&&(y=M),jo.initNonuniformCatmullRom(u.x,c.x,p.x,m.x,x,M,y),Qo.initNonuniformCatmullRom(u.y,c.y,p.y,m.y,x,M,y),tc.initNonuniformCatmullRom(u.z,c.z,p.z,m.z,x,M,y)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(u.x,c.x,p.x,m.x,this.tension),Qo.initCatmullRom(u.y,c.y,p.y,m.y,this.tension),tc.initCatmullRom(u.z,c.z,p.z,m.z,this.tension));return n.set(jo.calc(d),Qo.calc(d),tc.calc(d)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bl(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,d=i*o;return(2*e-2*n+r+a)*d+(-3*e+3*n-2*r-a)*o+r*i+e}function nd(i,t){let e=1-i;return e*e*t}function id(i,t){return 2*(1-i)*i*t}function sd(i,t){return i*i*t}function Ds(i,t,e,n){return nd(i,t)+id(i,e)+sd(i,n)}function rd(i,t){let e=1-i;return e*e*e*t}function ad(i,t){let e=1-i;return 3*e*e*i*t}function od(i,t){return 3*(1-i)*i*i*t}function cd(i,t){return i*i*i*t}function Us(i,t,e,n,s){return rd(i,t)+ad(i,e)+od(i,n)+cd(i,s)}var Zs=class extends tn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,s.x,r.x,a.x,o.x),Us(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends tn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,s.x,r.x,a.x,o.x),Us(t,s.y,r.y,a.y,o.y),Us(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$s=class extends tn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends tn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends tn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ds(t,s.x,r.x,a.x),Ds(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends tn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ds(t,s.x,r.x,a.x),Ds(t,s.y,r.y,a.y),Ds(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ks=class extends tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,d=s[a===0?a:a-1],u=s[a],m=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return n.set(Bl(o,d.x,u.x,m.x,c.x),Bl(o,d.y,u.y,m.y,c.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:ia,CatmullRomCurve3:sa,CubicBezierCurve:Zs,CubicBezierCurve3:ra,EllipseCurve:rs,LineCurve:$s,LineCurve3:aa,QuadraticBezierCurve:Js,QuadraticBezierCurve3:oa,SplineCurve:Ks}),ca=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],d=o.getLength(),u=d===0?0:1-a/d;return o.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,d=a.getPoints(o);for(let u=0;u<d.length;u++){let m=d[u];n&&n.equals(m)||(e.push(m),n=m)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new oc[s.type]().fromJSON(s))}return this}},js=class extends ca{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $s(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Js(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Zs(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ks(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(t+o,e+d,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,d){let u=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(t+u,e+m,n,s,r,a,o,d),this}absellipse(t,e,n,s,r,a,o,d){let u=new rs(t,e,n,s,r,a,o,d);if(this.curves.length>0){let c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);let m=u.getPoint(1);return this.currentPoint.copy(m),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Un=class extends js{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new js().fromJSON(s))}return this}};function ld(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Nh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,d,u;if(n&&(r=pd(i,t,r,e)),i.length>80*e){o=1/0,d=1/0;let m=-1/0,c=-1/0;for(let p=e;p<s;p+=e){let h=i[p],x=i[p+1];h<o&&(o=h),x<d&&(d=x),h>m&&(m=h),x>c&&(c=x)}u=Math.max(m-o,c-d),u=u!==0?32767/u:0}return Qs(r,a,e,o,d,u,0),a}function Nh(i,t,e,n,s){let r;if(s===Td(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=kl(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=kl(a/n|0,i[a],i[a+1],r);return r&&as(r,r.next)&&(er(r),r=r.next),r}function xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(as(e,e.next)||pe(e.prev,e,e.next)===0)){if(er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&yd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let d=i.prev,u=i.next;if(r?ud(i,n,s,r):hd(i)){t.push(d.i,i.i,u.i),er(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=dd(xi(i),t),Qs(i,t,e,n,s,r,2)):a===2&&fd(i,t,e,n,s,r):Qs(xi(i),t,e,n,s,r,1);break}}}function hd(i){let t=i.prev,e=i,n=i.next;if(pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,d=e.y,u=n.y,m=Math.min(s,r,a),c=Math.min(o,d,u),p=Math.max(s,r,a),h=Math.max(o,d,u),x=n.next;for(;x!==t;){if(x.x>=m&&x.x<=p&&x.y>=c&&x.y<=h&&Ls(s,o,r,d,a,u,x.x,x.y)&&pe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ud(i,t,e,n){let s=i.prev,r=i,a=i.next;if(pe(s,r,a)>=0)return!1;let o=s.x,d=r.x,u=a.x,m=s.y,c=r.y,p=a.y,h=Math.min(o,d,u),x=Math.min(m,c,p),M=Math.max(o,d,u),y=Math.max(m,c,p),_=cc(h,x,t,e,n),C=cc(M,y,t,e,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=_&&b&&b.z<=C;){if(A.x>=h&&A.x<=M&&A.y>=x&&A.y<=y&&A!==s&&A!==a&&Ls(o,m,d,c,u,p,A.x,A.y)&&pe(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=h&&b.x<=M&&b.y>=x&&b.y<=y&&b!==s&&b!==a&&Ls(o,m,d,c,u,p,b.x,b.y)&&pe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=_;){if(A.x>=h&&A.x<=M&&A.y>=x&&A.y<=y&&A!==s&&A!==a&&Ls(o,m,d,c,u,p,A.x,A.y)&&pe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=C;){if(b.x>=h&&b.x<=M&&b.y>=x&&b.y<=y&&b!==s&&b!==a&&Ls(o,m,d,c,u,p,b.x,b.y)&&pe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function dd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!as(n,s)&&Oh(n,e,e.next,s)&&tr(n,s)&&tr(s,n)&&(t.push(n.i,e.i,s.i),er(e),er(e.next),e=i=s),e=e.next}while(e!==i);return xi(e)}function fd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sd(a,o)){let d=Bh(a,o);a=xi(a,a.next),d=xi(d,d.next),Qs(a,t,e,n,s,r,0),Qs(d,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function pd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,d=r<a-1?t[r+1]*n:i.length,u=Nh(i,o,d,n,!1);u===u.next&&(u.steiner=!0),s.push(Md(u))}s.sort(md);for(let r=0;r<s.length;r++)e=gd(s[r],e);return e}function md(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gd(i,t){let e=_d(i,t);if(!e)return t;let n=Bh(e,i);return xi(n,n.next),xi(e,e.next)}function _d(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(as(i,e))return e;do{if(as(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let c=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=n&&c>r&&(r=c,a=e.x<e.next.x?e:e.next,c===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,d=a.x,u=a.y,m=1/0;e=a;do{if(n>=e.x&&e.x>=d&&n!==e.x&&Fh(s<u?n:r,s,d,u,s<u?r:n,s,e.x,e.y)){let c=Math.abs(s-e.y)/(n-e.x);tr(e,i)&&(c<m||c===m&&(e.x>a.x||e.x===a.x&&xd(a,e)))&&(a=e,m=c)}e=e.next}while(e!==o);return a}function xd(i,t){return pe(i.prev,i,t.prev)<0&&pe(t.next,i,i.next)<0}function yd(i,t,e,n){let s=i;do s.z===0&&(s.z=cc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vd(s)}function vd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let u=0;u<e&&(o++,a=a.nextZ,!!a);u++);let d=e;for(;o>0||d>0&&a;)o!==0&&(d===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,d--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function cc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Md(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ls(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Fh(i,t,e,n,s,r,a,o)}function Sd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bd(i,t)&&(tr(i,t)&&tr(t,i)&&Ed(i,t)&&(pe(i.prev,i,t.prev)||pe(i,t.prev,t))||as(i,t)&&pe(i.prev,i,i.next)>0&&pe(t.prev,t,t.next)>0)}function pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function as(i,t){return i.x===t.x&&i.y===t.y}function Oh(i,t,e,n){let s=Hr(pe(i,t,e)),r=Hr(pe(i,t,n)),a=Hr(pe(e,n,i)),o=Hr(pe(e,n,t));return!!(s!==r&&a!==o||s===0&&zr(i,e,t)||r===0&&zr(i,n,t)||a===0&&zr(e,i,n)||o===0&&zr(e,t,n))}function zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hr(i){return i>0?1:i<0?-1:0}function bd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Oh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function tr(i,t){return pe(i.prev,i,i.next)<0?pe(i,t,i.next)>=0&&pe(i,i.prev,t)>=0:pe(i,t,i.prev)<0||pe(i,i.next,t)<0}function Ed(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bh(i,t){let e=lc(i.i,i.x,i.y),n=lc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kl(i,t,e,n){let s=lc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Td(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var hc=class{static triangulate(t,e,n=2){return ld(t,e,n)}},pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zl(t),Hl(n,t);let a=t.length;e.forEach(zl);for(let d=0;d<e.length;d++)s.push(a),a+=e[d].length,Hl(n,e[d]);let o=hc.triangulate(n,s);for(let d=0;d<o.length;d+=3)r.push(o.slice(d,d+3));return r}};function zl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ti=class i extends We{constructor(t=new Un([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,d=t.length;o<d;o++){let u=t[o];a(u)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){let d=[],u=e.curveSegments!==void 0?e.curveSegments:12,m=e.steps!==void 0?e.steps:1,c=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:h-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:wd,A,b=!1,N,D,k,H;_&&(A=_.getSpacedPoints(m),b=!0,p=!1,N=_.computeFrenetFrames(m,!1),D=new G,k=new G,H=new G),p||(y=0,h=0,x=0,M=0);let R=o.extractPoints(u),S=R.shape,I=R.holes;if(!pi.isClockWise(S)){S=S.reverse();for(let gt=0,ht=I.length;gt<ht;gt++){let ot=I[gt];pi.isClockWise(ot)&&(I[gt]=ot.reverse())}}function B(gt){let ot=10000000000000001e-36,ct=gt[0];for(let bt=1;bt<=gt.length;bt++){let pt=bt%gt.length,yt=gt[pt],Gt=yt.x-ct.x,Ft=yt.y-ct.y,P=Gt*Gt+Ft*Ft,v=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(ct.x),Math.abs(ct.y)),Y=ot*v*v;if(P<=Y){gt.splice(pt,1),bt--;continue}ct=yt}}B(S),I.forEach(B);let V=I.length,K=S;for(let gt=0;gt<V;gt++){let ht=I[gt];S=S.concat(ht)}function j(gt,ht,ot){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(ht,ot)}let lt=S.length;function J(gt,ht,ot){let ct,bt,pt,yt=gt.x-ht.x,Gt=gt.y-ht.y,Ft=ot.x-gt.x,P=ot.y-gt.y,v=yt*yt+Gt*Gt,Y=yt*P-Gt*Ft;if(Math.abs(Y)>Number.EPSILON){let et=Math.sqrt(v),mt=Math.sqrt(Ft*Ft+P*P),rt=ht.x-Gt/et,l=ht.y+yt/et,f=ot.x-P/mt,g=ot.y+Ft/mt,E=((f-rt)*P-(g-l)*Ft)/(yt*P-Gt*Ft);ct=rt+yt*E-gt.x,bt=l+Gt*E-gt.y;let w=ct*ct+bt*bt;if(w<=2)return new vt(ct,bt);pt=Math.sqrt(w/2)}else{let et=!1;yt>Number.EPSILON?Ft>Number.EPSILON&&(et=!0):yt<-Number.EPSILON?Ft<-Number.EPSILON&&(et=!0):Math.sign(Gt)===Math.sign(P)&&(et=!0),et?(ct=-Gt,bt=yt,pt=Math.sqrt(v)):(ct=yt,bt=Gt,pt=Math.sqrt(v/2))}return new vt(ct/pt,bt/pt)}let st=[];for(let gt=0,ht=K.length,ot=ht-1,ct=gt+1;gt<ht;gt++,ot++,ct++)ot===ht&&(ot=0),ct===ht&&(ct=0),st[gt]=J(K[gt],K[ot],K[ct]);let dt=[],xt,Ct=st.concat();for(let gt=0,ht=V;gt<ht;gt++){let ot=I[gt];xt=[];for(let ct=0,bt=ot.length,pt=bt-1,yt=ct+1;ct<bt;ct++,pt++,yt++)pt===bt&&(pt=0),yt===bt&&(yt=0),xt[ct]=J(ot[ct],ot[pt],ot[yt]);dt.push(xt),Ct=Ct.concat(xt)}let St;if(y===0)St=pi.triangulateShape(K,I);else{let gt=[],ht=[];for(let ot=0;ot<y;ot++){let ct=ot/y,bt=h*Math.cos(ct*Math.PI/2),pt=x*Math.sin(ct*Math.PI/2)+M;for(let yt=0,Gt=K.length;yt<Gt;yt++){let Ft=j(K[yt],st[yt],pt);Lt(Ft.x,Ft.y,-bt),ct===0&&gt.push(Ft)}for(let yt=0,Gt=V;yt<Gt;yt++){let Ft=I[yt];xt=dt[yt];let P=[];for(let v=0,Y=Ft.length;v<Y;v++){let et=j(Ft[v],xt[v],pt);Lt(et.x,et.y,-bt),ct===0&&P.push(et)}ct===0&&ht.push(P)}}St=pi.triangulateShape(gt,ht)}let Dt=St.length,Tt=x+M;for(let gt=0;gt<lt;gt++){let ht=p?j(S[gt],Ct[gt],Tt):S[gt];b?(k.copy(N.normals[0]).multiplyScalar(ht.x),D.copy(N.binormals[0]).multiplyScalar(ht.y),H.copy(A[0]).add(k).add(D),Lt(H.x,H.y,H.z)):Lt(ht.x,ht.y,0)}for(let gt=1;gt<=m;gt++)for(let ht=0;ht<lt;ht++){let ot=p?j(S[ht],Ct[ht],Tt):S[ht];b?(k.copy(N.normals[gt]).multiplyScalar(ot.x),D.copy(N.binormals[gt]).multiplyScalar(ot.y),H.copy(A[gt]).add(k).add(D),Lt(H.x,H.y,H.z)):Lt(ot.x,ot.y,c/m*gt)}for(let gt=y-1;gt>=0;gt--){let ht=gt/y,ot=h*Math.cos(ht*Math.PI/2),ct=x*Math.sin(ht*Math.PI/2)+M;for(let bt=0,pt=K.length;bt<pt;bt++){let yt=j(K[bt],st[bt],ct);Lt(yt.x,yt.y,c+ot)}for(let bt=0,pt=I.length;bt<pt;bt++){let yt=I[bt];xt=dt[bt];for(let Gt=0,Ft=yt.length;Gt<Ft;Gt++){let P=j(yt[Gt],xt[Gt],ct);b?Lt(P.x,P.y+A[m-1].y,A[m-1].x+ot):Lt(P.x,P.y,c+ot)}}}nt(),ft();function nt(){let gt=s.length/3;if(p){let ht=0,ot=lt*ht;for(let ct=0;ct<Dt;ct++){let bt=St[ct];It(bt[2]+ot,bt[1]+ot,bt[0]+ot)}ht=m+y*2,ot=lt*ht;for(let ct=0;ct<Dt;ct++){let bt=St[ct];It(bt[0]+ot,bt[1]+ot,bt[2]+ot)}}else{for(let ht=0;ht<Dt;ht++){let ot=St[ht];It(ot[2],ot[1],ot[0])}for(let ht=0;ht<Dt;ht++){let ot=St[ht];It(ot[0]+lt*m,ot[1]+lt*m,ot[2]+lt*m)}}n.addGroup(gt,s.length/3-gt,0)}function ft(){let gt=s.length/3,ht=0;At(K,ht),ht+=K.length;for(let ot=0,ct=I.length;ot<ct;ot++){let bt=I[ot];At(bt,ht),ht+=bt.length}n.addGroup(gt,s.length/3-gt,1)}function At(gt,ht){let ot=gt.length;for(;--ot>=0;){let ct=ot,bt=ot-1;bt<0&&(bt=gt.length-1);for(let pt=0,yt=m+y*2;pt<yt;pt++){let Gt=lt*pt,Ft=lt*(pt+1),P=ht+ct+Gt,v=ht+bt+Gt,Y=ht+bt+Ft,et=ht+ct+Ft;Xt(P,v,Y,et)}}}function Lt(gt,ht,ot){d.push(gt),d.push(ht),d.push(ot)}function It(gt,ht,ot){ie(gt),ie(ht),ie(ot);let ct=s.length/3,bt=C.generateTopUV(n,s,ct-3,ct-2,ct-1);F(bt[0]),F(bt[1]),F(bt[2])}function Xt(gt,ht,ot,ct){ie(gt),ie(ht),ie(ct),ie(ht),ie(ot),ie(ct);let bt=s.length/3,pt=C.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);F(pt[0]),F(pt[1]),F(pt[3]),F(pt[1]),F(pt[2]),F(pt[3])}function ie(gt){s.push(d[gt*3+0]),s.push(d[gt*3+1]),s.push(d[gt*3+2])}function F(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ad(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oc[s.type]().fromJSON(s)),new i(n,t.options)}},wd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],d=t[n*3+1],u=t[s*3],m=t[s*3+1];return[new vt(r,a),new vt(o,d),new vt(u,m)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],d=t[e*3+2],u=t[n*3],m=t[n*3+1],c=t[n*3+2],p=t[s*3],h=t[s*3+1],x=t[s*3+2],M=t[r*3],y=t[r*3+1],_=t[r*3+2];return Math.abs(o-m)<Math.abs(a-u)?[new vt(a,1-d),new vt(u,1-c),new vt(p,1-x),new vt(M,1-_)]:[new vt(o,1-d),new vt(m,1-c),new vt(h,1-x),new vt(y,1-_)]}};function Ad(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nr=class i extends na{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ir=class i extends We{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);let r=[],a=[],o=[],d=[],u=[],m=1/e,c=new G,p=new vt,h=new G,x=new G,M=new G,y=0,_=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:y=t[C+1].x-t[C].x,_=t[C+1].y-t[C].y,h.x=_*1,h.y=-y,h.z=_*0,M.copy(h),h.normalize(),d.push(h.x,h.y,h.z);break;case t.length-1:d.push(M.x,M.y,M.z);break;default:y=t[C+1].x-t[C].x,_=t[C+1].y-t[C].y,h.x=_*1,h.y=-y,h.z=_*0,x.copy(h),h.x+=M.x,h.y+=M.y,h.z+=M.z,h.normalize(),d.push(h.x,h.y,h.z),M.copy(x)}for(let C=0;C<=e;C++){let A=n+C*m*s,b=Math.sin(A),N=Math.cos(A);for(let D=0;D<=t.length-1;D++){c.x=t[D].x*b,c.y=t[D].y,c.z=t[D].x*N,a.push(c.x,c.y,c.z),p.x=C/e,p.y=D/(t.length-1),o.push(p.x,p.y);let k=d[3*D+0]*b,H=d[3*D+1],R=d[3*D+0]*N;u.push(k,H,R)}}for(let C=0;C<e;C++)for(let A=0;A<t.length-1;A++){let b=A+C*t.length,N=b,D=b+t.length,k=b+t.length+1,H=b+1;r.push(N,D,H),r.push(k,H,D)}this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("uv",new le(o,2)),this.setAttribute("normal",new le(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var yi=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),d=Math.floor(s),u=o+1,m=d+1,c=t/o,p=e/d,h=[],x=[],M=[],y=[];for(let _=0;_<m;_++){let C=_*p-a;for(let A=0;A<u;A++){let b=A*c-r;x.push(b,-C,0),M.push(0,0,1),y.push(A/o),y.push(1-_/d)}}for(let _=0;_<d;_++)for(let C=0;C<o;C++){let A=C+u*_,b=C+u*(_+1),N=C+1+u*(_+1),D=C+1+u*_;h.push(A,b,D),h.push(b,N,D)}this.setIndex(h),this.setAttribute("position",new le(x,3)),this.setAttribute("normal",new le(M,3)),this.setAttribute("uv",new le(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var os=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let d=Math.min(a+o,Math.PI),u=0,m=[],c=new G,p=new G,h=[],x=[],M=[],y=[];for(let _=0;_<=n;_++){let C=[],A=_/n,b=0;_===0&&a===0?b=.5/e:_===n&&d===Math.PI&&(b=-.5/e);for(let N=0;N<=e;N++){let D=N/e;c.x=-t*Math.cos(s+D*r)*Math.sin(a+A*o),c.y=t*Math.cos(a+A*o),c.z=t*Math.sin(s+D*r)*Math.sin(a+A*o),x.push(c.x,c.y,c.z),p.copy(c).normalize(),M.push(p.x,p.y,p.z),y.push(D+b,1-A),C.push(u++)}m.push(C)}for(let _=0;_<n;_++)for(let C=0;C<e;C++){let A=m[_][C+1],b=m[_][C],N=m[_+1][C],D=m[_+1][C+1];(_!==0||a>0)&&h.push(A,b,D),(_!==n-1||d<Math.PI)&&h.push(b,N,D)}this.setIndex(h),this.setAttribute("position",new le(x,3)),this.setAttribute("normal",new le(M,3)),this.setAttribute("uv",new le(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class i extends We{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],d=[],u=[],m=new G,c=new G,p=new G;for(let h=0;h<=n;h++)for(let x=0;x<=s;x++){let M=x/s*r,y=h/n*Math.PI*2;c.x=(t+e*Math.cos(y))*Math.cos(M),c.y=(t+e*Math.cos(y))*Math.sin(M),c.z=e*Math.sin(y),o.push(c.x,c.y,c.z),m.x=t*Math.cos(M),m.y=t*Math.sin(M),p.subVectors(c,m).normalize(),d.push(p.x,p.y,p.z),u.push(x/s),u.push(h/n)}for(let h=1;h<=n;h++)for(let x=1;x<=s;x++){let M=(s+1)*h+x-1,y=(s+1)*(h-1)+x-1,_=(s+1)*(h-1)+x,C=(s+1)*h+x;a.push(M,y,C),a.push(y,_,C)}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var sr=class extends jn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Zt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var la=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ha=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let d=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ua=class extends vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],d=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:r=t,o=2*e-n;break;case sc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(d===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,d=2*n-e;break;case sc:a=1,d=n+s[1]-s[0];break;default:a=t-1,d=e}let u=(n-e)*.5,m=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(d-n),this._offsetPrev=r*m,this._offsetNext=a*m}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,d=t*o,u=d-o,m=this._offsetPrev,c=this._offsetNext,p=this._weightPrev,h=this._weightNext,x=(n-e)/(s-e),M=x*x,y=M*x,_=-p*y+2*p*M-p*x,C=(1+p)*y+(-1.5-2*p)*M+(-.5+p)*x+1,A=(-1-h)*y+(1.5+h)*M+.5*x,b=h*y-h*M;for(let N=0;N!==o;++N)r[N]=_*a[m+N]+C*a[u+N]+A*a[d+N]+b*a[c+N];return r}},da=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,d=t*o,u=d-o,m=(n-e)/(s-e),c=1-m;for(let p=0;p!==o;++p)r[p]=a[u+p]*c+a[d+p]*m;return r}},fa=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},en=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ua(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ns:e=this.InterpolantFactoryMethodDiscrete;break;case Zr:e=this.InterpolantFactoryMethodLinear;break;case Gr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Gr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let d=n[o];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,d),t=!1;break}if(a!==null&&a>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,d,a),t=!1;break}a=d}if(s!==void 0&&Rd(s))for(let o=0,d=s.length;o!==d;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gr,r=t.length-1,a=1;for(let o=1;o<r;++o){let d=!1,u=t[o],m=t[o+1];if(u!==m&&(o!==1||u!==t[0]))if(s)d=!0;else{let c=o*n,p=c-n,h=c+n;for(let x=0;x!==n;++x){let M=e[c+x];if(M!==e[p+x]||M!==e[h+x]){d=!0;break}}}if(d){if(o!==a){t[a]=t[o];let c=o*n,p=a*n;for(let h=0;h!==n;++h)e[p+h]=e[c+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,d=a*n,u=0;u!==n;++u)e[d+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Zr;var ei=class extends en{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Ns;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends en{constructor(t,e,n,s){super(t,e,n,s)}};pa.prototype.ValueTypeName="color";var ma=class extends en{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="number";var ga=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,d=(n-e)/(s-e),u=t*o;for(let m=u+o;u!==m;u+=4)Ln.slerpFlat(r,0,a,u-o,a,u,d);return r}},rr=class extends en{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends en{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Ns;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends en{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="vector";var xa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,d,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(m){o++,r===!1&&s.onStart!==void 0&&s.onStart(m,a,o),r=!0},this.itemEnd=function(m){a++,s.onProgress!==void 0&&s.onProgress(m,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,c){return u.push(m,c),this},this.removeHandler=function(m){let c=u.indexOf(m);return c!==-1&&u.splice(c,2),this},this.getHandler=function(m){for(let c=0,p=u.length;c<p;c+=2){let h=u[c],x=u[c+1];if(h.global&&(h.lastIndex=0),h.test(m))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kh=new xa,ya=class{constructor(t){this.manager=t!==void 0?t:kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},cs=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ec=new _e,Vl=new G,Gl=new G,uc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vl),Gl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gl),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var or=class extends Gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,d=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=m*this.view.offsetY,d=o-m*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dc=class extends uc{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new dc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var va=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Nc="\\[\\]\\.:\\/",Cd=new RegExp("["+Nc+"]","g"),Fc="[^"+Nc+"]",Id="[^"+Nc.replace("\\.","")+"]",Pd=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Ld=/(WCOD+)?/.source.replace("WCOD",Id),Dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),Ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),Nd=new RegExp("^"+Pd+Ld+Dd+Ud+"$"),Fd=["material","materials","bones","map"],fc=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(t){let e=Nd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let d=n(o.children);if(d)return d}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let m=0;m<t.length;m++)if(t[m].name===u){u=m;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}d=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(d=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=fc;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ng=new Float32Array(1);function Oc(i,t,e,n){let s=Od(n);switch(e){case Tc:return i*t;case Ac:return i*t/s.components*s.byteLength;case Ua:return i*t/s.components*s.byteLength;case Rc:return i*t*2/s.components*s.byteLength;case Na:return i*t*2/s.components*s.byteLength;case wc:return i*t*3/s.components*s.byteLength;case ze:return i*t*4/s.components*s.byteLength;case Fa:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:case za:return Math.max(i,16)*Math.max(t,8)/4;case Oa:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Ha:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case so:case ro:case ao:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oo:case co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lo:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Od(i){switch(i){case pn:case Mc:return{byteLength:1,components:1};case hs:case Sc:case us:return{byteLength:2,components:1};case La:case Da:return{byteLength:2,components:4};case si:case Pa:case vn:return{byteLength:4,components:1};case bc:case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kd(i){let t=new WeakMap;function e(o,d){let u=o.array,m=o.usage,c=u.byteLength,p=i.createBuffer();i.bindBuffer(d,p),i.bufferData(d,u,m),o.onUploadCallback();let h;if(u instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=i.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=i.SHORT;else if(u instanceof Uint32Array)h=i.UNSIGNED_INT;else if(u instanceof Int32Array)h=i.INT;else if(u instanceof Int8Array)h=i.BYTE;else if(u instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,d,u){let m=d.array,c=d.updateRanges;if(i.bindBuffer(u,o),c.length===0)i.bufferSubData(u,0,m);else{c.sort((h,x)=>h.start-x.start);let p=0;for(let h=1;h<c.length;h++){let x=c[p],M=c[h];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++p,c[p]=M)}c.length=p+1;for(let h=0,x=c.length;h<x;h++){let M=c[h];i.bufferSubData(u,M.start*m.BYTES_PER_ELEMENT,m,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let d=t.get(o);d&&(i.deleteBuffer(d.buffer),t.delete(o))}function a(o,d){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let m=t.get(o);(!m||m.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=t.get(o);if(u===void 0)t.set(o,e(o,d));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,d),u.version=o.version}}return{get:s,remove:r,update:a}}var zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,tf=`#ifdef USE_BUMPMAP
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hf=`#define PI 3.141592653589793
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
} // validated`,uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,df=`vec3 transformedNormal = objectNormal;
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
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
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
}`,Cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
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
#endif`,kf=`struct PhysicalMaterial {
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
}`,zf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#define LAMBERT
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
}`,im=`#define LAMBERT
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
}`,sm=`#define MATCAP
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
}`,rm=`#define MATCAP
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
}`,am=`#define NORMAL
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
}`,om=`#define NORMAL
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
}`,cm=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,hm=`#define STANDARD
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
}`,um=`#define STANDARD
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
}`,dm=`#define TOON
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
}`,fm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:zd,alphahash_pars_fragment:Hd,alphamap_fragment:Vd,alphamap_pars_fragment:Gd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:Zd,batching_vertex:$d,begin_vertex:Jd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:tf,clipping_planes_fragment:ef,clipping_planes_pars_fragment:nf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:rf,color_fragment:af,color_pars_fragment:of,color_pars_vertex:cf,color_vertex:lf,common:hf,cube_uv_reflection_fragment:uf,defaultnormal_vertex:df,displacementmap_pars_vertex:ff,displacementmap_vertex:pf,emissivemap_fragment:mf,emissivemap_pars_fragment:gf,colorspace_fragment:_f,colorspace_pars_fragment:xf,envmap_fragment:yf,envmap_common_pars_fragment:vf,envmap_pars_fragment:Mf,envmap_pars_vertex:Sf,envmap_physical_pars_fragment:Df,envmap_vertex:bf,fog_vertex:Ef,fog_pars_vertex:Tf,fog_fragment:wf,fog_pars_fragment:Af,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:Cf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Pf,lights_pars_begin:Lf,lights_toon_fragment:Uf,lights_toon_pars_fragment:Nf,lights_phong_fragment:Ff,lights_phong_pars_fragment:Of,lights_physical_fragment:Bf,lights_physical_pars_fragment:kf,lights_fragment_begin:zf,lights_fragment_maps:Hf,lights_fragment_end:Vf,logdepthbuf_fragment:Gf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:qf,map_fragment:Yf,map_pars_fragment:Zf,map_particle_fragment:$f,map_particle_pars_fragment:Jf,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:jf,morphinstance_vertex:Qf,morphcolor_vertex:tp,morphnormal_vertex:ep,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:ap,normal_pars_vertex:op,normal_vertex:cp,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:dp,iridescence_pars_fragment:fp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:_p,dithering_fragment:xp,dithering_pars_fragment:yp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:bp,shadowmap_vertex:Ep,shadowmask_pars_fragment:Tp,skinbase_vertex:wp,skinning_pars_vertex:Ap,skinning_vertex:Rp,skinnormal_vertex:Cp,specularmap_fragment:Ip,specularmap_pars_fragment:Pp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Dp,transmission_fragment:Up,transmission_pars_fragment:Np,uv_pars_fragment:Fp,uv_pars_vertex:Op,uv_vertex:Bp,worldpos_vertex:kp,background_vert:zp,background_frag:Hp,backgroundCube_vert:Vp,backgroundCube_frag:Gp,cube_vert:Wp,cube_frag:Xp,depth_vert:qp,depth_frag:Yp,distanceRGBA_vert:Zp,distanceRGBA_frag:$p,equirect_vert:Jp,equirect_frag:Kp,linedashed_vert:jp,linedashed_frag:Qp,meshbasic_vert:tm,meshbasic_frag:em,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:sm,meshmatcap_frag:rm,meshnormal_vert:am,meshnormal_frag:om,meshphong_vert:cm,meshphong_frag:lm,meshphysical_vert:hm,meshphysical_frag:um,meshtoon_vert:dm,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:_m,sprite_vert:xm,sprite_frag:ym},Rt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Mn={basic:{uniforms:De([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:De([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:De([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:De([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:De([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:De([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:De([Rt.points,Rt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:De([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:De([Rt.common,Rt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:De([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:De([Rt.sprite,Rt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:De([Rt.common,Rt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:De([Rt.lights,Rt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Mn.physical={uniforms:De([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var uo={r:0,b:0,g:0},Ei=new _n,vm=new _e;function Mm(i,t,e,n,s,r,a){let o=new Zt(0),d=r===!0?0:1,u,m,c=null,p=0,h=null;function x(A){let b=A.isScene===!0?A.background:null;return b&&b.isTexture&&(b=(A.backgroundBlurriness>0?e:t).get(b)),b}function M(A){let b=!1,N=x(A);N===null?_(o,d):N&&N.isColor&&(_(N,1),b=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,b){let N=x(b);N&&(N.isCubeTexture||N.mapping===cr)?(m===void 0&&(m=new Ae(new Qn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:bi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(D,k,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),Ei.copy(b.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.material.uniforms.envMap.value=N,m.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(Ei)),m.material.toneMapped=te.getTransfer(N.colorSpace)!==se,(c!==N||p!==N.version||h!==i.toneMapping)&&(m.material.needsUpdate=!0,c=N,p=N.version,h=i.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null)):N&&N.isTexture&&(u===void 0&&(u=new Ae(new yi(2,2),new fn({name:"BackgroundMaterial",uniforms:bi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=N,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=te.getTransfer(N.colorSpace)!==se,N.matrixAutoUpdate===!0&&N.updateMatrix(),u.material.uniforms.uvTransform.value.copy(N.matrix),(c!==N||p!==N.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,c=N,p=N.version,h=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null))}function _(A,b){A.getRGB(uo,Dc(i)),n.buffers.color.setClear(uo.r,uo.g,uo.b,b,a)}function C(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),d=b,_(o,d)},getClearAlpha:function(){return d},setClearAlpha:function(A){d=A,_(o,d)},render:M,addToRenderList:y,dispose:C}}function Sm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(S,I,U,B,V){let K=!1,j=c(B,U,I);r!==j&&(r=j,u(r.object)),K=h(S,B,U,V),K&&x(S,B,U,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(S,I,U,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function d(){return i.createVertexArray()}function u(S){return i.bindVertexArray(S)}function m(S){return i.deleteVertexArray(S)}function c(S,I,U){let B=U.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let K=V[I.id];K===void 0&&(K={},V[I.id]=K);let j=K[B];return j===void 0&&(j=p(d()),K[B]=j),j}function p(S){let I=[],U=[],B=[];for(let V=0;V<e;V++)I[V]=0,U[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:B,object:S,attributes:{},index:null}}function h(S,I,U,B){let V=r.attributes,K=I.attributes,j=0,lt=U.getAttributes();for(let J in lt)if(lt[J].location>=0){let dt=V[J],xt=K[J];if(xt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor)),dt===void 0||dt.attribute!==xt||xt&&dt.data!==xt.data)return!0;j++}return r.attributesNum!==j||r.index!==B}function x(S,I,U,B){let V={},K=I.attributes,j=0,lt=U.getAttributes();for(let J in lt)if(lt[J].location>=0){let dt=K[J];dt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor));let xt={};xt.attribute=dt,dt&&dt.data&&(xt.data=dt.data),V[J]=xt,j++}r.attributes=V,r.attributesNum=j,r.index=B}function M(){let S=r.newAttributes;for(let I=0,U=S.length;I<U;I++)S[I]=0}function y(S){_(S,0)}function _(S,I){let U=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;U[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),V[S]!==I&&(i.vertexAttribDivisor(S,I),V[S]=I)}function C(){let S=r.newAttributes,I=r.enabledAttributes;for(let U=0,B=I.length;U<B;U++)I[U]!==S[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function A(S,I,U,B,V,K,j){j===!0?i.vertexAttribIPointer(S,I,U,V,K):i.vertexAttribPointer(S,I,U,B,V,K)}function b(S,I,U,B){M();let V=B.attributes,K=U.getAttributes(),j=I.defaultAttributeValues;for(let lt in K){let J=K[lt];if(J.location>=0){let st=V[lt];if(st===void 0&&(lt==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),lt==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){let dt=st.normalized,xt=st.itemSize,Ct=t.get(st);if(Ct===void 0)continue;let St=Ct.buffer,Dt=Ct.type,Tt=Ct.bytesPerElement,nt=Dt===i.INT||Dt===i.UNSIGNED_INT||st.gpuType===Pa;if(st.isInterleavedBufferAttribute){let ft=st.data,At=ft.stride,Lt=st.offset;if(ft.isInstancedInterleavedBuffer){for(let It=0;It<J.locationSize;It++)_(J.location+It,ft.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let It=0;It<J.locationSize;It++)y(J.location+It);i.bindBuffer(i.ARRAY_BUFFER,St);for(let It=0;It<J.locationSize;It++)A(J.location+It,xt/J.locationSize,Dt,dt,At*Tt,(Lt+xt/J.locationSize*It)*Tt,nt)}else{if(st.isInstancedBufferAttribute){for(let ft=0;ft<J.locationSize;ft++)_(J.location+ft,st.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ft=0;ft<J.locationSize;ft++)y(J.location+ft);i.bindBuffer(i.ARRAY_BUFFER,St);for(let ft=0;ft<J.locationSize;ft++)A(J.location+ft,xt/J.locationSize,Dt,dt,xt*Tt,xt/J.locationSize*ft*Tt,nt)}}else if(j!==void 0){let dt=j[lt];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(J.location,dt);break;case 3:i.vertexAttrib3fv(J.location,dt);break;case 4:i.vertexAttrib4fv(J.location,dt);break;default:i.vertexAttrib1fv(J.location,dt)}}}}C()}function N(){H();for(let S in n){let I=n[S];for(let U in I){let B=I[U];for(let V in B)m(B[V].object),delete B[V];delete I[U]}delete n[S]}}function D(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let U in I){let B=I[U];for(let V in B)m(B[V].object),delete B[V];delete I[U]}delete n[S.id]}function k(S){for(let I in n){let U=n[I];if(U[S.id]===void 0)continue;let B=U[S.id];for(let V in B)m(B[V].object),delete B[V];delete U[S.id]}}function H(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:R,dispose:N,releaseStatesOfGeometry:D,releaseStatesOfProgram:k,initAttributes:M,enableAttribute:y,disableUnusedAttributes:C}}function bm(i,t,e){let n;function s(u){n=u}function r(u,m){i.drawArrays(n,u,m),e.update(m,n,1)}function a(u,m,c){c!==0&&(i.drawArraysInstanced(n,u,m,c),e.update(m,n,c))}function o(u,m,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,m,0,c);let h=0;for(let x=0;x<c;x++)h+=m[x];e.update(h,n,1)}function d(u,m,c,p){if(c===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let x=0;x<u.length;x++)a(u[x],m[x],p[x]);else{h.multiDrawArraysInstancedWEBGL(n,u,0,m,0,p,0,c);let x=0;for(let M=0;M<c;M++)x+=m[M]*p[M];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=d}function Em(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(k){return!(k!==ze&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(k){let H=k===us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==pn&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==vn&&!H)}function d(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",m=d(u);m!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",m,"instead."),u=m);let c=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=x>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:d,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:C,maxVaryings:A,maxFragmentUniforms:b,vertexTextures:N,maxSamples:D}}function Tm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new qt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(c,p){let h=c.length!==0||p||n!==0||s;return s=p,n=c.length,h},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,p){e=m(c,p,0)},this.setState=function(c,p,h){let x=c.clippingPlanes,M=c.clipIntersection,y=c.clipShadows,_=i.get(c);if(!s||x===null||x.length===0||r&&!y)r?m(null):u();else{let C=r?0:n,A=C*4,b=_.clippingState||null;d.value=b,b=m(x,p,A,h);for(let N=0;N!==A;++N)b[N]=e[N];_.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=C}};function u(){d.value!==e&&(d.value=e,d.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function m(c,p,h,x){let M=c!==null?c.length:0,y=null;if(M!==0){if(y=d.value,x!==!0||y===null){let _=h+M*4,C=p.matrixWorldInverse;o.getNormalMatrix(C),(y===null||y.length<_)&&(y=new Float32Array(_));for(let A=0,b=h;A!==M;++A,b+=4)a.copy(c[A]).applyMatrix4(C,o),a.normal.toArray(y,b),y[b+3]=a.constant}d.value=y,d.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,y}}function wm(i){let t=new WeakMap;function e(a,o){return o===Ra?a.mapping=Mi:o===Ca&&(a.mapping=Si),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ra||o===Ca)if(t.has(a)){let d=t.get(a).texture;return e(d,a.mapping)}else{let d=a.image;if(d&&d.height>0){let u=new ea(d.height);return u.fromEquirectangularTexture(i,a),t.set(a,u),a.addEventListener("dispose",s),e(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let d=t.get(o);d!==void 0&&(t.delete(o),d.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var gs=4,zh=[.125,.215,.35,.446,.526,.582],Ai=20,Bc=new or,Hh=new Zt,kc=null,zc=0,Hc=0,Vc=!1,wi=(1+Math.sqrt(5))/2,ms=1/wi,Vh=[new G(-wi,ms,0),new G(wi,ms,0),new G(-ms,0,wi),new G(ms,0,wi),new G(0,wi,-ms),new G(0,wi,ms),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Am=new G,mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Am}=r;kc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(t,n,s,d,o),e>0&&this._blur(d,0,0,e),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kc,zc,Hc),this._renderer.xr.enabled=Vc,t.scissorTest=!1,fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Mi||t.mapping===Si?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:us,format:ze,colorSpace:_i,depthBuffer:!1},s=Gh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rm(r)),this._blurMaterial=Cm(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,Bc)}_sceneToCubeUV(t,e,n,s,r){let d=new Te(90,1,e,n),u=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],c=this._renderer,p=c.autoClear,h=c.toneMapping;c.getClearColor(Hh),c.toneMapping=On,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));let M=new Dn({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),y=new Ae(new Qn,M),_=!1,C=t.background;C?C.isColor&&(M.color.copy(C),t.background=null,_=!0):(M.color.copy(Hh),_=!0);for(let A=0;A<6;A++){let b=A%3;b===0?(d.up.set(0,u[A],0),d.position.set(r.x,r.y,r.z),d.lookAt(r.x+m[A],r.y,r.z)):b===1?(d.up.set(0,0,u[A]),d.position.set(r.x,r.y,r.z),d.lookAt(r.x,r.y+m[A],r.z)):(d.up.set(0,u[A],0),d.position.set(r.x,r.y,r.z),d.lookAt(r.x,r.y,r.z+m[A]));let N=this._cubeSize;fo(s,b*N,A>2?N:0,N,N),c.setRenderTarget(s),_&&c.render(y,d),c.render(t,d)}y.geometry.dispose(),y.material.dispose(),c.toneMapping=h,c.autoClear=p,t.background=C}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Mi||t.mapping===Si;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let d=this._cubeSize;fo(e,0,0,3*d,2*d),n.setRenderTarget(e),n.render(a,Bc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Vh[(s-r-1)%Vh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let d=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let m=3,c=new Ae(this._lodPlanes[s],u),p=u.uniforms,h=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Ai-1),M=r/x,y=isFinite(r)?1+Math.floor(m*M):Ai;y>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ai}`);let _=[],C=0;for(let k=0;k<Ai;++k){let H=k/M,R=Math.exp(-H*H/2);_.push(R),k===0?C+=R:k<y&&(C+=2*R)}for(let k=0;k<_.length;k++)_[k]=_[k]/C;p.envMap.value=t.texture,p.samples.value=y,p.weights.value=_,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:A}=this;p.dTheta.value=x,p.mipInt.value=A-n;let b=this._sizeLods[s],N=3*b*(s>A-gs?s-A+gs:0),D=4*(this._cubeSize-b);fo(e,N,D,3*b,2*b),d.setRenderTarget(e),d.render(c,Bc)}};function Rm(i){let t=[],e=[],n=[],s=i,r=i-gs+1+zh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let d=1/o;a>i-gs?d=zh[a-i+gs-1]:a===0&&(d=0),n.push(d);let u=1/(o-2),m=-u,c=1+u,p=[m,m,c,m,c,c,m,m,c,c,m,c],h=6,x=6,M=3,y=2,_=1,C=new Float32Array(M*x*h),A=new Float32Array(y*x*h),b=new Float32Array(_*x*h);for(let D=0;D<h;D++){let k=D%3*2/3-1,H=D>2?0:-1,R=[k,H,0,k+2/3,H,0,k+2/3,H+1,0,k,H,0,k+2/3,H+1,0,k,H+1,0];C.set(R,M*x*D),A.set(p,y*x*D);let S=[D,D,D,D,D,D];b.set(S,_*x*D)}let N=new We;N.setAttribute("position",new Be(C,M)),N.setAttribute("uv",new Be(A,y)),N.setAttribute("faceIndex",new Be(b,_)),t.push(N),s>gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gh(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cm(i,t,e){let n=new Float32Array(Ai),s=new G(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Wh(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Xh(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function Im(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let d=o.mapping,u=d===Ra||d===Ca,m=d===Mi||d===Si;if(u||m){let c=t.get(o),p=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new mo(i)),c=u?e.fromEquirectangular(o,c):e.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),c.texture;if(c!==void 0)return c.texture;{let h=o.image;return u&&h&&h.height>0||m&&h&&s(h)?(e===null&&(e=new mo(i)),c=u?e.fromEquirectangular(o):e.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),o.addEventListener("dispose",r),c.texture):null}}}return o}function s(o){let d=0,u=6;for(let m=0;m<u;m++)o[m]!==void 0&&d++;return d===u}function r(o){let d=o.target;d.removeEventListener("dispose",r);let u=t.get(d);u!==void 0&&(t.delete(d),u.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Pm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ki("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lm(i,t,e,n){let s={},r=new WeakMap;function a(c){let p=c.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id];let h=r.get(p);h&&(t.remove(h),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(c,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function d(c){let p=c.attributes;for(let h in p)t.update(p[h],i.ARRAY_BUFFER)}function u(c){let p=[],h=c.index,x=c.attributes.position,M=0;if(h!==null){let C=h.array;M=h.version;for(let A=0,b=C.length;A<b;A+=3){let N=C[A+0],D=C[A+1],k=C[A+2];p.push(N,D,D,k,k,N)}}else if(x!==void 0){let C=x.array;M=x.version;for(let A=0,b=C.length/3-1;A<b;A+=3){let N=A+0,D=A+1,k=A+2;p.push(N,D,D,k,k,N)}}else return;let y=new(Lc(p)?Vs:Hs)(p,1);y.version=M;let _=r.get(c);_&&t.remove(_),r.set(c,y)}function m(c){let p=r.get(c);if(p){let h=c.index;h!==null&&p.version<h.version&&u(c)}else u(c);return r.get(c)}return{get:o,update:d,getWireframeAttribute:m}}function Dm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function d(p,h){i.drawElements(n,h,r,p*a),e.update(h,n,1)}function u(p,h,x){x!==0&&(i.drawElementsInstanced(n,h,r,p*a,x),e.update(h,n,x))}function m(p,h,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,x);let y=0;for(let _=0;_<x;_++)y+=h[_];e.update(y,n,1)}function c(p,h,x,M){if(x===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<p.length;_++)u(p[_]/a,h[_],M[_]);else{y.multiDrawElementsInstancedWEBGL(n,h,0,r,p,0,M,0,x);let _=0;for(let C=0;C<x;C++)_+=h[C]*M[C];e.update(_,n,1)}}this.setMode=s,this.setIndex=o,this.render=d,this.renderInstances=u,this.renderMultiDraw=m,this.renderMultiDrawInstances=c}function Um(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Nm(i,t,e){let n=new WeakMap,s=new me;function r(a,o,d){let u=a.morphTargetInfluences,m=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=m!==void 0?m.length:0,p=n.get(o);if(p===void 0||p.count!==c){let R=function(){k.dispose(),n.delete(o),o.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],A=0;h===!0&&(A=1),x===!0&&(A=2),M===!0&&(A=3);let b=o.attributes.position.count*A,N=1;b>t.maxTextureSize&&(N=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let D=new Float32Array(b*N*4*c),k=new ks(D,b,N,c);k.type=vn,k.needsUpdate=!0;let H=A*4;for(let S=0;S<c;S++){let I=y[S],U=_[S],B=C[S],V=b*N*4*S;for(let K=0;K<I.count;K++){let j=K*H;h===!0&&(s.fromBufferAttribute(I,K),D[V+j+0]=s.x,D[V+j+1]=s.y,D[V+j+2]=s.z,D[V+j+3]=0),x===!0&&(s.fromBufferAttribute(U,K),D[V+j+4]=s.x,D[V+j+5]=s.y,D[V+j+6]=s.z,D[V+j+7]=0),M===!0&&(s.fromBufferAttribute(B,K),D[V+j+8]=s.x,D[V+j+9]=s.y,D[V+j+10]=s.z,D[V+j+11]=B.itemSize===4?s.w:1)}}p={count:c,texture:k,size:new vt(b,N)},n.set(o,p),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let M=0;M<u.length;M++)h+=u[M];let x=o.morphTargetsRelative?1:1-h;d.getUniforms().setValue(i,"morphTargetBaseInfluence",x),d.getUniforms().setValue(i,"morphTargetInfluences",u)}d.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Fm(i,t,e,n){let s=new WeakMap;function r(d){let u=n.render.frame,m=d.geometry,c=t.get(d,m);if(s.get(c)!==u&&(t.update(c),s.set(c,u)),d.isInstancedMesh&&(d.hasEventListener("dispose",o)===!1&&d.addEventListener("dispose",o),s.get(d)!==u&&(e.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,i.ARRAY_BUFFER),s.set(d,u))),d.isSkinnedMesh){let p=d.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return c}function a(){s=new WeakMap}function o(d){let u=d.target;u.removeEventListener("dispose",o),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:a}}var hu=new ke,qh=new qs(1,1),uu=new ks,du=new jr,fu=new Ws,Yh=[],Zh=[],$h=new Float32Array(16),Jh=new Float32Array(9),Kh=new Float32Array(4);function xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function go(i,t){let e=Zh[t];e===void 0&&(e=new Int32Array(t),Zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Kh.set(n),i.uniformMatrix2fv(this.addr,!1,Kh),Se(e,n)}}function Vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Jh.set(n),i.uniformMatrix3fv(this.addr,!1,Jh),Se(e,n)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),Se(e,n)}}function Wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qh.compareFunction=Ic,r=qh):r=hu,e.setTexture2D(t||r,s)}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||du,s)}function t0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fu,s)}function e0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uu,s)}function n0(i){switch(i){case 5126:return Om;case 35664:return Bm;case 35665:return km;case 35666:return zm;case 35674:return Hm;case 35675:return Vm;case 35676:return Gm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Zm;case 36294:return $m;case 36295:return Jm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return e0}}function i0(i,t){i.uniform1fv(this.addr,t)}function s0(i,t){let e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function r0(i,t){let e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function a0(i,t){let e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function o0(i,t){let e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c0(i,t){let e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function l0(i,t){let e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h0(i,t){i.uniform1iv(this.addr,t)}function u0(i,t){i.uniform2iv(this.addr,t)}function d0(i,t){i.uniform3iv(this.addr,t)}function f0(i,t){i.uniform4iv(this.addr,t)}function p0(i,t){i.uniform1uiv(this.addr,t)}function m0(i,t){i.uniform2uiv(this.addr,t)}function g0(i,t){i.uniform3uiv(this.addr,t)}function _0(i,t){i.uniform4uiv(this.addr,t)}function x0(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||hu,r[a])}function y0(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||du,r[a])}function v0(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||fu,r[a])}function M0(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||uu,r[a])}function S0(i){switch(i){case 5126:return i0;case 35664:return s0;case 35665:return r0;case 35666:return a0;case 35674:return o0;case 35675:return c0;case 35676:return l0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return M0}}var Wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n0(e.type)}},Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S0(e.type)}},qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function jh(i,t){i.seq.push(t),i.map[t.id]=t}function b0(i,t,e){let n=i.name,s=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),a=Gc.lastIndex,o=r[1],d=r[2]==="]",u=r[3];if(d&&(o=o|0),u===void 0||u==="["&&a+2===s){jh(e,u===void 0?new Wc(o,i,t):new Xc(o,i,t));break}else{let c=e.map[o];c===void 0&&(c=new qc(o),jh(e,c)),e=c}}}var _s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);b0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],d=n[o.id];d.needsUpdate!==!1&&o.setValue(t,d.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var E0=37297,T0=0;function w0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var tu=new qt;function A0(i){te._getMatrix(tu,te.workingColorSpace,i);let t=`mat3( ${tu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Fs:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+w0(i.getShaderSource(t),o)}else return r}function R0(i,t){let e=A0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C0(i,t){let e;switch(t){case fh:e="Linear";break;case ph:e="Reinhard";break;case mh:e="Cineon";break;case gh:e="ACESFilmic";break;case xh:e="AgX";break;case yh:e="Neutral";break;case _h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var po=new G;function I0(){te.getLuminanceCoefficients(po);let i=po.x.toFixed(4),t=po.y.toFixed(4),e=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function L0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function pr(i){return i!==""}function nu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(U0,F0)}var N0=new Map;function F0(i,t){let e=Yt[t];if(e===void 0){let n=N0.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yc(e)}var O0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(i){return i.replace(O0,B0)}function B0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ru(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function k0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ql?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function z0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mi:case Si:t="ENVMAP_TYPE_CUBE";break;case cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Si:t="ENVMAP_MODE_REFRACTION";break}return t}function V0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yc:t="ENVMAP_BLENDING_MULTIPLY";break;case uh:t="ENVMAP_BLENDING_MIX";break;case dh:t="ENVMAP_BLENDING_ADD";break}return t}function G0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function W0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,d=k0(e),u=z0(e),m=H0(e),c=V0(e),p=G0(e),h=P0(e),x=L0(r),M=s.createProgram(),y,_,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(pr).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(pr).join(`
`),_.length>0&&(_+=`
`)):(y=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),_=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",e.envMap?"#define "+c:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Yt.tonemapping_pars_fragment:"",e.toneMapping!==On?C0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,R0("linearToOutputTexel",e.outputColorSpace),I0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),a=Yc(a),a=nu(a,e),a=iu(a,e),o=Yc(o),o=nu(o,e),o=iu(o,e),a=su(a),o=su(o),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",e.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let A=C+y+a,b=C+_+o,N=Qh(s,s.VERTEX_SHADER,A),D=Qh(s,s.FRAGMENT_SHADER,b);s.attachShader(M,N),s.attachShader(M,D),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function k(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(M)||"",B=s.getShaderInfoLog(N)||"",V=s.getShaderInfoLog(D)||"",K=U.trim(),j=B.trim(),lt=V.trim(),J=!0,st=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,N,D);else{let dt=eu(s,N,"vertex"),xt=eu(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+K+`
`+dt+`
`+xt)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(j===""||lt==="")&&(st=!1);st&&(I.diagnostics={runnable:J,programLog:K,vertexShader:{log:j,prefix:y},fragmentShader:{log:lt,prefix:_}})}s.deleteShader(N),s.deleteShader(D),H=new _s(s,M),R=D0(s,M)}let H;this.getUniforms=function(){return H===void 0&&k(this),H};let R;this.getAttributes=function(){return R===void 0&&k(this),R};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(M,E0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T0++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=N,this.fragmentShader=D,this}var X0=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=X0++,this.code=t,this.usedTimes=0}};function q0(i,t,e,n,s,r,a){let o=new zs,d=new Zc,u=new Set,m=[],c=s.logarithmicDepthBuffer,p=s.vertexTextures,h=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(R){return u.add(R),R===0?"uv":`uv${R}`}function y(R,S,I,U,B){let V=U.fog,K=B.geometry,j=R.isMeshStandardMaterial?U.environment:null,lt=(R.isMeshStandardMaterial?e:t).get(R.envMap||j),J=lt&&lt.mapping===cr?lt.image.height:null,st=x[R.type];R.precision!==null&&(h=s.getMaxPrecision(R.precision),h!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",h,"instead."));let dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xt=dt!==void 0?dt.length:0,Ct=0;K.morphAttributes.position!==void 0&&(Ct=1),K.morphAttributes.normal!==void 0&&(Ct=2),K.morphAttributes.color!==void 0&&(Ct=3);let St,Dt,Tt,nt;if(st){let Bt=Mn[st];St=Bt.vertexShader,Dt=Bt.fragmentShader}else St=R.vertexShader,Dt=R.fragmentShader,d.update(R),Tt=d.getVertexShaderID(R),nt=d.getFragmentShaderID(R);let ft=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Lt=B.isInstancedMesh===!0,It=B.isBatchedMesh===!0,Xt=!!R.map,ie=!!R.matcap,F=!!lt,gt=!!R.aoMap,ht=!!R.lightMap,ot=!!R.bumpMap,ct=!!R.normalMap,bt=!!R.displacementMap,pt=!!R.emissiveMap,yt=!!R.metalnessMap,Gt=!!R.roughnessMap,Ft=R.anisotropy>0,P=R.clearcoat>0,v=R.dispersion>0,Y=R.iridescence>0,et=R.sheen>0,mt=R.transmission>0,rt=Ft&&!!R.anisotropyMap,l=P&&!!R.clearcoatMap,f=P&&!!R.clearcoatNormalMap,g=P&&!!R.clearcoatRoughnessMap,E=Y&&!!R.iridescenceMap,w=Y&&!!R.iridescenceThicknessMap,z=et&&!!R.sheenColorMap,O=et&&!!R.sheenRoughnessMap,$=!!R.specularMap,W=!!R.specularColorMap,ut=!!R.specularIntensityMap,L=mt&&!!R.transmissionMap,Z=mt&&!!R.thicknessMap,at=!!R.gradientMap,wt=!!R.alphaMap,_t=R.alphaTest>0,it=!!R.alphaHash,Et=!!R.extensions,Ot=On;R.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let re={shaderID:st,shaderType:R.type,shaderName:R.name,vertexShader:St,fragmentShader:Dt,defines:R.defines,customVertexShaderID:Tt,customFragmentShaderID:nt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:h,batching:It,batchingColor:It&&B._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&B.instanceColor!==null,instancingMorph:Lt&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:_i,alphaToCoverage:!!R.alphaToCoverage,map:Xt,matcap:ie,envMap:F,envMapMode:F&&lt.mapping,envMapCubeUVHeight:J,aoMap:gt,lightMap:ht,bumpMap:ot,normalMap:ct,displacementMap:p&&bt,emissiveMap:pt,normalMapObjectSpace:ct&&R.normalMapType===bh,normalMapTangentSpace:ct&&R.normalMapType===Cc,metalnessMap:yt,roughnessMap:Gt,anisotropy:Ft,anisotropyMap:rt,clearcoat:P,clearcoatMap:l,clearcoatNormalMap:f,clearcoatRoughnessMap:g,dispersion:v,iridescence:Y,iridescenceMap:E,iridescenceThicknessMap:w,sheen:et,sheenColorMap:z,sheenRoughnessMap:O,specularMap:$,specularColorMap:W,specularIntensityMap:ut,transmission:mt,transmissionMap:L,thicknessMap:Z,gradientMap:at,opaque:R.transparent===!1&&R.blending===mi&&R.alphaToCoverage===!1,alphaMap:wt,alphaTest:_t,alphaHash:it,combine:R.combine,mapUv:Xt&&M(R.map.channel),aoMapUv:gt&&M(R.aoMap.channel),lightMapUv:ht&&M(R.lightMap.channel),bumpMapUv:ot&&M(R.bumpMap.channel),normalMapUv:ct&&M(R.normalMap.channel),displacementMapUv:bt&&M(R.displacementMap.channel),emissiveMapUv:pt&&M(R.emissiveMap.channel),metalnessMapUv:yt&&M(R.metalnessMap.channel),roughnessMapUv:Gt&&M(R.roughnessMap.channel),anisotropyMapUv:rt&&M(R.anisotropyMap.channel),clearcoatMapUv:l&&M(R.clearcoatMap.channel),clearcoatNormalMapUv:f&&M(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&M(R.clearcoatRoughnessMap.channel),iridescenceMapUv:E&&M(R.iridescenceMap.channel),iridescenceThicknessMapUv:w&&M(R.iridescenceThicknessMap.channel),sheenColorMapUv:z&&M(R.sheenColorMap.channel),sheenRoughnessMapUv:O&&M(R.sheenRoughnessMap.channel),specularMapUv:$&&M(R.specularMap.channel),specularColorMapUv:W&&M(R.specularColorMap.channel),specularIntensityMapUv:ut&&M(R.specularIntensityMap.channel),transmissionMapUv:L&&M(R.transmissionMap.channel),thicknessMapUv:Z&&M(R.thicknessMap.channel),alphaMapUv:wt&&M(R.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ct||Ft),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(Xt||wt),fog:!!V,useFog:R.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:At,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Ct,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Xt&&R.map.isVideoTexture===!0&&te.getTransfer(R.map.colorSpace)===se,decodeVideoTextureEmissive:pt&&R.emissiveMap.isVideoTexture===!0&&te.getTransfer(R.emissiveMap.colorSpace)===se,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===yn,flipSided:R.side===Re,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Et&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&R.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return re.vertexUv1s=u.has(1),re.vertexUv2s=u.has(2),re.vertexUv3s=u.has(3),u.clear(),re}function _(R){let S=[];if(R.shaderID?S.push(R.shaderID):(S.push(R.customVertexShaderID),S.push(R.customFragmentShaderID)),R.defines!==void 0)for(let I in R.defines)S.push(I),S.push(R.defines[I]);return R.isRawShaderMaterial===!1&&(C(S,R),A(S,R),S.push(i.outputColorSpace)),S.push(R.customProgramCacheKey),S.join()}function C(R,S){R.push(S.precision),R.push(S.outputColorSpace),R.push(S.envMapMode),R.push(S.envMapCubeUVHeight),R.push(S.mapUv),R.push(S.alphaMapUv),R.push(S.lightMapUv),R.push(S.aoMapUv),R.push(S.bumpMapUv),R.push(S.normalMapUv),R.push(S.displacementMapUv),R.push(S.emissiveMapUv),R.push(S.metalnessMapUv),R.push(S.roughnessMapUv),R.push(S.anisotropyMapUv),R.push(S.clearcoatMapUv),R.push(S.clearcoatNormalMapUv),R.push(S.clearcoatRoughnessMapUv),R.push(S.iridescenceMapUv),R.push(S.iridescenceThicknessMapUv),R.push(S.sheenColorMapUv),R.push(S.sheenRoughnessMapUv),R.push(S.specularMapUv),R.push(S.specularColorMapUv),R.push(S.specularIntensityMapUv),R.push(S.transmissionMapUv),R.push(S.thicknessMapUv),R.push(S.combine),R.push(S.fogExp2),R.push(S.sizeAttenuation),R.push(S.morphTargetsCount),R.push(S.morphAttributeCount),R.push(S.numDirLights),R.push(S.numPointLights),R.push(S.numSpotLights),R.push(S.numSpotLightMaps),R.push(S.numHemiLights),R.push(S.numRectAreaLights),R.push(S.numDirLightShadows),R.push(S.numPointLightShadows),R.push(S.numSpotLightShadows),R.push(S.numSpotLightShadowsWithMaps),R.push(S.numLightProbes),R.push(S.shadowMapType),R.push(S.toneMapping),R.push(S.numClippingPlanes),R.push(S.numClipIntersection),R.push(S.depthPacking)}function A(R,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),R.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),R.push(o.mask)}function b(R){let S=x[R.type],I;if(S){let U=Mn[S];I=Uh.clone(U.uniforms)}else I=R.uniforms;return I}function N(R,S){let I;for(let U=0,B=m.length;U<B;U++){let V=m[U];if(V.cacheKey===S){I=V,++I.usedTimes;break}}return I===void 0&&(I=new W0(i,S,R,r),m.push(I)),I}function D(R){if(--R.usedTimes===0){let S=m.indexOf(R);m[S]=m[m.length-1],m.pop(),R.destroy()}}function k(R){d.remove(R)}function H(){d.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:b,acquireProgram:N,releaseProgram:D,releaseShaderCache:k,programs:m,dispose:H}}function Y0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,d){i.get(a)[o]=d}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Z0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(c,p,h,x,M,y){let _=i[t];return _===void 0?(_={id:c.id,object:c,geometry:p,material:h,groupOrder:x,renderOrder:c.renderOrder,z:M,group:y},i[t]=_):(_.id=c.id,_.object=c,_.geometry=p,_.material=h,_.groupOrder=x,_.renderOrder=c.renderOrder,_.z=M,_.group=y),t++,_}function o(c,p,h,x,M,y){let _=a(c,p,h,x,M,y);h.transmission>0?n.push(_):h.transparent===!0?s.push(_):e.push(_)}function d(c,p,h,x,M,y){let _=a(c,p,h,x,M,y);h.transmission>0?n.unshift(_):h.transparent===!0?s.unshift(_):e.unshift(_)}function u(c,p){e.length>1&&e.sort(c||Z0),n.length>1&&n.sort(p||au),s.length>1&&s.sort(p||au)}function m(){for(let c=t,p=i.length;c<p;c++){let h=i[c];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:d,finish:m,sort:u}}function $0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ou,i.set(n,[a])):s>=r.length?(a=new ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function J0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Zt};break;case"SpotLight":e={position:new G,direction:new G,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function K0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var j0=0;function Q0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tg(i){let t=new J0,e=K0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new G);let s=new G,r=new _e,a=new _e;function o(u){let m=0,c=0,p=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,x=0,M=0,y=0,_=0,C=0,A=0,b=0,N=0,D=0,k=0;u.sort(Q0);for(let R=0,S=u.length;R<S;R++){let I=u[R],U=I.color,B=I.intensity,V=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)m+=U.r*B,c+=U.g*B,p+=U.b*B;else if(I.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(I.sh.coefficients[j],B);k++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let lt=I.shadow,J=e.get(I);J.shadowIntensity=lt.intensity,J.shadowBias=lt.bias,J.shadowNormalBias=lt.normalBias,J.shadowRadius=lt.radius,J.shadowMapSize=lt.mapSize,n.directionalShadow[h]=J,n.directionalShadowMap[h]=K,n.directionalShadowMatrix[h]=I.shadow.matrix,C++}n.directional[h]=j,h++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(U).multiplyScalar(B),j.distance=V,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[M]=j;let lt=I.shadow;if(I.map&&(n.spotLightMap[N]=I.map,N++,lt.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[M]=lt.matrix,I.castShadow){let J=e.get(I);J.shadowIntensity=lt.intensity,J.shadowBias=lt.bias,J.shadowNormalBias=lt.normalBias,J.shadowRadius=lt.radius,J.shadowMapSize=lt.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=K,b++}M++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(U).multiplyScalar(B),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=j,y++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let lt=I.shadow,J=e.get(I);J.shadowIntensity=lt.intensity,J.shadowBias=lt.bias,J.shadowNormalBias=lt.normalBias,J.shadowRadius=lt.radius,J.shadowMapSize=lt.mapSize,J.shadowCameraNear=lt.camera.near,J.shadowCameraFar=lt.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=K,n.pointShadowMatrix[x]=I.shadow.matrix,A++}n.point[x]=j,x++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(B),j.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[_]=j,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=c,n.ambient[2]=p;let H=n.hash;(H.directionalLength!==h||H.pointLength!==x||H.spotLength!==M||H.rectAreaLength!==y||H.hemiLength!==_||H.numDirectionalShadows!==C||H.numPointShadows!==A||H.numSpotShadows!==b||H.numSpotMaps!==N||H.numLightProbes!==k)&&(n.directional.length=h,n.spot.length=M,n.rectArea.length=y,n.point.length=x,n.hemi.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=b+N-D,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=k,H.directionalLength=h,H.pointLength=x,H.spotLength=M,H.rectAreaLength=y,H.hemiLength=_,H.numDirectionalShadows=C,H.numPointShadows=A,H.numSpotShadows=b,H.numSpotMaps=N,H.numLightProbes=k,n.version=j0++)}function d(u,m){let c=0,p=0,h=0,x=0,M=0,y=m.matrixWorldInverse;for(let _=0,C=u.length;_<C;_++){let A=u[_];if(A.isDirectionalLight){let b=n.directional[c];b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),c++}else if(A.isSpotLight){let b=n.spot[h];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(y),b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),h++}else if(A.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(y),a.identity(),r.copy(A.matrixWorld),r.premultiply(y),a.extractRotation(r),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(y),p++}else if(A.isHemisphereLight){let b=n.hemi[M];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(y),M++}}}return{setup:o,setupView:d,state:n}}function cu(i){let t=new tg(i),e=[],n=[];function s(m){u.camera=m,e.length=0,n.length=0}function r(m){e.push(m)}function a(m){n.push(m)}function o(){t.setup(e)}function d(m){t.setupView(e,m)}let u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:d,pushLight:r,pushShadow:a}}function eg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cu(i),t.set(s,[o])):r>=a.length?(o=new cu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ig=`uniform sampler2D shadow_pass;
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
}`;function sg(i,t,e){let n=new is,s=new vt,r=new vt,a=new me,o=new la({depthPacking:Sh}),d=new ha,u={},m=e.maxTextureSize,c={[In]:Re,[Re]:In,[yn]:yn},p=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:ng,fragmentShader:ig}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let x=new We;x.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ae(x,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let _=this.type;this.render=function(D,k,H){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||D.length===0)return;let R=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Fn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=_!==xn&&this.type===xn,V=_===xn&&this.type!==xn;for(let K=0,j=D.length;K<j;K++){let lt=D[K],J=lt.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let st=J.getFrameExtents();if(s.multiply(st),r.copy(J.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/st.x),s.x=r.x*st.x,J.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/st.y),s.y=r.y*st.y,J.mapSize.y=r.y)),J.map===null||B===!0||V===!0){let xt=this.type!==xn?{minFilter:we,magFilter:we}:{};J.map!==null&&J.map.dispose(),J.map=new gn(s.x,s.y,xt),J.map.texture.name=lt.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let dt=J.getViewportCount();for(let xt=0;xt<dt;xt++){let Ct=J.getViewport(xt);a.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),U.viewport(a),J.updateMatrices(lt,xt),n=J.getFrustum(),b(k,H,J.camera,lt,this.type)}J.isPointLightShadow!==!0&&this.type===xn&&C(J,H),J.needsUpdate=!1}_=this.type,y.needsUpdate=!1,i.setRenderTarget(R,S,I)};function C(D,k){let H=t.update(M);p.defines.VSM_SAMPLES!==D.blurSamples&&(p.defines.VSM_SAMPLES=D.blurSamples,h.defines.VSM_SAMPLES=D.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new gn(s.x,s.y)),p.uniforms.shadow_pass.value=D.map.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(k,null,H,p,M,null),h.uniforms.shadow_pass.value=D.mapPass.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(k,null,H,h,M,null)}function A(D,k,H,R){let S=null,I=H.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(I!==void 0)S=I;else if(S=H.isPointLight===!0?d:o,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let U=S.uuid,B=k.uuid,V=u[U];V===void 0&&(V={},u[U]=V);let K=V[B];K===void 0&&(K=S.clone(),V[B]=K,k.addEventListener("dispose",N)),S=K}if(S.visible=k.visible,S.wireframe=k.wireframe,R===xn?S.side=k.shadowSide!==null?k.shadowSide:k.side:S.side=k.shadowSide!==null?k.shadowSide:c[k.side],S.alphaMap=k.alphaMap,S.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,S.map=k.map,S.clipShadows=k.clipShadows,S.clippingPlanes=k.clippingPlanes,S.clipIntersection=k.clipIntersection,S.displacementMap=k.displacementMap,S.displacementScale=k.displacementScale,S.displacementBias=k.displacementBias,S.wireframeLinewidth=k.wireframeLinewidth,S.linewidth=k.linewidth,H.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=i.properties.get(S);U.light=H}return S}function b(D,k,H,R,S){if(D.visible===!1)return;if(D.layers.test(k.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&S===xn)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,D.matrixWorld);let B=t.update(D),V=D.material;if(Array.isArray(V)){let K=B.groups;for(let j=0,lt=K.length;j<lt;j++){let J=K[j],st=V[J.materialIndex];if(st&&st.visible){let dt=A(D,st,R,S);D.onBeforeShadow(i,D,k,H,B,dt,J),i.renderBufferDirect(H,null,B,dt,D,J),D.onAfterShadow(i,D,k,H,B,dt,J)}}}else if(V.visible){let K=A(D,V,R,S);D.onBeforeShadow(i,D,k,H,B,K,null),i.renderBufferDirect(H,null,B,K,D,null),D.onAfterShadow(i,D,k,H,B,K,null)}}let U=D.children;for(let B=0,V=U.length;B<V;B++)b(U[B],k,H,R,S)}function N(D){D.target.removeEventListener("dispose",N);for(let H in u){let R=u[H],S=D.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}var rg={[Ma]:Sa,[ba]:wa,[Ea]:Aa,[gi]:Ta,[Sa]:Ma,[wa]:ba,[Aa]:Ea,[Ta]:gi};function ag(i,t){function e(){let L=!1,Z=new me,at=null,wt=new me(0,0,0,0);return{setMask:function(_t){at!==_t&&!L&&(i.colorMask(_t,_t,_t,_t),at=_t)},setLocked:function(_t){L=_t},setClear:function(_t,it,Et,Ot,re){re===!0&&(_t*=Ot,it*=Ot,Et*=Ot),Z.set(_t,it,Et,Ot),wt.equals(Z)===!1&&(i.clearColor(_t,it,Et,Ot),wt.copy(Z))},reset:function(){L=!1,at=null,wt.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,at=null,wt=null,_t=null;return{setReversed:function(it){if(Z!==it){let Et=t.get("EXT_clip_control");it?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),Z=it;let Ot=_t;_t=null,this.setClear(Ot)}},getReversed:function(){return Z},setTest:function(it){it?ft(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(it){at!==it&&!L&&(i.depthMask(it),at=it)},setFunc:function(it){if(Z&&(it=rg[it]),wt!==it){switch(it){case Ma:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case gi:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Ta:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=it}},setLocked:function(it){L=it},setClear:function(it){_t!==it&&(Z&&(it=1-it),i.clearDepth(it),_t=it)},reset:function(){L=!1,at=null,wt=null,_t=null,Z=!1}}}function s(){let L=!1,Z=null,at=null,wt=null,_t=null,it=null,Et=null,Ot=null,re=null;return{setTest:function(Bt){L||(Bt?ft(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Bt){Z!==Bt&&!L&&(i.stencilMask(Bt),Z=Bt)},setFunc:function(Bt,jt,ne){(at!==Bt||wt!==jt||_t!==ne)&&(i.stencilFunc(Bt,jt,ne),at=Bt,wt=jt,_t=ne)},setOp:function(Bt,jt,ne){(it!==Bt||Et!==jt||Ot!==ne)&&(i.stencilOp(Bt,jt,ne),it=Bt,Et=jt,Ot=ne)},setLocked:function(Bt){L=Bt},setClear:function(Bt){re!==Bt&&(i.clearStencil(Bt),re=Bt)},reset:function(){L=!1,Z=null,at=null,wt=null,_t=null,it=null,Et=null,Ot=null,re=null}}}let r=new e,a=new n,o=new s,d=new WeakMap,u=new WeakMap,m={},c={},p=new WeakMap,h=[],x=null,M=!1,y=null,_=null,C=null,A=null,b=null,N=null,D=null,k=new Zt(0,0,0),H=0,R=!1,S=null,I=null,U=null,B=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,lt=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(J)[1]),j=lt>=1):J.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),j=lt>=2);let st=null,dt={},xt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),St=new me().fromArray(xt),Dt=new me().fromArray(Ct);function Tt(L,Z,at,wt){let _t=new Uint8Array(4),it=i.createTexture();i.bindTexture(L,it),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<at;Et++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(Z+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return it}let nt={};nt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(gi),ot(!1),ct(pc),ft(i.CULL_FACE),gt(Fn);function ft(L){m[L]!==!0&&(i.enable(L),m[L]=!0)}function At(L){m[L]!==!1&&(i.disable(L),m[L]=!1)}function Lt(L,Z){return c[L]!==Z?(i.bindFramebuffer(L,Z),c[L]=Z,L===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Z),L===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function It(L,Z){let at=h,wt=!1;if(L){at=p.get(Z),at===void 0&&(at=[],p.set(Z,at));let _t=L.textures;if(at.length!==_t.length||at[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Et=_t.length;it<Et;it++)at[it]=i.COLOR_ATTACHMENT0+it;at.length=_t.length,wt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,wt=!0);wt&&i.drawBuffers(at)}function Xt(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let ie={[Kn]:i.FUNC_ADD,[Zl]:i.FUNC_SUBTRACT,[$l]:i.FUNC_REVERSE_SUBTRACT};ie[Jl]=i.MIN,ie[Kl]=i.MAX;let F={[jl]:i.ZERO,[Ql]:i.ONE,[th]:i.SRC_COLOR,[Wr]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[Xr]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[ch]:i.ONE_MINUS_CONSTANT_COLOR,[lh]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(L,Z,at,wt,_t,it,Et,Ot,re,Bt){if(L===Fn){M===!0&&(At(i.BLEND),M=!1);return}if(M===!1&&(ft(i.BLEND),M=!0),L!==Yl){if(L!==y||Bt!==R){if((_!==Kn||b!==Kn)&&(i.blendEquation(i.FUNC_ADD),_=Kn,b=Kn),Bt)switch(L){case mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gc:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _c:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}C=null,A=null,N=null,D=null,k.set(0,0,0),H=0,y=L,R=Bt}return}_t=_t||Z,it=it||at,Et=Et||wt,(Z!==_||_t!==b)&&(i.blendEquationSeparate(ie[Z],ie[_t]),_=Z,b=_t),(at!==C||wt!==A||it!==N||Et!==D)&&(i.blendFuncSeparate(F[at],F[wt],F[it],F[Et]),C=at,A=wt,N=it,D=Et),(Ot.equals(k)===!1||re!==H)&&(i.blendColor(Ot.r,Ot.g,Ot.b,re),k.copy(Ot),H=re),y=L,R=!1}function ht(L,Z){L.side===yn?At(i.CULL_FACE):ft(i.CULL_FACE);let at=L.side===Re;Z&&(at=!at),ot(at),L.blending===mi&&L.transparent===!1?gt(Fn):gt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let wt=L.stencilWrite;o.setTest(wt),wt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function ct(L){L!==Wl?(ft(i.CULL_FACE),L!==I&&(L===pc?i.cullFace(i.BACK):L===Xl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),I=L}function bt(L){L!==U&&(j&&i.lineWidth(L),U=L)}function pt(L,Z,at){L?(ft(i.POLYGON_OFFSET_FILL),(B!==Z||V!==at)&&(i.polygonOffset(Z,at),B=Z,V=at)):At(i.POLYGON_OFFSET_FILL)}function yt(L){L?ft(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Gt(L){L===void 0&&(L=i.TEXTURE0+K-1),st!==L&&(i.activeTexture(L),st=L)}function Ft(L,Z,at){at===void 0&&(st===null?at=i.TEXTURE0+K-1:at=st);let wt=dt[at];wt===void 0&&(wt={type:void 0,texture:void 0},dt[at]=wt),(wt.type!==L||wt.texture!==Z)&&(st!==at&&(i.activeTexture(at),st=at),i.bindTexture(L,Z||nt[L]),wt.type=L,wt.texture=Z)}function P(){let L=dt[st];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function l(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function f(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function g(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function E(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function w(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(L){St.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),St.copy(L))}function O(L){Dt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Dt.copy(L))}function $(L,Z){let at=u.get(Z);at===void 0&&(at=new WeakMap,u.set(Z,at));let wt=at.get(L);wt===void 0&&(wt=i.getUniformBlockIndex(Z,L.name),at.set(L,wt))}function W(L,Z){let wt=u.get(Z).get(L);d.get(Z)!==wt&&(i.uniformBlockBinding(Z,wt,L.__bindingPointIndex),d.set(Z,wt))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},st=null,dt={},c={},p=new WeakMap,h=[],x=null,M=!1,y=null,_=null,C=null,A=null,b=null,N=null,D=null,k=new Zt(0,0,0),H=0,R=!1,S=null,I=null,U=null,B=null,V=null,St.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:At,bindFramebuffer:Lt,drawBuffers:It,useProgram:Xt,setBlending:gt,setMaterial:ht,setFlipSided:ot,setCullFace:ct,setLineWidth:bt,setPolygonOffset:pt,setScissorTest:yt,activeTexture:Gt,bindTexture:Ft,unbindTexture:P,compressedTexImage2D:v,compressedTexImage3D:Y,texImage2D:E,texImage3D:w,updateUBOMapping:$,uniformBlockBinding:W,texStorage2D:f,texStorage3D:g,texSubImage2D:et,texSubImage3D:mt,compressedTexSubImage2D:rt,compressedTexSubImage3D:l,scissor:z,viewport:O,reset:ut}}function og(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new vt,m=new WeakMap,c,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,v){return h?new OffscreenCanvas(P,v):Bs("canvas")}function M(P,v,Y){let et=1,mt=Ft(P);if((mt.width>Y||mt.height>Y)&&(et=Y/Math.max(mt.width,mt.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let rt=Math.floor(et*mt.width),l=Math.floor(et*mt.height);c===void 0&&(c=x(rt,l));let f=v?x(rt,l):c;return f.width=rt,f.height=l,f.getContext("2d").drawImage(P,0,0,rt,l),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+rt+"x"+l+")."),f}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function y(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,v,Y,et,mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let rt=v;if(v===i.RED&&(Y===i.FLOAT&&(rt=i.R32F),Y===i.HALF_FLOAT&&(rt=i.R16F),Y===i.UNSIGNED_BYTE&&(rt=i.R8)),v===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(rt=i.R16UI),Y===i.UNSIGNED_INT&&(rt=i.R32UI),Y===i.BYTE&&(rt=i.R8I),Y===i.SHORT&&(rt=i.R16I),Y===i.INT&&(rt=i.R32I)),v===i.RG&&(Y===i.FLOAT&&(rt=i.RG32F),Y===i.HALF_FLOAT&&(rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(rt=i.RG8)),v===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Y===i.UNSIGNED_INT&&(rt=i.RG32UI),Y===i.BYTE&&(rt=i.RG8I),Y===i.SHORT&&(rt=i.RG16I),Y===i.INT&&(rt=i.RG32I)),v===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Y===i.UNSIGNED_INT&&(rt=i.RGB32UI),Y===i.BYTE&&(rt=i.RGB8I),Y===i.SHORT&&(rt=i.RGB16I),Y===i.INT&&(rt=i.RGB32I)),v===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Y===i.BYTE&&(rt=i.RGBA8I),Y===i.SHORT&&(rt=i.RGBA16I),Y===i.INT&&(rt=i.RGBA32I)),v===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),v===i.RGBA){let l=mt?Fs:te.getTransfer(et);Y===i.FLOAT&&(rt=i.RGBA32F),Y===i.HALF_FLOAT&&(rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(rt=l===se?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function b(P,v){let Y;return P?v===null||v===si||v===ds?Y=i.DEPTH24_STENCIL8:v===vn?Y=i.DEPTH32F_STENCIL8:v===hs&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===si||v===ds?Y=i.DEPTH_COMPONENT24:v===vn?Y=i.DEPTH_COMPONENT32F:v===hs&&(Y=i.DEPTH_COMPONENT16),Y}function N(P,v){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==we&&P.minFilter!==je?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function D(P){let v=P.target;v.removeEventListener("dispose",D),H(v),v.isVideoTexture&&m.delete(v)}function k(P){let v=P.target;v.removeEventListener("dispose",k),S(v)}function H(P){let v=n.get(P);if(v.__webglInit===void 0)return;let Y=P.source,et=p.get(Y);if(et){let mt=et[v.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&R(P),Object.keys(et).length===0&&p.delete(Y)}n.remove(P)}function R(P){let v=n.get(P);i.deleteTexture(v.__webglTexture);let Y=P.source,et=p.get(Y);delete et[v.__cacheKey],a.memory.textures--}function S(P){let v=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let mt=0;mt<v.__webglFramebuffer[et].length;mt++)i.deleteFramebuffer(v.__webglFramebuffer[et][mt]);else i.deleteFramebuffer(v.__webglFramebuffer[et]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)i.deleteFramebuffer(v.__webglFramebuffer[et]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let et=0;et<v.__webglColorRenderbuffer.length;et++)v.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[et]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Y=P.textures;for(let et=0,mt=Y.length;et<mt;et++){let rt=n.get(Y[et]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(Y[et])}n.remove(P)}let I=0;function U(){I=0}function B(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function V(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function K(P,v){let Y=n.get(P);if(P.isVideoTexture&&yt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let et=P.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(Y,P,v);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+v)}function j(P,v){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){nt(Y,P,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+v)}function lt(P,v){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){nt(Y,P,v);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+v)}function J(P,v){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){ft(Y,P,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+v)}let st={[qr]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},dt={[we]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[Ia]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},xt={[Eh]:i.NEVER,[Ih]:i.ALWAYS,[Th]:i.LESS,[Ic]:i.LEQUAL,[wh]:i.EQUAL,[Ch]:i.GEQUAL,[Ah]:i.GREATER,[Rh]:i.NOTEQUAL};function Ct(P,v){if(v.type===vn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===je||v.magFilter===Ia||v.magFilter===lr||v.magFilter===ii||v.minFilter===je||v.minFilter===Ia||v.minFilter===lr||v.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,st[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,st[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,st[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,dt[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,dt[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,xt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===we||v.minFilter!==lr&&v.minFilter!==ii||v.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function St(P,v){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",D));let et=v.source,mt=p.get(et);mt===void 0&&(mt={},p.set(et,mt));let rt=V(v);if(rt!==P.__cacheKey){mt[rt]===void 0&&(mt[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),mt[rt].usedTimes++;let l=mt[P.__cacheKey];l!==void 0&&(mt[P.__cacheKey].usedTimes--,l.usedTimes===0&&R(v)),P.__cacheKey=rt,P.__webglTexture=mt[rt].texture}return Y}function Dt(P,v,Y){return Math.floor(Math.floor(P/Y)/v)}function Tt(P,v,Y,et){let rt=P.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,Y,et,v.data);else{rt.sort((w,z)=>w.start-z.start);let l=0;for(let w=1;w<rt.length;w++){let z=rt[l],O=rt[w],$=z.start+z.count,W=Dt(O.start,v.width,4),ut=Dt(z.start,v.width,4);O.start<=$+1&&W===ut&&Dt(O.start+O.count-1,v.width,4)===W?z.count=Math.max(z.count,O.start+O.count-z.start):(++l,rt[l]=O)}rt.length=l+1;let f=i.getParameter(i.UNPACK_ROW_LENGTH),g=i.getParameter(i.UNPACK_SKIP_PIXELS),E=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let w=0,z=rt.length;w<z;w++){let O=rt[w],$=Math.floor(O.start/4),W=Math.ceil(O.count/4),ut=$%v.width,L=Math.floor($/v.width),Z=W,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,ut,L,Z,at,Y,et,v.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,f),i.pixelStorei(i.UNPACK_SKIP_PIXELS,g),i.pixelStorei(i.UNPACK_SKIP_ROWS,E)}}function nt(P,v,Y){let et=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=i.TEXTURE_3D);let mt=St(P,v),rt=v.source;e.bindTexture(et,P.__webglTexture,i.TEXTURE0+Y);let l=n.get(rt);if(rt.version!==l.__version||mt===!0){e.activeTexture(i.TEXTURE0+Y);let f=te.getPrimaries(te.workingColorSpace),g=v.colorSpace===Bn?null:te.getPrimaries(v.colorSpace),E=v.colorSpace===Bn||f===g?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);let w=M(v.image,!1,s.maxTextureSize);w=Gt(v,w);let z=r.convert(v.format,v.colorSpace),O=r.convert(v.type),$=A(v.internalFormat,z,O,v.colorSpace,v.isVideoTexture);Ct(et,v);let W,ut=v.mipmaps,L=v.isVideoTexture!==!0,Z=l.__version===void 0||mt===!0,at=rt.dataReady,wt=N(v,w);if(v.isDepthTexture)$=b(v.format===fs,v.type),Z&&(L?e.texStorage2D(i.TEXTURE_2D,1,$,w.width,w.height):e.texImage2D(i.TEXTURE_2D,0,$,w.width,w.height,0,z,O,null));else if(v.isDataTexture)if(ut.length>0){L&&Z&&e.texStorage2D(i.TEXTURE_2D,wt,$,ut[0].width,ut[0].height);for(let _t=0,it=ut.length;_t<it;_t++)W=ut[_t],L?at&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,W.width,W.height,z,O,W.data):e.texImage2D(i.TEXTURE_2D,_t,$,W.width,W.height,0,z,O,W.data);v.generateMipmaps=!1}else L?(Z&&e.texStorage2D(i.TEXTURE_2D,wt,$,w.width,w.height),at&&Tt(v,w,z,O)):e.texImage2D(i.TEXTURE_2D,0,$,w.width,w.height,0,z,O,w.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&Z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,$,ut[0].width,ut[0].height,w.depth);for(let _t=0,it=ut.length;_t<it;_t++)if(W=ut[_t],v.format!==ze)if(z!==null)if(L){if(at)if(v.layerUpdates.size>0){let Et=Oc(W.width,W.height,v.format,v.type);for(let Ot of v.layerUpdates){let re=W.data.subarray(Ot*Et/W.data.BYTES_PER_ELEMENT,(Ot+1)*Et/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Ot,W.width,W.height,1,z,re)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,W.width,W.height,w.depth,z,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,$,W.width,W.height,w.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,W.width,W.height,w.depth,z,O,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,$,W.width,W.height,w.depth,0,z,O,W.data)}else{L&&Z&&e.texStorage2D(i.TEXTURE_2D,wt,$,ut[0].width,ut[0].height);for(let _t=0,it=ut.length;_t<it;_t++)W=ut[_t],v.format!==ze?z!==null?L?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,W.width,W.height,z,W.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,$,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?at&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,W.width,W.height,z,O,W.data):e.texImage2D(i.TEXTURE_2D,_t,$,W.width,W.height,0,z,O,W.data)}else if(v.isDataArrayTexture)if(L){if(Z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,$,w.width,w.height,w.depth),at)if(v.layerUpdates.size>0){let _t=Oc(w.width,w.height,v.format,v.type);for(let it of v.layerUpdates){let Et=w.data.subarray(it*_t/w.data.BYTES_PER_ELEMENT,(it+1)*_t/w.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,w.width,w.height,1,z,O,Et)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,z,O,w.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,w.width,w.height,w.depth,0,z,O,w.data);else if(v.isData3DTexture)L?(Z&&e.texStorage3D(i.TEXTURE_3D,wt,$,w.width,w.height,w.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,z,O,w.data)):e.texImage3D(i.TEXTURE_3D,0,$,w.width,w.height,w.depth,0,z,O,w.data);else if(v.isFramebufferTexture){if(Z)if(L)e.texStorage2D(i.TEXTURE_2D,wt,$,w.width,w.height);else{let _t=w.width,it=w.height;for(let Et=0;Et<wt;Et++)e.texImage2D(i.TEXTURE_2D,Et,$,_t,it,0,z,O,null),_t>>=1,it>>=1}}else if(ut.length>0){if(L&&Z){let _t=Ft(ut[0]);e.texStorage2D(i.TEXTURE_2D,wt,$,_t.width,_t.height)}for(let _t=0,it=ut.length;_t<it;_t++)W=ut[_t],L?at&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,z,O,W):e.texImage2D(i.TEXTURE_2D,_t,$,z,O,W);v.generateMipmaps=!1}else if(L){if(Z){let _t=Ft(w);e.texStorage2D(i.TEXTURE_2D,wt,$,_t.width,_t.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z,O,w)}else e.texImage2D(i.TEXTURE_2D,0,$,z,O,w);y(v)&&_(et),l.__version=rt.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function ft(P,v,Y){if(v.image.length!==6)return;let et=St(P,v),mt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let rt=n.get(mt);if(mt.version!==rt.__version||et===!0){e.activeTexture(i.TEXTURE0+Y);let l=te.getPrimaries(te.workingColorSpace),f=v.colorSpace===Bn?null:te.getPrimaries(v.colorSpace),g=v.colorSpace===Bn||l===f?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,g);let E=v.isCompressedTexture||v.image[0].isCompressedTexture,w=v.image[0]&&v.image[0].isDataTexture,z=[];for(let it=0;it<6;it++)!E&&!w?z[it]=M(v.image[it],!0,s.maxCubemapSize):z[it]=w?v.image[it].image:v.image[it],z[it]=Gt(v,z[it]);let O=z[0],$=r.convert(v.format,v.colorSpace),W=r.convert(v.type),ut=A(v.internalFormat,$,W,v.colorSpace),L=v.isVideoTexture!==!0,Z=rt.__version===void 0||et===!0,at=mt.dataReady,wt=N(v,O);Ct(i.TEXTURE_CUBE_MAP,v);let _t;if(E){L&&Z&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ut,O.width,O.height);for(let it=0;it<6;it++){_t=z[it].mipmaps;for(let Et=0;Et<_t.length;Et++){let Ot=_t[Et];v.format!==ze?$!==null?L?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,0,0,Ot.width,Ot.height,$,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,ut,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,0,0,Ot.width,Ot.height,$,W,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,ut,Ot.width,Ot.height,0,$,W,Ot.data)}}}else{if(_t=v.mipmaps,L&&Z){_t.length>0&&wt++;let it=Ft(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ut,it.width,it.height)}for(let it=0;it<6;it++)if(w){L?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,z[it].width,z[it].height,$,W,z[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ut,z[it].width,z[it].height,0,$,W,z[it].data);for(let Et=0;Et<_t.length;Et++){let re=_t[Et].image[it].image;L?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,0,0,re.width,re.height,$,W,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,ut,re.width,re.height,0,$,W,re.data)}}else{L?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,$,W,z[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ut,$,W,z[it]);for(let Et=0;Et<_t.length;Et++){let Ot=_t[Et];L?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,0,0,$,W,Ot.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,ut,$,W,Ot.image[it])}}}y(v)&&_(i.TEXTURE_CUBE_MAP),rt.__version=mt.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function At(P,v,Y,et,mt,rt){let l=r.convert(Y.format,Y.colorSpace),f=r.convert(Y.type),g=A(Y.internalFormat,l,f,Y.colorSpace),E=n.get(v),w=n.get(Y);if(w.__renderTarget=v,!E.__hasExternalTextures){let z=Math.max(1,v.width>>rt),O=Math.max(1,v.height>>rt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,rt,g,z,O,v.depth,0,l,f,null):e.texImage2D(mt,rt,g,z,O,0,l,f,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,mt,w.__webglTexture,0,bt(v)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,mt,w.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(P,v,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){let et=v.depthTexture,mt=et&&et.isDepthTexture?et.type:null,rt=b(v.stencilBuffer,mt),l=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,f=bt(v);pt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,f,rt,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,f,rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,rt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,l,i.RENDERBUFFER,P)}else{let et=v.textures;for(let mt=0;mt<et.length;mt++){let rt=et[mt],l=r.convert(rt.format,rt.colorSpace),f=r.convert(rt.type),g=A(rt.internalFormat,l,f,rt.colorSpace),E=bt(v);Y&&pt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,E,g,v.width,v.height):pt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,E,g,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,g,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(P,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(v.depthTexture);et.__renderTarget=v,(!et.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),K(v.depthTexture,0);let mt=et.__webglTexture,rt=bt(v);if(v.depthTexture.format===Ji)pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(v.depthTexture.format===fs)pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Xt(P){let v=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let et=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let mt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",mt)};et.addEventListener("dispose",mt),v.__depthDisposeCallback=mt}v.__boundDepthTexture=et}if(P.depthTexture&&!v.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let et=P.texture.mipmaps;et&&et.length>0?It(v.__webglFramebuffer[0],P):It(v.__webglFramebuffer,P)}else if(Y){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=i.createRenderbuffer(),Lt(v.__webglDepthbuffer[et],P,!1);else{let mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,rt)}}else{let et=P.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Lt(v.__webglDepthbuffer,P,!1);else{let mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,rt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(P,v,Y){let et=n.get(P);v!==void 0&&At(et.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Xt(P)}function F(P){let v=P.texture,Y=n.get(P),et=n.get(v);P.addEventListener("dispose",k);let mt=P.textures,rt=P.isWebGLCubeRenderTarget===!0,l=mt.length>1;if(l||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=v.version,a.memory.textures++),rt){Y.__webglFramebuffer=[];for(let f=0;f<6;f++)if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer[f]=[];for(let g=0;g<v.mipmaps.length;g++)Y.__webglFramebuffer[f][g]=i.createFramebuffer()}else Y.__webglFramebuffer[f]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer=[];for(let f=0;f<v.mipmaps.length;f++)Y.__webglFramebuffer[f]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(l)for(let f=0,g=mt.length;f<g;f++){let E=n.get(mt[f]);E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&pt(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let f=0;f<mt.length;f++){let g=mt[f];Y.__webglColorRenderbuffer[f]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[f]);let E=r.convert(g.format,g.colorSpace),w=r.convert(g.type),z=A(g.internalFormat,E,w,g.colorSpace,P.isXRRenderTarget===!0),O=bt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,O,z,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+f,i.RENDERBUFFER,Y.__webglColorRenderbuffer[f])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,v);for(let f=0;f<6;f++)if(v.mipmaps&&v.mipmaps.length>0)for(let g=0;g<v.mipmaps.length;g++)At(Y.__webglFramebuffer[f][g],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+f,g);else At(Y.__webglFramebuffer[f],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+f,0);y(v)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(l){for(let f=0,g=mt.length;f<g;f++){let E=mt[f],w=n.get(E),z=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,w.__webglTexture),Ct(z,E),At(Y.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0+f,z,0),y(E)&&_(z)}e.unbindTexture()}else{let f=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(f=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(f,et.__webglTexture),Ct(f,v),v.mipmaps&&v.mipmaps.length>0)for(let g=0;g<v.mipmaps.length;g++)At(Y.__webglFramebuffer[g],P,v,i.COLOR_ATTACHMENT0,f,g);else At(Y.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,f,0);y(v)&&_(f),e.unbindTexture()}P.depthBuffer&&Xt(P)}function gt(P){let v=P.textures;for(let Y=0,et=v.length;Y<et;Y++){let mt=v[Y];if(y(mt)){let rt=C(P),l=n.get(mt).__webglTexture;e.bindTexture(rt,l),_(rt),e.unbindTexture()}}}let ht=[],ot=[];function ct(P){if(P.samples>0){if(pt(P)===!1){let v=P.textures,Y=P.width,et=P.height,mt=i.COLOR_BUFFER_BIT,rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,l=n.get(P),f=v.length>1;if(f)for(let E=0;E<v.length;E++)e.bindFramebuffer(i.FRAMEBUFFER,l.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,l.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let g=P.texture.mipmaps;g&&g.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let E=0;E<v.length;E++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),f){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,l.__webglColorRenderbuffer[E]);let w=n.get(v[E]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,w,0)}i.blitFramebuffer(0,0,Y,et,0,0,Y,et,mt,i.NEAREST),d===!0&&(ht.length=0,ot.length=0,ht.push(i.COLOR_ATTACHMENT0+E),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ht.push(rt),ot.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),f)for(let E=0;E<v.length;E++){e.bindFramebuffer(i.FRAMEBUFFER,l.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,l.__webglColorRenderbuffer[E]);let w=n.get(v[E]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,l.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.TEXTURE_2D,w,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&d){let v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function bt(P){return Math.min(s.maxSamples,P.samples)}function pt(P){let v=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function yt(P){let v=a.render.frame;m.get(P)!==v&&(m.set(P,v),P.update())}function Gt(P,v){let Y=P.colorSpace,et=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==_i&&Y!==Bn&&(te.getTransfer(Y)===se?(et!==ze||mt!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),v}function Ft(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=K,this.setTexture2DArray=j,this.setTexture3D=lt,this.setTextureCube=J,this.rebindTextures=ie,this.setupRenderTarget=F,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=pt}function cg(i,t){function e(n,s=Bn){let r,a=te.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===us)return i.HALF_FLOAT;if(n===Tc)return i.ALPHA;if(n===wc)return i.RGB;if(n===ze)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===Rc)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ba||n===ka||n===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Va||n===Ga)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Va)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ga)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===$a||n===Ja||n===Ka||n===ja||n===Qa||n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Za)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===to)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===no)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===io)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===ro||n===ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===so)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oo||n===co||n===lo||n===ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hg=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:lg,fragmentShader:hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends Pn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",d=1,u=null,m=null,c=null,p=null,h=null,x=null,M=typeof XRWebGLBinding<"u",y=new Jc,_={},C=e.getContextAttributes(),A=null,b=null,N=[],D=[],k=new vt,H=null,R=new Te;R.viewport=new me;let S=new Te;S.viewport=new me;let I=[R,S],U=new va,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ft=N[nt];return ft===void 0&&(ft=new ts,N[nt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(nt){let ft=N[nt];return ft===void 0&&(ft=new ts,N[nt]=ft),ft.getGripSpace()},this.getHand=function(nt){let ft=N[nt];return ft===void 0&&(ft=new ts,N[nt]=ft),ft.getHandSpace()};function K(nt){let ft=D.indexOf(nt.inputSource);if(ft===-1)return;let At=N[ft];At!==void 0&&(At.update(nt.inputSource,nt.frame,u||a),At.dispatchEvent({type:nt.type,data:nt.inputSource}))}function j(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",lt);for(let nt=0;nt<N.length;nt++){let ft=D[nt];ft!==null&&(D[nt]=null,N[nt].disconnect(ft))}B=null,V=null,y.reset();for(let nt in _)delete _[nt];t.setRenderTarget(A),h=null,p=null,c=null,s=null,b=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(H),t.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(nt){u=nt},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return c===null&&M&&(c=new XRWebGLBinding(s,e)),c},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",j),s.addEventListener("inputsourceschange",lt),C.xrCompatible!==!0&&await e.makeXRCompatible(),H=t.getPixelRatio(),t.getSize(k),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Lt=null,It=null;C.depth&&(It=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=C.stencil?fs:Ji,Lt=C.stencil?ds:si);let Xt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};c=this.getBinding(),p=c.createProjectionLayer(Xt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new gn(p.textureWidth,p.textureHeight,{format:ze,type:pn,depthTexture:new qs(p.textureWidth,p.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let At={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new gn(h.framebufferWidth,h.framebufferHeight,{format:ze,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(d),u=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function lt(nt){for(let ft=0;ft<nt.removed.length;ft++){let At=nt.removed[ft],Lt=D.indexOf(At);Lt>=0&&(D[Lt]=null,N[Lt].disconnect(At))}for(let ft=0;ft<nt.added.length;ft++){let At=nt.added[ft],Lt=D.indexOf(At);if(Lt===-1){for(let Xt=0;Xt<N.length;Xt++)if(Xt>=D.length){D.push(At),Lt=Xt;break}else if(D[Xt]===null){D[Xt]=At,Lt=Xt;break}if(Lt===-1)break}let It=N[Lt];It&&It.connect(At)}}let J=new G,st=new G;function dt(nt,ft,At){J.setFromMatrixPosition(ft.matrixWorld),st.setFromMatrixPosition(At.matrixWorld);let Lt=J.distanceTo(st),It=ft.projectionMatrix.elements,Xt=At.projectionMatrix.elements,ie=It[14]/(It[10]-1),F=It[14]/(It[10]+1),gt=(It[9]+1)/It[5],ht=(It[9]-1)/It[5],ot=(It[8]-1)/It[0],ct=(Xt[8]+1)/Xt[0],bt=ie*ot,pt=ie*ct,yt=Lt/(-ot+ct),Gt=yt*-ot;if(ft.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Gt),nt.translateZ(yt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),It[10]===-1)nt.projectionMatrix.copy(ft.projectionMatrix),nt.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{let Ft=ie+yt,P=F+yt,v=bt-Gt,Y=pt+(Lt-Gt),et=gt*F/P*Ft,mt=ht*F/P*Ft;nt.projectionMatrix.makePerspective(v,Y,et,mt,Ft,P),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function xt(nt,ft){ft===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ft.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ft=nt.near,At=nt.far;y.texture!==null&&(y.depthNear>0&&(ft=y.depthNear),y.depthFar>0&&(At=y.depthFar)),U.near=S.near=R.near=ft,U.far=S.far=R.far=At,(B!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,V=U.far),U.layers.mask=nt.layers.mask|6,R.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let Lt=nt.parent,It=U.cameras;xt(U,Lt);for(let Xt=0;Xt<It.length;Xt++)xt(It[Xt],Lt);It.length===2?dt(U,R,S):U.projectionMatrix.copy(R.projectionMatrix),Ct(nt,U,Lt)};function Ct(nt,ft,At){At===null?nt.matrix.copy(ft.matrixWorld):(nt.matrix.copy(At.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ft.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ft.projectionMatrix),nt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=$r*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&h===null))return d},this.setFoveation=function(nt){d=nt,p!==null&&(p.fixedFoveation=nt),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=nt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(U)},this.getCameraTexture=function(nt){return _[nt]};let St=null;function Dt(nt,ft){if(m=ft.getViewerPose(u||a),x=ft,m!==null){let At=m.views;h!==null&&(t.setRenderTargetFramebuffer(b,h.framebuffer),t.setRenderTarget(b));let Lt=!1;At.length!==U.cameras.length&&(U.cameras.length=0,Lt=!0);for(let F=0;F<At.length;F++){let gt=At[F],ht=null;if(h!==null)ht=h.getViewport(gt);else{let ct=c.getViewSubImage(p,gt);ht=ct.viewport,F===0&&(t.setRenderTargetTextures(b,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(b))}let ot=I[F];ot===void 0&&(ot=new Te,ot.layers.enable(F),ot.viewport=new me,I[F]=ot),ot.matrix.fromArray(gt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(gt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ht.x,ht.y,ht.width,ht.height),F===0&&(U.matrix.copy(ot.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Lt===!0&&U.cameras.push(ot)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){c=n.getBinding();let F=c.getDepthInformation(At[0]);F&&F.isValid&&F.texture&&y.init(F,s.renderState)}if(It&&It.includes("camera-access")&&M){t.state.unbindTexture(),c=n.getBinding();for(let F=0;F<At.length;F++){let gt=At[F].camera;if(gt){let ht=_[gt];ht||(ht=new Ys,_[gt]=ht);let ot=c.getCameraImage(gt);ht.sourceTexture=ot}}}}for(let At=0;At<N.length;At++){let Lt=D[At],It=N[At];Lt!==null&&It!==void 0&&It.update(Lt,ft,u||a)}St&&St(nt,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),x=null}let Tt=new lu;Tt.setAnimationLoop(Dt),this.setAnimationLoop=function(nt){St=nt},this.dispose=function(){}}},Ti=new _n,ug=new _e;function dg(i,t){function e(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function n(y,_){_.color.getRGB(y.fogColor.value,Dc(i)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function s(y,_,C,A,b){_.isMeshBasicMaterial||_.isMeshLambertMaterial?r(y,_):_.isMeshToonMaterial?(r(y,_),c(y,_)):_.isMeshPhongMaterial?(r(y,_),m(y,_)):_.isMeshStandardMaterial?(r(y,_),p(y,_),_.isMeshPhysicalMaterial&&h(y,_,b)):_.isMeshMatcapMaterial?(r(y,_),x(y,_)):_.isMeshDepthMaterial?r(y,_):_.isMeshDistanceMaterial?(r(y,_),M(y,_)):_.isMeshNormalMaterial?r(y,_):_.isLineBasicMaterial?(a(y,_),_.isLineDashedMaterial&&o(y,_)):_.isPointsMaterial?d(y,_,C,A):_.isSpriteMaterial?u(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,e(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,e(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Re&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,e(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Re&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,e(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,e(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);let C=t.get(_),A=C.envMap,b=C.envMapRotation;A&&(y.envMap.value=A,Ti.copy(b),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),y.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(Ti)),y.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,y.aoMapTransform))}function a(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,e(_.map,y.mapTransform))}function o(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function d(y,_,C,A){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*C,y.scale.value=A*.5,_.map&&(y.map.value=_.map,e(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function u(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,e(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function m(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function c(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function p(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function h(y,_,C){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Re&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=C.texture,y.transmissionSamplerSize.value.set(C.width,C.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,_){_.matcap&&(y.matcap.value=_.matcap)}function M(y,_){let C=t.get(_).light;y.referencePosition.value.setFromMatrixPosition(C.matrixWorld),y.nearDistance.value=C.shadow.camera.near,y.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function d(C,A){let b=A.program;n.uniformBlockBinding(C,b)}function u(C,A){let b=s[C.id];b===void 0&&(x(C),b=m(C),s[C.id]=b,C.addEventListener("dispose",y));let N=A.program;n.updateUBOMapping(C,N);let D=t.render.frame;r[C.id]!==D&&(p(C),r[C.id]=D)}function m(C){let A=c();C.__bindingPointIndex=A;let b=i.createBuffer(),N=C.__size,D=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,N,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,b),b}function c(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(C){let A=s[C.id],b=C.uniforms,N=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let D=0,k=b.length;D<k;D++){let H=Array.isArray(b[D])?b[D]:[b[D]];for(let R=0,S=H.length;R<S;R++){let I=H[R];if(h(I,D,R,N)===!0){let U=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],V=0;for(let K=0;K<B.length;K++){let j=B[K],lt=M(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,U+V,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,V),V+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(C,A,b,N){let D=C.value,k=A+"_"+b;if(N[k]===void 0)return typeof D=="number"||typeof D=="boolean"?N[k]=D:N[k]=D.clone(),!0;{let H=N[k];if(typeof D=="number"||typeof D=="boolean"){if(H!==D)return N[k]=D,!0}else if(H.equals(D)===!1)return H.copy(D),!0}return!1}function x(C){let A=C.uniforms,b=0,N=16;for(let k=0,H=A.length;k<H;k++){let R=Array.isArray(A[k])?A[k]:[A[k]];for(let S=0,I=R.length;S<I;S++){let U=R[S],B=Array.isArray(U.value)?U.value:[U.value];for(let V=0,K=B.length;V<K;V++){let j=B[V],lt=M(j),J=b%N,st=J%lt.boundary,dt=J+st;b+=st,dt!==0&&N-dt<lt.storage&&(b+=N-dt),U.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=lt.storage}}}let D=b%N;return D>0&&(b+=N-D),C.__size=b,C.__cache={},this}function M(C){let A={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(A.boundary=4,A.storage=4):C.isVector2?(A.boundary=8,A.storage=8):C.isVector3||C.isColor?(A.boundary=16,A.storage=12):C.isVector4?(A.boundary=16,A.storage=16):C.isMatrix3?(A.boundary=48,A.storage=48):C.isMatrix4?(A.boundary=64,A.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),A}function y(C){let A=C.target;A.removeEventListener("dispose",y);let b=a.indexOf(A.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let C in s)i.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:d,update:u,dispose:_}}var mr=class{constructor(t={}){let{canvas:e=Ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:u=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let x=new Uint32Array(4),M=new Int32Array(4),y=null,_=null,C=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,N=!1;this._outputColorSpace=Oe;let D=0,k=0,H=null,R=-1,S=null,I=new me,U=new me,B=null,V=new Zt(0),K=0,j=e.width,lt=e.height,J=1,st=null,dt=null,xt=new me(0,0,j,lt),Ct=new me(0,0,j,lt),St=!1,Dt=new is,Tt=!1,nt=!1,ft=new _e,At=new G,Lt=new me,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function ie(){return H===null?J:1}let F=n;function gt(T,X){return e.getContext(T,X)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:d,preserveDrawingBuffer:u,powerPreference:m,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){let X="webgl2";if(F=gt(X,T),F===null)throw gt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ht,ot,ct,bt,pt,yt,Gt,Ft,P,v,Y,et,mt,rt,l,f,g,E,w,z,O,$,W,ut;function L(){ht=new Pm(F),ht.init(),$=new cg(F,ht),ot=new Em(F,ht,t,$),ct=new ag(F,ht),ot.reversedDepthBuffer&&p&&ct.buffers.depth.setReversed(!0),bt=new Um(F),pt=new Y0,yt=new og(F,ht,ct,pt,ot,$,bt),Gt=new wm(b),Ft=new Im(b),P=new kd(F),W=new Sm(F,P),v=new Lm(F,P,bt,W),Y=new Fm(F,v,P,bt),w=new Nm(F,ot,yt),f=new Tm(pt),et=new q0(b,Gt,Ft,ht,ot,W,f),mt=new dg(b,pt),rt=new $0,l=new eg(ht),E=new Mm(b,Gt,Ft,ct,Y,h,d),g=new sg(b,Y,ot),ut=new fg(F,bt,ot,ct),z=new bm(F,ht,bt),O=new Dm(F,ht,bt),bt.programs=et.programs,b.capabilities=ot,b.extensions=ht,b.properties=pt,b.renderLists=rt,b.shadowMap=g,b.state=ct,b.info=bt}L();let Z=new Kc(b,F);this.xr=Z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(j,lt,!1))},this.getSize=function(T){return T.set(j,lt)},this.setSize=function(T,X,Q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=T,lt=X,e.width=Math.floor(T*J),e.height=Math.floor(X*J),Q===!0&&(e.style.width=T+"px",e.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(j*J,lt*J).floor()},this.setDrawingBufferSize=function(T,X,Q){j=T,lt=X,J=Q,e.width=Math.floor(T*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(xt)},this.setViewport=function(T,X,Q,tt){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,X,Q,tt),ct.viewport(I.copy(xt).multiplyScalar(J).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,X,Q,tt){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,X,Q,tt),ct.scissor(U.copy(Ct).multiplyScalar(J).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(T){ct.setScissorTest(St=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,Q=!0){let tt=0;if(T){let q=!1;if(H!==null){let Mt=H.texture.format;q=Mt===Fa||Mt===Na||Mt===Ua}if(q){let Mt=H.texture.type,Pt=Mt===pn||Mt===si||Mt===hs||Mt===ds||Mt===La||Mt===Da,Nt=E.getClearColor(),Ut=E.getClearAlpha(),Ht=Nt.r,Wt=Nt.g,kt=Nt.b;Pt?(x[0]=Ht,x[1]=Wt,x[2]=kt,x[3]=Ut,F.clearBufferuiv(F.COLOR,0,x)):(M[0]=Ht,M[1]=Wt,M[2]=kt,M[3]=Ut,F.clearBufferiv(F.COLOR,0,M))}else tt|=F.COLOR_BUFFER_BIT}X&&(tt|=F.DEPTH_BUFFER_BIT),Q&&(tt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),E.dispose(),rt.dispose(),l.dispose(),pt.dispose(),Gt.dispose(),Ft.dispose(),Y.dispose(),W.dispose(),ut.dispose(),et.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",ne),Z.removeEventListener("sessionend",Ce),xe.stop()};function at(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let T=bt.autoReset,X=g.enabled,Q=g.autoUpdate,tt=g.needsUpdate,q=g.type;L(),bt.autoReset=T,g.enabled=X,g.autoUpdate=Q,g.needsUpdate=tt,g.type=q}function _t(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function it(T){let X=T.target;X.removeEventListener("dispose",it),Et(X)}function Et(T){Ot(T),pt.remove(T)}function Ot(T){let X=pt.get(T).programs;X!==void 0&&(X.forEach(function(Q){et.releaseProgram(Q)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,Q,tt,q,Mt){X===null&&(X=It);let Pt=q.isMesh&&q.matrixWorld.determinant()<0,Nt=Ru(T,X,Q,tt,q);ct.setMaterial(tt,Pt);let Ut=Q.index,Ht=1;if(tt.wireframe===!0){if(Ut=v.getWireframeAttribute(Q),Ut===void 0)return;Ht=2}let Wt=Q.drawRange,kt=Q.attributes.position,Qt=Wt.start*Ht,ae=(Wt.start+Wt.count)*Ht;Mt!==null&&(Qt=Math.max(Qt,Mt.start*Ht),ae=Math.min(ae,(Mt.start+Mt.count)*Ht)),Ut!==null?(Qt=Math.max(Qt,0),ae=Math.min(ae,Ut.count)):kt!=null&&(Qt=Math.max(Qt,0),ae=Math.min(ae,kt.count));let ge=ae-Qt;if(ge<0||ge===1/0)return;W.setup(q,tt,Nt,Q,Ut);let he,ce=z;if(Ut!==null&&(he=P.get(Ut),ce=O,ce.setIndex(he)),q.isMesh)tt.wireframe===!0?(ct.setLineWidth(tt.wireframeLinewidth*ie()),ce.setMode(F.LINES)):ce.setMode(F.TRIANGLES);else if(q.isLine){let zt=tt.linewidth;zt===void 0&&(zt=1),ct.setLineWidth(zt*ie()),q.isLineSegments?ce.setMode(F.LINES):q.isLineLoop?ce.setMode(F.LINE_LOOP):ce.setMode(F.LINE_STRIP)}else q.isPoints?ce.setMode(F.POINTS):q.isSprite&&ce.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ce.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let zt=q._multiDrawStarts,de=q._multiDrawCounts,ee=q._multiDrawCount,Ze=Ut?P.get(Ut).bytesPerElement:1,Fi=pt.get(tt).currentProgram.getUniforms();for(let $e=0;$e<ee;$e++)Fi.setValue(F,"_gl_DrawID",$e),ce.render(zt[$e]/Ze,de[$e])}else if(q.isInstancedMesh)ce.renderInstances(Qt,ge,q.count);else if(Q.isInstancedBufferGeometry){let zt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,de=Math.min(Q.instanceCount,zt);ce.renderInstances(Qt,ge,de)}else ce.render(Qt,ge)};function re(T,X,Q){T.transparent===!0&&T.side===yn&&T.forceSinglePass===!1?(T.side=Re,T.needsUpdate=!0,Mr(T,X,Q),T.side=In,T.needsUpdate=!0,Mr(T,X,Q),T.side=yn):Mr(T,X,Q)}this.compile=function(T,X,Q=null){Q===null&&(Q=T),_=l.get(Q),_.init(X),A.push(_),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),T!==Q&&T.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights();let tt=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Pt=0;Pt<Mt.length;Pt++){let Nt=Mt[Pt];re(Nt,Q,q),tt.add(Nt)}else re(Mt,Q,q),tt.add(Mt)}),_=A.pop(),tt},this.compileAsync=function(T,X,Q=null){let tt=this.compile(T,X,Q);return new Promise(q=>{function Mt(){if(tt.forEach(function(Pt){pt.get(Pt).currentProgram.isReady()&&tt.delete(Pt)}),tt.size===0){q(T);return}setTimeout(Mt,10)}ht.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Bt=null;function jt(T){Bt&&Bt(T)}function ne(){xe.stop()}function Ce(){xe.start()}let xe=new lu;xe.setAnimationLoop(jt),typeof self<"u"&&xe.setContext(self),this.setAnimationLoop=function(T){Bt=T,Z.setAnimationLoop(T),T===null?xe.stop():xe.start()},Z.addEventListener("sessionstart",ne),Z.addEventListener("sessionend",Ce),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(X),X=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,X,H),_=l.get(T,A.length),_.init(X),A.push(_),ft.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Dt.setFromProjectionMatrix(ft,un,X.reversedDepth),nt=this.localClippingEnabled,Tt=f.init(this.clippingPlanes,nt),y=rt.get(T,C.length),y.init(),C.push(y),Z.enabled===!0&&Z.isPresenting===!0){let Mt=b.xr.getDepthSensingMesh();Mt!==null&&Ni(Mt,X,-1/0,b.sortObjects)}Ni(T,X,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(st,dt),Xt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Xt&&E.addToRenderList(y,T),this.info.render.frame++,Tt===!0&&f.beginShadows();let Q=_.state.shadowsArray;g.render(Q,T,X),Tt===!0&&f.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=y.opaque,q=y.transmissive;if(_.setupLights(),X.isArrayCamera){let Mt=X.cameras;if(q.length>0)for(let Pt=0,Nt=Mt.length;Pt<Nt;Pt++){let Ut=Mt[Pt];Ts(tt,q,T,Ut)}Xt&&E.render(T);for(let Pt=0,Nt=Mt.length;Pt<Nt;Pt++){let Ut=Mt[Pt];on(y,T,Ut,Ut.viewport)}}else q.length>0&&Ts(tt,q,T,X),Xt&&E.render(T),on(y,T,X);H!==null&&k===0&&(yt.updateMultisampleRenderTarget(H),yt.updateRenderTargetMipmap(H)),T.isScene===!0&&T.onAfterRender(b,T,X),W.resetDefaultState(),R=-1,S=null,A.pop(),A.length>0?(_=A[A.length-1],Tt===!0&&f.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,C.pop(),C.length>0?y=C[C.length-1]:y=null};function Ni(T,X,Q,tt){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Dt.intersectsSprite(T)){tt&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ft);let Pt=Y.update(T),Nt=T.material;Nt.visible&&y.push(T,Pt,Nt,Q,Lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Dt.intersectsObject(T))){let Pt=Y.update(T),Nt=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Lt.copy(Pt.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(ft)),Array.isArray(Nt)){let Ut=Pt.groups;for(let Ht=0,Wt=Ut.length;Ht<Wt;Ht++){let kt=Ut[Ht],Qt=Nt[kt.materialIndex];Qt&&Qt.visible&&y.push(T,Pt,Qt,Q,Lt.z,kt)}}else Nt.visible&&y.push(T,Pt,Nt,Q,Lt.z,null)}}let Mt=T.children;for(let Pt=0,Nt=Mt.length;Pt<Nt;Pt++)Ni(Mt[Pt],X,Q,tt)}function on(T,X,Q,tt){let q=T.opaque,Mt=T.transmissive,Pt=T.transparent;_.setupLightsView(Q),Tt===!0&&f.setGlobalState(b.clippingPlanes,Q),tt&&ct.viewport(I.copy(tt)),q.length>0&&vr(q,X,Q),Mt.length>0&&vr(Mt,X,Q),Pt.length>0&&vr(Pt,X,Q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ts(T,X,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[tt.id]===void 0&&(_.state.transmissionRenderTarget[tt.id]=new gn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?us:pn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let Mt=_.state.transmissionRenderTarget[tt.id],Pt=tt.viewport||I;Mt.setSize(Pt.z*b.transmissionResolutionScale,Pt.w*b.transmissionResolutionScale);let Nt=b.getRenderTarget(),Ut=b.getActiveCubeFace(),Ht=b.getActiveMipmapLevel();b.setRenderTarget(Mt),b.getClearColor(V),K=b.getClearAlpha(),K<1&&b.setClearColor(16777215,.5),b.clear(),Xt&&E.render(Q);let Wt=b.toneMapping;b.toneMapping=On;let kt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),_.setupLightsView(tt),Tt===!0&&f.setGlobalState(b.clippingPlanes,tt),vr(T,Q,tt),yt.updateMultisampleRenderTarget(Mt),yt.updateRenderTargetMipmap(Mt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ae=0,ge=X.length;ae<ge;ae++){let he=X[ae],ce=he.object,zt=he.geometry,de=he.material,ee=he.group;if(de.side===yn&&ce.layers.test(tt.layers)){let Ze=de.side;de.side=Re,de.needsUpdate=!0,xl(ce,Q,tt,zt,de,ee),de.side=Ze,de.needsUpdate=!0,Qt=!0}}Qt===!0&&(yt.updateMultisampleRenderTarget(Mt),yt.updateRenderTargetMipmap(Mt))}b.setRenderTarget(Nt,Ut,Ht),b.setClearColor(V,K),kt!==void 0&&(tt.viewport=kt),b.toneMapping=Wt}function vr(T,X,Q){let tt=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Mt=T.length;q<Mt;q++){let Pt=T[q],Nt=Pt.object,Ut=Pt.geometry,Ht=Pt.group,Wt=Pt.material;Wt.allowOverride===!0&&tt!==null&&(Wt=tt),Nt.layers.test(Q.layers)&&xl(Nt,X,Q,Ut,Wt,Ht)}}function xl(T,X,Q,tt,q,Mt){T.onBeforeRender(b,X,Q,tt,q,Mt),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(b,X,Q,tt,T,Mt),q.transparent===!0&&q.side===yn&&q.forceSinglePass===!1?(q.side=Re,q.needsUpdate=!0,b.renderBufferDirect(Q,X,tt,q,T,Mt),q.side=In,q.needsUpdate=!0,b.renderBufferDirect(Q,X,tt,q,T,Mt),q.side=yn):b.renderBufferDirect(Q,X,tt,q,T,Mt),T.onAfterRender(b,X,Q,tt,q,Mt)}function Mr(T,X,Q){X.isScene!==!0&&(X=It);let tt=pt.get(T),q=_.state.lights,Mt=_.state.shadowsArray,Pt=q.state.version,Nt=et.getParameters(T,q.state,Mt,X,Q),Ut=et.getProgramCacheKey(Nt),Ht=tt.programs;tt.environment=T.isMeshStandardMaterial?X.environment:null,tt.fog=X.fog,tt.envMap=(T.isMeshStandardMaterial?Ft:Gt).get(T.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",it),Ht=new Map,tt.programs=Ht);let Wt=Ht.get(Ut);if(Wt!==void 0){if(tt.currentProgram===Wt&&tt.lightsStateVersion===Pt)return vl(T,Nt),Wt}else Nt.uniforms=et.getUniforms(T),T.onBeforeCompile(Nt,b),Wt=et.acquireProgram(Nt,Ut),Ht.set(Ut,Wt),tt.uniforms=Nt.uniforms;let kt=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=f.uniform),vl(T,Nt),tt.needsLights=Iu(T),tt.lightsStateVersion=Pt,tt.needsLights&&(kt.ambientLightColor.value=q.state.ambient,kt.lightProbe.value=q.state.probe,kt.directionalLights.value=q.state.directional,kt.directionalLightShadows.value=q.state.directionalShadow,kt.spotLights.value=q.state.spot,kt.spotLightShadows.value=q.state.spotShadow,kt.rectAreaLights.value=q.state.rectArea,kt.ltc_1.value=q.state.rectAreaLTC1,kt.ltc_2.value=q.state.rectAreaLTC2,kt.pointLights.value=q.state.point,kt.pointLightShadows.value=q.state.pointShadow,kt.hemisphereLights.value=q.state.hemi,kt.directionalShadowMap.value=q.state.directionalShadowMap,kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,kt.spotShadowMap.value=q.state.spotShadowMap,kt.spotLightMatrix.value=q.state.spotLightMatrix,kt.spotLightMap.value=q.state.spotLightMap,kt.pointShadowMap.value=q.state.pointShadowMap,kt.pointShadowMatrix.value=q.state.pointShadowMatrix),tt.currentProgram=Wt,tt.uniformsList=null,Wt}function yl(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=_s.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function vl(T,X){let Q=pt.get(T);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function Ru(T,X,Q,tt,q){X.isScene!==!0&&(X=It),yt.resetTextureUnits();let Mt=X.fog,Pt=tt.isMeshStandardMaterial?X.environment:null,Nt=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_i,Ut=(tt.isMeshStandardMaterial?Ft:Gt).get(tt.envMap||Pt),Ht=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Wt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),kt=!!Q.morphAttributes.position,Qt=!!Q.morphAttributes.normal,ae=!!Q.morphAttributes.color,ge=On;tt.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ge=b.toneMapping);let he=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ce=he!==void 0?he.length:0,zt=pt.get(tt),de=_.state.lights;if(Tt===!0&&(nt===!0||T!==S)){let Fe=T===S&&tt.id===R;f.setState(tt,T,Fe)}let ee=!1;tt.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==de.state.version||zt.outputColorSpace!==Nt||q.isBatchedMesh&&zt.batching===!1||!q.isBatchedMesh&&zt.batching===!0||q.isBatchedMesh&&zt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&zt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&zt.instancing===!1||!q.isInstancedMesh&&zt.instancing===!0||q.isSkinnedMesh&&zt.skinning===!1||!q.isSkinnedMesh&&zt.skinning===!0||q.isInstancedMesh&&zt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&zt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&zt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&zt.instancingMorph===!1&&q.morphTexture!==null||zt.envMap!==Ut||tt.fog===!0&&zt.fog!==Mt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==f.numPlanes||zt.numIntersection!==f.numIntersection)||zt.vertexAlphas!==Ht||zt.vertexTangents!==Wt||zt.morphTargets!==kt||zt.morphNormals!==Qt||zt.morphColors!==ae||zt.toneMapping!==ge||zt.morphTargetsCount!==ce)&&(ee=!0):(ee=!0,zt.__version=tt.version);let Ze=zt.currentProgram;ee===!0&&(Ze=Mr(tt,X,q));let Fi=!1,$e=!1,ws=!1,fe=Ze.getUniforms(),nn=zt.uniforms;if(ct.useProgram(Ze.program)&&(Fi=!0,$e=!0,ws=!0),tt.id!==R&&(R=tt.id,$e=!0),Fi||S!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),fe.setValue(F,"projectionMatrix",T.projectionMatrix),fe.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ve=fe.map.cameraPosition;Ve!==void 0&&Ve.setValue(F,At.setFromMatrixPosition(T.matrixWorld)),ot.logarithmicDepthBuffer&&fe.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&fe.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,$e=!0,ws=!0)}if(q.isSkinnedMesh){fe.setOptional(F,q,"bindMatrix"),fe.setOptional(F,q,"bindMatrixInverse");let Fe=q.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),fe.setValue(F,"boneTexture",Fe.boneTexture,yt))}q.isBatchedMesh&&(fe.setOptional(F,q,"batchingTexture"),fe.setValue(F,"batchingTexture",q._matricesTexture,yt),fe.setOptional(F,q,"batchingIdTexture"),fe.setValue(F,"batchingIdTexture",q._indirectTexture,yt),fe.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&fe.setValue(F,"batchingColorTexture",q._colorsTexture,yt));let sn=Q.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&w.update(q,Q,Ze),($e||zt.receiveShadow!==q.receiveShadow)&&(zt.receiveShadow=q.receiveShadow,fe.setValue(F,"receiveShadow",q.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(nn.envMap.value=Ut,nn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&X.environment!==null&&(nn.envMapIntensity.value=X.environmentIntensity),$e&&(fe.setValue(F,"toneMappingExposure",b.toneMappingExposure),zt.needsLights&&Cu(nn,ws),Mt&&tt.fog===!0&&mt.refreshFogUniforms(nn,Mt),mt.refreshMaterialUniforms(nn,tt,J,lt,_.state.transmissionRenderTarget[T.id]),_s.upload(F,yl(zt),nn,yt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(_s.upload(F,yl(zt),nn,yt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&fe.setValue(F,"center",q.center),fe.setValue(F,"modelViewMatrix",q.modelViewMatrix),fe.setValue(F,"normalMatrix",q.normalMatrix),fe.setValue(F,"modelMatrix",q.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Fe=tt.uniformsGroups;for(let Ve=0,Ro=Fe.length;Ve<Ro;Ve++){let ci=Fe[Ve];ut.update(ci,Ze),ut.bind(ci,Ze)}}return Ze}function Cu(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Iu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,X,Q){let tt=pt.get(T);tt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),pt.get(T.texture).__webglTexture=X,pt.get(T.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let Q=pt.get(T);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let Pu=F.createFramebuffer();this.setRenderTarget=function(T,X=0,Q=0){H=T,D=X,k=Q;let tt=!0,q=null,Mt=!1,Pt=!1;if(T){let Ut=pt.get(T);if(Ut.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(F.FRAMEBUFFER,null),tt=!1;else if(Ut.__webglFramebuffer===void 0)yt.setupRenderTarget(T);else if(Ut.__hasExternalTextures)yt.rebindTextures(T,pt.get(T.texture).__webglTexture,pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let kt=T.depthTexture;if(Ut.__boundDepthTexture!==kt){if(kt!==null&&pt.has(kt)&&(T.width!==kt.image.width||T.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(T)}}let Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Pt=!0);let Wt=pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[X])?q=Wt[X][Q]:q=Wt[X],Mt=!0):T.samples>0&&yt.useMultisampledRTT(T)===!1?q=pt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?q=Wt[Q]:q=Wt,I.copy(T.viewport),U.copy(T.scissor),B=T.scissorTest}else I.copy(xt).multiplyScalar(J).floor(),U.copy(Ct).multiplyScalar(J).floor(),B=St;if(Q!==0&&(q=Pu),ct.bindFramebuffer(F.FRAMEBUFFER,q)&&tt&&ct.drawBuffers(T,q),ct.viewport(I),ct.scissor(U),ct.setScissorTest(B),Mt){let Ut=pt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ut.__webglTexture,Q)}else if(Pt){let Ut=X;for(let Ht=0;Ht<T.textures.length;Ht++){let Wt=pt.get(T.textures[Ht]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,Q,Ut)}}else if(T!==null&&Q!==0){let Ut=pt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ut.__webglTexture,Q)}R=-1},this.readRenderTargetPixels=function(T,X,Q,tt,q,Mt,Pt,Nt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ut=Ut[Pt]),Ut){ct.bindFramebuffer(F.FRAMEBUFFER,Ut);try{let Ht=T.textures[Nt],Wt=Ht.format,kt=Ht.type;if(!ot.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-tt&&Q>=0&&Q<=T.height-q&&(T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Nt),F.readPixels(X,Q,tt,q,$.convert(Wt),$.convert(kt),Mt))}finally{let Ht=H!==null?pt.get(H).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,X,Q,tt,q,Mt,Pt,Nt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ut=Ut[Pt]),Ut)if(X>=0&&X<=T.width-tt&&Q>=0&&Q<=T.height-q){ct.bindFramebuffer(F.FRAMEBUFFER,Ut);let Ht=T.textures[Nt],Wt=Ht.format,kt=Ht.type;if(!ot.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qt),F.bufferData(F.PIXEL_PACK_BUFFER,Mt.byteLength,F.STREAM_READ),T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Nt),F.readPixels(X,Q,tt,q,$.convert(Wt),$.convert(kt),0);let ae=H!==null?pt.get(H).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,ae);let ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Lh(F,ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Mt),F.deleteBuffer(Qt),F.deleteSync(ge),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,Q=0){let tt=Math.pow(2,-Q),q=Math.floor(T.image.width*tt),Mt=Math.floor(T.image.height*tt),Pt=X!==null?X.x:0,Nt=X!==null?X.y:0;yt.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Pt,Nt,q,Mt),ct.unbindTexture()};let Lu=F.createFramebuffer(),Du=F.createFramebuffer();this.copyTextureToTexture=function(T,X,Q=null,tt=null,q=0,Mt=null){Mt===null&&(q!==0?(Ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=q,q=0):Mt=0);let Pt,Nt,Ut,Ht,Wt,kt,Qt,ae,ge,he=T.isCompressedTexture?T.mipmaps[Mt]:T.image;if(Q!==null)Pt=Q.max.x-Q.min.x,Nt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,Ht=Q.min.x,Wt=Q.min.y,kt=Q.isBox3?Q.min.z:0;else{let sn=Math.pow(2,-q);Pt=Math.floor(he.width*sn),Nt=Math.floor(he.height*sn),T.isDataArrayTexture?Ut=he.depth:T.isData3DTexture?Ut=Math.floor(he.depth*sn):Ut=1,Ht=0,Wt=0,kt=0}tt!==null?(Qt=tt.x,ae=tt.y,ge=tt.z):(Qt=0,ae=0,ge=0);let ce=$.convert(X.format),zt=$.convert(X.type),de;X.isData3DTexture?(yt.setTexture3D(X,0),de=F.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(yt.setTexture2DArray(X,0),de=F.TEXTURE_2D_ARRAY):(yt.setTexture2D(X,0),de=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);let ee=F.getParameter(F.UNPACK_ROW_LENGTH),Ze=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Fi=F.getParameter(F.UNPACK_SKIP_PIXELS),$e=F.getParameter(F.UNPACK_SKIP_ROWS),ws=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,he.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),F.pixelStorei(F.UNPACK_SKIP_ROWS,Wt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,kt);let fe=T.isDataArrayTexture||T.isData3DTexture,nn=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let sn=pt.get(T),Fe=pt.get(X),Ve=pt.get(sn.__renderTarget),Ro=pt.get(Fe.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,Ve.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ro.__webglFramebuffer);for(let ci=0;ci<Ut;ci++)fe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.get(T).__webglTexture,q,kt+ci),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.get(X).__webglTexture,Mt,ge+ci)),F.blitFramebuffer(Ht,Wt,Pt,Nt,Qt,ae,Pt,Nt,F.DEPTH_BUFFER_BIT,F.NEAREST);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||pt.has(T)){let sn=pt.get(T),Fe=pt.get(X);ct.bindFramebuffer(F.READ_FRAMEBUFFER,Lu),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Du);for(let Ve=0;Ve<Ut;Ve++)fe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,q,kt+Ve):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,q),nn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.__webglTexture,Mt,ge+Ve):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fe.__webglTexture,Mt),q!==0?F.blitFramebuffer(Ht,Wt,Pt,Nt,Qt,ae,Pt,Nt,F.COLOR_BUFFER_BIT,F.NEAREST):nn?F.copyTexSubImage3D(de,Mt,Qt,ae,ge+Ve,Ht,Wt,Pt,Nt):F.copyTexSubImage2D(de,Mt,Qt,ae,Ht,Wt,Pt,Nt);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else nn?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(de,Mt,Qt,ae,ge,Pt,Nt,Ut,ce,zt,he.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D(de,Mt,Qt,ae,ge,Pt,Nt,Ut,ce,he.data):F.texSubImage3D(de,Mt,Qt,ae,ge,Pt,Nt,Ut,ce,zt,he):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Mt,Qt,ae,Pt,Nt,ce,zt,he.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Mt,Qt,ae,he.width,he.height,ce,he.data):F.texSubImage2D(F.TEXTURE_2D,Mt,Qt,ae,Pt,Nt,ce,zt,he);F.pixelStorei(F.UNPACK_ROW_LENGTH,ee),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ze),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Fi),F.pixelStorei(F.UNPACK_SKIP_ROWS,$e),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ws),Mt===0&&X.generateMipmaps&&F.generateMipmap(de),ct.unbindTexture()},this.initRenderTarget=function(T){pt.get(T).__webglFramebuffer===void 0&&yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?yt.setTextureCube(T,0):T.isData3DTexture?yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?yt.setTexture2DArray(T,0):yt.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){D=0,k=0,H=null,ct.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};async function pu(i,t=[]){try{await Promise.all([document.fonts.load("900 40px Nunito"),document.fonts.load('900 40px "M PLUS Rounded 1c"')])}catch{}let e;try{if(e=new mr({canvas:document.createElement("canvas"),antialias:!1,alpha:!0}),!e.getContext())return null}catch{return null}let n={bg:1318936,deep:2175783,mid:3494465,sage:11913626,matcha:13623720,mint:15332827,cream:15263699,pink:15118274,ink:725518,tan:14272928,dark:989715},s=1,r=()=>{s|=0,s=s+1831565813|0;let l=Math.imul(s^s>>>15,1|s);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},a=new ns(new Uint8Array([115,115,115,255,170,170,170,255,225,225,225,255,255,255,255,255]),4,1,ze);a.minFilter=a.magFilter=we,a.needsUpdate=!0;let o=new ns(Uint8Array.from({length:1024*4},(l,f)=>f%4===3?255:226+(f>>2)*7919%30),32,32,ze);o.minFilter=o.magFilter=je,o.needsUpdate=!0;let d=new sr({vertexColors:!0,gradientMap:a,map:o}),u=new Dn({color:725518,side:Re});u.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position * 1.025 + normalize(position) * 0.012;")};function m(l,f,g=.05,E){let w=l.index?l.toNonIndexed():l;w.computeVertexNormals();let z=w.attributes.position.count,O=w.attributes.normal,$=new Float32Array(z*3),W=new Zt(f),ut=new Zt(E??f),L=new Zt;for(let Z=0;Z<z;Z+=3){L.copy(E!==void 0&&Math.abs(O.getZ(Z))<.8?ut:W).offsetHSL(0,0,0);for(let at=0;at<3;at++)$[(Z+at)*3]=L.r,$[(Z+at)*3+1]=L.g,$[(Z+at)*3+2]=L.b}return w.setAttribute("color",new Be($,3)),w}let c=(l,f,g,E=0,w=0,z=0,O,$)=>{let W=new Ae(m(f,g,O,$),d);return W.position.set(E,w,z),l.add(W),W},p=(l,f,g,E=0,w=0,z=0)=>{let O=new Ae(f,new Dn({color:g}));return O.position.set(E,w,z),l.add(O),O},h=(l,f,g)=>new Qn(l,f,g),x=(l,f,g,E=8)=>new ss(l,f,g,E),M=(l,f=0)=>new nr(l,f);function y(l,f=1){let g=[[0,.85],[.2,.84],[.38,.76],[.5,.6],[.52,.42],[.44,.22],[.34,.08],[.33,-.04],[.4,-.2],[.54,-.36],[.62,-.55],[.58,-.74],[.4,-.85],[.18,-.88],[0,-.88]],E=[...g.map(([L,Z])=>new vt(L,Z)),...g.slice(1,-1).reverse().map(([L,Z])=>new vt(-L,Z))],w=new ti(new Un(E),{depth:.26,bevelEnabled:!1,curveSegments:1});w.translate(0,0,-.13);let z=new Vt;z.scale.setScalar(f),l.add(z);let O=10902060,$=6961440,W=1511693;c(z,w,O,0,0,0,.05,$),c(z,h(.15,1.2,.13),$,0,1.35,0),c(z,h(.17,1.55,.05),W,0,1.1,.18,0);for(let L of[-1,1]){let Z=c(z,h(.045,.3,.02),W,L*.2,-.05,.2,0);Z.rotation.z=L*.18}c(z,h(.22,.34,.15),$,0,2.08,0);for(let L of[1.98,2.1])for(let Z of[-1,1])c(z,h(.09,.06,.07),W,Z*.13,L,0,0);c(z,M(.17),O,0,2.3,0,0),c(z,h(.3,.05,.12),n.cream,0,-.2,.25,0),c(z,h(.15,.42,.05),W,0,-.62,.2,0),c(z,new os(.16,6,4),W,-.28,-.7,.22,0);let ut=c(z,h(.04,2.3,.04),4860952,.72,.15,.24,0);return ut.rotation.z=.1,p(z,h(.02,2,.02),n.cream,.71,.15,.27).rotation.z=.1,z}let _={viola:l=>y(l),successor:l=>{c(l,h(3,.14,1.5),n.mid,0,.07,0),c(l,h(.5,.12,.4),n.dark,-.6,.2,.1,0),c(l,h(1.9,1.3,.22),n.deep,-.55,1.45,-.2),p(l,h(1.65,1.05,.04),n.dark,-.55,1.45,-.08);for(let g=0;g<4;g++)p(l,h(1-g*.15,.1,.02),g===3?n.pink:n.matcha,-.85+(.5-g*.08)*0-0+(1-g*.15)*0-0,1.75-g*.24,-.05);c(l,h(.3,.5,.25),n.mid,-.55,.6,-.2),c(l,h(.9,.1,.5),n.mid,-.55,.18,-.2);let f=new Vt;f.position.set(1.05,.14,.1),f.rotation.y=-.5,l.add(f),c(f,h(.6,.7,.42),n.sage,0,.7,0,.03),c(f,h(.7,.5,.5),n.matcha,0,1.3,0,.03),p(f,h(.14,.16,.04),n.dark,-.16,1.34,.26),p(f,h(.14,.16,.04),n.dark,.16,1.34,.26),p(f,h(.3,.05,.04),n.pink,0,1.14,.26),c(f,x(.03,.03,.35,5),n.deep,0,1.72,0,0),c(f,M(.08),n.pink,0,1.94,0,0);for(let g of[-1,1])c(f,h(.14,.55,.16),n.sage,g*.4,.75,0,0),c(f,h(.2,.3,.24),n.mid,g*.17,.15,0,0)},teraton:l=>{c(l,h(2.2,1.9,1.5),n.tan,0,1.15,0),c(l,h(1.5,1.3,1),n.tan,0,1.1,-1.1,.06),p(l,h(1.75,1.45,.05),n.dark,0,1.25,.78),p(l,M(.28),n.matcha,0,1.55,.82),p(l,x(.22,.3,.6,6),n.matcha,0,1,.82),p(l,h(1.4,.05,.02),n.pink,0,.68,.82),c(l,x(.08,.08,.08,6),n.pink,.85,.35,.78),c(l,h(2.4,.2,1.7),n.mid,0,.1,0),c(l,h(1.9,.12,.6),n.cream,0,.26,1.3,0),p(l,h(1.6,.04,.3),n.dark,0,.33,1.3);for(let[f,g,E]of[[0,1.25,1.95],[0,2.18,1.95]])c(l,h(E,.1,1.62),n.tan,f,g+(g>2?0:-1.2),0,0)},gym:l=>{c(l,h(3,.12,1.8),n.mid,0,.06,0),c(l,h(2.8,.04,.08),14726730,0,.13,.75,0);for(let g of[-.7,.7]){c(l,h(.12,.75,.16),n.dark,g,.5,-.35,0);let E=c(l,h(.3,.08,.2),n.dark,g,.92,-.35,0)}let f=new Vt;f.position.set(0,1.1,-.35),l.add(f),c(f,x(.09,.09,2,8),n.cream,0,0,0,0).rotation.z=Math.PI/2;for(let g of[-1,1])c(f,x(.46,.46,.46,6),n.deep,g*.95,0,0,0).rotation.z=Math.PI/2,c(f,x(.34,.34,.14,6),n.matcha,g*1.24,0,0,0).rotation.z=Math.PI/2,c(f,x(.47,.47,.06,6),n.pink,g*.66,0,0,0).rotation.z=Math.PI/2;c(l,M(.42,1),n.pink,.9,.5,.5,.03),c(l,new Nn(.22,.06,5,8),n.pink,.9,1,.5,0)},paws:l=>{c(l,M(.95,1),n.pink,0,.9,0,.05).scale.set(1,.8,.9),[[-.95,1.65,.3],[-.38,2,.36],[.38,2,.36],[.95,1.65,.3]].forEach(([f,g,E],w)=>c(l,M(E,1),n.pink,f,g-.35,0,.05).scale.set(1,1.2,.9)),c(l,x(1.2,1.3,.14,8),n.mid,0,.07,0)},shield:l=>{let f=new Un([new vt(0,1.3),new vt(1,1),new vt(1,.1),new vt(.55,-.6),new vt(0,-1.1),new vt(-.55,-.6),new vt(-1,.1),new vt(-1,1)]),g=new ti(f,{depth:.3,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:1,curveSegments:1});g.translate(0,0,-.15),c(l,g,n.matcha,0,1.6,0,.05,n.sage),p(l,x(.22,.22,.1,8),n.dark,0,1.85,.42).rotation.x=Math.PI/2,p(l,h(.14,.5,.06),n.dark,0,1.45,.42),c(l,x(1.1,1.2,.14,8),n.mid,0,.07,0)},face:l=>{c(l,M(1.05,1),n.cream,0,1.4,0,.04),p(l,h(.22,.3,.06),n.dark,-.38,1.65,.98),p(l,h(.22,.3,.06),n.dark,.38,1.65,.98),[[-.5,1],[-.25,.88],[0,.84],[.25,.88],[.5,1]].forEach(([f,g])=>p(l,h(.2,.12,.06),n.pink,f,g+.05,.98));for(let[f,g]of[[-1,1],[1,1],[-1,-1],[1,-1]])p(l,h(.5,.08,.06),n.matcha,f*1.1-f*.2,1.4+g*1.15,1.05),p(l,h(.08,.5,.06),n.matcha,f*1.3,1.4+g*.95,1.05);c(l,x(.9,1,.14,8),n.mid,0,.07,0)},vinyl:l=>{c(l,h(2.8,.3,2.3),n.deep,0,.15,0),c(l,x(1.05,1.05,.08,16),n.mid,-.1,.34,.05,0),c(l,x(.98,.98,.05,16),n.dark,-.1,.4,.05,0);for(let E of[.78,.58])p(l,new Nn(E,.012,3,20),n.deep,-.1,.43,.05).rotation.x=Math.PI/2;c(l,x(.33,.33,.05,12),n.pink,-.1,.44,.05,0),p(l,x(.05,.05,.1,6),n.cream,-.1,.5,.05);let f=new Vt;f.position.set(1.05,.3,-.8),f.rotation.y=.75,l.add(f),c(f,x(.16,.2,.2,8),n.cream,0,.1,0,0),c(f,h(.06,.06,1.35),n.cream,0,.3,.62,0),c(f,h(.16,.05,.22),n.pink,0,.28,1.35,0);let g=c(l,h(1.35,1.35,.06),n.cream,-.75,1,-1,0);g.rotation.set(-.12,.3,0),p(g,x(.5,.5,.02,14),n.dark,0,0,.04).rotation.x=Math.PI/2,p(g,x(.17,.17,.03,10),n.pink,0,0,.05).rotation.x=Math.PI/2},ship:l=>{let f=new Un;f.moveTo(-1.7,-.4),f.lineTo(1,-.42),f.lineTo(1.9,0),f.lineTo(1,.42),f.lineTo(-1.7,.4),f.closePath();let g=new ti(f,{depth:.5,bevelEnabled:!1});g.rotateX(-Math.PI/2),c(l,g,n.sage,0,.12,0,.04,n.mid),c(l,h(3.4,.1,.7),n.pink,0,.2,0,0),c(l,h(3,.05,.6),n.tan,-.1,.64,0,0);for(let[E,w]of[[1,1],[-1.15,-1]]){c(l,x(.3,.34,.2,8),n.mid,E,.76,0,0);for(let z of[-.1,.1])c(l,h(.75,.07,.07),n.deep,E+w*.45,.84,z,0)}c(l,h(.8,.5,.55),n.cream,-.15,.92,0),c(l,h(.6,.4,.45),n.cream,-.15,1.37,0),c(l,h(.4,.3,.5),n.mint,-.15,1.7,0),p(l,h(.5,.08,.02),n.dark,-.15,1.4,.24),c(l,x(.03,.03,.6,4),n.deep,-.15,2.1,0,0),c(l,h(.3,.05,.05),n.deep,-.15,1.95,0,0),p(l,h(.3,.18,.02),n.pink,0,2.3,0),c(l,x(.15,.19,.5,6),n.deep,-.75,.95,0,0),c(l,h(4,.06,1.7),n.mid,0,.03,0);for(let E=-1;E<=1;E++)p(l,h(.02,.02,1.6),n.matcha,E*1.2,.07,0)},clip:l=>{c(l,h(1.7,2.3,.14),n.tan,0,1.4,0),c(l,h(1.45,2,.08),n.cream,0,1.4,.1,.03),c(l,h(.7,.3,.16),n.deep,0,2.5,.08,0),p(l,h(.15,.5,.04),n.matcha,-.3,1.85,.18).rotation.z=-.7,p(l,h(.15,.9,.04),n.matcha,.08,1.95,.18).rotation.z=.6;for(let f=0;f<3;f++)p(l,h(1-f*.15,.1,.02),f===2?n.pink:n.mid,0,1.2-f*.3,.17);c(l,x(1,1.1,.12,8),n.mid,0,.06,0)},cup:l=>{let f=[[0,0],[.5,0],[.58,.1],[1,.32],[1.2,.72],[1.22,1],[1.14,1],[0,1]].map(([g,E])=>new vt(g,E));c(l,new ir(f,10),n.cream,0,.1,0,.04,n.sage),c(l,x(1.12,1.12,.04,10),9679967,0,1,0,0),p(l,new Nn(1.17,.04,3,10),n.mint,0,1.1,0).rotation.x=Math.PI/2,p(l,x(.35,.35,.02,8),12047492,-.2,1.13,.1),c(l,x(.1,.12,.7,8),n.tan,1.65,.45,.3,.03),c(l,x(.38,.13,.6,10),n.tan,1.65,1.05,.3,.03),c(l,M(.3,1),n.tan,1.65,1.35,.3,0).scale.y=.5,c(l,x(.3,.32,.05,8),n.mid,1.65,.02,.3,0),c(l,M(.12),n.pink,-1.2,1.7,.3,0)},lab:l=>{c(l,x(1.3,1.4,.14,8),n.mid,0,.07,0);let f=c(l,M(.8,1),n.cream,-.5,1,0,.04);f.scale.y=1.1,c(l,x(.3,.4,.4,6),n.cream,-.5,.35,0,.03);let g=new Ae(m(new os(.84,9,5,0,6.283,0,1.25),n.sage,.03),d);g.position.set(-.5,1,0),g.scale.y=1.1,l.add(g),p(l,h(.14,.18,.04),n.dark,-.78,1.05,.78),p(l,h(.14,.18,.04),n.dark,-.22,1.05,.78),p(l,h(.26,.05,.04),n.pink,-.5,.8,.78);for(let E=0;E<7;E++){let w=E/7*6.28,z=E?.66:0,O=c(l,M(.07),n.pink,-.5+Math.cos(w)*z*.8,1+Math.sqrt(Math.max(.01,.71-z*z))*1.1*(E?.85:1)+.04,Math.sin(w)*z*.8,0)}c(l,h(1.2,.9,.12),n.deep,1.2,1.15,-.2),p(l,h(1.05,.75,.02),n.dark,1.2,1.15,-.13),c(l,h(.2,.35,.15),n.mid,1.2,.5,-.2),c(l,h(.7,.08,.4),n.mid,1.2,.3,-.2),[.15,.35,.2,.5,.3,.12,.4].forEach((E,w)=>p(l,h(.07,E,.02),w%3?n.matcha:n.pink,.82+w*.12,1.15-.1,-.12))},thesis:l=>{y(l,1),c(l,h(1.3,.95,.1),n.deep,1.45,1.1,-.1),p(l,h(1.15,.8,.02),n.dark,1.45,1.1,-.04),c(l,h(.2,.35,.15),n.mid,1.45,.45,-.1),c(l,h(.7,.08,.4),n.mid,1.45,.25,-.1),[.15,.35,.2,.5,.3,.12,.4].forEach((f,g)=>p(l,h(.07,f,.02),g%3?n.matcha:n.pink,1.1+g*.12,1.1,-.03))},chase:l=>{let f=y(l,.92);f.position.x=-.6;let g=new Vt;g.position.set(-.6,2.65,0),g.rotation.z=.12,l.add(g),c(g,h(.7,.06,.7),n.dark,0,.12,0,0),c(g,x(.22,.26,.16,6),n.dark,0,0,0,0),p(g,x(.03,.03,.35,4),n.pink,.3,0,.3),c(l,h(1.3,.08,.9),n.cream,1.1,.12,.3,0);let E=c(l,h(1.3,.85,.06),n.deep,1.1,.6,-.15,0);E.rotation.x=-.2,p(E,h(1.15,.7,.02),n.dark,0,0,.04),p(E,h(.5,.06,.02),n.matcha,-.2,.15,.05),p(E,h(.7,.06,.02),n.pink,-.1,-.05,.05)},emotion:l=>{c(l,x(1,1.1,.14,8),n.mid,0,.07,0),c(l,x(.08,.1,.7,6),n.deep,0,.5,-.1);let f=c(l,M(1,1),n.tan,0,1.6,0,.04);f.scale.y=1.05,p(l,h(.2,.26,.06),n.dark,-.38,1.72,.94),p(l,h(.2,.26,.06),n.dark,.38,1.72,.94);for(let g of[-1,1])p(l,h(.34,.06,.06),n.dark,g*.38,2.02,.9).rotation.z=g*-.35;for(let[g,E]of[[-.45,1.2],[-.25,1.08],[0,1.04],[.25,1.08],[.45,1.2]])p(l,h(.2,.1,.06),n.dark,g,E,.96);c(l,h(.55,.22,.3),n.deep,0,2.9,0),p(l,x(.08,.08,.1,8),n.matcha,0,2.9,.17).rotation.x=Math.PI/2,[[-1.4,2,n.pink],[1.4,2.2,n.matcha],[-1.2,.9,10473927],[1.3,1,14726730]].forEach(([g,E,w])=>c(l,M(.14),w,g,E,.2,0))},profcheck:l=>{c(l,h(2.4,1.8,.14),n.cream,0,1.25,0),c(l,h(2.4,.3,.16),n.mid,0,2,0);for(let[f,g]of[[-1,n.pink],[-.8,n.matcha],[-.6,n.mint]])p(l,x(.06,.06,.02,8),g,f,2,.09).rotation.x=Math.PI/2;p(l,h(1.2,.12,.02),n.dark,.3,2,.09);for(let f=0;f<3;f++){p(l,h(.9-f*.15,.09,.02),n.deep,-.55,1.55-f*.35,.09);for(let g=0;g<5;g++)p(l,h(.1,.1,.02),g<4-f%2?14726730:13619128,.35+g*.17,1.55-f*.35,.09)}c(l,h(.5,.5,.14),n.pink,1.3,2.4,0),c(l,M(.13),n.pink,1.3,2.75,0,0),c(l,M(.13),n.pink,1.6,2.4,0,0),c(l,x(1.2,1.3,.14,8),n.mid,0,.07,0),c(l,h(.2,.4,.1),n.deep,0,.35,-.1)},tips:l=>{c(l,h(2.7,.14,1.7),n.mid,0,.15,0);for(let f of[-1,1]){let g=c(l,h(1.2,.1,1.5),n.cream,f*.62,.26,0,0);g.rotation.z=f*-.08;for(let E=0;E<4;E++)p(g,h(.8-E*.1,.04,.02),E===3?n.pink:n.deep,0,.06,-.4+E*.25).rotation.x=Math.PI/2}for(let[f,g]of[[-.9,1],[.9,-1]])for(let E of[1,-1]){let w=p(l,h(.1,.5,.1),n.matcha,f+g*.06,1.65+E*.2,0);w.rotation.z=g*E*-.6}p(l,h(.1,.9,.1),n.pink,0,1.65,0).rotation.z=.35,c(l,h(.18,.6,.04),n.pink,1.2,.2,.85,0)},intern:l=>{c(l,x(1.5,1.6,.14,8),n.mid,0,.07,0),c(l,h(1.5,2.6,1.2),n.cream,0,1.45,0),c(l,h(1.6,.15,1.3),n.deep,0,2.8,0,0),c(l,x(.03,.03,.5,4),n.deep,.4,3.1,0,0),c(l,M(.08),n.pink,.4,3.4,0,0);for(let f=0;f<5;f++)for(let g=0;g<3;g++)p(l,h(.3,.26,.02),(f+g)%3?n.dark:n.matcha,-.45+g*.45,.95+f*.42,.62);c(l,h(.7,.1,.35),n.pink,0,.6,.75,0),p(l,h(.4,.5,.02),n.dark,0,.38,.62),c(l,h(.3,.4,.04),n.pink,1.1,.6,.55,0),p(l,h(.02,.5,.02),n.deep,1.1,1,.55)},mail:l=>{c(l,h(.22,1.7,.22),n.tan,0,.85,0),c(l,h(1.5,.9,1),n.pink,0,2,0,.05),c(l,h(1.4,.15,.9),n.pink,0,2.52,0,.05),p(l,h(1,.1,.05),n.dark,0,2.1,.52);let f=c(l,h(.08,.7,.3),n.matcha,.85,2.35,0,0);f.rotation.z=-.2,c(l,x(.9,1,.14,8),n.mid,0,.07,0),c(l,h(.5,.06,.36),n.cream,-1.1,1.3,.3,0).rotation.z=.3}},C={Experience:l=>{c(l,h(.95,.6,.12),n.mid,0,.55,.2),c(l,h(.4,.14,.12),n.mid,0,.95,.2)},Hackathons:l=>{c(l,h(.24,.72,.1),n.mid,.1,.85,.2).rotation.z=.45,c(l,h(.24,.72,.1),n.mid,-.1,.42,.2).rotation.z=.45},Tools:l=>{c(l,h(.22,1.05,.12),n.mid,-.1,.6,.2).rotation.z=.6,c(l,x(.32,.32,.12,6),n.mid,.32,.95,.2).rotation.x=Math.PI/2}},A=Object.fromEntries(i.map(l=>[l.i,l.model])),b=Object.fromEntries(i.map(l=>[l.i,_[l.model]])),N=1.5,D=l=>(l/6.2832%1+1)%1,k={mail:{ground:15127490,scatter:"cherry",land:"windmill",cart:"cart"},intern:{ground:12175754,scatter:"hedge",land:"tower",cart:"cart"},lab:{ground:n.mint,scatter:"dish",land:"globe",cart:"none"},thesis:{ground:n.sage,scatter:"stand",land:"lantern",cart:"none"},chase:{ground:129e5,scatter:"stand",land:"speakers",cart:"cart"},profcheck:{ground:n.matcha,scatter:"shelf",land:"lantern",cart:"cart"},tips:{ground:11126159,scatter:"shelf",land:"mast",cart:"none"},face:{ground:9416326,scatter:"pine",land:"camera",cart:"none",under:6969925},emotion:{ground:14276256,scatter:"crystal",land:"camera",cart:"none"},successor:{ground:8364170,scatter:"block",land:"mast",cart:"none",under:4938322},teraton:{ground:14272928,scatter:"cactus",land:"globe",cart:"cart",under:11045466},gym:{ground:n.mint,scatter:"plate",land:"pullup",cart:"cart"},paws:{ground:15785163,scatter:"cherry",land:"fountain",cart:"cart"},shield:{ground:10860687,scatter:"crystal",land:"arch",cart:"none",under:6254438},vinyl:{ground:9085071,scatter:"speaker",land:"speakers",cart:"none",under:4938322},ship:{ground:14272928,scatter:"container",land:"lighthouse",cart:"boat",under:7307146},cup:{ground:12113034,scatter:"bamboo",land:"torii",cart:"none"},clip:{ground:n.matcha,scatter:"shelf",land:"windmill",cart:"cart"},viola:{ground:n.sage,scatter:"stand",land:"lantern",cart:"none"}},H={pine:(l,f)=>(c(l,h(.14*f,.4*f,.14*f),n.tan,0,.2*f,0,0),c(l,new Qe(.4*f,.85*f,6),n.mid,0,.75*f,0,0)),cherry:(l,f)=>(c(l,h(.12*f,.5*f,.12*f),n.tan,0,.25*f,0,0),c(l,M(.42*f),n.pink,0,.78*f,0,0)),bamboo:(l,f)=>{let g=new Vt;l.add(g);for(let E=0;E<3;E++)c(g,x(.05*f,.05*f,(1+E*.25)*f,5),10273914,(E-1)*.14,(.5+E*.12)*f,E%2*.1,0);return g},crystal:(l,f)=>{let g=new Vt;return l.add(g),c(g,new Qe(.2*f,.9*f,5),n.mint,0,.45*f,0,0),c(g,new Qe(.14*f,.6*f,5),n.pink,.25*f,.3*f,.1,0).rotation.z=-.3,g},block:(l,f)=>{let g=new Vt;l.add(g),c(g,h(.5*f,(.9+f*.3)*f,.5*f),n.mid,0,.5*f,0,0);for(let E=0;E<3;E++)p(g,h(.3*f,.07,.02),n.matcha,0,(.35+E*.3)*f,.26*f);return g},stand:(l,f)=>{c(l,x(.025,.025,.7*f,4),n.deep,0,.35*f,0,0);let g=c(l,h(.45*f,.3*f,.03),n.cream,0,.8*f,0,0);return g.rotation.x=-.3,g},dish:(l,f)=>{c(l,x(.04,.04,.6*f,5),n.deep,0,.3*f,0,0);let g=c(l,new Qe(.3*f,.2*f,8),n.cream,0,.68*f,0,0);return g.rotation.x=Math.PI*.75,g},shelf:(l,f)=>{let g=new Vt;return l.add(g),c(g,h(.6*f,.8*f,.2*f),n.tan,0,.4*f,0,0),[n.pink,n.matcha,n.mint].forEach((E,w)=>p(g,h(.5*f,.1*f,.02),E,0,(.2+w*.25)*f,.11*f)),g},speaker:(l,f)=>{let g=new Vt;return l.add(g),c(g,h(.45*f,.7*f,.35*f),n.dark,0,.35*f,0,0),p(g,x(.14*f,.14*f,.02,8),n.pink,0,.2*f,.18*f).rotation.x=Math.PI/2,p(g,x(.09*f,.09*f,.02,8),n.mid,0,.5*f,.18*f).rotation.x=Math.PI/2,g},container:(l,f)=>{let g=new Vt;return l.add(g),c(g,h(.7*f,.35*f,.35*f),[n.pink,n.matcha,n.tan][Math.floor(f*10)%3],0,.18*f,0,0),c(g,h(.6*f,.3*f,.3*f),n.mid,0,.5*f,0,0),g},plate:(l,f)=>{let g=new Vt;l.add(g);for(let E=0;E<3;E++)c(g,x((.4-E*.08)*f,(.4-E*.08)*f,.1*f,8),E%2?n.pink:n.deep,0,(.06+E*.11)*f,0,0);return g},cactus:(l,f)=>{let g=new Vt;return l.add(g),c(g,x(.1*f,.12*f,.8*f,6),8234602,0,.4*f,0,0),c(g,h(.3*f,.08*f,.08*f),8234602,-.2*f,.5*f,0,0),c(g,h(.08*f,.25*f,.08*f),8234602,-.33*f,.62*f,0,0),g},hedge:(l,f)=>(c(l,h(.5*f,.2*f,.5*f),n.tan,0,.1*f,0,0),c(l,M(.38*f,1),8826479,0,.5*f,0,0))},R={windmill:l=>{c(l,x(.16,.26,.8,6),n.cream,0,.4,0,0),c(l,new Qe(.26,.3,6),n.mid,0,.95,0,0);let f=new Vt;return f.position.set(0,.75,.22),l.add(f),c(f,h(.08,.95,.03),n.mint,0,0,0,0),c(f,h(.95,.08,.03),n.mint,0,0,0,0),g=>{f.rotation.z=g*2}},lighthouse:l=>{c(l,x(.2,.32,1.3,8),n.cream,0,.65,0,0);for(let g of[.35,.85])c(l,x(.24-g*.08,.27-g*.08,.18,8),n.pink,0,g,0,0);c(l,x(.3,.3,.1,8),n.deep,0,1.35,0,0),p(l,x(.15,.15,.25,6),n.matcha,0,1.5,0),c(l,new Qe(.28,.3,8),n.deep,0,1.78,0,0);let f=new Vt;return f.position.y=1.5,l.add(f),p(f,h(.9,.06,.12),n.matcha,.55,0,0),g=>{f.rotation.y=g*2}},mast:l=>{c(l,x(.04,.1,1.6,5),n.deep,0,.8,0,0);for(let g of[.6,1,1.3])c(l,h(.5-g*.2,.04,.04),n.cream,0,g,0,0);let f=c(l,M(.1),n.pink,0,1.7,0,0);return g=>f.scale.setScalar(.8+.5*Math.abs(Math.sin(2*g)))},fountain:l=>{c(l,x(.55,.6,.16,10),n.cream,0,.08,0,0),c(l,x(.1,.14,.5,6),n.cream,0,.4,0,0),c(l,x(.3,.1,.1,8),n.cream,0,.68,0,0);let f=[0,1,2].map(()=>c(l,M(.05),n.mint,0,.8,0,0));return g=>f.forEach((E,w)=>{let z=.18+.1*Math.sin(2*g+w*2.1);E.position.set(Math.cos(g+w*2.1)*z,.8+.35*Math.abs(Math.sin(2*g+w*2.1)),Math.sin(g+w*2.1)*z)})},lantern:l=>{c(l,x(.04,.05,1.2,5),n.deep,0,.6,0,0),c(l,h(.25,.04,.04),n.deep,.1,1.25,0,0);let f=new Vt;return f.position.set(.2,1.15,0),l.add(f),c(f,h(.2,.26,.2),n.cream,0,0,0,0),p(f,h(.12,.18,.12),n.matcha,0,0,0),g=>{f.rotation.z=Math.sin(2*g)*.15}},tower:l=>{c(l,h(.8,1.4,.7),n.mid,0,.7,0,0),c(l,h(.6,.8,.55),n.deep,0,1.8,0,0);for(let g=0;g<4;g++)p(l,h(.5,.07,.02),g%2?n.matcha:n.pink,0,.3+g*.3,.36);c(l,x(.02,.02,.5,4),n.cream,0,2.4,0,0);let f=c(l,M(.07),n.pink,0,2.7,0,0);return g=>f.scale.setScalar(.8+.5*Math.abs(Math.sin(3*g)))},torii:l=>{for(let g of[-.5,.5])c(l,x(.07,.09,1.2,6),n.pink,g,.6,0,0);c(l,h(1.5,.12,.14),n.pink,0,1.25,0,0),c(l,h(1.2,.08,.1),n.pink,0,1,0,0);let f=c(l,M(.1),n.matcha,0,.7,0,0);return g=>{f.position.y=.7+.1*Math.sin(2*g)}},arch:l=>{for(let g of[-.55,.55])c(l,h(.25,1.3,.25),n.cream,g,.65,0,0);c(l,h(1.4,.25,.3),n.cream,0,1.4,0,0),p(l,x(.1,.1,.05,6),n.dark,0,1.45,.17).rotation.x=Math.PI/2;let f=c(l,M(.12),n.matcha,0,.9,0,0);return g=>{f.position.y=.9+.15*Math.sin(2*g),f.rotation.y=g}},pullup:l=>{for(let g of[-.6,.6])c(l,x(.05,.06,1.5,5),n.deep,g,.75,0,0);c(l,x(.04,.04,1.3,5),n.cream,0,1.45,0,0).rotation.z=Math.PI/2;let f=new Vt;return f.position.set(0,.9,0),l.add(f),c(f,h(.14,.5,.1),n.pink,0,0,0,0),c(f,M(.1),n.pink,0,.32,0,0),g=>{f.position.y=.8+.15*Math.sin(2*g)}},camera:l=>{c(l,x(.03,.05,1,5),n.deep,0,.5,0,0);let f=new Vt;return f.position.y=1.1,l.add(f),c(f,h(.5,.3,.3),n.deep,0,0,0,0),p(f,x(.1,.1,.12,8),n.matcha,0,0,.2).rotation.x=Math.PI/2,g=>{f.rotation.y=Math.sin(g)*.7}},speakers:l=>{for(let[g,E]of[[-.3,1],[.3,.8]])c(l,h(.5,E,.4),n.dark,g,E/2,0,0),p(l,x(.15,.15,.02,8),n.pink,g,E*.3,.21).rotation.x=Math.PI/2,p(l,x(.09,.09,.02,8),n.mid,g,E*.75,.21).rotation.x=Math.PI/2;let f=c(l,M(.2,1),n.cream,0,1.4,0,0);return g=>{f.rotation.y=g*2,f.position.y=1.4+.05*Math.sin(2*g)}},globe:l=>{c(l,x(.08,.14,.8,6),n.deep,0,.4,0,0);let f=new Vt;return f.position.y=.95,l.add(f),c(f,new Qe(.5,.25,10),n.cream,0,0,0,0).rotation.x=Math.PI*.7,g=>{f.rotation.y=g*2}}},S=(l,f,g,E,w,z=10,O=f,$=0,W=0)=>{let ut=c(l,x(f,O,g,z),w,$*N,E,W,0);return ut.scale.x=N,ut},I=(l,f,g)=>{for(let E=0;E<l;E++){let w=E/l*6.2832;g(Math.cos(w)*f*N,Math.sin(w)*f,w,E)}},U=(l,f,g=2.1,E=1.5)=>S(l,g,E,-.2-E/2,f,10,.5),B=(l,f,g,E,w)=>{let z=c(l,new Nn(f,g,4,36),w,0,E,0,0);return z.rotation.x=Math.PI/2,z.scale.x=N,z},V={mail:(l,f)=>{c(l,h(6.4,.4,3.9),f.ground,0,0,0,0);for(let E=-3;E<=3;E+=.5)for(let w of[-1.95,1.95])c(l,x(.14,.14,.4,8),f.ground,E,0,w,0);for(let E=-1.5;E<=1.5;E+=.5)for(let w of[-3.2,3.2])c(l,x(.14,.14,.4,8),f.ground,w,0,E,0);let g=c(l,new Qe(2.6,1.6,4),n.pink,0,-1,0);g.rotation.set(Math.PI,Math.PI/4,0),g.scale.set(1.5,1,.8)},intern:(l,f)=>{c(l,h(6.6,.4,3.8),f.ground,0,0,0,0),c(l,h(6.6,.02,.34),6254438,0,.21,1.45,0);for(let g=-3;g<=3;g+=.7)p(l,h(.3,.02,.06),n.cream,g,.23,1.45);[[5.4,3,n.mid],[4,2.2,n.deep],[2.4,1.4,6254438]].forEach(([g,E,w],z)=>c(l,h(g,.45,E),w,0,-.42-z*.45,0,0))},lab:(l,f)=>{S(l,2.2,.4,0,f.ground,32),B(l,2.22,.14,.24,15332827),S(l,2.2,.5,-.45,10473927,32,1.5),S(l,1.5,.25,-.82,8368312,32,1.1)},thesis:(l,f)=>{S(l,2.3,.4,0,11569754,8);for(let g=-1.6;g<=1.6;g+=.4)c(l,h(5.6-Math.abs(g)*1.2,.02,.04),9071171,0,.21,g,0);[2,1.5,1].forEach((g,E)=>S(l,g,.4,-.4-E*.4,E%2?9071171:7230004,8));for(let g=-2.4;g<=2.4;g+=.48)c(l,x(.16,.2,1.5-Math.abs(g)*.12,6),n.pink,g,.85-Math.abs(g)*.06,-2.05,0)},chase:(l,f)=>{S(l,2.3,.4,0,f.ground,12,2.15),S(l,2.15,.3,-.35,9071171,12,1.9),S(l,1.9,.5,-.75,7230004,12,1.2),S(l,1.2,.7,-1.35,5916208,12,.2),c(l,h(.5,1.7,.08),10475494,1.1,-.65,2,0),c(l,h(.5,.06,.9),10475494,1.1,.21,1.6,0)},profcheck:(l,f)=>{[[6.6,3.9,f.ground,0,0],[6,3.5,n.pink,-.46,.08],[6.4,3.7,n.mid,-.92,-.1],[5.4,3.1,14726730,-1.38,.06]].forEach(([g,E,w,z,O],$)=>{let W=new Vt;W.position.y=z,W.rotation.y=O,l.add(W),c(W,h(g,.4,E),w,0,0,0,.02),$&&c(W,h(g-.2,.28,.04),n.cream,0,0,E/2,0)})},tips:(l,f)=>{for(let g of[-1,1]){let E=c(l,h(3.3,.22,3.8),n.cream,g*1.63,.05,0,0);E.rotation.z=g*.03;let w=c(l,h(3.5,.2,4.1),f.ground,g*1.72,-.18,0,0);w.rotation.z=g*.05;for(let z=-1.5;z<=1.5;z+=.5)p(l,h(2.4,.02,.05),n.sage,g*1.65,.19,z)}c(l,h(.14,.5,4.1),n.deep,0,-.25,0,0),c(l,h(.22,.9,.06),n.pink,.5,-.7,2.06,0)},face:(l,f)=>{S(l,2.2,.4,0,f.ground,6),[[-2,.9],[-1,-1.2],[0,.6],[1.1,-.9],[2.1,.7],[-.4,-.3],[1.4,1],[-1.6,0]].forEach(([g,E],w)=>{let z=.9+w*7%5*.3;c(l,x(.55,.55,z,6),w%2?6969925:8219733,g,-.2-z/2,E,0)})},emotion:(l,f)=>{S(l,2.2,.4,0,f.ground,16),[[-2.6,-.35,.3,.95],[-1.3,-.7,.9,1.1],[0,-.95,0,1.3],[1.4,-.65,-.6,1.1],[2.7,-.35,.2,.9],[.8,-.6,1.2,.8],[-.9,-.55,-1.1,.9]].forEach(([g,E,w,z],O)=>c(l,M(z,1),[n.cream,15911383,15332827][O%3],g,E,w,0))},successor:(l,f)=>{c(l,h(6.6,.3,3.9),4156234,0,.05,0,0);for(let[g,E,w,z]of[[-1.8,1.3,2.2,.06],[1.6,-1.4,2.6,.06],[2.6,.2,.06,1.8],[-2.7,-.3,.06,1.6],[.4,1.7,1.6,.06]])c(l,h(w,.02,z),14726730,g,.21,E,0),p(l,h(.14,.04,.14),n.matcha,g+w/2,.22,E+z/2);for(let g=-2.8;g<=2.8;g+=.56)for(let E of[-1.5,1.5])c(l,h(.1,.9,.1),15263699,g,-.55,E,0);c(l,h(2,.5,1.6),n.dark,0,-.35,0,0)},teraton:(l,f)=>{S(l,2.25,.4,0,f.ground,7),[[2.05,13208154],[2.2,11045466],[1.7,11891022],[1.85,9071171]].forEach(([g,E],w)=>S(l,g,.36,-.38-w*.36,E,7,g*.88))},gym:(l,f)=>{S(l,2.3,.3,.05,13201242,40),S(l,1.55,.02,.21,f.ground,40);for(let g of[1.8,2.05])B(l,g,.015,.22,n.cream);[[n.deep,-.3],[15118274,-.62],[n.deep,-.94]].forEach(([g,E],w)=>S(l,2.2-w*.3,.3,E,g,40))},paws:(l,f)=>{S(l,1.9,.4,0,f.ground,14,1.9,0,.25);for(let[g,E,w]of[[-1.7,-1.05,.72],[-.6,-1.55,.7],[.6,-1.55,.7],[1.7,-1.05,.72]])S(l,w,.4,0,f.ground,10,w,g,E),S(l,w*.55,.02,.21,15118274,10,w*.55,g,E),S(l,w,.5,-.45,13211258,10,.1,g,E);S(l,1.9,1.2,-.8,13211258,14,.4,0,.25)},shield:(l,f)=>{S(l,2.25,.4,0,f.ground,8),I(20,2.15,(g,E,w,z)=>{z!==5&&(c(l,h(.34,.34,.34),9411218,g,.35,E,0).rotation.y=-w)}),S(l,2.25,.9,-.65,9411218,8,1.9),S(l,2.1,.25,-1.22,6254438,8)},vinyl:(l,f)=>{S(l,2.35,.24,.08,1317912,40);for(let g of[1.2,1.5,1.8,2.1])B(l,g,.012,.21,4018759);S(l,.8,.02,.21,n.pink,24),S(l,.5,.9,-.5,n.mid,16,.3),S(l,1.4,.25,-1.05,4938322,24,1.6)},ship:(l,f)=>{S(l,2.45,.2,-.05,6131612,24),S(l,1.7,.3,.05,f.ground,14);for(let g=0;g<7;g++)c(l,h(.24,.08,.9),9071171,-.9+g*.29,.2,2.05,0);for(let g of[-1,1.1])c(l,x(.07,.07,.9,5),7230004,g,-.1,2.4,0);S(l,2.45,1.1,-.7,4026236,24,.7)},cup:(l,f)=>{S(l,2.3,.14,.1,n.cream,32,2.2),B(l,2.25,.08,.18,n.pink),S(l,1.55,.02,.19,f.ground,32),S(l,1.3,1.2,-.6,n.cream,24,.85),S(l,1.22,.1,-.5,8826479,24,1.22);let g=c(l,new Nn(.42,.11,5,14),n.cream,2.05,-.55,0,0);g.scale.x=1.2}},K={mail:"planes",intern:"birds",lab:"bubbles",thesis:"notes",chase:"notes",profcheck:"stars",tips:"planes",face:"fireflies",emotion:"bubbles",successor:"fireflies",teraton:"stars",gym:"birds",paws:"butterflies",shield:"clouds",vinyl:"notes",ship:"birds",cup:"butterflies"},j={planes:(l,f)=>{let g=c(l,new Qe(.16,.5,3),f%2?n.pink:n.cream,0,0,0,0);g.rotation.z=-Math.PI/2,g.scale.z=.25},bubbles:(l,f)=>c(l,M(.1+f*.03,1),[10473927,15332827,15911383][f%3],0,0,0,0),notes:(l,f)=>{let g=f%2?n.pink:n.matcha;c(l,M(.1),g,0,0,0,0),c(l,h(.04,.34,.04),g,.09,.17,0,0),c(l,h(.14,.06,.04),g,.15,.33,0,0)},stars:(l,f)=>{for(let g of[0,.785])c(l,h(.3,.07,.07),f%2?14726730:n.cream,0,0,0,0).rotation.z=g;c(l,h(.07,.3,.07),f%2?14726730:n.cream,0,0,0,0)},fireflies:l=>p(l,M(.08),n.matcha,0,0,0),butterflies:(l,f)=>{for(let g of[-.09,.09])c(l,h(.15,.18,.02),f%2?n.pink:14726730,g,0,0,0).rotation.z=g*4;c(l,h(.03,.2,.04),n.deep,0,0,0,0)},birds:l=>{for(let f of[-1,1])c(l,h(.22,.02,.09),n.cream,f*.11,0,0,0).rotation.z=-f*.3},clouds:l=>{c(l,M(.26),n.cream,0,0,0,0),c(l,M(.19),n.cream,.26,-.04,0,0),c(l,M(.17),n.cream,-.24,-.05,0,0)}};function lt(l,f){let g=k[f]||k.mail,E=new Vt;l.add(E),(V[f]||V.chase)(E,g);let w=null;if(g.cart!=="none"){if(g.cart==="boat")B(E,1.6,.12,.2,8368312);else for(let L=0;L<28;L++){let Z=L/28*6.2832;c(E,h(.14,.03,.14),n.tan,Math.cos(Z)*1.6*N,.22,Math.sin(Z)*1.6,0).rotation.y=-Z}w=new Vt,E.add(w),g.cart==="boat"?(c(w,h(.5,.14,.22),n.cream,0,.3,0,0),c(w,h(.03,.4,.03),n.deep,0,.55,0,0),c(w,h(.02,.3,.22),n.pink,0,.55,0,0)):(c(w,h(.3,.14,.2),n.mid,0,.3,0,0),c(w,M(.09),n.pink,0,.43,0,0))}let z=new Vt;z.position.set(-1.5*N,.2,-1.2),E.add(z);let O=R[g.land](z),$=[[-1.9,.5,1],[1.85,-.6,.9],[-.8,-1.6,.8],[.9,-1.55,1],[-2.9,-.2,.9],[2.8,.6,1]].map(([L,Z,at])=>{let wt=new Vt;return wt.position.set(L,.2,Z),E.add(wt),{f:H[g.scatter](wt,at),ph:r()*6.28}}),W=K[f]||"clouds",ut=[0,1,2,3].map(L=>{let Z=new Vt;return E.add(Z),j[W](Z,L),{o:Z,ph:L*1.57,y:1.7+L%3*.55}});return E.userData.extra=[],E.userData.tick=L=>{E.position.y=Math.sin(L)*.08,w&&(w.position.set(Math.cos(L)*1.6*N,0,Math.sin(L)*1.6),w.rotation.y=-L),O?.(L);for(let Z of $)Z.f.rotation.z=Math.sin(2*L+Z.ph)*.07;for(let Z of ut){let at=L+Z.ph;Z.o.position.set(Math.cos(at)*2.3*N,Z.y+Math.sin(2*at)*.18,Math.sin(at)*1.6-.2),Z.o.rotation.y=-at-Math.PI/2,Z.o.scale.setScalar(W==="fireflies"?.7+.6*Math.abs(Math.sin(3*at)):1)}for(let Z of E.userData.extra)Z(L)},E.userData.tick(0),E}let J={viola:(l,f,g)=>{c(l,x(.03,.03,.8,5),n.deep,f[0],.6,f[1]),c(l,h(.5,.36,.04),n.cream,f[0],1,f[1]).rotation.x=-.3;let E=c(l,h(.14,.14,.14),n.pink,g[0],.9,g[1]);return w=>{E.position.y=.9+Math.sin(2*w)*.15,E.rotation.y=w*2}},successor:(l,f,g)=>{for(let w of[f,g])c(l,h(.36,.8,.3),n.mid,w[0],.6,w[1]),c(l,h(.3,.06,.02),n.matcha,w[0],.75,w[1]+.16);let E=c(l,h(.1,.06,.02),n.pink,f[0],.55,f[1]+.16);return w=>E.scale.setScalar(Math.sin(4*w)>0?1:.3)},teraton:(l,f,g)=>{c(l,h(.4,.7,.32),n.mid,f[0],.55,f[1]),c(l,x(.02,.02,.6,4),n.cream,g[0],.5,g[1]);let E=c(l,M(.09),n.pink,g[0],.85,g[1]);return w=>E.scale.setScalar(1+Math.sin(4*w)*.4)},gym:(l,f,g)=>{let E=new Vt;E.position.set(f[0],.3,f[1]),l.add(E),c(E,x(.04,.04,.6,5),n.deep,0,0,0).rotation.z=Math.PI/2;for(let w of[-1,1])c(E,x(.16,.16,.08,6),n.mid,w*.3,0,0).rotation.z=Math.PI/2;return c(l,h(.3,.3,.3),n.tan,g[0],.35,g[1]),w=>{E.position.y=.3+Math.abs(Math.sin(2*w))*.35}},paws:(l,f,g)=>{let E=new Vt;E.position.set(f[0],.3,f[1]),l.add(E),c(E,h(.5,.1,.1),n.cream,0,0,0);for(let w of[-1,1])c(E,M(.1),n.cream,w*.27,0,0);return c(l,x(.1,.1,.03,6),n.pink,g[0],.22,g[1]),w=>{E.position.y=.3+Math.abs(Math.sin(3*w))*.25}},shield:(l,f,g)=>{for(let w=0;w<3;w++)c(l,h(.08,.5,.08),n.tan,f[0]+w*.28-.28,.45,f[1]);c(l,h(.8,.07,.05),n.tan,f[0],.55,f[1]);let E=c(l,M(.14),n.deep,g[0],.45,g[1]);return w=>{E.rotation.y=w*2,E.position.y=.45+Math.sin(2*w)*.08}},face:(l,f,g)=>{c(l,x(.03,.03,.7,5),n.deep,f[0],.55,f[1]);let E=new Vt;return E.position.set(f[0],.95,f[1]),l.add(E),c(E,h(.3,.22,.22),n.deep,0,0,0),c(E,M(.08),n.sage,0,0,.14),c(l,h(.2,.2,.03),n.pink,g[0],.35,g[1]),c(l,h(.2,.2,.03),n.cream,g[0]+.22,.33,g[1]+.1),w=>{E.rotation.y=Math.sin(w)*.8}},vinyl:(l,f,g)=>{c(l,h(.4,.6,.3),n.deep,f[0],.5,f[1]);let E=c(l,h(.1,.1,.1),n.pink,g[0],.7,g[1]),w=c(l,h(.1,.1,.1),n.matcha,g[0]+.2,.9,g[1]);return z=>{E.position.y=.7+Math.sin(2*z)*.15,w.position.y=.9+Math.cos(2*z)*.15}},ship:(l,f,g)=>{let E=new Vt;return E.position.set(f[0],.3,f[1]),l.add(E),c(E,h(.5,.14,.24),n.tan,0,0,0),c(E,x(.02,.02,.5,4),n.deep,0,.3,0),c(E,h(.02,.3,.26),n.cream,0,.32,.02),c(l,x(.25,.25,.04,8),n.mid,f[0],.2,f[1]),w=>{E.position.y=.3+Math.sin(2*w)*.05,E.rotation.z=Math.sin(2*w)*.1}},clip:(l,f,g)=>{let E=[];for(let w=0;w<3;w++)E.push(c(l,h(.42,.03,.3),w%2?n.cream:n.mint,f[0],.24+w*.04,f[1]));return w=>{E[2].rotation.y=w,E[2].position.y=.32+Math.sin(2*w)*.04}},cup:(l,f,g)=>{for(let w of[f,g])c(l,x(.13,.1,.22,8),n.cream,w[0],.32,w[1]),c(l,x(.11,.11,.02,8),n.tan,w[0],.43,w[1]);let E=c(l,M(.07),n.mint,f[0],.6,f[1]);return w=>{let z=D(w);E.position.y=.5+z*.5,E.scale.setScalar(1-z*.7)}},lab:(l,f,g)=>{c(l,x(.12,.12,.3,8),n.mint,f[0],.36,f[1]),c(l,x(.05,.1,.4,6),n.mint,g[0],.4,g[1]);let E=c(l,M(.06),n.pink,g[0],.6,g[1]);return w=>{let z=D(w);E.position.y=.5+z*.6,E.scale.setScalar(1-z*.6)}},mail:(l,f,g)=>{c(l,h(.3,.03,.2),n.cream,f[0],.22,f[1]);let E=c(l,h(.24,.03,.16),n.pink,g[0],.6,g[1]);return w=>{E.position.y=.7+Math.sin(2*w)*.2,E.rotation.y=w,E.rotation.z=Math.sin(w)*.3}}};Object.assign(J,{thesis:J.viola,chase:J.viola,emotion:J.lab,intern:J.successor,profcheck:(l,f,g)=>{let E=[0,1,2].map(w=>c(l,M(.1),14726730,f[0]+w*.28-.28,.9,f[1],0));return c(l,x(.03,.03,.7,5),n.deep,g[0],.4,g[1],0),c(l,h(.5,.3,.04),n.cream,g[0],.8,g[1],0),w=>E.forEach((z,O)=>{z.position.y=.9+.12*Math.sin(2*w+O*1.4),z.rotation.y=w})},tips:(l,f,g)=>{for(let w=0;w<3;w++)c(l,h(.5-w*.06,.12,.36),[n.pink,n.matcha,n.cream][w],f[0],.2+w*.12,f[1],0);let E=c(l,h(.16,.16,.04),n.mint,g[0],.8,g[1],0);return w=>{E.position.y=.8+.15*Math.sin(2*w),E.rotation.z=w}}});function st(l,f){let g=new Vt;f(g);let E=new dn().setFromObject(g),w=E.getSize(new G),z=E.getCenter(new G),O=new Vt;O.add(g),g.position.set(-z.x,-E.min.y,-z.z),O.scale.setScalar(Math.min(2.8/Math.max(w.x,w.z),3/w.y)),O.position.set(0,.2,0),l.add(O)}let dt=Object.fromEntries(i.map(l=>[l.i,parseInt(l.color.slice(1),16)])),xt=(l,f)=>g=>{let E=new Vt;E.rotation.set(.02,.45,0),g.add(E);let w=n.sage,z=n.matcha,O=10729861,$=3.2,W=new Vt;E.add(W);let ut=new Vt;ut.rotation.x=-.32,W.add(ut),c(ut,h($,2.1,.06),w,0,1.05,0,.02),c(ut,h(1.1,.26,.06),O,.85,2.23,0,.02),c(W,h($,.12,.16),O,0,.04,0,0);let L=Math.min(f.length,6),Z={};f.slice(0,L).forEach((Bt,jt)=>{Z[Math.floor((jt+.5)*6/L)]=Bt});let at=[n.mint,n.pink,n.tan,n.cream,n.sage,n.mint],wt=[0,1,2,3,4,5].map(Bt=>{let jt=Bt%3,ne=1.75-jt*.38,Ce=Z[Bt],xe=new Vt;xe.position.set(-1.12+Bt*.45,.08,.1+jt*.12),xe.rotation.z=(Bt%2?1:-1)*.03,ut.add(xe);let Ni=Ce!==void 0?dt[Ce]:at[Bt];if(c(xe,h(.88,ne,.04),Ce!==void 0?n.cream:Ni,0,ne/2,0,0),c(xe,h(.4,.16,.04),Ni,(Bt*37%5-2)*.1,ne+.06,0,0),Ce!==void 0&&ht[Ce]){let on=new Xs(ht[Ce]);on.colorSpace=Oe,on.magFilter=we;let Ts=new Ae(new yi(.78,.61),new Dn({map:on,toneMapped:!1}));Ts.position.set(0,ne-.4,.03),xe.add(Ts),p(xe,h(.7,.05,.02),n.deep,0,ne-.85,.03),p(xe,h(.5,.05,.02),n.mid,-.08,ne-.98,.03)}else{for(let on=0;on<4;on++)p(xe,h(.62-on%2*.14,.05,.02),n.mid,-.05,ne-.4-on*.2,.03);c(xe,M(.09),n.pink,.25,ne-.22,.04,0)}return{card:xe,y0:xe.position.y,k:Bt,kid:Ce!==void 0}});c(ut,h(.34,.16,.1),10473927,-1,1.9,.5,0),c(ut,h(.34,.16,.1),n.pink,.55,1.9,.5,0);let _t=f.slice(0,4).map((Bt,jt,ne)=>{let Ce=Ct(Bt,null,!0);return Ce.scale.multiplyScalar(.36),Ce.position.set((jt-(ne.length-1)/2)*.85,1.9,.3),E.add(Ce),{m:Ce,x:Ce.position.x,ph:jt*1.7}}),it=new Un;it.moveTo(-$/2,0),it.lineTo(-$/2,1.15),it.lineTo(-.7,1.15),it.lineTo(-.55,1.32),it.lineTo(.2,1.32),it.lineTo(.35,1.15),it.lineTo($/2,1.15),it.lineTo($/2,0),it.closePath();let Et=new Vt;W.add(Et),c(Et,new ti(it,{depth:.06,bevelEnabled:!1}),z,0,0,0,.02);let Ot=new Vt;Ot.position.set(0,-.12,.07),Et.add(Ot),(C[l]||C.Tools)(Ot);let re=[0,1,2,3].map(Bt=>({m:c(E,M(.07),Bt%2?n.pink:n.cream,0,0,.3),ph:Bt*1.6}));g.userData.tick=Bt=>{Et.rotation.x=.72+Math.sin(2*Bt)*.03;for(let jt of _t){let ne=.5+.5*Math.sin(Bt+jt.ph);jt.m.position.set(jt.x,1.9+ne*1.2,.3),jt.m.rotation.z=Math.sin(2*Bt+jt.ph)*.12,jt.m.rotation.y=Math.sin(Bt+jt.ph)*.4}for(let jt of wt){let ne=.5+.5*Math.sin(Bt+jt.k*1.1);jt.card.position.y=jt.y0+(jt.kid?ne*.22:ne*.08),jt.card.rotation.z=(jt.k%2?1:-1)*.03+Math.sin(2*Bt+jt.k)*.015}for(let jt of re){let ne=3*Bt+jt.ph;jt.m.position.set(Math.cos(ne)*1.7,3.6+Math.sin(2*ne)*.3,.3),jt.m.scale.setScalar(.7+.5*Math.sin(ne))}}};function Ct(l,f,g,E=2.5){s=100+l*17;let w=new Vt,z=f||b[l];if(g)z(w);else{let at=lt(w,A[l]);st(w,z);let wt=J[A[l]]?.(at,[.9*N,.75],[-1*N,.65]);wt&&at.userData.extra.push(wt),w.userData.tick=at.userData.tick}let O=w.userData.tick,$=new dn;for(let at=0;at<8;at++)O?.(at*.785),w.updateMatrixWorld(!0),$.expandByObject(w);O?.(0);let W=$.getSize(new G),ut=$.getCenter(new G),L=new Vt;L.add(w),w.position.set(-ut.x,-$.min.y,-ut.z);let Z=new Vt;return Z.add(L),Z.userData.tick=w.userData.tick,Z.scale.setScalar(g?2.2/Math.max(W.y,W.x*1.05,W.z*1.05):Math.min(E/Math.max(W.x,W.z),2.4/W.y)),Z}let St=new es;St.add(new cs(15332827,2175783,1.8));let Dt=new ls(16773328,2.4);Dt.position.set(-3,6,6),St.add(Dt);let Tt=new Te(28,1,.1,50);Tt.position.set(1.4,2.5,5.2),Tt.lookAt(0,1.15,0),e.setClearColor(0,0);let nt=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function ft(l,f,g,E=g){let w=l.getImageData(f,0,g,E),z=w.data;for(let O=0;O<z.length;O+=4){let $=(O>>2)%g,W=(O>>2)/g|0,ut=nt[(W&3)*4+($&3)]/16-.5;z[O+3]=z[O+3]>100?255:0;for(let L=0;L<3;L++)z[O+L]=Math.max(0,Math.min(255,Math.round(z[O+L]/8+ut*.5)*8))}l.putImageData(w,f,0)}let At=128,Lt=16,It=128,Xt=100,ie=[],F=[],gt=[],ht=[],ot='"M PLUS Rounded 1c", Nunito, sans-serif',ct={work:"WORK",hacks:"HACKATHON",tools:"TOOLS",featured:"PROJECT",me:"ABOUT"},bt=(l,f)=>{let g=parseInt(l.slice(1),16);return`rgba(${g>>16},${g>>8&255},${g&255},${f})`},pt=(l,f,g,E,w)=>{let z=l.createLinearGradient(0,0,0,g);z.addColorStop(0,E),z.addColorStop(1,w),l.fillStyle=z,l.fillRect(0,0,f,g)},yt=(l,f,g,E,w)=>{l.fillStyle=E,l.fillRect(0,g*.82,f,g),l.fillStyle=w,l.fillRect(0,g*.93,f,g),l.fillStyle="rgba(11,18,14,.28)",l.beginPath(),l.ellipse(f/2,g*.87,f*.22,g*.045,0,0,7),l.fill()},Gt=(l,f,g,E,w,z="#fff")=>{l.fillStyle=z;for(let O=0;O<5;O++){let $=1.5+1.5*Math.abs(Math.sin(w+O*1.3)),W=(O*29+E.i*11)%(f-16)+8,ut=g*(.3+O*37%40/100);l.fillRect(W-$,ut-.5,$*2+1,1.5),l.fillRect(W-.5,ut-$,1.5,$*2+1)}},Ft=(l,f,g,E,w,z,O)=>{l.fillStyle=E,l.beginPath(),l.moveTo(0,g);for(let $=0;$<=f;$+=4)l.lineTo($,g*w+z*Math.sin($/14+O));l.lineTo(f,g),l.fill()},P=(l,f,g,E,w="#fff")=>{l.fillStyle=w,l.beginPath(),l.arc(f,g,5*E,0,7),l.arc(f+6*E,g+1,4*E,0,7),l.arc(f-6*E,g+1,4*E,0,7),l.fill()},v={sun:(l,f,g,E,w,z)=>{let O=f*.5,$=g*.66;pt(l,f,g,bt(E.color,1),"#f4f1dc"),l.fillStyle="rgba(255,255,255,.35)";for(let W=0;W<14;W+=2){let ut=z/7+W*Math.PI/7,L=ut+Math.PI/14;l.beginPath(),l.moveTo(O,$),l.lineTo(O+Math.cos(ut)*f,$+Math.sin(ut)*f),l.lineTo(O+Math.cos(L)*f,$+Math.sin(L)*f),l.fill()}Ft(l,f,g,"#6f9a5c",.78,3,E.i),yt(l,f,g,"#6f9a5c","#355241"),Gt(l,f,g,E,z)},city:(l,f,g,E,w,z)=>{let O=E.model==="successor";pt(l,f,g,O?"#213327":"#cfe1a8",O?"#e6afc2":"#f4f1dc"),l.fillStyle=O?"#f4f1dc":"#fff",l.beginPath(),l.arc(f*.78,g*.3,9,0,7),l.fill(),O||P(l,(w/Lt*(f+40)+20)%(f+40)-20,g*.22,1.2);for(let $=0;$<9;$++){let W=14+$*7%9,ut=$*15-4,L=g*(.3+$*37%30/100);l.fillStyle=O?"#142018":"#7da38a",l.fillRect(ut,g*.85-L,W,L),l.fillStyle=O?"#e8e7d3":"#e9f5db";for(let Z=g*.85-L+4;Z<g*.8;Z+=7)for(let at=ut+3;at<ut+W-3;at+=5)(at*7+Z*3)%3&&!(O&&(at+Z)%5===0&&Math.sin(z+at)>.4)&&l.fillRect(at,Z,2,3)}yt(l,f,g,O?"#213327":"#5d8a63","#142018")},crt:(l,f,g,E,w,z)=>{pt(l,f,g,"#0b120e","#213327"),l.fillStyle="#cfe1a8",l.beginPath(),l.arc(f/2,g*.55,22,Math.PI,0),l.fill(),l.fillStyle="#0b120e";for(let O=g*.36;O<g*.55;O+=4)l.fillRect(f/2-24,O+w/Lt*4,48,1.6+(O-g*.36)/14);l.fillStyle="#142018",l.fillRect(0,g*.55,f,g),l.strokeStyle="rgba(207,225,168,.7)",l.lineWidth=1;for(let O=-6;O<=6;O++)l.beginPath(),l.moveTo(f/2,g*.55),l.lineTo(f/2+O*f*.22,g),l.stroke();for(let O=0;O<6;O++){let $=(O+w/Lt)%6/6,W=g*.55+$*$*g*.45;l.beginPath(),l.moveTo(0,W),l.lineTo(f,W),l.stroke()}l.fillStyle="rgba(11,18,14,.25)";for(let O=0;O<g;O+=3)l.fillRect(0,O,f,1)},night:(l,f,g,E,w,z)=>{pt(l,f,g,"#142018","#355241"),l.fillStyle="#f4f1dc",l.beginPath(),l.arc(f*.74,g*.3,13,0,7),l.fill(),l.fillStyle="#d9d6b8",l.beginPath(),l.arc(f*.7,g*.27,3,0,7),l.arc(f*.78,g*.36,2,0,7),l.fill(),Gt(l,f,g,E,z,"#e9f5db"),Ft(l,f,g,"#213327",.74,4,E.i),Ft(l,f,g,"#142018",.84,3,E.i+2),yt(l,f,g,"#142018","#0b120e")},mood:(l,f,g,E,w,z)=>{let O=["#e6afc2","#cfe1a8","#9fd1c7","#e0b64a"],$=f/2,W=g*.6;for(let ut=0;ut<8;ut++){let L=ut*Math.PI/4+w/Lt*Math.PI/2,Z=L+Math.PI/4;l.fillStyle=O[ut%4],l.beginPath(),l.moveTo($,W),l.lineTo($+Math.cos(L)*f,W+Math.sin(L)*f),l.lineTo($+Math.cos(Z)*f,W+Math.sin(Z)*f),l.fill()}l.fillStyle="rgba(255,255,255,.25)",l.beginPath(),l.arc($,W,30+3*Math.sin(z),0,7),l.fill(),yt(l,f,g,"#a8c97f","#355241"),Gt(l,f,g,E,z)},track:(l,f,g,E,w,z)=>{pt(l,f,g,"#e9f5db","#cfe1a8"),l.fillStyle="rgba(255,255,255,.85)";for(let O of[.15,.4,.65,.88])l.beginPath(),l.arc(f*O,g*.13,4+Math.sin(z+O*9)*.8,0,7),l.fill();Ft(l,f,g,"#6f9a5c",.5,2,1),l.fillStyle="#e6afc2",l.beginPath(),l.moveTo(f*.42,g*.52),l.lineTo(f*.58,g*.52),l.lineTo(f*1.1,g),l.lineTo(-f*.1,g),l.fill(),l.strokeStyle="#fff",l.lineWidth=1.2;for(let O=-2;O<=2;O++)l.beginPath(),l.moveTo(f/2+O*f*.035,g*.52),l.lineTo(f/2+O*f*.3,g),l.stroke();yt(l,f,g,"rgba(0,0,0,0)","rgba(0,0,0,0)")},meadow:(l,f,g,E,w,z)=>{pt(l,f,g,"#f2c9d7","#fdf3e0");for(let O=0;O<3;O++)P(l,(O*50+w/Lt*(f+60))%(f+60)-30,g*(.18+O*.09),1.1);Ft(l,f,g,"#b8d48a",.66,4,1),Ft(l,f,g,"#8fb872",.78,3,3);for(let O=0;O<16;O++)l.fillStyle=O%2?"#fff":"#e6afc2",l.fillRect(O*37%f,g*(.84+O*13%10/100),2,2);yt(l,f,g,"#6f9a5c","#355241"),Gt(l,f,g,E,z)},sky:(l,f,g,E,w,z)=>{pt(l,f,g,"#cfe1a8","#fdf3e0");for(let O=0;O<3;O++)P(l,(O*55+w/Lt*(f+70))%(f+70)-35,g*(.2+O*.15),1.6);for(let O=0;O<3;O++){let $=18+O*42,W=g*(.3+O*.08)+3*Math.sin(z+O*2);l.fillStyle="#fff",l.fillRect($,W,14,9),l.fillStyle="#e6afc2",l.beginPath(),l.moveTo($,W),l.lineTo($+7,W+5),l.lineTo($+14,W),l.fill()}Ft(l,f,g,"#8fb872",.8,3,2),yt(l,f,g,"#6f9a5c","#355241")},tiles:(l,f,g,E,w,z)=>{l.fillStyle="#213327",l.fillRect(0,0,f,g);let O=w/Lt*16;for(let W=-1;W<9;W++)for(let ut=-1;ut<10;ut++){l.fillStyle=W+ut&1?"#355241":"#2c4636";let L=ut*16+O+(W&1)*8-8,Z=W*12;l.beginPath(),l.moveTo(L,Z),l.lineTo(L+8,Z+6),l.lineTo(L,Z+12),l.lineTo(L-8,Z+6),l.fill()}let $=l.createRadialGradient(f/2,g*.5,5,f/2,g*.5,f*.6);$.addColorStop(0,"rgba(233,245,219,.35)"),$.addColorStop(1,"rgba(233,245,219,0)"),l.fillStyle=$,l.fillRect(0,0,f,g),yt(l,f,g,"#142018","#0b120e")},stage:(l,f,g,E,w,z)=>{pt(l,f,g,"#0b120e","#355241");for(let O=0;O<3;O++){let $=f*(.2+O*.3),W=$+Math.sin(z+O*2.1)*34;l.fillStyle="rgba(233,245,219,.17)",l.beginPath(),l.moveTo($-2,0),l.lineTo($+2,0),l.lineTo(W+16,g*.85),l.lineTo(W-16,g*.85),l.fill(),l.fillStyle="#e6afc2",l.fillRect($-3,0,6,3)}l.fillStyle="#e8e7d3";for(let O=0;O<6;O++)l.fillRect((O*23+9)%f,g*(.5+O%3*.06),2,2);yt(l,f,g,"#213327","#0b120e")},sea:(l,f,g,E,w,z)=>{pt(l,f,g,"#f2c9d7","#f4f1dc"),l.fillStyle="#fff3c4",l.beginPath(),l.arc(f*.7,g*.42,11,0,7),l.fill(),["#7fb0b8","#5d8f9c","#3d6f7c"].forEach((O,$)=>{l.fillStyle=O,l.beginPath(),l.moveTo(0,g);for(let W=0;W<=f;W+=4)l.lineTo(W,g*(.62+$*.1)+3*Math.sin(W/10-z+$));l.lineTo(f,g),l.fill()})},bamboo:(l,f,g,E,w,z)=>{pt(l,f,g,"#f4f1dc","#cfe1a8"),l.fillStyle="rgba(255,255,255,.7)",l.beginPath(),l.arc(f/2,g*.55,24,0,7),l.fill();for(let O=0;O<9;O++){let $=O*16+4+O%2*3;l.fillStyle=O%2?"#7da66a":"#9cc47a",l.fillRect($,0,5,g),l.fillStyle="#4b7a4f";for(let W=6+O*11%18;W<g;W+=22)l.fillRect($-1,W,7,2)}l.fillStyle="rgba(255,255,255,.35)",l.fillRect(0,g*.5+3*Math.sin(z),f,10),yt(l,f,g,"#6f9a5c","#355241")},shelves:(l,f,g,E,w,z)=>{let O=E.model==="tips";l.fillStyle=O?"#213327":"#355241",l.fillRect(0,0,f,g);let $=O?["#cfe1a8","#9fd1c7","#e9f5db","#b5c99a"]:["#e6afc2","#cfe1a8","#d9c9a0","#e0b64a"];for(let ut=0;ut<3;ut++){let L=g*(.3+ut*.24);l.fillStyle="#8a6a43",l.fillRect(0,L,f,3);for(let Z=2,at=0;Z<f;at++){let wt=5+(at*7+ut*3)%4,_t=12+(at*5+ut*7)%9;l.fillStyle=$[(at+ut)%4],l.fillRect(Z,L-_t,wt,_t),Z+=wt+1}}let W=l.createRadialGradient(f*.85,g*.1,2,f*.85,g*.1,50);W.addColorStop(0,`rgba(255,240,200,${.45+.08*Math.sin(z)})`),W.addColorStop(1,"rgba(255,240,200,0)"),l.fillStyle=W,l.fillRect(0,0,f,g),yt(l,f,g,"#213327","#142018")},lab:(l,f,g,E,w,z)=>{pt(l,f,g,"#142018","#213327"),l.strokeStyle="#355241",l.lineWidth=1;for(let O=0;O<f;O+=16)l.beginPath(),l.moveTo(O,0),l.lineTo(O,g),l.stroke();for(let O=0;O<g;O+=16)l.beginPath(),l.moveTo(0,O),l.lineTo(f,O),l.stroke();[["#cfe1a8",.3,0],["#e6afc2",.45,2]].forEach(([O,$,W])=>{l.strokeStyle=O,l.lineWidth=1.6,l.beginPath();for(let ut=0;ut<=f;ut+=2){let L=Math.sin(ut/7-z+W)*6*Math.sin(ut/31+W);ut?l.lineTo(ut,g*$+L):l.moveTo(ut,g*$+L)}l.stroke()}),l.strokeStyle="rgba(233,245,219,.3)";for(let O=1;O<4;O++)l.beginPath(),l.arc(f*.85,g*.75,O*9+2*Math.sin(z),0,7),l.stroke();yt(l,f,g,"#213327","#0b120e")}};Object.assign(v,{successor:v.city,intern:v.city,teraton:v.crt,face:v.night,emotion:v.mood,gym:v.track,paws:v.meadow,mail:v.sky,shield:v.tiles,vinyl:v.stage,chase:v.stage,ship:v.sea,cup:v.bamboo,profcheck:v.shelves,tips:v.shelves,clip:v.shelves,lab:v.lab});let Y=(l,f,g,E,w)=>{l.save(),l.beginPath(),l.rect(0,0,f,g),l.clip(),(v[E.model]||v.sun)(l,f,g,E,w,w/Lt*Math.PI*2),l.restore()};function et(l,f,g,E){let w=E.title.toLowerCase()===E.short.toLowerCase(),z=(w?E.cat==="me"?E.short.toUpperCase():ct[E.cat]||"CB":E.title).split(" "),O=[];for(let W=10;W<=18;W+=2){O.length=0;for(let ut of z){let L=O[O.length-1];L&&(L+" "+ut).length<=W?O[O.length-1]=L+" "+ut:O.push(ut)}if(O.length<=2)break}let $=19;for(l.font=`900 ${$}px ${ot}`;$>9&&Math.max(...O.map(W=>l.measureText(W).width))>f*.86;)l.font=`900 ${--$}px ${ot}`;l.save(),l.translate(f/2,g*(.1+O.length*.075)),l.rotate(-.05),l.textAlign="center",l.textBaseline="middle",l.lineJoin="round",O.forEach((W,ut)=>{let L=(ut-(O.length-1)/2)*$*1;l.lineWidth=$*.3,l.strokeStyle="#0b120e",l.strokeText(W,1,L+2),l.strokeText(W,0,L);let Z=l.createLinearGradient(0,L-$/2,0,L+$/2);Z.addColorStop(0,"#fff"),Z.addColorStop(1,E.color),l.fillStyle=Z,l.fillText(W,0,L)}),l.restore()}for(let l of i){let f=Ct(l.i,null,!0);f.scale.multiplyScalar(.9),St.add(f),e.setSize(It,Xt,!1),Tt.aspect=It/Xt,Tt.updateProjectionMatrix(),Tt.position.set(1,1.6,4.8),Tt.lookAt(0,1.05,0);let g=document.createElement("canvas");g.width=It*Lt,g.height=Xt;let E=g.getContext("2d",{willReadFrequently:!0});for(let O=0;O<Lt;O++){let $=O/Lt*Math.PI*2;f.rotation.y=-.5+Math.sin($)*.45,f.position.y=Math.sin(2*$)*.04,E.save(),E.translate(O*It,0),Y(E,It,Xt,l,O),E.restore();let W=document.createElement("canvas");W.width=It,W.height=Xt;let ut=W.getContext("2d",{willReadFrequently:!0});e.render(St,Tt),ut.drawImage(e.domElement,0,0),ft(ut,0,It,Xt),E.drawImage(W,O*It,0),E.save(),E.translate(O*It,0),et(E,It,Xt,l),E.restore()}gt.push(g.toDataURL("image/png")),St.remove(f);let w=document.createElement("canvas");w.width=It,w.height=Xt,w.getContext("2d").drawImage(g,0,0);let z=w.toDataURL("image/png");F.push(z),ie.push(z),ht[l.i]=w}Tt.aspect=1,Tt.updateProjectionMatrix(),Tt.position.set(1.4,2.5,5.2),Tt.lookAt(0,1.15,0);let mt={};for(let l of t){let f=Ct(0,xt(l.title,l.kids.map(w=>w.i)),!0);St.add(f),e.setSize(At,At,!1);let g=document.createElement("canvas");g.width=At*Lt,g.height=At;let E=g.getContext("2d",{willReadFrequently:!0});for(let w=0;w<Lt;w++)f.userData.tick?.(w/Lt*Math.PI*2),e.render(St,Tt),E.drawImage(e.domElement,w*At,0),ft(E,w*At,At,At);mt[l.title]=g.toDataURL("image/png"),St.remove(f)}e.dispose();function rt(l){let f;try{f=new mr({canvas:l,antialias:!1,alpha:!0})}catch{return null}let g=new es;g.add(new cs(15332827,2175783,1.8));let E=new ls(16773328,2.4);E.position.set(-3,6,6),g.add(E);let w=new Te(28,1,.1,50);w.position.set(1.4,2.5,5.2),w.lookAt(0,1.15,0);let z=matchMedia("(prefers-reduced-motion: reduce)").matches,O=null,$=0,W=0,ut=0,L=0,Z=[];function at(){let it=l.clientWidth||300,Et=l.clientHeight||300;f.setSize(Math.max(1,Math.round(it/2)),Math.max(1,Math.round(Et/2)),!1),w.aspect=it/Et,w.updateProjectionMatrix()}function wt(it){if(!O)return;let Et=(it-$)/1e3;for(let Ot of Z)Ot(z?.7:Et*1.05);O.rotation.y=-.25+(z?0:Math.sin(Et*.6)*.22)+W*.3,O.rotation.x=ut*.12,O.position.y=z?0:Math.sin(Et*2.2)*.05,O.scale.setScalar(z?1:1-Math.exp(-Et*7)*Math.cos(Et*13)),f.render(g,w)}function _t(it){L=document.hidden?0:requestAnimationFrame(_t),wt(it)}return document.addEventListener("visibilitychange",()=>{!document.hidden&&!z&&!L&&(L=requestAnimationFrame(_t))}),{size:at,show(it,Et){O&&g.remove(O),O=new Vt,Z=[];let Ot=Et?Ct(0,xt(Et,it),!0):Ct(it[0],null,!1,2.35*w.aspect);O.add(Ot),Ot.userData.tick&&Z.push(Ot.userData.tick),O.position.x=.1,g.add(O),$=performance.now(),at(),z?wt($):L||(L=requestAnimationFrame(_t))},point(it,Et){W=it,ut=Et}}}return{icon:ie,art:F,strip:gt,fstrip:mt,makeStage:rt}}var Ue=[["Languages","#d98fa9"],["Backend & Cloud","#7fa65a"],["ML & Vision","#b89a55"],["Apps & Web","#5f8f8a"],["Research & Sensing","#9a7bb0"]],mg=["CED Intern","Optometry RA","Thesis"],Ri="Optometry RA",Ci="Thesis",Xe="CED Intern",_o="ProfCheck",gr="Memento",ys="Teraton",Qc="Successor",kn="PocketPaws",vs="Emotion",xo="Sifter",gg=[{Systems:[["Python",[Ri,Ci,gr,vs,xo,kn]],["C#",[Xe]],["Java",["Battleship"]]],"Web & data":[["JavaScript",[_o,Qc,ys]],["TypeScript",[Xe,kn]],["SQL",[Xe,gr]]]},{Messaging:[["SNS/SQS FIFO",[Xe]],["S3 claim check",[Xe]],["Load benchmarking",[Xe]]],Services:[[".NET",[Xe]],["FastAPI",[xo,kn]],["REST APIs",[Xe,kn]],["API gateway",[kn]],["OAuth PKCE",[xo]]],"Data stores":[["SQL Server",[Xe]],["SQLite",[gr]],["Supabase",[ys]],["Row-level security",[ys]]],Cloud:[["AWS",[Xe,kn]],["S3",[Xe,kn]],["CloudWatch",[Xe]],["Docker",[Xe]],["Vercel",["Gym&I"]]]},{Vision:[["OpenCV",[gr,Ci,vs]],["YOLO",[gr,Ci]],["Pose tracking",[Ci]],["Face detection",[vs]]],Models:[["TensorFlow",[vs]],["MobileNetV2",[vs]],["Custom CNN",[vs]],["scikit-learn",[xo]]],Evaluation:[["Leave-one-duo-out",[Ci]],["Ablations",[Ci]]]},{Frontend:[["React",[Xe,kn]],["Next.js",["SeKeyity"]]],Extensions:[["Chrome extension APIs",[_o]],["MutationObserver",[_o]],["Request dedup",[_o]]],"3D & games":[["three.js",[Qc,ys]],["CSS3DRenderer",[ys]],["Marching cubes",[ys]],["Web Audio",[Qc]]],Native:[["SwiftUI",["Gym&I",kn]],["JavaFX",["Battleship"]]]},{"Motion capture":[["OptiTrack",[Ri]],["Motive",[Ri]],["eSync + PoE setup",[Ri]]],Signals:[["EEG",[Ci]],["Lab Streaming Layer",[Ri]],["NatNet",[Ri]]],Devices:[["Pupil Labs Neon",[Ri]],["Raspberry Pi",["Gym&I"]]]}],_g=gg.flatMap((i,t)=>Object.entries(i).flatMap(([e,n])=>[[e,t,null,[...new Set(n.flatMap(s=>s[1]))]],...n.map(([s,r])=>[s,t,e,r])])),Ne=_g.map(([i,t,e,n])=>({name:i,cat:t,parent:e,projects:n,tier:n.some(s=>mg.includes(s))?"work":"project"})),zn=Object.fromEntries(Ne.map(i=>[i.name,i]));Ne.forEach(i=>{i.kids=Ne.filter(t=>t.parent===i.name)});var xg="http://www.w3.org/2000/svg",Ee=(i,t={},e,n)=>{let s=document.createElementNS(xg,i);for(let r in t)s.setAttribute(r,t[r]);return n!=null&&(s.textContent=n),e&&e.append(s),s},oe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},yg={work:"Used on the job or in research",project:"Used in a project"},yo={"Optometry RA":"Undergraduate Research Assistant, UH College of Optometry",Thesis:"Student researcher, UH Honors thesis","CED Intern":"SDE Intern, Consolidated Electrical Distributors"};function mu(i){let t="wheel",e=null,n="all",s=oe("div","sk live"),r=oe("div","sk-bar"),a=oe("div","sk-views");[["wheel","Wheel"],["tree","Tree"]].forEach(([I,U])=>{let B=oe("button","sk-chip",U);B.type="button",B.dataset.view=I,a.append(B)});let o=oe("div","sk-views");[["all","All"],["work","Job & research"],["project","Projects"]].forEach(([I,U])=>{let B=oe("button","sk-chip",U);B.type="button",B.dataset.tier=I,o.append(B)}),r.append(a,o);let d=oe("div","sk-cats");Ue.forEach(([I,U],B)=>{let V=oe("button","sk-chip sk-cat",I);V.type="button",V.dataset.t="cat",V.dataset.k=String(B),V.style.setProperty("--c",U),d.append(V)});let u=oe("div","sk-stage"),m=oe("div","sk-detail");m.setAttribute("aria-live","polite"),s.append(r,d,u,m);let c=()=>{if(!e)return null;let I=new Set,U=V=>{for(;V;)I.add(V.name),V=zn[V.parent]},B=V=>V.kids.forEach(K=>{I.add(K.name),B(K)});return e.t==="skill"?(U(zn[e.k]),B(zn[e.k])):e.t==="project"?Ne.filter(V=>V.projects.includes(e.k)).forEach(U):Ne.filter(V=>V.cat===+e.k).forEach(V=>I.add(V.name)),I},p=()=>{let I=c(),U=B=>(!I||I.has(B.name))&&(n==="all"||B.tier===n);u.querySelectorAll("[data-k]").forEach(B=>{let V=zn[B.dataset.k];B.classList.toggle("dim",!U(V)),B.classList.toggle("sel",!!e&&e.t==="skill"&&e.k===V.name)}),u.querySelectorAll("[data-e]").forEach(B=>B.classList.toggle("dim",!U(zn[B.dataset.e])||zn[B.dataset.e].parent&&!U(zn[zn[B.dataset.e].parent]))),s.querySelectorAll("[data-view]").forEach(B=>B.setAttribute("aria-pressed",String(B.dataset.view===t))),s.querySelectorAll("[data-tier]").forEach(B=>B.setAttribute("aria-pressed",String(B.dataset.tier===n))),s.querySelectorAll(".sk-cat").forEach(B=>B.setAttribute("aria-pressed",String(!!e&&e.t==="cat"&&e.k===B.dataset.k))),y()},h=I=>{let U=i[I]||{title:I,color:"#cfe1a8"},B=oe("button","sk-pj",U.title);return B.type="button",B.dataset.t="project",B.dataset.k=I,B.style.setProperty("--c",U.color),B},x=I=>{let U=oe("button","sk-pj",I.name);return U.type="button",U.dataset.t="skill",U.dataset.k=I.name,U.style.setProperty("--c",Ue[I.cat][1]),U},M=(I,U)=>{if(!U.length)return;let B=oe("p","sk-row");B.append(oe("span","sk-lab",I),...U),m.append(B)},y=()=>{if(m.replaceChildren(),!e){m.append(oe("p","sk-hint","Select a skill to see where I used it, or a project to see what it used. Dark ring: used on the job or in research."));return}let I=oe("p","sk-head");if(e.t==="skill"){let B=zn[e.k];I.append(oe("b","",B.name),` \xB7 ${Ue[B.cat][0]} \xB7 ${yg[B.tier]}`),m.append(I),B.parent&&m.append(oe("p","sk-note",`Part of ${B.parent}`)),M("Branches into",B.kids.map(x)),M("Roles",B.projects.filter(V=>yo[V]).map(V=>{let K=h(V);return K.textContent=yo[V],K})),M("Projects",B.projects.filter(V=>!yo[V]).map(h))}else if(e.t==="project"){let B=i[e.k]||{title:e.k};I.append(oe("b","",yo[e.k]||B.title)," \xB7 skills used"),m.append(I),M("Skills",Ne.filter(V=>V.projects.includes(e.k)).map(x))}else I.append(oe("b","",Ue[+e.k][0]),` \xB7 ${Ne.filter(B=>B.cat===+e.k).length} skills`),m.append(I);let U=oe("button","sk-chip","Clear");U.type="button",U.dataset.t="clear",m.append(U)},_=I=>6+2.4*Math.min(I.projects.length,4),C=(I,U,B,V,K)=>{let j=Ee("g",{class:"sknode","data-k":U.name,"data-t":"skill",tabindex:0,role:"button","aria-label":`${U.name}, ${Ue[U.cat][0]}, used in ${U.projects.length} project${U.projects.length>1?"s":""}`},I);return Ee("circle",{cx:B,cy:V,r:_(U),fill:Ue[U.cat][1],class:U.tier==="work"?"work":""},j),K(j),j},A=[-60,-60,1120,1120],b=()=>{let I=Ee("svg",{viewBox:A.join(" "),role:"group","aria-label":"Skill wheel",class:"wheel"}),U=500,B=500,V={},K=Ne.filter(st=>st.parent),j=360/(K.length+Ue.length),lt=.5,J=(st,dt)=>{let xt=dt*Math.PI/180;return[U+st*Math.cos(xt),B+st*Math.sin(xt),xt]};return Ue.forEach(([st,dt],xt)=>{let Ct=lt;Ne.filter(Tt=>Tt.cat===xt&&!Tt.parent).forEach(Tt=>{let nt=lt;Tt.kids.forEach((ft,At)=>{V[ft.name]=J(345,-90+lt++*j)}),V[Tt.name]=J(165,-90+(nt+lt-1)/2*j)});let Dt=-90+(Ct+lt-1)/2*j;V["cat"+xt]=[...J(100,Dt),dt,st.split(" & ")[0]],lt++}),Ue.forEach((st,dt)=>{let[xt,Ct]=V["cat"+dt];Ee("line",{x1:U,y1:B,x2:xt,y2:Ct,stroke:st[1],"stroke-width":3,"stroke-opacity":.5},I)}),Ne.forEach(st=>{let[dt,xt]=V[st.name],[Ct,St]=st.parent?V[st.parent]:V["cat"+st.cat];Ee("line",{x1:Ct,y1:St,x2:dt,y2:xt,stroke:Ue[st.cat][1],"stroke-width":2,"stroke-opacity":.5,"data-e":st.name},I)}),Ue.forEach((st,dt)=>{let[xt,Ct,,St]=V["cat"+dt];Ee("circle",{cx:xt,cy:Ct,r:16,fill:St,class:"hub"},I)}),Ne.forEach(st=>{let[dt,xt,Ct]=V[st.name],St=Ct*180/Math.PI,Dt=Math.cos(Ct)<0,Tt=_(st)+5;C(I,st,dt,xt,nt=>Ee("text",{transform:`translate(${dt} ${xt}) rotate(${Dt?St+180:St})`,x:Dt?-Tt:Tt,y:4,"text-anchor":Dt?"end":"start",class:st.parent?"leaf":"area"},nt,st.name))}),Ee("circle",{cx:U,cy:B,r:48,class:"core"},I),Ee("text",{x:U,y:B+6,"text-anchor":"middle",class:"core-t"},I,"Chase"),N(I)},N=I=>{let U=[...A],B=null,V=!1,K=()=>I.setAttribute("viewBox",U.join(" ")),j=st=>{let dt=Math.min(A[2],Math.max(300,U[2]*st));U=dt===A[2]?[...A]:[U[0]+(U[2]-dt)/2,U[1]+(U[3]-dt)/2,dt,dt],K(),I.classList.toggle("zoomed",dt<A[2])};I.addEventListener("wheel",st=>{!st.ctrlKey&&!st.metaKey||(st.preventDefault(),j(st.deltaY>0?1.15:.87))},{passive:!1}),I.addEventListener("pointerdown",st=>{B=[st.clientX,st.clientY],V=!1}),I.addEventListener("pointermove",st=>{if(!B||U[2]===A[2])return;let dt=st.clientX-B[0],xt=st.clientY-B[1];if(!V&&Math.hypot(dt,xt)<5)return;V=!0;let Ct=U[2]/I.getBoundingClientRect().width;U[0]-=dt*Ct,U[1]-=xt*Ct,B=[st.clientX,st.clientY],K()}),addEventListener("pointerup",()=>{B=null}),I.addEventListener("click",st=>{V&&st.stopPropagation()}),I.frame=st=>{if(!st)U=[...A];else{let dt=st.map(Tt=>Tt[0]),xt=st.map(Tt=>Tt[1]),Ct=(Math.min(...dt)+Math.max(...dt))/2,St=(Math.min(...xt)+Math.max(...xt))/2,Dt=Math.min(A[2],Math.max(420,Math.max(Math.max(...dt)-Math.min(...dt),Math.max(...xt)-Math.min(...xt))+260));U=Dt===A[2]?[...A]:[Ct-Dt/2,St-Dt/2,Dt,Dt]}K(),I.classList.toggle("zoomed",U[2]<A[2])};let lt=oe("div","sk-zoom"),J=oe("div","sk-zbar");return[["+","Zoom in",.7],["\u2212","Zoom out",1.43]].forEach(([st,dt,xt])=>{let Ct=oe("button","sk-chip",st);Ct.type="button",Ct.ariaLabel=dt,Ct.addEventListener("click",()=>j(xt)),J.append(Ct)}),lt.append(I,J),lt},D=()=>{let U=[48,190,360,520],B=0,V={},K={},j=(St,Dt)=>{K[St.name]=Dt,St.kids.length?(St.kids.forEach(Tt=>j(Tt,Dt+1)),V[St.name]=(V[St.kids[0].name]+V[St.kids[St.kids.length-1].name])/2):V[St.name]=B++*27},lt={};Ue.forEach((St,Dt)=>{Ne.filter(nt=>nt.cat===Dt&&!nt.parent).forEach(nt=>j(nt,2));let Tt=Ne.filter(nt=>nt.cat===Dt&&!nt.parent);lt[Dt]=(V[Tt[0].name]+V[Tt[Tt.length-1].name])/2,B+=.6});let J=B*27+20,st=Ee("svg",{viewBox:`0 0 700 ${J+20}`,role:"group","aria-label":"Skill tree"}),dt=Ee("g",{transform:"translate(0 20)"},st),xt=(St,Dt,Tt,nt,ft,At)=>Ee("path",{d:`M${St} ${Dt}C${(St+Tt)/2} ${Dt} ${(St+Tt)/2} ${nt} ${Tt} ${nt}`,fill:"none",stroke:ft,"stroke-width":2,"stroke-opacity":.6,...At?{"data-e":At}:{}},dt),Ct=(lt[0]+lt[4])/2;return Ue.forEach(([,St],Dt)=>{xt(U[0],Ct,U[1],lt[Dt],St)}),Ne.forEach(St=>{let Dt=K[St.name],Tt=Ue[St.cat][1];Dt===2?xt(U[1],lt[St.cat],U[2],V[St.name],Tt,St.name):xt(U[Dt-1],V[St.parent],U[Dt],V[St.name],Tt,St.name)}),Ue.forEach(([St,Dt],Tt)=>{Ee("circle",{cx:U[1],cy:lt[Tt],r:10,fill:Dt,class:"hub"},dt);let nt=Ee("g",{"data-cat":Tt,class:"catlab"},dt);Ee("text",{x:U[1]-16,y:lt[Tt]+5,"text-anchor":"end"},nt,St.split(" & ")[0].replace("Research","Research"))}),Ee("circle",{cx:U[0],cy:Ct,r:24,class:"core"},dt),Ee("text",{x:U[0],y:Ct+5,"text-anchor":"middle",class:"core-t"},dt,"Chase"),Ne.forEach(St=>{let Dt=K[St.name];C(dt,St,U[Dt],V[St.name],Tt=>Ee("text",{x:U[Dt]+_(St)+7,y:V[St.name]+5},Tt,St.name))}),st},k=()=>{u.replaceChildren(t==="wheel"?b():D()),p(),e&&H()},H=()=>{let I=u.querySelector("svg.wheel");if(!I)return;let U=c();I.frame(U&&[...I.querySelectorAll(".sknode")].filter(B=>U.has(B.dataset.k)).map(B=>[+B.firstChild.getAttribute("cx"),+B.firstChild.getAttribute("cy")]))},R=(I,U)=>{e=e&&e.t===I&&e.k===U?null:{t:I,k:U},p(),H(),e&&m.scrollIntoView({block:"nearest",behavior:"smooth"})};s.addEventListener("click",I=>{let U=I.target.closest("[data-view],[data-tier],[data-t]");!U||!s.contains(U)||(U.dataset.view?(t=U.dataset.view,k()):U.dataset.tier?(n=U.dataset.tier,p()):U.dataset.t==="clear"?(e=null,p(),H()):R(U.dataset.t,U.dataset.k))}),s.addEventListener("keydown",I=>{(I.key==="Enter"||I.key===" ")&&I.target.closest?.(".sknode")&&(I.preventDefault(),I.stopPropagation(),I.target.closest(".sknode").dispatchEvent(new Event("click",{bubbles:!0})))}),k();let S=oe("div","sk-list");return Ue.forEach(([I],U)=>{let B=oe("p","chips");B.append(oe("b","sk-lab",I)),Ne.filter(V=>V.cat===U).forEach(V=>B.append(oe("span","",V.name))),S.append(B)}),{graph:s,list:S}}var Kt=(i,t=document)=>t.querySelector(i),vg=document.getElementById("reach"),Jt=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Mg=[...document.querySelectorAll("#s-works .proj"),Kt("#s-about"),Kt("#s-contact")],Hn=Mg.map((i,t)=>({i:t,el:i,model:i.dataset.model,title:i.dataset.name||i.querySelector("h3").textContent,short:i.dataset.short,color:i.dataset.color||"#cfe1a8",cat:i.dataset.cat||"me",meta:i.dataset.meta||i.querySelector(".meta")?.textContent||"",blurb:i.dataset.blurb||"",link:i.dataset.link||i.querySelector(".links a.btn")?.href||""})),bo=i=>Hn.find(t=>t.el.id===i),Sg=100,bg={Experience:'<path d="M3 8h18v12H3zM9 8V5h6v3M3 13h18"/>',Hackathons:'<path d="M13 2 5 14h6l-1 8 9-13h-6z"/>',Tools:'<path d="M14.5 3.5a5 5 0 0 0-4.7 6.6L3 17l4 4 6.9-6.8a5 5 0 0 0 6.6-4.7l-3.4 3.4-3-1-1-3z"/>'},Eg='<svg class="fshape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q0 0 8 0H36Q41 0 43 5L46 13H92Q100 13 100 21V92Q100 100 92 100H8Q0 100 0 92Z" fill="#8fb07a" stroke="#6f8f66" stroke-width="1.4"/><rect x="0" y="21" width="100" height="79" rx="8" fill="#cfe1a8" stroke="#6f8f66" stroke-width="1.4"/><rect x="10" y="28" width="30" height="5" rx="2.5" fill="#6f8f66" fill-opacity=".55"/></svg>',tl=(i,t,e,n="projects")=>({folder:!0,icon:bg[i],i:Sg++,title:i,short:i,color:e,kids:t,meta:`${t.length} ${n}`,blurb:t.map(s=>s.short).join(" \xB7 ")}),bs=[bo("s-about"),tl("Experience",Hn.filter(i=>i.cat==="work"),"#E6AFC2","roles"),...Hn.filter(i=>i.cat==="featured"),tl("Hackathons",Hn.filter(i=>i.cat==="hacks"),"#E6AFC2"),tl("Tools",Hn.filter(i=>i.cat==="tools"),"#CFE1A8"),bo("s-contact")],ri=null,Ms=null,He=!1;try{He=localStorage.getItem("mute")==="1"}catch{}function cl(){return ri||(ri=new(window.AudioContext||window.webkitAudioContext),Ms=ri.createGain(),Ms.gain.value=He?0:1,Ms.connect(ri.destination)),ri.state==="suspended"&&ri.resume(),ri}function Pi(i,t,e,n,s,r="triangle"){let a=cl(),o=a.createOscillator(),d=a.createGain(),u=a.currentTime+e;o.type=r,o.frequency.setValueAtTime(i,u),o.frequency.exponentialRampToValueAtTime(t,u+n*.8),d.gain.setValueAtTime(1e-4,u),d.gain.exponentialRampToValueAtTime(s,u+.006),d.gain.exponentialRampToValueAtTime(1e-4,u+n),o.connect(d).connect(Ms),o.start(u),o.stop(u+n+.03)}function gu(i,t,e=.6,n=.09){Pi(i,i*.998,t,e,n,"sine"),Pi(i*4,i*4,t,e*.12,n*.4,"sine")}var ll={boot(){[659,784,988,1319].forEach((i,t)=>gu(i,t*.12,.7))},tick(){Pi(1e3,1e3,0,.03,.05,"square")},snap(){Pi(1250,950,0,.06,.07)},select(){Pi(700,1050,0,.09,.09),Pi(1050,1400,.08,.12,.08),gu(1568,.17,.5,.05)},back(){Pi(900,560,0,.12,.08)}},Vn=i=>{!He&&ri&&ll[i]()},_u=!1;function Mu(){_u||(_u=!0,He||(cl(),ll.boot()))}addEventListener("pointerdown",Mu,{once:!0});addEventListener("keydown",Mu,{once:!0});var _r=Kt("#dash"),Di=Kt("#topscr"),an=Kt("#banner"),ve=Kt("#manual"),Mo=Kt("#mframe"),Li=Kt("#list"),Eo=Kt("#body"),So=Kt("#toc"),vo=Kt("#bubble"),ai=(i,t="currentColor")=>`<svg viewBox="0 0 24 24" fill="${t}" aria-hidden="true">${i}</svg>`,hl=[],ul=[],nl=[],il={},xr=null,Sn="row",Ui=null,Ye=0,bn="home",qe=bs,yr=()=>5,sl=(i,t)=>{let e=new Image;return e.alt="",e.src=i,t&&(e.className=t),e},Tg=i=>ul[i.i],xu=i=>hl[i.i],oi=Jt("div","toast");oi.setAttribute("role","status");Kt("#applets").closest(".screen").append(oi);var Su=()=>{let i=window.open("","_blank");return i&&(i.opener=null),t=>{if(!i){location.href=t;return}i.location.href=t,t.startsWith("mailto")&&setTimeout(()=>i.close(),900)}},rl,el=!1,yu=(i,t)=>{if(el)return;el=!0;let e=Su();oi.textContent=i,oi.classList.add("on"),clearTimeout(rl),setTimeout(()=>{el=!1,oi.classList.remove("on"),e(t)},450)},wg=[["Settings and help","#cfe1a8",ai('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),()=>wu()],["Chase Beeler","#e6afc2",ai('<circle cx="12" cy="12" r="10"/><circle cx="8.6" cy="10" r="1.5" fill="#142018"/><circle cx="15.4" cy="10" r="1.5" fill="#142018"/><path d="M7.5 14.5c1.2 2.4 7.8 2.4 9 0" stroke="#142018" stroke-width="1.8" fill="none" stroke-linecap="round"/>'),()=>Pg(0)],["Skills","#bdea9b",ai('<path d="M12 12 12 4.5M12 12 5.5 16.5M12 12 18.5 16.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4.5" r="2.2"/><circle cx="5.5" cy="16.5" r="2.2"/><circle cx="18.5" cy="16.5" r="2.2"/><circle cx="12" cy="20.5" r="1.4"/>'),()=>Ug()],["Resume","#f4d9a0",ai('<path d="M6 2h9l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm2 9v2h9v-2zm0 4v2h9v-2zm0-8v2h4V7z" fill-rule="evenodd"/>'),()=>Tu()],["Email","#9fd7e6",ai('<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.5 2.2 7.5 5.6 7.5-5.6" fill-rule="evenodd"/>'),()=>yu("Opening your mail app\u2026",bo("s-contact").el.querySelector('a[href^="mailto:"]').href)],["GitHub","#b5c99a",ai('<path d="M8 6 2.5 12 8 18M16 6l5.5 6L16 18M14 4l-4 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),()=>yu("Opening GitHub\u2026","https://github.com/chaseum")],["Sound on","#f4f1dc",ai('<path d="M3 9v6h4l5 4V5L7 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),()=>gl()]],Ag='<path d="M3 9v6h4l5 4V5L7 9zM16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',Rg='<path d="M3 9v6h4l5 4V5L7 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',Ii;wg.forEach(([i,t,e,n])=>{let s=Jt("button","applet");s.type="button",s.ariaLabel=i,s.dataset.tip=i,s.style.setProperty("--c",t),s.innerHTML=e,(i==="Email"||i==="GitHub")&&(s.classList.add("wide"),s.append(Jt("span","lbl",i))),s.addEventListener("click",r=>{if(i.startsWith("Sound")){n();return}r.detail>1||(Vn("select"),n())}),i.startsWith("Sound")&&(Ii=s),Kt("#applets").append(s)});Kt("#vRow").addEventListener("click",()=>dl("row"));Kt("#vGrid").addEventListener("click",()=>dl("grid"));function Es(){let i=Li.contains(document.activeElement)||document.activeElement===Kt("#back");Li.replaceChildren(),Li.className="list "+Sn;let t=yr(),e=Sn==="grid"?Math.max(t*3,Math.ceil(qe.length/t)*t):qe.length;for(let n=0;n<e;n++){let s=Jt("li");if(n<qe.length){let r=qe[n],a=Jt("button","tile"+(r.folder?" folder":""));if(a.type="button",a.style.setProperty("--c",r.color),a.style.setProperty("--i",n),a.setAttribute("aria-label",r.title),r.folder&&il[r.title]){let o=Jt("span","spr");o.style.backgroundImage=`url(${il[r.title]})`,a.append(o)}else if(r.folder){a.insertAdjacentHTML("beforeend",Eg);let o=Jt("span","ficon");o.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${r.icon}</svg>`,a.append(o)}else if(nl.length){let o=Jt("span","spr");o.style.backgroundImage=`url(${nl[r.i]})`,a.append(o),a.append(Jt("span","rib",r.short),Jt("span","badge",(r.cat||"me")[0].toUpperCase()),Jt("span","seal"),Jt("span","code",`CB-${r.short.replace(/[^A-Za-z0-9]/g,"").toUpperCase()}-USA`))}else a.append(ul.length?sl(Tg(r)):Jt("span","ph",r.short[0]));a.addEventListener("click",()=>n===Ye?fl(r):Ss(n)),a.addEventListener("pointerenter",o=>{o.pointerType==="mouse"&&!ol&&n!==Ye&&Ss(n,!1)}),s.append(a)}else s.className="ghost";Li.append(s)}Li.style.setProperty("--cols",t),Kt("#back").hidden=!Ui;for(let[n,s]of[[Kt("#vRow"),"row"],[Kt("#vGrid"),"grid"]])n.classList.toggle("on",Sn===s),n.setAttribute("aria-pressed",String(Sn===s));Ss(Math.min(Ye,qe.length-1),i,!0)}var To=()=>[...Li.querySelectorAll(".tile")];function Ss(i,t=!0,e=!1){if(i<0||i>=qe.length)return;!e&&i!==Ye&&Vn("snap"),Ye=i,To().forEach((s,r)=>{s.classList.toggle("on",r===i),s.tabIndex=r===i?0:-1}),Eo.style.setProperty("--sel",i),Li.style.setProperty("--sel",i),e||(vo.classList.remove("swing"),vo.offsetWidth,vo.classList.add("swing"));let n=qe[i];Kt("#bt").textContent=n.title,Kt("#bs").textContent=n.meta,Kt("#more").hidden=!!n.folder,vo.hidden=!1,Eo.classList.toggle("gridv",Sn==="grid"),Kt("#edgeL").classList.toggle("off",i===0),Kt("#edgeR").classList.toggle("off",i===qe.length-1),Cg(n),t&&To()[i]?.focus({preventScroll:!0})}var bu=Jt("canvas","stage");function Cg(i){an.replaceChildren(),an.style.setProperty("--c",i.color),an.classList.add("isfolder");let t=Jt("div","logo"),e=Jt("h2");i.title.split(" ").reduce((s,r)=>{let a=s[s.length-1];return a&&(a+" "+r).length<=11?s[s.length-1]=a+" "+r:s.push(r),s},[]).forEach((s,r)=>{r&&e.append(document.createElement("br")),e.append(s)});let n=Jt("p","",i.blurb);n.prepend(Jt("b","tag",i.short));for(let s of["d1","d2","d3","d4"]){let r=Jt("i",s);r.setAttribute("aria-hidden","true"),n.append(r)}if(t.append(e,n),i===bs[0]&&t.append(vg),an.append(Jt("div","glow"),t),xr)an.append(bu),xr.show(i.folder?i.kids.slice(0,4).map(s=>s.i):[i.i],i.folder?i.title:null);else if(i.folder){let s=Jt("div","collage");i.kids.forEach(r=>s.append(sl(xu(r)))),an.append(s)}else hl.length&&an.append(sl(xu(i),"art"));an.classList.remove("pop"),an.offsetWidth,an.classList.add("pop")}function dl(i){bn==="manual"&&Ao(),i!==Sn&&(Sn=i,Vn("tick"),Es())}function Ig(i){Ui=i,qe=i.kids,Ye=0,Vn("select"),Es()}function Eu(){if(bn==="manual")return Ao();if(!Ui)return;let i=Ui;Ui=null,qe=bs,Ye=bs.indexOf(i),Vn("back"),Es()}function Pg(i){bn==="manual"&&Ao(),Ui=null,qe=bs,Ye=i,Es()}function fl(i=qe[Ye]){if(bn==="home"){if(i.folder)return Ig(i);if(!i.link)return pl(i);Lg(i)}}function Lg(i){if(Di.classList.contains("flash"))return;let t=Su(),e=To()[qe.indexOf(i)];Vn("select"),e?.classList.add("launch"),Di.classList.add("flash"),setTimeout(()=>{Di.classList.remove("flash"),e?.classList.remove("launch"),t(i.link)},420)}var al=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";function Dg(i){let t=i.el,e=[];if(t.classList.contains("proj")){e.push({t:"Overview",n:[...t.querySelectorAll(":scope > p:not(.meta):not(.links), :scope > ul.impact")]}),t.querySelectorAll(".case dl > div").forEach(s=>e.push({t:s.querySelector("dt").textContent,n:[s.querySelector("dd")]}));let n=t.querySelector(".links");n&&e.push({t:"Links",n:[n]})}else{let n={t:"Overview",n:[]};e.push(n),[...t.children].forEach(s=>{s.tagName!=="H2"&&(s.tagName==="H3"?(n={t:s.textContent,n:[]},e.push(n)):n.n.push(s))})}return e.filter(n=>n.n.length)}function wo(i,t,e,n){if(bn="manual",Di.classList.add("reading"),_r.classList.add("reading"),ve.replaceChildren(),ve.classList.remove("skillmap","resume"),ve.hidden=!1,Mo.hidden=!1,an.hidden=!0,ve.style.setProperty("--c",n||"#e6afc2"),Mo.style.setProperty("--c",n||"#e6afc2"),ve.append(Jt("h2","",i)),t){let r=Jt("p","meta");t.split(" \xB7 ").forEach(a=>r.append(Jt("span","",a))),ve.append(r)}So.replaceChildren(Jt("p","tochead","Table of contents")),e.forEach((r,a)=>{let o=Jt("section");o.id="sec"+a,o.style.setProperty("--k",a),(r.t!=="Overview"||e.length>1)&&o.append(Jt("h3","",r.t));let d=Jt("div","bub");r.n.forEach(m=>d.append(m.isConnected?m.cloneNode(!0):m)),o.append(d),ve.append(o);let u=Jt("button","tocrow",r.t);u.type="button",u.addEventListener("click",()=>{Vn("tick"),ve.scrollTo({top:o.offsetTop-ve.offsetTop-6,behavior:al()}),d.classList.remove("pulse"),d.offsetWidth,d.classList.add("pulse")}),So.append(u)});let s=()=>Mo.classList.toggle("more",ve.scrollHeight-ve.scrollTop-ve.clientHeight>8);ve.onscroll=s,setTimeout(s,60),ve.scrollTop=0,Eo.hidden=!0,So.hidden=!1,Kt("#open").hidden=!0,Kt("#back").hidden=!1,Vn("select"),ve.focus({preventScroll:!0})}function pl(i=qe[Ye]){i.folder||bn!=="home"||wo(i.title,i.meta,Dg(i),i.color)}function Ug(){if(bn!=="home")return;let i=Object.fromEntries(Hn.filter(e=>e.el.classList.contains("proj")).map(e=>[e.short,{title:e.title,color:e.color}])),t=mu(i);wo("Skills","",[{t:"Skill map",n:[t.graph]},{t:"All skills",n:[t.list]}],"#bdea9b"),ve.classList.add("skillmap")}function Tu(){if(bn!=="home")return;let i=s=>{let r=Jt("div","job");return r.append(Jt("h4","",s.el.querySelector("h3").textContent),Jt("p","when",s.el.querySelector(".meta").textContent),s.el.querySelector(".impact").cloneNode(!0)),r},t=Hn.filter(s=>s.el.querySelector(".impact")),e=[...bo("s-about").el.querySelectorAll("h3")].find(s=>s.textContent==="Education"),n=Jt("div","job");for(let s=e.nextElementSibling;s&&s.tagName==="P";s=s.nextElementSibling)n.append(s.cloneNode(!0));wo("Resume","",[{t:"Experience",n:t.filter(s=>s.cat==="work").map(i)},{t:"Projects",n:t.filter(s=>s.cat!=="work").map(i)},{t:"Other work",n:[...document.querySelectorAll("#s-jobs .job")]},{t:"Education",n:[n]}],"#f4d9a0"),ve.classList.add("resume"),history.replaceState(null,"","#resume")}function Ao(){location.hash==="#resume"&&history.replaceState(null,"",location.pathname+location.search),bn="home",Di.classList.remove("reading"),_r.classList.remove("reading"),ve.hidden=!0,Mo.hidden=!0,an.hidden=!1,Eo.hidden=!1,So.hidden=!0,Kt("#open").hidden=!1,Kt("#back").hidden=!Ui,Vn("back"),To()[Ye]?.focus({preventScroll:!0})}function wu(){let i=Jt("ul","keys");[["Arrows or WASD","Move"],["Enter","Open"],["M","Details"],["Esc / B","Back"],["V","Row or grid view"],["N","Sound on/off"]].forEach(([n,s])=>{let r=Jt("li");r.append(Jt("b","",n),s),i.append(r)});let t=Jt("button","btn");t.type="button",t.id="sndh",t.addEventListener("click",gl);let e=Jt("div");e.append(t),wo("Settings and help","",[{t:"Controls",n:[i]},{t:"Sound",n:[e]}]),ml()}function ml(){let i=Kt("#sndh");if(i&&(i.textContent=He?"Sound: off":"Sound: on"),!Ii)return;let t=He?"Sound off":"Sound on";Ii.ariaLabel=t,Ii.dataset.tip=t,Ii.setAttribute("aria-pressed",String(!He)),Ii.classList.toggle("muted",He),Ii.innerHTML=ai(He?Ag:Rg)}function gl(){He=!He;try{localStorage.setItem("mute",He?"1":"0")}catch{}Ms&&(Ms.gain.value=He?0:1),He||(cl(),ll.select()),ml(),oi.textContent=He?"Sound off":"Sound on",oi.classList.add("on"),clearTimeout(rl),rl=setTimeout(()=>oi.classList.remove("on"),900)}ml();Kt("#open").addEventListener("click",()=>fl());Kt("#more").addEventListener("click",()=>pl());Kt("#back").addEventListener("click",Eu);Kt("#edgeL").addEventListener("click",()=>Ss(Ye-1));Kt("#edgeR").addEventListener("click",()=>Ss(Ye+1));var ol=!1,_l=i=>{ol!==i&&(ol=i,document.body.classList.toggle("kbd",i))};addEventListener("pointerdown",()=>_l(!1),!0);addEventListener("touchstart",()=>{},{passive:!0});addEventListener("keydown",i=>{if(!i.metaKey&&!i.ctrlKey&&!i.altKey&&i.key.length>0&&i.key!=="Shift"&&i.key!=="Control"&&i.key!=="Alt"&&i.key!=="Meta"&&_l(!0),_r.hidden||i.metaKey||i.ctrlKey||i.altKey)return;let t=i.key;if(i.repeat&&!/^(Arrow|[wasd]$)/i.test(t)){(t==="Enter"||t===" ")&&i.target.closest?.("button, a")&&i.preventDefault();return}if(t==="n"||t==="N"){gl();return}if(bn==="manual"){t==="Escape"||t==="Backspace"||t==="b"||t==="B"?(i.preventDefault(),Ao()):t==="ArrowDown"||t==="s"||t==="S"?(i.preventDefault(),ve.scrollBy({top:60,behavior:al()})):(t==="ArrowUp"||t==="w"||t==="W")&&(i.preventDefault(),ve.scrollBy({top:-60,behavior:al()}));return}let e=yr(),n={w:"ArrowUp",a:"ArrowLeft",s:"ArrowDown",d:"ArrowRight"}[t.toLowerCase()]||t,s={ArrowRight:1,ArrowLeft:-1,ArrowDown:Sn==="grid"?e:0,ArrowUp:Sn==="grid"?-e:0}[n];if(s!==void 0)i.preventDefault(),s&&Ss(Ye+s);else if(t==="Enter"||t===" "){if(i.target.closest?.("button, a")&&!i.target.classList.contains("tile"))return;i.preventDefault(),fl()}else t==="m"||t==="M"?pl():t==="v"||t==="V"?dl(Sn==="row"?"grid":"row"):t==="Escape"||t==="Backspace"||t==="b"||t==="B"?(i.preventDefault(),Eu()):(t==="?"||t==="h"||t==="H")&&wu()});addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(i.movementX||i.movementY)&&_l(!1),Di.style.setProperty("--px",((i.clientX/innerWidth-.5)*2).toFixed(3)),Di.style.setProperty("--py",((i.clientY/innerHeight-.5)*2).toFixed(3)),xr?.point((i.clientX/innerWidth-.5)*2,(i.clientY/innerHeight-.5)*2)});var vu=yr();addEventListener("resize",()=>{xr?.size(),yr()!==vu&&(vu=yr(),Es())});var Au=()=>{let i=new Date;Kt("#time").textContent=`${String(i.getHours()).padStart(2,"0")} ${String(i.getMinutes()).padStart(2,"0")}`,Kt("#date").textContent=`${i.getMonth()+1}/${i.getDate()} (${i.toLocaleDateString("en",{weekday:"short"})})`};Au();setInterval(Au,2e4);Kt("#coins").textContent=Hn.length;(async()=>{let i;addEventListener("pointerdown",()=>i?.(),{once:!0}),addEventListener("keydown",()=>i?.(),{once:!0});let[t]=await Promise.all([pu(Hn,bs.filter(n=>n.folder)),new Promise(n=>{i=n,setTimeout(n,1500)})]);t&&(ul=t.icon,hl=t.art,nl=t.strip,il=t.fstrip,xr=t.makeStage(bu)),Es(),_r.hidden=!1,document.documentElement.classList.add("dash-on"),requestAnimationFrame(()=>_r.classList.add("in")),location.hash==="#resume"&&Tu();let e=Kt("#boot");e&&(e.classList.add("done"),setTimeout(()=>e.remove(),600))})().catch(i=>{console.error(i),document.documentElement.classList.add("plain-view")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
