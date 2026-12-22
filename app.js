var Ac=0,Zo=1,Rc=2;var Jo=1,Cc=2,cn=3,Mn=0,Se=1,hn=2,wn=0,si=1,$o=2,Ko=3,Qo=4,Ic=5,Bn=100,Pc=101,Lc=102,Dc=103,Uc=104,Nc=200,Fc=201,Oc=202,Bc=203,Rr=204,Cr=205,zc=206,kc=207,Hc=208,Vc=209,Gc=210,Wc=211,Xc=212,qc=213,Yc=214,ra=0,aa=1,oa=2,ri=3,la=4,ca=5,ha=6,ua=7,jo=0,Zc=1,Jc=2,An=0,$c=1,Kc=2,Qc=3,jc=4,th=5,eh=6,nh=7;var tl=300,hi=301,ui=302,da=303,fa=304,Ys=306,Ir=1e3,On=1001,Pr=1002,ve=1003,ih=1004;var Zs=1005;var Ge=1006,pa=1007;var Xn=1008;var sn=1009,el=1010,nl=1011,Ki=1012,ma=1013,qn=1014,un=1015,Qi=1016,ga=1017,_a=1018,ji=1020,il=35902,sl=35899,rl=1021,al=1022,Le=1023,Oi=1026,ts=1027,ol=1028,xa=1029,ll=1030,ya=1031;var va=1033,Js=33776,$s=33777,Ks=33778,Qs=33779,Ma=35840,Sa=35841,ba=35842,Ea=35843,Ta=36196,wa=37492,Aa=37496,Ra=37808,Ca=37809,Ia=37810,Pa=37811,La=37812,Da=37813,Ua=37814,Na=37815,Fa=37816,Oa=37817,Ba=37818,za=37819,ka=37820,Ha=37821,Va=36492,Ga=36494,Wa=36495,Xa=36283,qa=36284,Ya=36285,Za=36286;var vs=2300,Lr=2301,Ar=2302,Fo=2400,Oo=2401,Bo=2402;var sh=3200,rh=3201;var cl=0,ah=1,Rn="",Ce="srgb",ai="srgb-linear",Ms="linear",ie="srgb";var ni=7680;var zo=519,oh=512,lh=513,ch=514,hl=515,hh=516,uh=517,dh=518,fh=519,ko=35044;var ul="300 es",je=2e3,Ss=2001;var Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lo=Math.PI/180,Dr=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function gu(i,t){return(i%t+t)%t}function co(i,t,e){return(1-e)*i+e*t}function ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let f=n[s+0],p=n[s+1],g=n[s+2],l=n[s+3],m=r[a+0],u=r[a+1],x=r[a+2],M=r[a+3];if(o===0){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=l;return}if(o===1){t[e+0]=m,t[e+1]=u,t[e+2]=x,t[e+3]=M;return}if(l!==M||f!==m||p!==u||g!==x){let y=1-o,_=f*m+p*u+g*x+l*M,C=_>=0?1:-1,A=1-_*_;if(A>Number.EPSILON){let P=Math.sqrt(A),I=Math.atan2(P,_*C);y=Math.sin(y*I)/P,o=Math.sin(o*I)/P}let S=o*C;if(f=f*y+m*S,p=p*y+u*S,g=g*y+x*S,l=l*y+M*S,y===1-o){let P=1/Math.sqrt(f*f+p*p+g*g+l*l);f*=P,p*=P,g*=P,l*=P}}t[e]=f,t[e+1]=p,t[e+2]=g,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],f=n[s+1],p=n[s+2],g=n[s+3],l=r[a],m=r[a+1],u=r[a+2],x=r[a+3];return t[e]=o*x+g*l+f*u-p*m,t[e+1]=f*x+g*m+p*l-o*u,t[e+2]=p*x+g*u+o*m-f*l,t[e+3]=g*x-o*l-f*m-p*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,f=Math.sin,p=o(n/2),g=o(s/2),l=o(r/2),m=f(n/2),u=f(s/2),x=f(r/2);switch(a){case"XYZ":this._x=m*g*l+p*u*x,this._y=p*u*l-m*g*x,this._z=p*g*x+m*u*l,this._w=p*g*l-m*u*x;break;case"YXZ":this._x=m*g*l+p*u*x,this._y=p*u*l-m*g*x,this._z=p*g*x-m*u*l,this._w=p*g*l+m*u*x;break;case"ZXY":this._x=m*g*l-p*u*x,this._y=p*u*l+m*g*x,this._z=p*g*x+m*u*l,this._w=p*g*l-m*u*x;break;case"ZYX":this._x=m*g*l-p*u*x,this._y=p*u*l+m*g*x,this._z=p*g*x-m*u*l,this._w=p*g*l+m*u*x;break;case"YZX":this._x=m*g*l+p*u*x,this._y=p*u*l+m*g*x,this._z=p*g*x-m*u*l,this._w=p*g*l-m*u*x;break;case"XZY":this._x=m*g*l-p*u*x,this._y=p*u*l-m*g*x,this._z=p*g*x+m*u*l,this._w=p*g*l+m*u*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],f=e[9],p=e[2],g=e[6],l=e[10],m=n+o+l;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(g-f)*u,this._y=(r-p)*u,this._z=(a-s)*u}else if(n>o&&n>l){let u=2*Math.sqrt(1+n-o-l);this._w=(g-f)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+p)/u}else if(o>l){let u=2*Math.sqrt(1+o-n-l);this._w=(r-p)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(f+g)/u}else{let u=2*Math.sqrt(1+l-n-o);this._w=(a-s)/u,this._x=(r+p)/u,this._y=(f+g)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,f=e._y,p=e._z,g=e._w;return this._x=n*g+a*o+s*p-r*f,this._y=s*g+a*f+r*o-n*p,this._z=r*g+a*p+n*f-s*o,this._w=a*g-n*o-s*f-r*p,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let f=1-o*o;if(f<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let p=Math.sqrt(f),g=Math.atan2(p,o),l=Math.sin((1-e)*g)/p,m=Math.sin(e*g)/p;return this._w=a*l+this._w*m,this._x=n*l+this._x*m,this._y=s*l+this._y*m,this._z=r*l+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,f=t.w,p=2*(a*s-o*n),g=2*(o*e-r*s),l=2*(r*n-a*e);return this.x=e+f*p+a*l-o*g,this.y=n+f*g+o*p-r*l,this.z=s+f*l+r*g-a*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,f=e.z;return this.x=s*f-r*o,this.y=r*a-n*f,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ho.copy(this).projectOnVector(t),this.sub(ho)}reflect(t){return this.sub(ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ho=new B,sc=new bn,Vt=class i{constructor(t,e,n,s,r,a,o,f,p){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,f,p)}set(t,e,n,s,r,a,o,f,p){let g=this.elements;return g[0]=t,g[1]=s,g[2]=o,g[3]=e,g[4]=r,g[5]=f,g[6]=n,g[7]=a,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],f=n[6],p=n[1],g=n[4],l=n[7],m=n[2],u=n[5],x=n[8],M=s[0],y=s[3],_=s[6],C=s[1],A=s[4],S=s[7],P=s[2],I=s[5],U=s[8];return r[0]=a*M+o*C+f*P,r[3]=a*y+o*A+f*I,r[6]=a*_+o*S+f*U,r[1]=p*M+g*C+l*P,r[4]=p*y+g*A+l*I,r[7]=p*_+g*S+l*U,r[2]=m*M+u*C+x*P,r[5]=m*y+u*A+x*I,r[8]=m*_+u*S+x*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],f=t[6],p=t[7],g=t[8];return e*a*g-e*o*p-n*r*g+n*o*f+s*r*p-s*a*f}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],f=t[6],p=t[7],g=t[8],l=g*a-o*p,m=o*f-g*r,u=p*r-a*f,x=e*l+n*m+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=l*M,t[1]=(s*p-g*n)*M,t[2]=(o*n-s*a)*M,t[3]=m*M,t[4]=(g*e-s*f)*M,t[5]=(s*r-o*e)*M,t[6]=u*M,t[7]=(n*f-p*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let f=Math.cos(r),p=Math.sin(r);return this.set(n*f,n*p,-n*(f*a+p*o)+a+t,-s*p,s*f,-s*(-p*a+f*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(uo.makeScale(t,e)),this}rotate(t){return this.premultiply(uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uo=new Vt;function dl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ph(){let i=bs("canvas");return i.style.display="block",i}var rc={};function Bi(i){i in rc||(rc[i]=!0,console.warn(i))}function mh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ac=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _u(){let i={enabled:!0,workingColorSpace:ai,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=vn(s.r),s.g=vn(s.g),s.b=vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?Ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ai]:{primaries:t,whitePoint:n,transfer:Ms,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var ee=_u();function vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ei,Ur=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ei===void 0&&(Ei=bs("canvas")),Ei.width=t.width,Ei.height=t.height;let s=Ei.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ei}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vn(e[n]/255)*255):e[n]=vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xu=0,zi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fo(s[a].image)):r.push(fo(s[a]))}else r=fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ur.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yu=0,po=new B,Pe=class i extends Sn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=On,s=On,r=Ge,a=Xn,o=Le,f=sn,p=i.DEFAULT_ANISOTROPY,g=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=es(),this.name="",this.source=new zi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=p,this.format=o,this.internalFormat=null,this.type=f,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case Pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case Pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=tl;Pe.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,f=t.elements,p=f[0],g=f[4],l=f[8],m=f[1],u=f[5],x=f[9],M=f[2],y=f[6],_=f[10];if(Math.abs(g-m)<.01&&Math.abs(l-M)<.01&&Math.abs(x-y)<.01){if(Math.abs(g+m)<.1&&Math.abs(l+M)<.1&&Math.abs(x+y)<.1&&Math.abs(p+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(p+1)/2,S=(u+1)/2,P=(_+1)/2,I=(g+m)/4,U=(l+M)/4,O=(x+y)/4;return A>S&&A>P?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=I/n,r=U/n):S>P?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=I/s,r=O/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=U/r,s=O/r),this.set(n,s,r,e),this}let C=Math.sqrt((y-x)*(y-x)+(l-M)*(l-M)+(m-g)*(m-g));return Math.abs(C)<.001&&(C=1),this.x=(y-x)/C,this.y=(l-M)/C,this.z=(m-g)/C,this.w=Math.acos((p+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nr=class extends Sn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Pe(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Nr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Es=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fr=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$e):$e.fromBufferAttribute(r,a),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),or.subVectors(this.max,fs),Ti.subVectors(t.a,fs),wi.subVectors(t.b,fs),Ai.subVectors(t.c,fs),In.subVectors(wi,Ti),Pn.subVectors(Ai,wi),Qn.subVectors(Ti,Ai);let e=[0,-In.z,In.y,0,-Pn.z,Pn.y,0,-Qn.z,Qn.y,In.z,0,-In.x,Pn.z,0,-Pn.x,Qn.z,0,-Qn.x,-In.y,In.x,0,-Pn.y,Pn.x,0,-Qn.y,Qn.x,0];return!mo(e,Ti,wi,Ai,or)||(e=[1,0,0,0,1,0,0,0,1],!mo(e,Ti,wi,Ai,or))?!1:(lr.crossVectors(In,Pn),e=[lr.x,lr.y,lr.z],mo(e,Ti,wi,Ai,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mn=[new B,new B,new B,new B,new B,new B,new B,new B],$e=new B,ar=new tn,Ti=new B,wi=new B,Ai=new B,In=new B,Pn=new B,Qn=new B,fs=new B,or=new B,lr=new B,jn=new B;function mo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);let o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),f=t.dot(jn),p=e.dot(jn),g=n.dot(jn);if(Math.max(-Math.max(f,p,g),Math.min(f,p,g))>o)return!1}return!0}var vu=new tn,ps=new B,go=new B,ki=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);let e=ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(go)),this.expandByPoint(ps.copy(t.center).sub(go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gn=new B,_o=new B,cr=new B,Ln=new B,xo=new B,hr=new B,yo=new B,Or=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_o.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Ln.copy(this.origin).sub(_o);let r=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=Ln.dot(this.direction),f=-Ln.dot(cr),p=Ln.lengthSq(),g=Math.abs(1-a*a),l,m,u,x;if(g>0)if(l=a*f-o,m=a*o-f,x=r*g,l>=0)if(m>=-x)if(m<=x){let M=1/g;l*=M,m*=M,u=l*(l+a*m+2*o)+m*(a*l+m+2*f)+p}else m=r,l=Math.max(0,-(a*m+o)),u=-l*l+m*(m+2*f)+p;else m=-r,l=Math.max(0,-(a*m+o)),u=-l*l+m*(m+2*f)+p;else m<=-x?(l=Math.max(0,-(-a*r+o)),m=l>0?-r:Math.min(Math.max(-r,-f),r),u=-l*l+m*(m+2*f)+p):m<=x?(l=0,m=Math.min(Math.max(-r,-f),r),u=m*(m+2*f)+p):(l=Math.max(0,-(a*r+o)),m=l>0?r:Math.min(Math.max(-r,-f),r),u=-l*l+m*(m+2*f)+p);else m=a>0?-r:r,l=Math.max(0,-(a*m+o)),u=-l*l+m*(m+2*f)+p;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(_o).addScaledVector(cr,m),u}intersectSphere(t,e){gn.subVectors(t.center,this.origin);let n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,f=n+a;return f<0?null:o<0?this.at(f,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,f,p=1/this.direction.x,g=1/this.direction.y,l=1/this.direction.z,m=this.origin;return p>=0?(n=(t.min.x-m.x)*p,s=(t.max.x-m.x)*p):(n=(t.max.x-m.x)*p,s=(t.min.x-m.x)*p),g>=0?(r=(t.min.y-m.y)*g,a=(t.max.y-m.y)*g):(r=(t.max.y-m.y)*g,a=(t.min.y-m.y)*g),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),l>=0?(o=(t.min.z-m.z)*l,f=(t.max.z-m.z)*l):(o=(t.max.z-m.z)*l,f=(t.min.z-m.z)*l),n>f||o>s)||((o>n||n!==n)&&(n=o),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,s,r){xo.subVectors(e,t),hr.subVectors(n,t),yo.crossVectors(xo,hr);let a=this.direction.dot(yo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ln.subVectors(this.origin,t);let f=o*this.direction.dot(hr.crossVectors(Ln,hr));if(f<0)return null;let p=o*this.direction.dot(xo.cross(Ln));if(p<0||f+p>a)return null;let g=-o*Ln.dot(yo);return g<0?null:this.at(g/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,a,o,f,p,g,l,m,u,x,M,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,f,p,g,l,m,u,x,M,y)}set(t,e,n,s,r,a,o,f,p,g,l,m,u,x,M,y){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=f,_[2]=p,_[6]=g,_[10]=l,_[14]=m,_[3]=u,_[7]=x,_[11]=M,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),a=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),f=Math.cos(s),p=Math.sin(s),g=Math.cos(r),l=Math.sin(r);if(t.order==="XYZ"){let m=a*g,u=a*l,x=o*g,M=o*l;e[0]=f*g,e[4]=-f*l,e[8]=p,e[1]=u+x*p,e[5]=m-M*p,e[9]=-o*f,e[2]=M-m*p,e[6]=x+u*p,e[10]=a*f}else if(t.order==="YXZ"){let m=f*g,u=f*l,x=p*g,M=p*l;e[0]=m+M*o,e[4]=x*o-u,e[8]=a*p,e[1]=a*l,e[5]=a*g,e[9]=-o,e[2]=u*o-x,e[6]=M+m*o,e[10]=a*f}else if(t.order==="ZXY"){let m=f*g,u=f*l,x=p*g,M=p*l;e[0]=m-M*o,e[4]=-a*l,e[8]=x+u*o,e[1]=u+x*o,e[5]=a*g,e[9]=M-m*o,e[2]=-a*p,e[6]=o,e[10]=a*f}else if(t.order==="ZYX"){let m=a*g,u=a*l,x=o*g,M=o*l;e[0]=f*g,e[4]=x*p-u,e[8]=m*p+M,e[1]=f*l,e[5]=M*p+m,e[9]=u*p-x,e[2]=-p,e[6]=o*f,e[10]=a*f}else if(t.order==="YZX"){let m=a*f,u=a*p,x=o*f,M=o*p;e[0]=f*g,e[4]=M-m*l,e[8]=x*l+u,e[1]=l,e[5]=a*g,e[9]=-o*g,e[2]=-p*g,e[6]=u*l+x,e[10]=m-M*l}else if(t.order==="XZY"){let m=a*f,u=a*p,x=o*f,M=o*p;e[0]=f*g,e[4]=-l,e[8]=p*g,e[1]=m*l+M,e[5]=a*g,e[9]=u*l-x,e[2]=x*l-u,e[6]=o*g,e[10]=M*l+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mu,t,Su)}lookAt(t,e,n){let s=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),Dn.crossVectors(n,He),Dn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),Dn.crossVectors(n,He)),Dn.normalize(),ur.crossVectors(He,Dn),s[0]=Dn.x,s[4]=ur.x,s[8]=He.x,s[1]=Dn.y,s[5]=ur.y,s[9]=He.y,s[2]=Dn.z,s[6]=ur.z,s[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],f=n[8],p=n[12],g=n[1],l=n[5],m=n[9],u=n[13],x=n[2],M=n[6],y=n[10],_=n[14],C=n[3],A=n[7],S=n[11],P=n[15],I=s[0],U=s[4],O=s[8],w=s[12],b=s[1],D=s[5],V=s[9],J=s[13],K=s[2],Q=s[6],Z=s[10],ut=s[14],W=s[3],Mt=s[7],bt=s[11],Tt=s[15];return r[0]=a*I+o*b+f*K+p*W,r[4]=a*U+o*D+f*Q+p*Mt,r[8]=a*O+o*V+f*Z+p*bt,r[12]=a*w+o*J+f*ut+p*Tt,r[1]=g*I+l*b+m*K+u*W,r[5]=g*U+l*D+m*Q+u*Mt,r[9]=g*O+l*V+m*Z+u*bt,r[13]=g*w+l*J+m*ut+u*Tt,r[2]=x*I+M*b+y*K+_*W,r[6]=x*U+M*D+y*Q+_*Mt,r[10]=x*O+M*V+y*Z+_*bt,r[14]=x*w+M*J+y*ut+_*Tt,r[3]=C*I+A*b+S*K+P*W,r[7]=C*U+A*D+S*Q+P*Mt,r[11]=C*O+A*V+S*Z+P*bt,r[15]=C*w+A*J+S*ut+P*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],f=t[9],p=t[13],g=t[2],l=t[6],m=t[10],u=t[14],x=t[3],M=t[7],y=t[11],_=t[15];return x*(+r*f*l-s*p*l-r*o*m+n*p*m+s*o*u-n*f*u)+M*(+e*f*u-e*p*m+r*a*m-s*a*u+s*p*g-r*f*g)+y*(+e*p*l-e*o*u-r*a*l+n*a*u+r*o*g-n*p*g)+_*(-s*o*g-e*f*l+e*o*m+s*a*l-n*a*m+n*f*g)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],f=t[6],p=t[7],g=t[8],l=t[9],m=t[10],u=t[11],x=t[12],M=t[13],y=t[14],_=t[15],C=l*y*p-M*m*p+M*f*u-o*y*u-l*f*_+o*m*_,A=x*m*p-g*y*p-x*f*u+a*y*u+g*f*_-a*m*_,S=g*M*p-x*l*p+x*o*u-a*M*u-g*o*_+a*l*_,P=x*l*f-g*M*f-x*o*m+a*M*m+g*o*y-a*l*y,I=e*C+n*A+s*S+r*P;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=C*U,t[1]=(M*m*r-l*y*r-M*s*u+n*y*u+l*s*_-n*m*_)*U,t[2]=(o*y*r-M*f*r+M*s*p-n*y*p-o*s*_+n*f*_)*U,t[3]=(l*f*r-o*m*r-l*s*p+n*m*p+o*s*u-n*f*u)*U,t[4]=A*U,t[5]=(g*y*r-x*m*r+x*s*u-e*y*u-g*s*_+e*m*_)*U,t[6]=(x*f*r-a*y*r-x*s*p+e*y*p+a*s*_-e*f*_)*U,t[7]=(a*m*r-g*f*r+g*s*p-e*m*p-a*s*u+e*f*u)*U,t[8]=S*U,t[9]=(x*l*r-g*M*r-x*n*u+e*M*u+g*n*_-e*l*_)*U,t[10]=(a*M*r-x*o*r+x*n*p-e*M*p-a*n*_+e*o*_)*U,t[11]=(g*o*r-a*l*r-g*n*p+e*l*p+a*n*u-e*o*u)*U,t[12]=P*U,t[13]=(g*M*s-x*l*s+x*n*m-e*M*m-g*n*y+e*l*y)*U,t[14]=(x*o*s-a*M*s-x*n*f+e*M*f+a*n*y-e*o*y)*U,t[15]=(a*l*s-g*o*s+g*n*f-e*l*f-a*n*m+e*o*m)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,f=t.z,p=r*a,g=r*o;return this.set(p*a+n,p*o-s*f,p*f+s*o,0,p*o+s*f,g*o+n,g*f-s*a,0,p*f-s*o,g*f+s*a,r*f*f+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,f=e._w,p=r+r,g=a+a,l=o+o,m=r*p,u=r*g,x=r*l,M=a*g,y=a*l,_=o*l,C=f*p,A=f*g,S=f*l,P=n.x,I=n.y,U=n.z;return s[0]=(1-(M+_))*P,s[1]=(u+S)*P,s[2]=(x-A)*P,s[3]=0,s[4]=(u-S)*I,s[5]=(1-(m+_))*I,s[6]=(y+C)*I,s[7]=0,s[8]=(x+A)*U,s[9]=(y-C)*U,s[10]=(1-(m+M))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ri.set(s[0],s[1],s[2]).length(),a=Ri.set(s[4],s[5],s[6]).length(),o=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ke.copy(this);let p=1/r,g=1/a,l=1/o;return Ke.elements[0]*=p,Ke.elements[1]*=p,Ke.elements[2]*=p,Ke.elements[4]*=g,Ke.elements[5]*=g,Ke.elements[6]*=g,Ke.elements[8]*=l,Ke.elements[9]*=l,Ke.elements[10]*=l,e.setFromRotationMatrix(Ke),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=je,f=!1){let p=this.elements,g=2*r/(e-t),l=2*r/(n-s),m=(e+t)/(e-t),u=(n+s)/(n-s),x,M;if(f)x=r/(a-r),M=a*r/(a-r);else if(o===je)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ss)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=l,p[9]=u,p[13]=0,p[2]=0,p[6]=0,p[10]=x,p[14]=M,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=je,f=!1){let p=this.elements,g=2/(e-t),l=2/(n-s),m=-(e+t)/(e-t),u=-(n+s)/(n-s),x,M;if(f)x=1/(a-r),M=a/(a-r);else if(o===je)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ss)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return p[0]=g,p[4]=0,p[8]=0,p[12]=m,p[1]=0,p[5]=l,p[9]=0,p[13]=u,p[2]=0,p[6]=0,p[10]=x,p[14]=M,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ri=new B,Ke=new pe,Mu=new B(0,0,0),Su=new B(1,1,1),Dn=new B,ur=new B,He=new B,lc=new pe,cc=new bn,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],f=s[1],p=s[5],g=s[9],l=s[2],m=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-g,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-a,p)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-a,p));break;case"YZX":this._z=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,p),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-g,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bu=0,hc=new B,Ci=new bn,_n=new pe,dr=new B,ms=new B,Eu=new B,Tu=new bn,uc=new B(1,0,0),dc=new B(0,1,0),fc=new B(0,0,1),pc={type:"added"},wu={type:"removed"},Ii={type:"childadded",child:null},vo={type:"childremoved",child:null},we=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new ln,n=new bn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Vt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(fc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(fc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(ms,dr,this.up):_n.lookAt(dr,ms,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(_n),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wu),vo.child=t,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,Eu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Tu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let p=0,g=f.length;p<g;p++){let l=f[p];r(t.shapes,l)}else r(t.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,p=this.material.length;f<p;f++)o.push(r(t.materials,this.material[f]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];s.animations.push(r(t.animations,f))}}if(e){let o=a(t.geometries),f=a(t.materials),p=a(t.textures),g=a(t.images),l=a(t.shapes),m=a(t.skeletons),u=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),f.length>0&&(n.materials=f),p.length>0&&(n.textures=p),g.length>0&&(n.images=g),l.length>0&&(n.shapes=l),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let f=[];for(let p in o){let g=o[p];delete g.metadata,f.push(g)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};we.DEFAULT_UP=new B(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=new B,xn=new B,Mo=new B,yn=new B,Pi=new B,Li=new B,mc=new B,So=new B,bo=new B,Eo=new B,To=new de,wo=new de,Ao=new de,Fn=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qe.subVectors(t,e),s.cross(Qe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qe.subVectors(s,e),xn.subVectors(n,e),Mo.subVectors(t,e);let a=Qe.dot(Qe),o=Qe.dot(xn),f=Qe.dot(Mo),p=xn.dot(xn),g=xn.dot(Mo),l=a*p-o*o;if(l===0)return r.set(0,0,0),null;let m=1/l,u=(p*f-o*g)*m,x=(a*g-o*f)*m;return r.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,f){return this.getBarycoord(t,e,n,s,yn)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,yn.x),f.addScaledVector(a,yn.y),f.addScaledVector(o,yn.z),f)}static getInterpolatedAttribute(t,e,n,s,r,a){return To.setScalar(0),wo.setScalar(0),Ao.setScalar(0),To.fromBufferAttribute(t,e),wo.fromBufferAttribute(t,n),Ao.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(wo,r.y),a.addScaledVector(Ao,r.z),a}static isFrontFacing(t,e,n,s){return Qe.subVectors(n,e),xn.subVectors(t,e),Qe.cross(xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),Qe.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Pi.subVectors(s,n),Li.subVectors(r,n),So.subVectors(t,n);let f=Pi.dot(So),p=Li.dot(So);if(f<=0&&p<=0)return e.copy(n);bo.subVectors(t,s);let g=Pi.dot(bo),l=Li.dot(bo);if(g>=0&&l<=g)return e.copy(s);let m=f*l-g*p;if(m<=0&&f>=0&&g<=0)return a=f/(f-g),e.copy(n).addScaledVector(Pi,a);Eo.subVectors(t,r);let u=Pi.dot(Eo),x=Li.dot(Eo);if(x>=0&&u<=x)return e.copy(r);let M=u*p-f*x;if(M<=0&&p>=0&&x<=0)return o=p/(p-x),e.copy(n).addScaledVector(Li,o);let y=g*x-u*l;if(y<=0&&l-g>=0&&u-x>=0)return mc.subVectors(r,s),o=(l-g)/(l-g+(u-x)),e.copy(s).addScaledVector(mc,o);let _=1/(y+M+m);return a=M*_,o=m*_,e.copy(n).addScaledVector(Pi,a).addScaledVector(Li,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Ro(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=gu(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ro(a,r,t+1/3),this.g=Ro(a,r,t),this.b=Ro(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ee.workingToColorSpace(Te.copy(this),t),Math.round(Zt(Te.r*255,0,255))*65536+Math.round(Zt(Te.g*255,0,255))*256+Math.round(Zt(Te.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Te.copy(this),e);let n=Te.r,s=Te.g,r=Te.b,a=Math.max(n,s,r),o=Math.min(n,s,r),f,p,g=(o+a)/2;if(o===a)f=0,p=0;else{let l=a-o;switch(p=g<=.5?l/(a+o):l/(2-a-o),a){case n:f=(s-r)/l+(s<r?6:0);break;case s:f=(r-n)/l+2;break;case r:f=(n-s)/l+4;break}f/=6}return t.h=f,t.s=p,t.l=g,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Ce){ee.workingToColorSpace(Te.copy(this),t);let e=Te.r,n=Te.g,s=Te.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(fr);let n=co(Un.h,fr.h,e),s=co(Un.s,fr.s,e),r=co(Un.l,fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new Wt;Wt.NAMES=gh;var Au=0,zn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=es(),this.name="",this.type="Material",this.blending=si,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rr,this.blendDst=Cr,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ni,this.stencilZFail=ni,this.stencilZPass=ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rr&&(n.blendSrc=this.blendSrc),this.blendDst!==Cr&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ri&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let f=r[o];delete f.metadata,a.push(f)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},En=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new B,pr=new pt,Ru=0,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ru++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ko,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ko&&(t.usage=this.usage),t}};var ws=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cu=0,Ze=new pe,Co=new we,Di=new B,Ve=new tn,gs=new tn,xe=new B,Fe=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dl(t)?As:ws)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return Co.lookAt(t),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(xe.addVectors(Ve.min,gs.min),Ve.expandByPoint(xe),xe.addVectors(Ve.max,gs.max),Ve.expandByPoint(xe)):(Ve.expandByPoint(gs.min),Ve.expandByPoint(gs.max))}Ve.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],f=this.morphTargetsRelative;for(let p=0,g=o.count;p<g;p++)xe.fromBufferAttribute(o,p),f&&(Di.fromBufferAttribute(t,p),xe.add(Di)),s=Math.max(s,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],f=[];for(let O=0;O<n.count;O++)o[O]=new B,f[O]=new B;let p=new B,g=new B,l=new B,m=new pt,u=new pt,x=new pt,M=new B,y=new B;function _(O,w,b){p.fromBufferAttribute(n,O),g.fromBufferAttribute(n,w),l.fromBufferAttribute(n,b),m.fromBufferAttribute(r,O),u.fromBufferAttribute(r,w),x.fromBufferAttribute(r,b),g.sub(p),l.sub(p),u.sub(m),x.sub(m);let D=1/(u.x*x.y-x.x*u.y);isFinite(D)&&(M.copy(g).multiplyScalar(x.y).addScaledVector(l,-u.y).multiplyScalar(D),y.copy(l).multiplyScalar(u.x).addScaledVector(g,-x.x).multiplyScalar(D),o[O].add(M),o[w].add(M),o[b].add(M),f[O].add(y),f[w].add(y),f[b].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let O=0,w=C.length;O<w;++O){let b=C[O],D=b.start,V=b.count;for(let J=D,K=D+V;J<K;J+=3)_(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let A=new B,S=new B,P=new B,I=new B;function U(O){P.fromBufferAttribute(s,O),I.copy(P);let w=o[O];A.copy(w),A.sub(P.multiplyScalar(P.dot(w))).normalize(),S.crossVectors(I,w);let D=S.dot(f[O])<0?-1:1;a.setXYZW(O,A.x,A.y,A.z,D)}for(let O=0,w=C.length;O<w;++O){let b=C[O],D=b.start,V=b.count;for(let J=D,K=D+V;J<K;J+=3)U(t.getX(J+0)),U(t.getX(J+1)),U(t.getX(J+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let s=new B,r=new B,a=new B,o=new B,f=new B,p=new B,g=new B,l=new B;if(t)for(let m=0,u=t.count;m<u;m+=3){let x=t.getX(m+0),M=t.getX(m+1),y=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,y),g.subVectors(a,r),l.subVectors(s,r),g.cross(l),o.fromBufferAttribute(n,x),f.fromBufferAttribute(n,M),p.fromBufferAttribute(n,y),o.add(g),f.add(g),p.add(g),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,f.x,f.y,f.z),n.setXYZ(y,p.x,p.y,p.z)}else for(let m=0,u=e.count;m<u;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),g.subVectors(a,r),l.subVectors(s,r),g.cross(l),n.setXYZ(m+0,g.x,g.y,g.z),n.setXYZ(m+1,g.x,g.y,g.z),n.setXYZ(m+2,g.x,g.y,g.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(o,f){let p=o.array,g=o.itemSize,l=o.normalized,m=new p.constructor(f.length*g),u=0,x=0;for(let M=0,y=f.length;M<y;M++){o.isInterleavedBufferAttribute?u=f[M]*o.data.stride+o.offset:u=f[M]*g;for(let _=0;_<g;_++)m[x++]=p[u++]}return new Ie(m,g,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let f=s[o],p=t(f,n);e.setAttribute(o,p)}let r=this.morphAttributes;for(let o in r){let f=[],p=r[o];for(let g=0,l=p.length;g<l;g++){let m=p[g],u=t(m,n);f.push(u)}e.morphAttributes[o]=f}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,f=a.length;o<f;o++){let p=a[o];e.addGroup(p.start,p.count,p.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let p in f)f[p]!==void 0&&(t[p]=f[p]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let f in n){let p=n[f];t.data.attributes[f]=p.toJSON(t.data)}let s={},r=!1;for(let f in this.morphAttributes){let p=this.morphAttributes[f],g=[];for(let l=0,m=p.length;l<m;l++){let u=p[l];g.push(u.toJSON(t.data))}g.length>0&&(s[f]=g,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let p in s){let g=s[p];this.setAttribute(p,g.clone(e))}let r=t.morphAttributes;for(let p in r){let g=[],l=r[p];for(let m=0,u=l.length;m<u;m++)g.push(l[m].clone(e));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let p=0,g=a.length;p<g;p++){let l=a[p];this.addGroup(l.start,l.count,l.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gc=new pe,ti=new Or,mr=new ki,_c=new B,gr=new B,_r=new B,xr=new B,Io=new B,yr=new B,xc=new B,vr=new B,Me=class extends we{constructor(t=new Fe,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){yr.set(0,0,0);for(let f=0,p=r.length;f<p;f++){let g=o[f],l=r[f];g!==0&&(Io.fromBufferAttribute(l,t),a?yr.addScaledVector(Io,g):yr.addScaledVector(Io.sub(e),g))}e.add(yr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(mr.containsPoint(ti.origin)===!1&&(ti.intersectSphere(mr,_c)===null||ti.origin.distanceToSquared(_c)>(t.far-t.near)**2))&&(gc.copy(r).invert(),ti.copy(t.ray).applyMatrix4(gc),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,f=r.attributes.position,p=r.attributes.uv,g=r.attributes.uv1,l=r.attributes.normal,m=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=m.length;x<M;x++){let y=m[x],_=a[y.materialIndex],C=Math.max(y.start,u.start),A=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let S=C,P=A;S<P;S+=3){let I=o.getX(S),U=o.getX(S+1),O=o.getX(S+2);s=Mr(this,_,t,n,p,g,l,I,U,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let y=x,_=M;y<_;y+=3){let C=o.getX(y),A=o.getX(y+1),S=o.getX(y+2);s=Mr(this,a,t,n,p,g,l,C,A,S),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(f!==void 0)if(Array.isArray(a))for(let x=0,M=m.length;x<M;x++){let y=m[x],_=a[y.materialIndex],C=Math.max(y.start,u.start),A=Math.min(f.count,Math.min(y.start+y.count,u.start+u.count));for(let S=C,P=A;S<P;S+=3){let I=S,U=S+1,O=S+2;s=Mr(this,_,t,n,p,g,l,I,U,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),M=Math.min(f.count,u.start+u.count);for(let y=x,_=M;y<_;y+=3){let C=y,A=y+1,S=y+2;s=Mr(this,a,t,n,p,g,l,C,A,S),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function Iu(i,t,e,n,s,r,a,o){let f;if(t.side===Se?f=n.intersectTriangle(a,r,s,!0,o):f=n.intersectTriangle(s,r,a,t.side===Mn,o),f===null)return null;vr.copy(o),vr.applyMatrix4(i.matrixWorld);let p=e.ray.origin.distanceTo(vr);return p<e.near||p>e.far?null:{distance:p,point:vr.clone(),object:i}}function Mr(i,t,e,n,s,r,a,o,f,p){i.getVertexPosition(o,gr),i.getVertexPosition(f,_r),i.getVertexPosition(p,xr);let g=Iu(i,t,e,n,gr,_r,xr,xc);if(g){let l=new B;Fn.getBarycoord(xc,gr,_r,xr,l),s&&(g.uv=Fn.getInterpolatedAttribute(s,o,f,p,l,new pt)),r&&(g.uv1=Fn.getInterpolatedAttribute(r,o,f,p,l,new pt)),a&&(g.normal=Fn.getInterpolatedAttribute(a,o,f,p,l,new B),g.normal.dot(n.direction)>0&&g.normal.multiplyScalar(-1));let m={a:o,b:f,c:p,normal:new B,materialIndex:0};Fn.getNormal(gr,_r,xr,m.normal),g.face=m,g.barycoord=l}return g}var kn=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let f=[],p=[],g=[],l=[],m=0,u=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(g,3)),this.setAttribute("uv",new ae(l,2));function x(M,y,_,C,A,S,P,I,U,O,w){let b=S/U,D=P/O,V=S/2,J=P/2,K=I/2,Q=U+1,Z=O+1,ut=0,W=0,Mt=new B;for(let bt=0;bt<Z;bt++){let Tt=bt*D-J;for(let Dt=0;Dt<Q;Dt++){let zt=Dt*b-V;Mt[M]=zt*C,Mt[y]=Tt*A,Mt[_]=K,p.push(Mt.x,Mt.y,Mt.z),Mt[M]=0,Mt[y]=0,Mt[_]=I>0?1:-1,g.push(Mt.x,Mt.y,Mt.z),l.push(Dt/U),l.push(1-bt/O),ut+=1}}for(let bt=0;bt<O;bt++)for(let Tt=0;Tt<U;Tt++){let Dt=m+Tt+Q*bt,zt=m+Tt+Q*(bt+1),Xt=m+(Tt+1)+Q*(bt+1),$t=m+(Tt+1)+Q*bt;f.push(Dt,zt,$t),f.push(zt,Xt,$t),W+=6}o.addGroup(u,W,w),u+=W,m+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function di(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ae(i){let t={};for(let e=0;e<i.length;e++){let n=di(i[e]);for(let s in n)t[s]=n[s]}return t}function Pu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var _h={clone:di,merge:Ae},Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=di(t.uniforms),this.uniformsGroups=Pu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Rs=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new B,yc=new pt,vc=new pt,ye=class extends Rs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,yc,vc),e.subVectors(vc,yc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,p=a.fullHeight;r+=a.offsetX*s/f,e-=a.offsetY*n/p,s*=a.width/f,n*=a.height/p}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ui=-90,Ni=1,Br=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ye(Ui,Ni,t,e);s.layers=this.layers,this.add(s);let r=new ye(Ui,Ni,t,e);r.layers=this.layers,this.add(r);let a=new ye(Ui,Ni,t,e);a.layers=this.layers,this.add(a);let o=new ye(Ui,Ni,t,e);o.layers=this.layers,this.add(o);let f=new ye(Ui,Ni,t,e);f.layers=this.layers,this.add(f);let p=new ye(Ui,Ni,t,e);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,f]=e;for(let p of e)this.remove(p);if(t===je)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let p of e)this.add(p),p.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,f,p,g]=this.children,l=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,f),t.setRenderTarget(n,4,s),t.render(e,p),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,g),t.setRenderTarget(l,m,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Cs=class extends Pe{constructor(t=[],e=hi,n,s,r,a,o,f,p,g){super(t,e,n,s,r,a,o,f,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zr=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:wn});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=Ge),new Br(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nt=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uu={type:"move"},Hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,f=this._grip,p=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(p&&t.hand){a=!0;for(let M of t.hand.values()){let y=e.getJointPose(M,n),_=this._getHandJoint(p,M);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}let g=p.joints["index-finger-tip"],l=p.joints["thumb-tip"],m=g.position.distanceTo(l.position),u=.02,x=.005;p.inputState.pinching&&m>u+x?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&m<=u-x&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uu)))}return o!==null&&(o.visible=s!==null),f!==null&&(f.visible=r!==null),p!==null&&(p.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Vi=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gi=class extends Pe{constructor(t=null,e=1,n=1,s,r,a,o,f,p=ve,g=ve,l,m){super(null,a,o,f,p,g,s,r,l,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Po=new B,Nu=new B,Fu=new Vt,an=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Po.subVectors(n,e).cross(Nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fu.getNormalMatrix(t),s=this.coplanarPoint(Po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ei=new ki,Ou=new pt(.5,.5),Sr=new B,Wi=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=je,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],f=r[2],p=r[3],g=r[4],l=r[5],m=r[6],u=r[7],x=r[8],M=r[9],y=r[10],_=r[11],C=r[12],A=r[13],S=r[14],P=r[15];if(s[0].setComponents(p-a,u-g,_-x,P-C).normalize(),s[1].setComponents(p+a,u+g,_+x,P+C).normalize(),s[2].setComponents(p+o,u+l,_+M,P+A).normalize(),s[3].setComponents(p-o,u-l,_-M,P-A).normalize(),n)s[4].setComponents(f,m,y,S).normalize(),s[5].setComponents(p-f,u-m,_-y,P-S).normalize();else if(s[4].setComponents(p-f,u-m,_-y,P-S).normalize(),e===je)s[5].setComponents(p+f,u+m,_+y,P+S).normalize();else if(e===Ss)s[5].setComponents(f,m,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);let e=Ou.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sr.x=s.normal.x>0?t.max.x:t.min.x,Sr.y=s.normal.y>0?t.max.y:t.min.y,Sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Is=class extends Pe{constructor(t,e,n,s,r,a,o,f,p){super(t,e,n,s,r,a,o,f,p),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ps=class extends Pe{constructor(t,e,n=qn,s,r,a,o=ve,f=ve,p,g=Oi,l=1){if(g!==Oi&&g!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:l};super(m,s,r,a,o,f,g,n,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ls=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Xi=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:f};let p=this;s=Math.floor(s),r=Math.floor(r);let g=[],l=[],m=[],u=[],x=0,M=[],y=n/2,_=0;C(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(g),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(m,3)),this.setAttribute("uv",new ae(u,2));function C(){let S=new B,P=new B,I=0,U=(e-t)/n;for(let O=0;O<=r;O++){let w=[],b=O/r,D=b*(e-t)+t;for(let V=0;V<=s;V++){let J=V/s,K=J*f+o,Q=Math.sin(K),Z=Math.cos(K);P.x=D*Q,P.y=-b*n+y,P.z=D*Z,l.push(P.x,P.y,P.z),S.set(Q,U,Z).normalize(),m.push(S.x,S.y,S.z),u.push(J,1-b),w.push(x++)}M.push(w)}for(let O=0;O<s;O++)for(let w=0;w<r;w++){let b=M[w][O],D=M[w+1][O],V=M[w+1][O+1],J=M[w][O+1];(t>0||w!==0)&&(g.push(b,D,J),I+=3),(e>0||w!==r-1)&&(g.push(D,V,J),I+=3)}p.addGroup(_,I,0),_+=I}function A(S){let P=x,I=new pt,U=new B,O=0,w=S===!0?t:e,b=S===!0?1:-1;for(let V=1;V<=s;V++)l.push(0,y*b,0),m.push(0,b,0),u.push(.5,.5),x++;let D=x;for(let V=0;V<=s;V++){let K=V/s*f+o,Q=Math.cos(K),Z=Math.sin(K);U.x=w*Z,U.y=y*b,U.z=w*Q,l.push(U.x,U.y,U.z),m.push(0,b,0),I.x=Q*.5+.5,I.y=Z*.5*b+.5,u.push(I.x,I.y),x++}for(let V=0;V<s;V++){let J=P+V,K=D+V;S===!0?g.push(K,K+1,J):g.push(K+1,K,J),O+=3}p.addGroup(_,O,S===!0?1:2),_+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nn=class i extends Xi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kr=class i extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),p(n),g(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(C){let A=new B,S=new B,P=new B;for(let I=0;I<e.length;I+=3)u(e[I+0],A),u(e[I+1],S),u(e[I+2],P),f(A,S,P,C)}function f(C,A,S,P){let I=P+1,U=[];for(let O=0;O<=I;O++){U[O]=[];let w=C.clone().lerp(S,O/I),b=A.clone().lerp(S,O/I),D=I-O;for(let V=0;V<=D;V++)V===0&&O===I?U[O][V]=w:U[O][V]=w.clone().lerp(b,V/D)}for(let O=0;O<I;O++)for(let w=0;w<2*(I-O)-1;w++){let b=Math.floor(w/2);w%2===0?(m(U[O][b+1]),m(U[O+1][b]),m(U[O][b])):(m(U[O][b+1]),m(U[O+1][b+1]),m(U[O+1][b]))}}function p(C){let A=new B;for(let S=0;S<r.length;S+=3)A.x=r[S+0],A.y=r[S+1],A.z=r[S+2],A.normalize().multiplyScalar(C),r[S+0]=A.x,r[S+1]=A.y,r[S+2]=A.z}function g(){let C=new B;for(let A=0;A<r.length;A+=3){C.x=r[A+0],C.y=r[A+1],C.z=r[A+2];let S=y(C)/2/Math.PI+.5,P=_(C)/Math.PI+.5;a.push(S,1-P)}x(),l()}function l(){for(let C=0;C<a.length;C+=6){let A=a[C+0],S=a[C+2],P=a[C+4],I=Math.max(A,S,P),U=Math.min(A,S,P);I>.9&&U<.1&&(A<.2&&(a[C+0]+=1),S<.2&&(a[C+2]+=1),P<.2&&(a[C+4]+=1))}}function m(C){r.push(C.x,C.y,C.z)}function u(C,A){let S=C*3;A.x=t[S+0],A.y=t[S+1],A.z=t[S+2]}function x(){let C=new B,A=new B,S=new B,P=new B,I=new pt,U=new pt,O=new pt;for(let w=0,b=0;w<r.length;w+=9,b+=6){C.set(r[w+0],r[w+1],r[w+2]),A.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),I.set(a[b+0],a[b+1]),U.set(a[b+2],a[b+3]),O.set(a[b+4],a[b+5]),P.copy(C).add(A).add(S).divideScalar(3);let D=y(P);M(I,b+0,C,D),M(U,b+2,A,D),M(O,b+4,S,D)}}function M(C,A,S,P){P<0&&C.x===1&&(a[A]=C.x-1),S.x===0&&S.z===0&&(a[A]=P/2/Math.PI+.5)}function y(C){return Math.atan2(C.z,-C.x)}function _(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var We=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,f=r-1,p;for(;o<=f;)if(s=Math.floor(o+(f-o)/2),p=n[s]-a,p<0)o=s+1;else if(p>0)f=s-1;else{f=s;break}if(s=f,n[s]===a)return s/(r-1);let g=n[s],m=n[s+1]-g,u=(a-g)/m;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),f=e||(a.isVector2?new pt:new B);return f.copy(o).sub(a).normalize(),f}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,f=new pe;for(let u=0;u<=t;u++){let x=u/t;s[u]=this.getTangentAt(x,new B)}r[0]=new B,a[0]=new B;let p=Number.MAX_VALUE,g=Math.abs(s[0].x),l=Math.abs(s[0].y),m=Math.abs(s[0].z);g<=p&&(p=g,n.set(1,0,0)),l<=p&&(p=l,n.set(0,1,0)),m<=p&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Zt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(f.makeRotationAxis(o,x))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Zt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let x=1;x<=t;x++)r[x].applyMatrix4(f.makeRotationAxis(s[x],u*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qi=class extends We{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=f}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,f=this.aX+this.xRadius*Math.cos(o),p=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let g=Math.cos(this.aRotation),l=Math.sin(this.aRotation),m=f-this.aX,u=p-this.aY;f=m*g-u*l+this.aX,p=m*l+u*g+this.aY}return n.set(f,p)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hr=class extends qi{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pl(){let i=0,t=0,e=0,n=0;function s(r,a,o,f){i=r,t=o,e=-3*r+3*a-2*o-f,n=2*r-2*a+o+f}return{initCatmullRom:function(r,a,o,f,p){s(a,o,p*(o-r),p*(f-a))},initNonuniformCatmullRom:function(r,a,o,f,p,g,l){let m=(a-r)/p-(o-r)/(p+g)+(o-a)/g,u=(o-a)/g-(f-a)/(g+l)+(f-o)/l;m*=g,u*=g,s(a,o,m,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var br=new B,Lo=new pl,Do=new pl,Uo=new pl,Vr=class extends We{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),f=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:f===0&&o===r-1&&(o=r-2,f=1);let p,g;this.closed||o>0?p=s[(o-1)%r]:(br.subVectors(s[0],s[1]).add(s[0]),p=br);let l=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?g=s[(o+2)%r]:(br.subVectors(s[r-1],s[r-2]).add(s[r-1]),g=br),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(p.distanceToSquared(l),u),M=Math.pow(l.distanceToSquared(m),u),y=Math.pow(m.distanceToSquared(g),u);M<1e-4&&(M=1),x<1e-4&&(x=M),y<1e-4&&(y=M),Lo.initNonuniformCatmullRom(p.x,l.x,m.x,g.x,x,M,y),Do.initNonuniformCatmullRom(p.y,l.y,m.y,g.y,x,M,y),Uo.initNonuniformCatmullRom(p.z,l.z,m.z,g.z,x,M,y)}else this.curveType==="catmullrom"&&(Lo.initCatmullRom(p.x,l.x,m.x,g.x,this.tension),Do.initCatmullRom(p.y,l.y,m.y,g.y,this.tension),Uo.initCatmullRom(p.z,l.z,m.z,g.z,this.tension));return n.set(Lo.calc(f),Do.calc(f),Uo.calc(f)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,f=i*o;return(2*e-2*n+r+a)*f+(-3*e+3*n-2*r-a)*o+r*i+e}function Bu(i,t){let e=1-i;return e*e*t}function zu(i,t){return 2*(1-i)*i*t}function ku(i,t){return i*i*t}function xs(i,t,e,n){return Bu(i,t)+zu(i,e)+ku(i,n)}function Hu(i,t){let e=1-i;return e*e*e*t}function Vu(i,t){let e=1-i;return 3*e*e*i*t}function Gu(i,t){return 3*(1-i)*i*i*t}function Wu(i,t){return i*i*i*t}function ys(i,t,e,n,s){return Hu(i,t)+Vu(i,e)+Gu(i,n)+Wu(i,s)}var Ds=class extends We{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(t,s.x,r.x,a.x,o.x),ys(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends We{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(t,s.x,r.x,a.x,o.x),ys(t,s.y,r.y,a.y,o.y),ys(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Us=class extends We{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends We{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ns=class extends We{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(t,s.x,r.x,a.x),xs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends We{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(t,s.x,r.x,a.x),xs(t,s.y,r.y,a.y),xs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fs=class extends We{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,f=s[a===0?a:a-1],p=s[a],g=s[a>s.length-2?s.length-1:a+1],l=s[a>s.length-3?s.length-1:a+2];return n.set(Mc(o,f.x,p.x,g.x,l.x),Mc(o,f.y,p.y,g.y,l.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:Hr,CatmullRomCurve3:Vr,CubicBezierCurve:Ds,CubicBezierCurve3:Gr,EllipseCurve:qi,LineCurve:Us,LineCurve3:Wr,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:Xr,SplineCurve:Fs}),qr=class extends We{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],f=o.getLength(),p=f===0?0:1-a/f;return o.getPointAt(p,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,f=a.getPoints(o);for(let p=0;p<f.length;p++){let g=f[p];n&&n.equals(g)||(e.push(g),n=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ho[s.type]().fromJSON(s))}return this}},Os=class extends qr{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Us(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ns(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ds(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Fs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(t+o,e+f,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,f){let p=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+p,e+g,n,s,r,a,o,f),this}absellipse(t,e,n,s,r,a,o,f){let p=new qi(t,e,n,s,r,a,o,f);if(this.curves.length>0){let l=p.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(p);let g=p.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tn=class extends Os{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Os().fromJSON(s))}return this}};function Xu(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,f,p;if(n&&(r=$u(i,t,r,e)),i.length>80*e){o=1/0,f=1/0;let g=-1/0,l=-1/0;for(let m=e;m<s;m+=e){let u=i[m],x=i[m+1];u<o&&(o=u),x<f&&(f=x),u>g&&(g=u),x>l&&(l=x)}p=Math.max(g-o,l-f),p=p!==0?32767/p:0}return Bs(r,a,e,o,f,p,0),a}function xh(i,t,e,n,s){let r;if(s===od(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Sc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Sc(a/n|0,i[a],i[a+1],r);return r&&Yi(r,r.next)&&(ks(r),r=r.next),r}function oi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yi(e,e.next)||ue(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ed(i,n,s,r);let o=i;for(;i.prev!==i.next;){let f=i.prev,p=i.next;if(r?Yu(i,n,s,r):qu(i)){t.push(f.i,i.i,p.i),ks(i),i=p.next,o=p.next;continue}if(i=p,i===o){a?a===1?(i=Zu(oi(i),t),Bs(i,t,e,n,s,r,2)):a===2&&Ju(i,t,e,n,s,r):Bs(oi(i),t,e,n,s,r,1);break}}}function qu(i){let t=i.prev,e=i,n=i.next;if(ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,f=e.y,p=n.y,g=Math.min(s,r,a),l=Math.min(o,f,p),m=Math.max(s,r,a),u=Math.max(o,f,p),x=n.next;for(;x!==t;){if(x.x>=g&&x.x<=m&&x.y>=l&&x.y<=u&&_s(s,o,r,f,a,p,x.x,x.y)&&ue(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Yu(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ue(s,r,a)>=0)return!1;let o=s.x,f=r.x,p=a.x,g=s.y,l=r.y,m=a.y,u=Math.min(o,f,p),x=Math.min(g,l,m),M=Math.max(o,f,p),y=Math.max(g,l,m),_=Vo(u,x,t,e,n),C=Vo(M,y,t,e,n),A=i.prevZ,S=i.nextZ;for(;A&&A.z>=_&&S&&S.z<=C;){if(A.x>=u&&A.x<=M&&A.y>=x&&A.y<=y&&A!==s&&A!==a&&_s(o,g,f,l,p,m,A.x,A.y)&&ue(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=u&&S.x<=M&&S.y>=x&&S.y<=y&&S!==s&&S!==a&&_s(o,g,f,l,p,m,S.x,S.y)&&ue(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=_;){if(A.x>=u&&A.x<=M&&A.y>=x&&A.y<=y&&A!==s&&A!==a&&_s(o,g,f,l,p,m,A.x,A.y)&&ue(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=C;){if(S.x>=u&&S.x<=M&&S.y>=x&&S.y<=y&&S!==s&&S!==a&&_s(o,g,f,l,p,m,S.x,S.y)&&ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Zu(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Yi(n,s)&&vh(n,e,e.next,s)&&zs(n,s)&&zs(s,n)&&(t.push(n.i,e.i,s.i),ks(e),ks(e.next),e=i=s),e=e.next}while(e!==i);return oi(e)}function Ju(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sd(a,o)){let f=Mh(a,o);a=oi(a,a.next),f=oi(f,f.next),Bs(a,t,e,n,s,r,0),Bs(f,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $u(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,f=r<a-1?t[r+1]*n:i.length,p=xh(i,o,f,n,!1);p===p.next&&(p.steiner=!0),s.push(id(p))}s.sort(Ku);for(let r=0;r<s.length;r++)e=Qu(s[r],e);return e}function Ku(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Qu(i,t){let e=ju(i,t);if(!e)return t;let n=Mh(e,i);return oi(n,n.next),oi(e,e.next)}function ju(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Yi(i,e))return e;do{if(Yi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let l=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=n&&l>r&&(r=l,a=e.x<e.next.x?e:e.next,l===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,f=a.x,p=a.y,g=1/0;e=a;do{if(n>=e.x&&e.x>=f&&n!==e.x&&yh(s<p?n:r,s,f,p,s<p?r:n,s,e.x,e.y)){let l=Math.abs(s-e.y)/(n-e.x);zs(e,i)&&(l<g||l===g&&(e.x>a.x||e.x===a.x&&td(a,e)))&&(a=e,g=l)}e=e.next}while(e!==o);return a}function td(i,t){return ue(i.prev,i,t.prev)<0&&ue(t.next,i,i.next)<0}function ed(i,t,e,n){let s=i;do s.z===0&&(s.z=Vo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,nd(s)}function nd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let p=0;p<e&&(o++,a=a.nextZ,!!a);p++);let f=e;for(;o>0||f>0&&a;)o!==0&&(f===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Vo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function id(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function _s(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&yh(i,t,e,n,s,r,a,o)}function sd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rd(i,t)&&(zs(i,t)&&zs(t,i)&&ad(i,t)&&(ue(i.prev,i,t.prev)||ue(i,t.prev,t))||Yi(i,t)&&ue(i.prev,i,i.next)>0&&ue(t.prev,t,t.next)>0)}function ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yi(i,t){return i.x===t.x&&i.y===t.y}function vh(i,t,e,n){let s=Tr(ue(i,t,e)),r=Tr(ue(i,t,n)),a=Tr(ue(e,n,i)),o=Tr(ue(e,n,t));return!!(s!==r&&a!==o||s===0&&Er(i,e,t)||r===0&&Er(i,n,t)||a===0&&Er(e,i,n)||o===0&&Er(e,t,n))}function Er(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tr(i){return i>0?1:i<0?-1:0}function rd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zs(i,t){return ue(i.prev,i,i.next)<0?ue(i,t,i.next)>=0&&ue(i,i.prev,t)>=0:ue(i,t,i.prev)<0||ue(i,i.next,t)<0}function ad(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mh(i,t){let e=Go(i.i,i.x,i.y),n=Go(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sc(i,t,e,n){let s=Go(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Go(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function od(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wo=class{static triangulate(t,e,n=2){return Xu(t,e,n)}},ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bc(t),Ec(n,t);let a=t.length;e.forEach(bc);for(let f=0;f<e.length;f++)s.push(a),a+=e[f].length,Ec(n,e[f]);let o=Wo.triangulate(n,s);for(let f=0;f<o.length;f+=3)r.push(o.slice(f,f+3));return r}};function bc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ec(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hn=class i extends Fe{constructor(t=new Tn([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,f=t.length;o<f;o++){let p=t[o];a(p)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let f=[],p=e.curveSegments!==void 0?e.curveSegments:12,g=e.steps!==void 0?e.steps:1,l=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:u-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:ld,A,S=!1,P,I,U,O;_&&(A=_.getSpacedPoints(g),S=!0,m=!1,P=_.computeFrenetFrames(g,!1),I=new B,U=new B,O=new B),m||(y=0,u=0,x=0,M=0);let w=o.extractPoints(p),b=w.shape,D=w.holes;if(!ii.isClockWise(b)){b=b.reverse();for(let ot=0,it=D.length;ot<it;ot++){let st=D[ot];ii.isClockWise(st)&&(D[ot]=st.reverse())}}function J(ot){let st=10000000000000001e-36,$=ot[0];for(let vt=1;vt<=ot.length;vt++){let ft=vt%ot.length,yt=ot[ft],Ht=yt.x-$.x,d=yt.y-$.y,h=Ht*Ht+d*d,c=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs($.x),Math.abs($.y)),v=st*c*c;if(h<=v){ot.splice(ft,1),vt--;continue}$=yt}}J(b),D.forEach(J);let K=D.length,Q=b;for(let ot=0;ot<K;ot++){let it=D[ot];b=b.concat(it)}function Z(ot,it,st){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(it,st)}let ut=b.length;function W(ot,it,st){let $,vt,ft,yt=ot.x-it.x,Ht=ot.y-it.y,d=st.x-ot.x,h=st.y-ot.y,c=yt*yt+Ht*Ht,v=yt*h-Ht*d;if(Math.abs(v)>Number.EPSILON){let E=Math.sqrt(c),N=Math.sqrt(d*d+h*h),R=it.x-Ht/E,G=it.y+yt/E,z=st.x-h/N,tt=st.y+d/N,j=((z-R)*h-(tt-G)*d)/(yt*h-Ht*d);$=R+yt*j-ot.x,vt=G+Ht*j-ot.y;let X=$*$+vt*vt;if(X<=2)return new pt($,vt);ft=Math.sqrt(X/2)}else{let E=!1;yt>Number.EPSILON?d>Number.EPSILON&&(E=!0):yt<-Number.EPSILON?d<-Number.EPSILON&&(E=!0):Math.sign(Ht)===Math.sign(h)&&(E=!0),E?($=-Ht,vt=yt,ft=Math.sqrt(c)):($=yt,vt=Ht,ft=Math.sqrt(c/2))}return new pt($/ft,vt/ft)}let Mt=[];for(let ot=0,it=Q.length,st=it-1,$=ot+1;ot<it;ot++,st++,$++)st===it&&(st=0),$===it&&($=0),Mt[ot]=W(Q[ot],Q[st],Q[$]);let bt=[],Tt,Dt=Mt.concat();for(let ot=0,it=K;ot<it;ot++){let st=D[ot];Tt=[];for(let $=0,vt=st.length,ft=vt-1,yt=$+1;$<vt;$++,ft++,yt++)ft===vt&&(ft=0),yt===vt&&(yt=0),Tt[$]=W(st[$],st[ft],st[yt]);bt.push(Tt),Dt=Dt.concat(Tt)}let zt;if(y===0)zt=ii.triangulateShape(Q,D);else{let ot=[],it=[];for(let st=0;st<y;st++){let $=st/y,vt=u*Math.cos($*Math.PI/2),ft=x*Math.sin($*Math.PI/2)+M;for(let yt=0,Ht=Q.length;yt<Ht;yt++){let d=Z(Q[yt],Mt[yt],ft);Lt(d.x,d.y,-vt),$===0&&ot.push(d)}for(let yt=0,Ht=K;yt<Ht;yt++){let d=D[yt];Tt=bt[yt];let h=[];for(let c=0,v=d.length;c<v;c++){let E=Z(d[c],Tt[c],ft);Lt(E.x,E.y,-vt),$===0&&h.push(E)}$===0&&it.push(h)}}zt=ii.triangulateShape(ot,it)}let Xt=zt.length,$t=x+M;for(let ot=0;ot<ut;ot++){let it=m?Z(b[ot],Dt[ot],$t):b[ot];S?(U.copy(P.normals[0]).multiplyScalar(it.x),I.copy(P.binormals[0]).multiplyScalar(it.y),O.copy(A[0]).add(U).add(I),Lt(O.x,O.y,O.z)):Lt(it.x,it.y,0)}for(let ot=1;ot<=g;ot++)for(let it=0;it<ut;it++){let st=m?Z(b[it],Dt[it],$t):b[it];S?(U.copy(P.normals[ot]).multiplyScalar(st.x),I.copy(P.binormals[ot]).multiplyScalar(st.y),O.copy(A[ot]).add(U).add(I),Lt(O.x,O.y,O.z)):Lt(st.x,st.y,l/g*ot)}for(let ot=y-1;ot>=0;ot--){let it=ot/y,st=u*Math.cos(it*Math.PI/2),$=x*Math.sin(it*Math.PI/2)+M;for(let vt=0,ft=Q.length;vt<ft;vt++){let yt=Z(Q[vt],Mt[vt],$);Lt(yt.x,yt.y,l+st)}for(let vt=0,ft=D.length;vt<ft;vt++){let yt=D[vt];Tt=bt[vt];for(let Ht=0,d=yt.length;Ht<d;Ht++){let h=Z(yt[Ht],Tt[Ht],$);S?Lt(h.x,h.y+A[g-1].y,A[g-1].x+st):Lt(h.x,h.y,l+st)}}}nt(),ct();function nt(){let ot=s.length/3;if(m){let it=0,st=ut*it;for(let $=0;$<Xt;$++){let vt=zt[$];It(vt[2]+st,vt[1]+st,vt[0]+st)}it=g+y*2,st=ut*it;for(let $=0;$<Xt;$++){let vt=zt[$];It(vt[0]+st,vt[1]+st,vt[2]+st)}}else{for(let it=0;it<Xt;it++){let st=zt[it];It(st[2],st[1],st[0])}for(let it=0;it<Xt;it++){let st=zt[it];It(st[0]+ut*g,st[1]+ut*g,st[2]+ut*g)}}n.addGroup(ot,s.length/3-ot,0)}function ct(){let ot=s.length/3,it=0;At(Q,it),it+=Q.length;for(let st=0,$=D.length;st<$;st++){let vt=D[st];At(vt,it),it+=vt.length}n.addGroup(ot,s.length/3-ot,1)}function At(ot,it){let st=ot.length;for(;--st>=0;){let $=st,vt=st-1;vt<0&&(vt=ot.length-1);for(let ft=0,yt=g+y*2;ft<yt;ft++){let Ht=ut*ft,d=ut*(ft+1),h=it+$+Ht,c=it+vt+Ht,v=it+vt+d,E=it+$+d;qt(h,c,v,E)}}}function Lt(ot,it,st){f.push(ot),f.push(it),f.push(st)}function It(ot,it,st){Yt(ot),Yt(it),Yt(st);let $=s.length/3,vt=C.generateTopUV(n,s,$-3,$-2,$-1);L(vt[0]),L(vt[1]),L(vt[2])}function qt(ot,it,st,$){Yt(ot),Yt(it),Yt($),Yt(it),Yt(st),Yt($);let vt=s.length/3,ft=C.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);L(ft[0]),L(ft[1]),L(ft[3]),L(ft[1]),L(ft[2]),L(ft[3])}function Yt(ot){s.push(f[ot*3+0]),s.push(f[ot*3+1]),s.push(f[ot*3+2])}function L(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ho[s.type]().fromJSON(s)),new i(n,t.options)}},ld={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],f=t[n*3+1],p=t[s*3],g=t[s*3+1];return[new pt(r,a),new pt(o,f),new pt(p,g)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],f=t[e*3+2],p=t[n*3],g=t[n*3+1],l=t[n*3+2],m=t[s*3],u=t[s*3+1],x=t[s*3+2],M=t[r*3],y=t[r*3+1],_=t[r*3+2];return Math.abs(o-g)<Math.abs(a-p)?[new pt(a,1-f),new pt(p,1-l),new pt(m,1-x),new pt(M,1-_)]:[new pt(o,1-f),new pt(g,1-l),new pt(u,1-x),new pt(y,1-_)]}};function cd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hs=class i extends kr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Vs=class i extends Fe{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);let r=[],a=[],o=[],f=[],p=[],g=1/e,l=new B,m=new pt,u=new B,x=new B,M=new B,y=0,_=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:y=t[C+1].x-t[C].x,_=t[C+1].y-t[C].y,u.x=_*1,u.y=-y,u.z=_*0,M.copy(u),u.normalize(),f.push(u.x,u.y,u.z);break;case t.length-1:f.push(M.x,M.y,M.z);break;default:y=t[C+1].x-t[C].x,_=t[C+1].y-t[C].y,u.x=_*1,u.y=-y,u.z=_*0,x.copy(u),u.x+=M.x,u.y+=M.y,u.z+=M.z,u.normalize(),f.push(u.x,u.y,u.z),M.copy(x)}for(let C=0;C<=e;C++){let A=n+C*g*s,S=Math.sin(A),P=Math.cos(A);for(let I=0;I<=t.length-1;I++){l.x=t[I].x*S,l.y=t[I].y,l.z=t[I].x*P,a.push(l.x,l.y,l.z),m.x=C/e,m.y=I/(t.length-1),o.push(m.x,m.y);let U=f[3*I+0]*S,O=f[3*I+1],w=f[3*I+0]*P;p.push(U,O,w)}}for(let C=0;C<e;C++)for(let A=0;A<t.length-1;A++){let S=A+C*t.length,P=S,I=S+t.length,U=S+t.length+1,O=S+1;r.push(P,I,O),r.push(U,O,I)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(p,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var li=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),f=Math.floor(s),p=o+1,g=f+1,l=t/o,m=e/f,u=[],x=[],M=[],y=[];for(let _=0;_<g;_++){let C=_*m-a;for(let A=0;A<p;A++){let S=A*l-r;x.push(S,-C,0),M.push(0,0,1),y.push(A/o),y.push(1-_/f)}}for(let _=0;_<f;_++)for(let C=0;C<o;C++){let A=C+p*_,S=C+p*(_+1),P=C+1+p*(_+1),I=C+1+p*_;u.push(A,S,I),u.push(S,P,I)}this.setIndex(u),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zi=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let f=Math.min(a+o,Math.PI),p=0,g=[],l=new B,m=new B,u=[],x=[],M=[],y=[];for(let _=0;_<=n;_++){let C=[],A=_/n,S=0;_===0&&a===0?S=.5/e:_===n&&f===Math.PI&&(S=-.5/e);for(let P=0;P<=e;P++){let I=P/e;l.x=-t*Math.cos(s+I*r)*Math.sin(a+A*o),l.y=t*Math.cos(a+A*o),l.z=t*Math.sin(s+I*r)*Math.sin(a+A*o),x.push(l.x,l.y,l.z),m.copy(l).normalize(),M.push(m.x,m.y,m.z),y.push(I+S,1-A),C.push(p++)}g.push(C)}for(let _=0;_<n;_++)for(let C=0;C<e;C++){let A=g[_][C+1],S=g[_][C],P=g[_+1][C],I=g[_+1][C+1];(_!==0||a>0)&&u.push(A,S,I),(_!==n-1||f<Math.PI)&&u.push(S,P,I)}this.setIndex(u),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class i extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],f=[],p=[],g=new B,l=new B,m=new B;for(let u=0;u<=n;u++)for(let x=0;x<=s;x++){let M=x/s*r,y=u/n*Math.PI*2;l.x=(t+e*Math.cos(y))*Math.cos(M),l.y=(t+e*Math.cos(y))*Math.sin(M),l.z=e*Math.sin(y),o.push(l.x,l.y,l.z),g.x=t*Math.cos(M),g.y=t*Math.sin(M),m.subVectors(l,g).normalize(),f.push(m.x,m.y,m.z),p.push(x/s),p.push(u/n)}for(let u=1;u<=n;u++)for(let x=1;x<=s;x++){let M=(s+1)*u+x-1,y=(s+1)*(u-1)+x-1,_=(s+1)*(u-1)+x,C=(s+1)*u+x;a.push(M,y,C),a.push(y,_,C)}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Gs=class extends zn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Wt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Yr=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zr=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let f=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jr=class extends ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fo,endingEnd:Fo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],f=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oo:r=t,o=2*e-n;break;case Bo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(f===void 0)switch(this.getSettings_().endingEnd){case Oo:a=t,f=2*n-e;break;case Bo:a=1,f=n+s[1]-s[0];break;default:a=t-1,f=e}let p=(n-e)*.5,g=this.valueSize;this._weightPrev=p/(e-o),this._weightNext=p/(f-n),this._offsetPrev=r*g,this._offsetNext=a*g}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=t*o,p=f-o,g=this._offsetPrev,l=this._offsetNext,m=this._weightPrev,u=this._weightNext,x=(n-e)/(s-e),M=x*x,y=M*x,_=-m*y+2*m*M-m*x,C=(1+m)*y+(-1.5-2*m)*M+(-.5+m)*x+1,A=(-1-u)*y+(1.5+u)*M+.5*x,S=u*y-u*M;for(let P=0;P!==o;++P)r[P]=_*a[g+P]+C*a[p+P]+A*a[f+P]+S*a[l+P];return r}},$r=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=t*o,p=f-o,g=(n-e)/(s-e),l=1-g;for(let m=0;m!==o;++m)r[m]=a[p+m]*l+a[f+m]*g;return r}},Kr=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wr(e,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wr(t.times,Array),values:wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $r(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case Lr:e=this.InterpolantFactoryMethodLinear;break;case Ar:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return Ar}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let f=n[o];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,f),t=!1;break}if(a!==null&&a>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,f,a),t=!1;break}a=f}if(s!==void 0&&hd(s))for(let o=0,f=s.length;o!==f;++o){let p=s[o];if(isNaN(p)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,p),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ar,r=t.length-1,a=1;for(let o=1;o<r;++o){let f=!1,p=t[o],g=t[o+1];if(p!==g&&(o!==1||p!==t[0]))if(s)f=!0;else{let l=o*n,m=l-n,u=l+n;for(let x=0;x!==n;++x){let M=e[l+x];if(M!==e[m+x]||M!==e[u+x]){f=!0;break}}}if(f){if(o!==a){t[a]=t[o];let l=o*n,m=a*n;for(let u=0;u!==n;++u)e[m+u]=e[l+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,f=a*n,p=0;p!==n;++p)e[f+p]=e[o+p];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=Lr;var Gn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=vs;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Qr.prototype.ValueTypeName="color";var jr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};jr.prototype.ValueTypeName="number";var ta=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=(n-e)/(s-e),p=t*o;for(let g=p+o;p!==g;p+=4)bn.slerpFlat(r,0,a,p-o,a,p,f);return r}},Ws=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=vs;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};ea.prototype.ValueTypeName="vector";var na=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,f,p=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(g){o++,r===!1&&s.onStart!==void 0&&s.onStart(g,a,o),r=!0},this.itemEnd=function(g){a++,s.onProgress!==void 0&&s.onProgress(g,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return f?f(g):g},this.setURLModifier=function(g){return f=g,this},this.addHandler=function(g,l){return p.push(g,l),this},this.removeHandler=function(g){let l=p.indexOf(g);return l!==-1&&p.splice(l,2),this},this.getHandler=function(g){for(let l=0,m=p.length;l<m;l+=2){let u=p[l],x=p[l+1];if(u.global&&(u.lastIndex=0),u.test(g))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sh=new na,ia=class{constructor(t){this.manager=t!==void 0?t:Sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ji=class extends Xs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},No=new pe,Tc=new B,wc=new B,Xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tc),wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wc),e.updateMatrixWorld(),No.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(No)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qs=class extends Rs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,f=s-e;if(this.view!==null&&this.view.enabled){let p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=p*this.view.offsetX,a=r+p*this.view.width,o-=g*this.view.offsetY,f=o-g*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qo=class extends Xo{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$i=class extends Xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new qo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var sa=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ml="\\[\\]\\.:\\/",ud=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",dd="[^"+ml.replace("\\.","")+"]",fd=/((?:WC+[\/:])*)/.source.replace("WC",gl),pd=/(WCOD+)?/.source.replace("WCOD",dd),md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),_d=new RegExp("^"+fd+pd+md+gd+"$"),xd=["material","materials","bones","map"],Yo=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ud,"")}static parseTrackName(t){let e=_d.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let f=n(o.children);if(f)return f}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let p=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let g=0;g<t.length;g++)if(t[g].name===p){p=g;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(p!==void 0){if(t[p]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[p]}}let a=t[s];if(a===void 0){let p=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+p+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Yo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ug=new Float32Array(1);function _l(i,t,e,n){let s=yd(n);switch(e){case rl:return i*t;case ol:return i*t/s.components*s.byteLength;case xa:return i*t/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case ya:return i*t*2/s.components*s.byteLength;case al:return i*t*3/s.components*s.byteLength;case Le:return i*t*4/s.components*s.byteLength;case va:return i*t*4/s.components*s.byteLength;case Js:case $s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ks:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:case Ea:return Math.max(i,16)*Math.max(t,8)/4;case Ma:case ba:return Math.max(i,8)*Math.max(t,8)/2;case Ta:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Va:case Ga:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xa:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ya:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yd(i){switch(i){case sn:case el:return{byteLength:1,components:1};case Ki:case nl:case Qi:return{byteLength:2,components:1};case ga:case _a:return{byteLength:2,components:4};case qn:case ma:case un:return{byteLength:4,components:1};case il:case sl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Md(i){let t=new WeakMap;function e(o,f){let p=o.array,g=o.usage,l=p.byteLength,m=i.createBuffer();i.bindBuffer(f,m),i.bufferData(f,p,g),o.onUploadCallback();let u;if(p instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)u=i.HALF_FLOAT;else if(p instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)u=i.SHORT;else if(p instanceof Uint32Array)u=i.UNSIGNED_INT;else if(p instanceof Int32Array)u=i.INT;else if(p instanceof Int8Array)u=i.BYTE;else if(p instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:m,type:u,bytesPerElement:p.BYTES_PER_ELEMENT,version:o.version,size:l}}function n(o,f,p){let g=f.array,l=f.updateRanges;if(i.bindBuffer(p,o),l.length===0)i.bufferSubData(p,0,g);else{l.sort((u,x)=>u.start-x.start);let m=0;for(let u=1;u<l.length;u++){let x=l[m],M=l[u];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++m,l[m]=M)}l.length=m+1;for(let u=0,x=l.length;u<x;u++){let M=l[u];i.bufferSubData(p,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=t.get(o);f&&(i.deleteBuffer(f.buffer),t.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let g=t.get(o);(!g||g.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let p=t.get(o);if(p===void 0)t.set(o,e(o,f));else if(p.version<o.version){if(p.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,o,f),p.version=o.version}}return{get:s,remove:r,update:a}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,Cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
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
}`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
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
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,Mf=`struct PhysicalMaterial {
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
}`,Sf=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,Df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,op=`float getShadowMask() {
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
}`,lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`#include <common>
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
}`,Cp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Pp=`#define DISTANCE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#define LAMBERT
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
}`,zp=`#define LAMBERT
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
}`,kp=`#define MATCAP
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
}`,Hp=`#define MATCAP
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
}`,Vp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,Wp=`#define PHONG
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
}`,Xp=`#define PHONG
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
}`,qp=`#define STANDARD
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
}`,Yp=`#define STANDARD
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
}`,Zp=`#define TOON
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
}`,Jp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,jp=`uniform vec3 color;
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
}`,tm=`uniform float rotation;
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
}`,em=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Sd,alphahash_pars_fragment:bd,alphamap_fragment:Ed,alphamap_pars_fragment:Td,alphatest_fragment:wd,alphatest_pars_fragment:Ad,aomap_fragment:Rd,aomap_pars_fragment:Cd,batching_pars_vertex:Id,batching_vertex:Pd,begin_vertex:Ld,beginnormal_vertex:Dd,bsdfs:Ud,iridescence_fragment:Nd,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:kd,color_fragment:Hd,color_pars_fragment:Vd,color_pars_vertex:Gd,color_vertex:Wd,common:Xd,cube_uv_reflection_fragment:qd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Zd,displacementmap_vertex:Jd,emissivemap_fragment:$d,emissivemap_pars_fragment:Kd,colorspace_fragment:Qd,colorspace_pars_fragment:jd,envmap_fragment:tf,envmap_common_pars_fragment:ef,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:rf,fog_vertex:af,fog_pars_vertex:of,fog_fragment:lf,fog_pars_fragment:cf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:uf,lights_lambert_fragment:df,lights_lambert_pars_fragment:ff,lights_pars_begin:pf,lights_toon_fragment:gf,lights_toon_pars_fragment:_f,lights_phong_fragment:xf,lights_phong_pars_fragment:yf,lights_physical_fragment:vf,lights_physical_pars_fragment:Mf,lights_fragment_begin:Sf,lights_fragment_maps:bf,lights_fragment_end:Ef,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Rf,map_fragment:Cf,map_pars_fragment:If,map_particle_fragment:Pf,map_particle_pars_fragment:Lf,metalnessmap_fragment:Df,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Nf,morphcolor_vertex:Ff,morphnormal_vertex:Of,morphtarget_pars_vertex:Bf,morphtarget_vertex:zf,normal_fragment_begin:kf,normal_fragment_maps:Hf,normal_pars_fragment:Vf,normal_pars_vertex:Gf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:Jf,opaque_fragment:$f,packing:Kf,premultiplied_alpha_fragment:Qf,project_vertex:jf,dithering_fragment:tp,dithering_pars_fragment:ep,roughnessmap_fragment:np,roughnessmap_pars_fragment:ip,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:rp,shadowmap_vertex:ap,shadowmask_pars_fragment:op,skinbase_vertex:lp,skinning_pars_vertex:cp,skinning_vertex:hp,skinnormal_vertex:up,specularmap_fragment:dp,specularmap_pars_fragment:fp,tonemapping_fragment:pp,tonemapping_pars_fragment:mp,transmission_fragment:gp,transmission_pars_fragment:_p,uv_pars_fragment:xp,uv_pars_vertex:yp,uv_vertex:vp,worldpos_vertex:Mp,background_vert:Sp,background_frag:bp,backgroundCube_vert:Ep,backgroundCube_frag:Tp,cube_vert:wp,cube_frag:Ap,depth_vert:Rp,depth_frag:Cp,distanceRGBA_vert:Ip,distanceRGBA_frag:Pp,equirect_vert:Lp,equirect_frag:Dp,linedashed_vert:Up,linedashed_frag:Np,meshbasic_vert:Fp,meshbasic_frag:Op,meshlambert_vert:Bp,meshlambert_frag:zp,meshmatcap_vert:kp,meshmatcap_frag:Hp,meshnormal_vert:Vp,meshnormal_frag:Gp,meshphong_vert:Wp,meshphong_frag:Xp,meshphysical_vert:qp,meshphysical_frag:Yp,meshtoon_vert:Zp,meshtoon_frag:Jp,points_vert:$p,points_frag:Kp,shadow_vert:Qp,shadow_frag:jp,sprite_vert:tm,sprite_frag:em},St={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},dn={basic:{uniforms:Ae([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ae([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ae([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ae([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ae([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ae([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ae([St.points,St.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ae([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ae([St.common,St.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ae([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ae([St.sprite,St.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ae([St.common,St.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ae([St.lights,St.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};dn.physical={uniforms:Ae([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Ja={r:0,b:0,g:0},fi=new ln,nm=new pe;function im(i,t,e,n,s,r,a){let o=new Wt(0),f=r===!0?0:1,p,g,l=null,m=0,u=null;function x(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?e:t).get(S)),S}function M(A){let S=!1,P=x(A);P===null?_(o,f):P&&P.isColor&&(_(P,1),S=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,S){let P=x(S);P&&(P.isCubeTexture||P.mapping===Ys)?(g===void 0&&(g=new Me(new kn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:di(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(I,U,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),fi.copy(S.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),g.material.uniforms.envMap.value=P,g.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(nm.makeRotationFromEuler(fi)),g.material.toneMapped=ee.getTransfer(P.colorSpace)!==ie,(l!==P||m!==P.version||u!==i.toneMapping)&&(g.material.needsUpdate=!0,l=P,m=P.version,u=i.toneMapping),g.layers.enableAll(),A.unshift(g,g.geometry,g.material,0,0,null)):P&&P.isTexture&&(p===void 0&&(p=new Me(new li(2,2),new en({name:"BackgroundMaterial",uniforms:di(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=P,p.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,p.material.toneMapped=ee.getTransfer(P.colorSpace)!==ie,P.matrixAutoUpdate===!0&&P.updateMatrix(),p.material.uniforms.uvTransform.value.copy(P.matrix),(l!==P||m!==P.version||u!==i.toneMapping)&&(p.material.needsUpdate=!0,l=P,m=P.version,u=i.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function _(A,S){A.getRGB(Ja,fl(i)),n.buffers.color.setClear(Ja.r,Ja.g,Ja.b,S,a)}function C(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),f=S,_(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(A){f=A,_(o,f)},render:M,addToRenderList:y,dispose:C}}function sm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(b,D,V,J,K){let Q=!1,Z=l(J,V,D);r!==Z&&(r=Z,p(r.object)),Q=u(b,J,V,K),Q&&x(b,J,V,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,S(b,D,V,J),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function f(){return i.createVertexArray()}function p(b){return i.bindVertexArray(b)}function g(b){return i.deleteVertexArray(b)}function l(b,D,V){let J=V.wireframe===!0,K=n[b.id];K===void 0&&(K={},n[b.id]=K);let Q=K[D.id];Q===void 0&&(Q={},K[D.id]=Q);let Z=Q[J];return Z===void 0&&(Z=m(f()),Q[J]=Z),Z}function m(b){let D=[],V=[],J=[];for(let K=0;K<e;K++)D[K]=0,V[K]=0,J[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:J,object:b,attributes:{},index:null}}function u(b,D,V,J){let K=r.attributes,Q=D.attributes,Z=0,ut=V.getAttributes();for(let W in ut)if(ut[W].location>=0){let bt=K[W],Tt=Q[W];if(Tt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(Tt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(Tt=b.instanceColor)),bt===void 0||bt.attribute!==Tt||Tt&&bt.data!==Tt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==J}function x(b,D,V,J){let K={},Q=D.attributes,Z=0,ut=V.getAttributes();for(let W in ut)if(ut[W].location>=0){let bt=Q[W];bt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor));let Tt={};Tt.attribute=bt,bt&&bt.data&&(Tt.data=bt.data),K[W]=Tt,Z++}r.attributes=K,r.attributesNum=Z,r.index=J}function M(){let b=r.newAttributes;for(let D=0,V=b.length;D<V;D++)b[D]=0}function y(b){_(b,0)}function _(b,D){let V=r.newAttributes,J=r.enabledAttributes,K=r.attributeDivisors;V[b]=1,J[b]===0&&(i.enableVertexAttribArray(b),J[b]=1),K[b]!==D&&(i.vertexAttribDivisor(b,D),K[b]=D)}function C(){let b=r.newAttributes,D=r.enabledAttributes;for(let V=0,J=D.length;V<J;V++)D[V]!==b[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function A(b,D,V,J,K,Q,Z){Z===!0?i.vertexAttribIPointer(b,D,V,K,Q):i.vertexAttribPointer(b,D,V,J,K,Q)}function S(b,D,V,J){M();let K=J.attributes,Q=V.getAttributes(),Z=D.defaultAttributeValues;for(let ut in Q){let W=Q[ut];if(W.location>=0){let Mt=K[ut];if(Mt===void 0&&(ut==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),ut==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),Mt!==void 0){let bt=Mt.normalized,Tt=Mt.itemSize,Dt=t.get(Mt);if(Dt===void 0)continue;let zt=Dt.buffer,Xt=Dt.type,$t=Dt.bytesPerElement,nt=Xt===i.INT||Xt===i.UNSIGNED_INT||Mt.gpuType===ma;if(Mt.isInterleavedBufferAttribute){let ct=Mt.data,At=ct.stride,Lt=Mt.offset;if(ct.isInstancedInterleavedBuffer){for(let It=0;It<W.locationSize;It++)_(W.location+It,ct.meshPerAttribute);b.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let It=0;It<W.locationSize;It++)y(W.location+It);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let It=0;It<W.locationSize;It++)A(W.location+It,Tt/W.locationSize,Xt,bt,At*$t,(Lt+Tt/W.locationSize*It)*$t,nt)}else{if(Mt.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)_(W.location+ct,Mt.meshPerAttribute);b.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let ct=0;ct<W.locationSize;ct++)y(W.location+ct);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let ct=0;ct<W.locationSize;ct++)A(W.location+ct,Tt/W.locationSize,Xt,bt,Tt*$t,Tt/W.locationSize*ct*$t,nt)}}else if(Z!==void 0){let bt=Z[ut];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(W.location,bt);break;case 3:i.vertexAttrib3fv(W.location,bt);break;case 4:i.vertexAttrib4fv(W.location,bt);break;default:i.vertexAttrib1fv(W.location,bt)}}}}C()}function P(){O();for(let b in n){let D=n[b];for(let V in D){let J=D[V];for(let K in J)g(J[K].object),delete J[K];delete D[V]}delete n[b]}}function I(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let V in D){let J=D[V];for(let K in J)g(J[K].object),delete J[K];delete D[V]}delete n[b.id]}function U(b){for(let D in n){let V=n[D];if(V[b.id]===void 0)continue;let J=V[b.id];for(let K in J)g(J[K].object),delete J[K];delete V[b.id]}}function O(){w(),a=!0,r!==s&&(r=s,p(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:y,disableUnusedAttributes:C}}function rm(i,t,e){let n;function s(p){n=p}function r(p,g){i.drawArrays(n,p,g),e.update(g,n,1)}function a(p,g,l){l!==0&&(i.drawArraysInstanced(n,p,g,l),e.update(g,n,l))}function o(p,g,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,p,0,g,0,l);let u=0;for(let x=0;x<l;x++)u+=g[x];e.update(u,n,1)}function f(p,g,l,m){if(l===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<p.length;x++)a(p[x],g[x],m[x]);else{u.multiDrawArraysInstancedWEBGL(n,p,0,g,0,m,0,l);let x=0;for(let M=0;M<l;M++)x+=g[M]*m[M];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function am(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==Le&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let O=U===Qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==sn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==un&&!O)}function f(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=e.precision!==void 0?e.precision:"highp",g=f(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);let l=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=x>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:p,logarithmicDepthBuffer:l,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:C,maxVaryings:A,maxFragmentUniforms:S,vertexTextures:P,maxSamples:I}}function om(i){let t=this,e=null,n=0,s=!1,r=!1,a=new an,o=new Vt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(l,m){let u=l.length!==0||m||n!==0||s;return s=m,n=l.length,u},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,m){e=g(l,m,0)},this.setState=function(l,m,u){let x=l.clippingPlanes,M=l.clipIntersection,y=l.clipShadows,_=i.get(l);if(!s||x===null||x.length===0||r&&!y)r?g(null):p();else{let C=r?0:n,A=C*4,S=_.clippingState||null;f.value=S,S=g(x,m,A,u);for(let P=0;P!==A;++P)S[P]=e[P];_.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=C}};function p(){f.value!==e&&(f.value=e,f.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function g(l,m,u,x){let M=l!==null?l.length:0,y=null;if(M!==0){if(y=f.value,x!==!0||y===null){let _=u+M*4,C=m.matrixWorldInverse;o.getNormalMatrix(C),(y===null||y.length<_)&&(y=new Float32Array(_));for(let A=0,S=u;A!==M;++A,S+=4)a.copy(l[A]).applyMatrix4(C,o),a.normal.toArray(y,S),y[S+3]=a.constant}f.value=y,f.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,y}}function lm(i){let t=new WeakMap;function e(a,o){return o===da?a.mapping=hi:o===fa&&(a.mapping=ui),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===da||o===fa)if(t.has(a)){let f=t.get(a).texture;return e(f,a.mapping)}else{let f=a.image;if(f&&f.height>0){let p=new zr(f.height);return p.fromEquirectangularTexture(i,a),t.set(a,p),a.addEventListener("dispose",s),e(p.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let f=t.get(o);f!==void 0&&(t.delete(o),f.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var is=4,bh=[.125,.215,.35,.446,.526,.582],gi=20,xl=new qs,Eh=new Wt,yl=null,vl=0,Ml=0,Sl=!1,mi=(1+Math.sqrt(5))/2,ns=1/mi,Th=[new B(-mi,ns,0),new B(mi,ns,0),new B(-ns,0,mi),new B(ns,0,mi),new B(0,mi,-ns),new B(0,mi,ns),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],cm=new B,Qa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=cm}=r;yl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(t,n,s,f,o),e>0&&this._blur(f,0,0,e),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yl,vl,Ml),this._renderer.xr.enabled=Sl,t.scissorTest=!1,$a(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hi||t.mapping===ui?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Qi,format:Le,colorSpace:ai,depthBuffer:!1},s=wh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hm(r)),this._blurMaterial=um(r,t,e)}return s}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,xl)}_sceneToCubeUV(t,e,n,s,r){let f=new ye(90,1,e,n),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],l=this._renderer,m=l.autoClear,u=l.toneMapping;l.getClearColor(Eh),l.toneMapping=An,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(s),l.clearDepth(),l.setRenderTarget(null));let M=new En({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),y=new Me(new kn,M),_=!1,C=t.background;C?C.isColor&&(M.color.copy(C),t.background=null,_=!0):(M.color.copy(Eh),_=!0);for(let A=0;A<6;A++){let S=A%3;S===0?(f.up.set(0,p[A],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+g[A],r.y,r.z)):S===1?(f.up.set(0,0,p[A]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+g[A],r.z)):(f.up.set(0,p[A],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+g[A]));let P=this._cubeSize;$a(s,S*P,A>2?P:0,P,P),l.setRenderTarget(s),_&&l.render(y,f),l.render(t,f)}y.geometry.dispose(),y.material.dispose(),l.toneMapping=u,l.autoClear=m,t.background=C}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===hi||t.mapping===ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let f=this._cubeSize;$a(e,0,0,3*f,2*f),n.setRenderTarget(e),n.render(a,xl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Th[(s-r-1)%Th.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let f=this._renderer,p=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let g=3,l=new Me(this._lodPlanes[s],p),m=p.uniforms,u=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*gi-1),M=r/x,y=isFinite(r)?1+Math.floor(g*M):gi;y>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${gi}`);let _=[],C=0;for(let U=0;U<gi;++U){let O=U/M,w=Math.exp(-O*O/2);_.push(w),U===0?C+=w:U<y&&(C+=2*w)}for(let U=0;U<_.length;U++)_[U]=_[U]/C;m.envMap.value=t.texture,m.samples.value=y,m.weights.value=_,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:A}=this;m.dTheta.value=x,m.mipInt.value=A-n;let S=this._sizeLods[s],P=3*S*(s>A-is?s-A+is:0),I=4*(this._cubeSize-S);$a(e,P,I,3*S,2*S),f.setRenderTarget(e),f.render(l,xl)}};function hm(i){let t=[],e=[],n=[],s=i,r=i-is+1+bh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let f=1/o;a>i-is?f=bh[a-i+is-1]:a===0&&(f=0),n.push(f);let p=1/(o-2),g=-p,l=1+p,m=[g,g,l,g,l,l,g,g,l,l,g,l],u=6,x=6,M=3,y=2,_=1,C=new Float32Array(M*x*u),A=new Float32Array(y*x*u),S=new Float32Array(_*x*u);for(let I=0;I<u;I++){let U=I%3*2/3-1,O=I>2?0:-1,w=[U,O,0,U+2/3,O,0,U+2/3,O+1,0,U,O,0,U+2/3,O+1,0,U,O+1,0];C.set(w,M*x*I),A.set(m,y*x*I);let b=[I,I,I,I,I,I];S.set(b,_*x*I)}let P=new Fe;P.setAttribute("position",new Ie(C,M)),P.setAttribute("uv",new Ie(A,y)),P.setAttribute("faceIndex",new Ie(S,_)),t.push(P),s>is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wh(i,t,e){let n=new on(i,t,e);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $a(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function um(i,t,e){let n=new Float32Array(gi),s=new B(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Ah(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Rh(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Ll(){return`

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
	`}function dm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let f=o.mapping,p=f===da||f===fa,g=f===hi||f===ui;if(p||g){let l=t.get(o),m=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return e===null&&(e=new Qa(i)),l=p?e.fromEquirectangular(o,l):e.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),l.texture;if(l!==void 0)return l.texture;{let u=o.image;return p&&u&&u.height>0||g&&u&&s(u)?(e===null&&(e=new Qa(i)),l=p?e.fromEquirectangular(o):e.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),o.addEventListener("dispose",r),l.texture):null}}}return o}function s(o){let f=0,p=6;for(let g=0;g<p;g++)o[g]!==void 0&&f++;return f===p}function r(o){let f=o.target;f.removeEventListener("dispose",r);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function fm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pm(i,t,e,n){let s={},r=new WeakMap;function a(l){let m=l.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id];let u=r.get(m);u&&(t.remove(u),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(l,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,e.memory.geometries++),m}function f(l){let m=l.attributes;for(let u in m)t.update(m[u],i.ARRAY_BUFFER)}function p(l){let m=[],u=l.index,x=l.attributes.position,M=0;if(u!==null){let C=u.array;M=u.version;for(let A=0,S=C.length;A<S;A+=3){let P=C[A+0],I=C[A+1],U=C[A+2];m.push(P,I,I,U,U,P)}}else if(x!==void 0){let C=x.array;M=x.version;for(let A=0,S=C.length/3-1;A<S;A+=3){let P=A+0,I=A+1,U=A+2;m.push(P,I,I,U,U,P)}}else return;let y=new(dl(m)?As:ws)(m,1);y.version=M;let _=r.get(l);_&&t.remove(_),r.set(l,y)}function g(l){let m=r.get(l);if(m){let u=l.index;u!==null&&m.version<u.version&&p(l)}else p(l);return r.get(l)}return{get:o,update:f,getWireframeAttribute:g}}function mm(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function f(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function p(m,u,x){x!==0&&(i.drawElementsInstanced(n,u,r,m*a,x),e.update(u,n,x))}function g(m,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,x);let y=0;for(let _=0;_<x;_++)y+=u[_];e.update(y,n,1)}function l(m,u,x,M){if(x===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<m.length;_++)p(m[_]/a,u[_],M[_]);else{y.multiDrawElementsInstancedWEBGL(n,u,0,r,m,0,M,0,x);let _=0;for(let C=0;C<x;C++)_+=u[C]*M[C];e.update(_,n,1)}}this.setMode=s,this.setIndex=o,this.render=f,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=l}function gm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _m(i,t,e){let n=new WeakMap,s=new de;function r(a,o,f){let p=a.morphTargetInfluences,g=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=g!==void 0?g.length:0,m=n.get(o);if(m===void 0||m.count!==l){let w=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",w)};m!==void 0&&m.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],A=0;u===!0&&(A=1),x===!0&&(A=2),M===!0&&(A=3);let S=o.attributes.position.count*A,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let I=new Float32Array(S*P*4*l),U=new Es(I,S,P,l);U.type=un,U.needsUpdate=!0;let O=A*4;for(let b=0;b<l;b++){let D=y[b],V=_[b],J=C[b],K=S*P*4*b;for(let Q=0;Q<D.count;Q++){let Z=Q*O;u===!0&&(s.fromBufferAttribute(D,Q),I[K+Z+0]=s.x,I[K+Z+1]=s.y,I[K+Z+2]=s.z,I[K+Z+3]=0),x===!0&&(s.fromBufferAttribute(V,Q),I[K+Z+4]=s.x,I[K+Z+5]=s.y,I[K+Z+6]=s.z,I[K+Z+7]=0),M===!0&&(s.fromBufferAttribute(J,Q),I[K+Z+8]=s.x,I[K+Z+9]=s.y,I[K+Z+10]=s.z,I[K+Z+11]=J.itemSize===4?s.w:1)}}m={count:l,texture:U,size:new pt(S,P)},n.set(o,m),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let M=0;M<p.length;M++)u+=p[M];let x=o.morphTargetsRelative?1:1-u;f.getUniforms().setValue(i,"morphTargetBaseInfluence",x),f.getUniforms().setValue(i,"morphTargetInfluences",p)}f.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function xm(i,t,e,n){let s=new WeakMap;function r(f){let p=n.render.frame,g=f.geometry,l=t.get(f,g);if(s.get(l)!==p&&(t.update(l),s.set(l,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),s.get(f)!==p&&(e.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,p))),f.isSkinnedMesh){let m=f.skeleton;s.get(m)!==p&&(m.update(),s.set(m,p))}return l}function a(){s=new WeakMap}function o(f){let p=f.target;p.removeEventListener("dispose",o),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:r,dispose:a}}var Yh=new Pe,Ch=new Ps(1,1),Zh=new Es,Jh=new Fr,$h=new Cs,Ih=[],Ph=[],Lh=new Float32Array(16),Dh=new Float32Array(9),Uh=new Float32Array(4);function rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ih[s];if(r===void 0&&(r=new Float32Array(s),Ih[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ja(i,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Uh.set(n),i.uniformMatrix2fv(this.addr,!1,Uh),_e(e,n)}}function Em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),_e(e,n)}}function Tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),_e(e,n)}}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function Im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ch.compareFunction=hl,r=Ch):r=Yh,e.setTexture2D(t||r,s)}function Nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jh,s)}function Fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$h,s)}function Om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zh,s)}function Bm(i){switch(i){case 5126:return ym;case 35664:return vm;case 35665:return Mm;case 35666:return Sm;case 35674:return bm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return wm;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Im;case 36294:return Pm;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}function zm(i,t){i.uniform1fv(this.addr,t)}function km(i,t){let e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Hm(i,t){let e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Vm(i,t){let e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Gm(i,t){let e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wm(i,t){let e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xm(i,t){let e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qm(i,t){i.uniform1iv(this.addr,t)}function Ym(i,t){i.uniform2iv(this.addr,t)}function Zm(i,t){i.uniform3iv(this.addr,t)}function Jm(i,t){i.uniform4iv(this.addr,t)}function $m(i,t){i.uniform1uiv(this.addr,t)}function Km(i,t){i.uniform2uiv(this.addr,t)}function Qm(i,t){i.uniform3uiv(this.addr,t)}function jm(i,t){i.uniform4uiv(this.addr,t)}function t0(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Yh,r[a])}function e0(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jh,r[a])}function n0(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||$h,r[a])}function i0(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zh,r[a])}function s0(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Hm;case 35666:return Vm;case 35674:return Gm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return $m;case 36294:return Km;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}var El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bm(e.type)}},Tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s0(e.type)}},wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function Nh(i,t){i.seq.push(t),i.map[t.id]=t}function r0(i,t,e){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),a=bl.lastIndex,o=r[1],f=r[2]==="]",p=r[3];if(f&&(o=o|0),p===void 0||p==="["&&a+2===s){Nh(e,p===void 0?new El(o,i,t):new Tl(o,i,t));break}else{let l=e.map[o];l===void 0&&(l=new wl(o),Nh(e,l)),e=l}}}var ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);r0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],f=n[o.id];f.needsUpdate!==!1&&o.setValue(t,f.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Fh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var a0=37297,o0=0;function l0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Oh=new Vt;function c0(i){ee._getMatrix(Oh,ee.workingColorSpace,i);let t=`mat3( ${Oh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Ms:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+l0(i.getShaderSource(t),o)}else return r}function h0(i,t){let e=c0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u0(i,t){let e;switch(t){case $c:e="Linear";break;case Kc:e="Reinhard";break;case Qc:e="Cineon";break;case jc:e="ACESFilmic";break;case eh:e="AgX";break;case nh:e="Neutral";break;case th:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ka=new B;function d0(){ee.getLuminanceCoefficients(Ka);let i=Ka.x.toFixed(4),t=Ka.y.toFixed(4),e=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function p0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function js(i){return i!==""}function zh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace(g0,x0)}var _0=new Map;function x0(i,t){let e=Gt[t];if(e===void 0){let n=_0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Al(e)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(i){return i.replace(y0,v0)}function v0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function M0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cn&&(t="SHADOWMAP_TYPE_VSM"),t}function S0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hi:case ui:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function b0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ui:t="ENVMAP_MODE_REFRACTION";break}return t}function E0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jo:t="ENVMAP_BLENDING_MULTIPLY";break;case Zc:t="ENVMAP_BLENDING_MIX";break;case Jc:t="ENVMAP_BLENDING_ADD";break}return t}function T0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function w0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,f=M0(e),p=S0(e),g=b0(e),l=E0(e),m=T0(e),u=f0(e),x=p0(r),M=s.createProgram(),y,_,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(js).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(js).join(`
`),_.length>0&&(_+=`
`)):(y=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),_=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMap?"#define "+l:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?Gt.tonemapping_pars_fragment:"",e.toneMapping!==An?u0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,h0("linearToOutputTexel",e.outputColorSpace),d0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),a=Al(a),a=zh(a,e),a=kh(a,e),o=Al(o),o=zh(o,e),o=kh(o,e),a=Hh(a),o=Hh(o),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",e.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let A=C+y+a,S=C+_+o,P=Fh(s,s.VERTEX_SHADER,A),I=Fh(s,s.FRAGMENT_SHADER,S);s.attachShader(M,P),s.attachShader(M,I),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function U(D){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(M)||"",J=s.getShaderInfoLog(P)||"",K=s.getShaderInfoLog(I)||"",Q=V.trim(),Z=J.trim(),ut=K.trim(),W=!0,Mt=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,P,I);else{let bt=Bh(s,P,"vertex"),Tt=Bh(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Q+`
`+bt+`
`+Tt)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(Z===""||ut==="")&&(Mt=!1);Mt&&(D.diagnostics={runnable:W,programLog:Q,vertexShader:{log:Z,prefix:y},fragmentShader:{log:ut,prefix:_}})}s.deleteShader(P),s.deleteShader(I),O=new ss(s,M),w=m0(s,M)}let O;this.getUniforms=function(){return O===void 0&&U(this),O};let w;this.getAttributes=function(){return w===void 0&&U(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(M,a0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o0++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=P,this.fragmentShader=I,this}var A0=0,Rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cl(t),e.set(t,n)),n}},Cl=class{constructor(t){this.id=A0++,this.code=t,this.usedTimes=0}};function R0(i,t,e,n,s,r,a){let o=new Ts,f=new Rl,p=new Set,g=[],l=s.logarithmicDepthBuffer,m=s.vertexTextures,u=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(w){return p.add(w),w===0?"uv":`uv${w}`}function y(w,b,D,V,J){let K=V.fog,Q=J.geometry,Z=w.isMeshStandardMaterial?V.environment:null,ut=(w.isMeshStandardMaterial?e:t).get(w.envMap||Z),W=ut&&ut.mapping===Ys?ut.image.height:null,Mt=x[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Tt=bt!==void 0?bt.length:0,Dt=0;Q.morphAttributes.position!==void 0&&(Dt=1),Q.morphAttributes.normal!==void 0&&(Dt=2),Q.morphAttributes.color!==void 0&&(Dt=3);let zt,Xt,$t,nt;if(Mt){let te=dn[Mt];zt=te.vertexShader,Xt=te.fragmentShader}else zt=w.vertexShader,Xt=w.fragmentShader,f.update(w),$t=f.getVertexShaderID(w),nt=f.getFragmentShaderID(w);let ct=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Lt=J.isInstancedMesh===!0,It=J.isBatchedMesh===!0,qt=!!w.map,Yt=!!w.matcap,L=!!ut,ot=!!w.aoMap,it=!!w.lightMap,st=!!w.bumpMap,$=!!w.normalMap,vt=!!w.displacementMap,ft=!!w.emissiveMap,yt=!!w.metalnessMap,Ht=!!w.roughnessMap,d=w.anisotropy>0,h=w.clearcoat>0,c=w.dispersion>0,v=w.iridescence>0,E=w.sheen>0,N=w.transmission>0,R=d&&!!w.anisotropyMap,G=h&&!!w.clearcoatMap,z=h&&!!w.clearcoatNormalMap,tt=h&&!!w.clearcoatRoughnessMap,j=v&&!!w.iridescenceMap,X=v&&!!w.iridescenceThicknessMap,lt=E&&!!w.sheenColorMap,xt=E&&!!w.sheenRoughnessMap,dt=!!w.specularMap,rt=!!w.specularColorMap,Rt=!!w.specularIntensityMap,F=N&&!!w.transmissionMap,gt=N&&!!w.thicknessMap,ht=!!w.gradientMap,mt=!!w.alphaMap,at=w.alphaTest>0,et=!!w.alphaHash,Et=!!w.extensions,kt=An;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(kt=i.toneMapping);let Qt={shaderID:Mt,shaderType:w.type,shaderName:w.name,vertexShader:zt,fragmentShader:Xt,defines:w.defines,customVertexShaderID:$t,customFragmentShaderID:nt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:It,batchingColor:It&&J._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&J.instanceColor!==null,instancingMorph:Lt&&J.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ai,alphaToCoverage:!!w.alphaToCoverage,map:qt,matcap:Yt,envMap:L,envMapMode:L&&ut.mapping,envMapCubeUVHeight:W,aoMap:ot,lightMap:it,bumpMap:st,normalMap:$,displacementMap:m&&vt,emissiveMap:ft,normalMapObjectSpace:$&&w.normalMapType===ah,normalMapTangentSpace:$&&w.normalMapType===cl,metalnessMap:yt,roughnessMap:Ht,anisotropy:d,anisotropyMap:R,clearcoat:h,clearcoatMap:G,clearcoatNormalMap:z,clearcoatRoughnessMap:tt,dispersion:c,iridescence:v,iridescenceMap:j,iridescenceThicknessMap:X,sheen:E,sheenColorMap:lt,sheenRoughnessMap:xt,specularMap:dt,specularColorMap:rt,specularIntensityMap:Rt,transmission:N,transmissionMap:F,thicknessMap:gt,gradientMap:ht,opaque:w.transparent===!1&&w.blending===si&&w.alphaToCoverage===!1,alphaMap:mt,alphaTest:at,alphaHash:et,combine:w.combine,mapUv:qt&&M(w.map.channel),aoMapUv:ot&&M(w.aoMap.channel),lightMapUv:it&&M(w.lightMap.channel),bumpMapUv:st&&M(w.bumpMap.channel),normalMapUv:$&&M(w.normalMap.channel),displacementMapUv:vt&&M(w.displacementMap.channel),emissiveMapUv:ft&&M(w.emissiveMap.channel),metalnessMapUv:yt&&M(w.metalnessMap.channel),roughnessMapUv:Ht&&M(w.roughnessMap.channel),anisotropyMapUv:R&&M(w.anisotropyMap.channel),clearcoatMapUv:G&&M(w.clearcoatMap.channel),clearcoatNormalMapUv:z&&M(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&M(w.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&M(w.iridescenceMap.channel),iridescenceThicknessMapUv:X&&M(w.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&M(w.sheenColorMap.channel),sheenRoughnessMapUv:xt&&M(w.sheenRoughnessMap.channel),specularMapUv:dt&&M(w.specularMap.channel),specularColorMapUv:rt&&M(w.specularColorMap.channel),specularIntensityMapUv:Rt&&M(w.specularIntensityMap.channel),transmissionMapUv:F&&M(w.transmissionMap.channel),thicknessMapUv:gt&&M(w.thicknessMap.channel),alphaMapUv:mt&&M(w.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&($||d),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!Q.attributes.uv&&(qt||mt),fog:!!K,useFog:w.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:At,skinning:J.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:qt&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===ie,decodeVideoTextureEmissive:ft&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===ie,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===hn,flipSided:w.side===Se,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Et&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&w.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Qt.vertexUv1s=p.has(1),Qt.vertexUv2s=p.has(2),Qt.vertexUv3s=p.has(3),p.clear(),Qt}function _(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(C(b,w),A(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function C(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function A(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function S(w){let b=x[w.type],D;if(b){let V=dn[b];D=_h.clone(V.uniforms)}else D=w.uniforms;return D}function P(w,b){let D;for(let V=0,J=g.length;V<J;V++){let K=g[V];if(K.cacheKey===b){D=K,++D.usedTimes;break}}return D===void 0&&(D=new w0(i,b,w,r),g.push(D)),D}function I(w){if(--w.usedTimes===0){let b=g.indexOf(w);g[b]=g[g.length-1],g.pop(),w.destroy()}}function U(w){f.remove(w)}function O(){f.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:S,acquireProgram:P,releaseProgram:I,releaseShaderCache:U,programs:g,dispose:O}}function C0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,f){i.get(a)[o]=f}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(l,m,u,x,M,y){let _=i[t];return _===void 0?(_={id:l.id,object:l,geometry:m,material:u,groupOrder:x,renderOrder:l.renderOrder,z:M,group:y},i[t]=_):(_.id=l.id,_.object=l,_.geometry=m,_.material=u,_.groupOrder=x,_.renderOrder=l.renderOrder,_.z=M,_.group=y),t++,_}function o(l,m,u,x,M,y){let _=a(l,m,u,x,M,y);u.transmission>0?n.push(_):u.transparent===!0?s.push(_):e.push(_)}function f(l,m,u,x,M,y){let _=a(l,m,u,x,M,y);u.transmission>0?n.unshift(_):u.transparent===!0?s.unshift(_):e.unshift(_)}function p(l,m){e.length>1&&e.sort(l||I0),n.length>1&&n.sort(m||Gh),s.length>1&&s.sort(m||Gh)}function g(){for(let l=t,m=i.length;l<m;l++){let u=i[l];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:f,finish:g,sort:p}}function P0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wh,i.set(n,[a])):s>=r.length?(a=new Wh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function L0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Wt};break;case"SpotLight":e={position:new B,direction:new B,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function D0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var U0=0;function N0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function F0(i){let t=new L0,e=D0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)n.probe.push(new B);let s=new B,r=new pe,a=new pe;function o(p){let g=0,l=0,m=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,x=0,M=0,y=0,_=0,C=0,A=0,S=0,P=0,I=0,U=0;p.sort(N0);for(let w=0,b=p.length;w<b;w++){let D=p[w],V=D.color,J=D.intensity,K=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)g+=V.r*J,l+=V.g*J,m+=V.b*J;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(D.sh.coefficients[Z],J);U++}else if(D.isDirectionalLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ut=D.shadow,W=e.get(D);W.shadowIntensity=ut.intensity,W.shadowBias=ut.bias,W.shadowNormalBias=ut.normalBias,W.shadowRadius=ut.radius,W.shadowMapSize=ut.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=Q,n.directionalShadowMatrix[u]=D.shadow.matrix,C++}n.directional[u]=Z,u++}else if(D.isSpotLight){let Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(V).multiplyScalar(J),Z.distance=K,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[M]=Z;let ut=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,ut.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[M]=ut.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=ut.intensity,W.shadowBias=ut.bias,W.shadowNormalBias=ut.normalBias,W.shadowRadius=ut.radius,W.shadowMapSize=ut.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=Q,S++}M++}else if(D.isRectAreaLight){let Z=t.get(D);Z.color.copy(V).multiplyScalar(J),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=Z,y++}else if(D.isPointLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let ut=D.shadow,W=e.get(D);W.shadowIntensity=ut.intensity,W.shadowBias=ut.bias,W.shadowNormalBias=ut.normalBias,W.shadowRadius=ut.radius,W.shadowMapSize=ut.mapSize,W.shadowCameraNear=ut.camera.near,W.shadowCameraFar=ut.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=Q,n.pointShadowMatrix[x]=D.shadow.matrix,A++}n.point[x]=Z,x++}else if(D.isHemisphereLight){let Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(J),Z.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[_]=Z,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=g,n.ambient[1]=l,n.ambient[2]=m;let O=n.hash;(O.directionalLength!==u||O.pointLength!==x||O.spotLength!==M||O.rectAreaLength!==y||O.hemiLength!==_||O.numDirectionalShadows!==C||O.numPointShadows!==A||O.numSpotShadows!==S||O.numSpotMaps!==P||O.numLightProbes!==U)&&(n.directional.length=u,n.spot.length=M,n.rectArea.length=y,n.point.length=x,n.hemi.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=S+P-I,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=U,O.directionalLength=u,O.pointLength=x,O.spotLength=M,O.rectAreaLength=y,O.hemiLength=_,O.numDirectionalShadows=C,O.numPointShadows=A,O.numSpotShadows=S,O.numSpotMaps=P,O.numLightProbes=U,n.version=U0++)}function f(p,g){let l=0,m=0,u=0,x=0,M=0,y=g.matrixWorldInverse;for(let _=0,C=p.length;_<C;_++){let A=p[_];if(A.isDirectionalLight){let S=n.directional[l];S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(y),l++}else if(A.isSpotLight){let S=n.spot[u];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(y),S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(y),u++}else if(A.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(y),a.identity(),r.copy(A.matrixWorld),r.premultiply(y),a.extractRotation(r),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(y),m++}else if(A.isHemisphereLight){let S=n.hemi[M];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(y),M++}}}return{setup:o,setupView:f,state:n}}function Xh(i){let t=new F0(i),e=[],n=[];function s(g){p.camera=g,e.length=0,n.length=0}function r(g){e.push(g)}function a(g){n.push(g)}function o(){t.setup(e)}function f(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:p,setupLights:o,setupLightsView:f,pushLight:r,pushShadow:a}}function O0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xh(i),t.set(s,[o])):r>=a.length?(o=new Xh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var B0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z0=`uniform sampler2D shadow_pass;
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
}`;function k0(i,t,e){let n=new Wi,s=new pt,r=new pt,a=new de,o=new Yr({depthPacking:rh}),f=new Zr,p={},g=e.maxTextureSize,l={[Mn]:Se,[Se]:Mn,[hn]:hn},m=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:B0,fragmentShader:z0}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let x=new Fe;x.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Me(x,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jo;let _=this.type;this.render=function(I,U,O){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),V=i.state;V.setBlending(wn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=_!==cn&&this.type===cn,K=_===cn&&this.type!==cn;for(let Q=0,Z=I.length;Q<Z;Q++){let ut=I[Q],W=ut.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Mt=W.getFrameExtents();if(s.multiply(Mt),r.copy(W.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/Mt.x),s.x=r.x*Mt.x,W.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/Mt.y),s.y=r.y*Mt.y,W.mapSize.y=r.y)),W.map===null||J===!0||K===!0){let Tt=this.type!==cn?{minFilter:ve,magFilter:ve}:{};W.map!==null&&W.map.dispose(),W.map=new on(s.x,s.y,Tt),W.map.texture.name=ut.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let bt=W.getViewportCount();for(let Tt=0;Tt<bt;Tt++){let Dt=W.getViewport(Tt);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),V.viewport(a),W.updateMatrices(ut,Tt),n=W.getFrustum(),S(U,O,W.camera,ut,this.type)}W.isPointLightShadow!==!0&&this.type===cn&&C(W,O),W.needsUpdate=!1}_=this.type,y.needsUpdate=!1,i.setRenderTarget(w,b,D)};function C(I,U){let O=t.update(M);m.defines.VSM_SAMPLES!==I.blurSamples&&(m.defines.VSM_SAMPLES=I.blurSamples,u.defines.VSM_SAMPLES=I.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new on(s.x,s.y)),m.uniforms.shadow_pass.value=I.map.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(U,null,O,m,M,null),u.uniforms.shadow_pass.value=I.mapPass.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(U,null,O,u,M,null)}function A(I,U,O,w){let b=null,D=O.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(D!==void 0)b=D;else if(b=O.isPointLight===!0?f:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let V=b.uuid,J=U.uuid,K=p[V];K===void 0&&(K={},p[V]=K);let Q=K[J];Q===void 0&&(Q=b.clone(),K[J]=Q,U.addEventListener("dispose",P)),b=Q}if(b.visible=U.visible,b.wireframe=U.wireframe,w===cn?b.side=U.shadowSide!==null?U.shadowSide:U.side:b.side=U.shadowSide!==null?U.shadowSide:l[U.side],b.alphaMap=U.alphaMap,b.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,b.map=U.map,b.clipShadows=U.clipShadows,b.clippingPlanes=U.clippingPlanes,b.clipIntersection=U.clipIntersection,b.displacementMap=U.displacementMap,b.displacementScale=U.displacementScale,b.displacementBias=U.displacementBias,b.wireframeLinewidth=U.wireframeLinewidth,b.linewidth=U.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let V=i.properties.get(b);V.light=O}return b}function S(I,U,O,w,b){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===cn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,I.matrixWorld);let J=t.update(I),K=I.material;if(Array.isArray(K)){let Q=J.groups;for(let Z=0,ut=Q.length;Z<ut;Z++){let W=Q[Z],Mt=K[W.materialIndex];if(Mt&&Mt.visible){let bt=A(I,Mt,w,b);I.onBeforeShadow(i,I,U,O,J,bt,W),i.renderBufferDirect(O,null,J,bt,I,W),I.onAfterShadow(i,I,U,O,J,bt,W)}}}else if(K.visible){let Q=A(I,K,w,b);I.onBeforeShadow(i,I,U,O,J,Q,null),i.renderBufferDirect(O,null,J,Q,I,null),I.onAfterShadow(i,I,U,O,J,Q,null)}}let V=I.children;for(let J=0,K=V.length;J<K;J++)S(V[J],U,O,w,b)}function P(I){I.target.removeEventListener("dispose",P);for(let O in p){let w=p[O],b=I.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var H0={[ra]:aa,[oa]:ha,[la]:ua,[ri]:ca,[aa]:ra,[ha]:oa,[ua]:la,[ca]:ri};function V0(i,t){function e(){let F=!1,gt=new de,ht=null,mt=new de(0,0,0,0);return{setMask:function(at){ht!==at&&!F&&(i.colorMask(at,at,at,at),ht=at)},setLocked:function(at){F=at},setClear:function(at,et,Et,kt,Qt){Qt===!0&&(at*=kt,et*=kt,Et*=kt),gt.set(at,et,Et,kt),mt.equals(gt)===!1&&(i.clearColor(at,et,Et,kt),mt.copy(gt))},reset:function(){F=!1,ht=null,mt.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,ht=null,mt=null,at=null;return{setReversed:function(et){if(gt!==et){let Et=t.get("EXT_clip_control");et?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),gt=et;let kt=at;at=null,this.setClear(kt)}},getReversed:function(){return gt},setTest:function(et){et?ct(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(et){ht!==et&&!F&&(i.depthMask(et),ht=et)},setFunc:function(et){if(gt&&(et=H0[et]),mt!==et){switch(et){case ra:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case ri:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=et}},setLocked:function(et){F=et},setClear:function(et){at!==et&&(gt&&(et=1-et),i.clearDepth(et),at=et)},reset:function(){F=!1,ht=null,mt=null,at=null,gt=!1}}}function s(){let F=!1,gt=null,ht=null,mt=null,at=null,et=null,Et=null,kt=null,Qt=null;return{setTest:function(te){F||(te?ct(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(te){gt!==te&&!F&&(i.stencilMask(te),gt=te)},setFunc:function(te,pn,rn){(ht!==te||mt!==pn||at!==rn)&&(i.stencilFunc(te,pn,rn),ht=te,mt=pn,at=rn)},setOp:function(te,pn,rn){(et!==te||Et!==pn||kt!==rn)&&(i.stencilOp(te,pn,rn),et=te,Et=pn,kt=rn)},setLocked:function(te){F=te},setClear:function(te){Qt!==te&&(i.clearStencil(te),Qt=te)},reset:function(){F=!1,gt=null,ht=null,mt=null,at=null,et=null,Et=null,kt=null,Qt=null}}}let r=new e,a=new n,o=new s,f=new WeakMap,p=new WeakMap,g={},l={},m=new WeakMap,u=[],x=null,M=!1,y=null,_=null,C=null,A=null,S=null,P=null,I=null,U=new Wt(0,0,0),O=0,w=!1,b=null,D=null,V=null,J=null,K=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ut=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(W)[1]),Z=ut>=1):W.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Z=ut>=2);let Mt=null,bt={},Tt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),zt=new de().fromArray(Tt),Xt=new de().fromArray(Dt);function $t(F,gt,ht,mt){let at=new Uint8Array(4),et=i.createTexture();i.bindTexture(F,et),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<ht;Et++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(gt+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return et}let nt={};nt[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(ri),st(!1),$(Zo),ct(i.CULL_FACE),ot(wn);function ct(F){g[F]!==!0&&(i.enable(F),g[F]=!0)}function At(F){g[F]!==!1&&(i.disable(F),g[F]=!1)}function Lt(F,gt){return l[F]!==gt?(i.bindFramebuffer(F,gt),l[F]=gt,F===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=gt),F===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function It(F,gt){let ht=u,mt=!1;if(F){ht=m.get(gt),ht===void 0&&(ht=[],m.set(gt,ht));let at=F.textures;if(ht.length!==at.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let et=0,Et=at.length;et<Et;et++)ht[et]=i.COLOR_ATTACHMENT0+et;ht.length=at.length,mt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ht)}function qt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let Yt={[Bn]:i.FUNC_ADD,[Pc]:i.FUNC_SUBTRACT,[Lc]:i.FUNC_REVERSE_SUBTRACT};Yt[Dc]=i.MIN,Yt[Uc]=i.MAX;let L={[Nc]:i.ZERO,[Fc]:i.ONE,[Oc]:i.SRC_COLOR,[Rr]:i.SRC_ALPHA,[Gc]:i.SRC_ALPHA_SATURATE,[Hc]:i.DST_COLOR,[zc]:i.DST_ALPHA,[Bc]:i.ONE_MINUS_SRC_COLOR,[Cr]:i.ONE_MINUS_SRC_ALPHA,[Vc]:i.ONE_MINUS_DST_COLOR,[kc]:i.ONE_MINUS_DST_ALPHA,[Wc]:i.CONSTANT_COLOR,[Xc]:i.ONE_MINUS_CONSTANT_COLOR,[qc]:i.CONSTANT_ALPHA,[Yc]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(F,gt,ht,mt,at,et,Et,kt,Qt,te){if(F===wn){M===!0&&(At(i.BLEND),M=!1);return}if(M===!1&&(ct(i.BLEND),M=!0),F!==Ic){if(F!==y||te!==w){if((_!==Bn||S!==Bn)&&(i.blendEquation(i.FUNC_ADD),_=Bn,S=Bn),te)switch(F){case si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ko:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}C=null,A=null,P=null,I=null,U.set(0,0,0),O=0,y=F,w=te}return}at=at||gt,et=et||ht,Et=Et||mt,(gt!==_||at!==S)&&(i.blendEquationSeparate(Yt[gt],Yt[at]),_=gt,S=at),(ht!==C||mt!==A||et!==P||Et!==I)&&(i.blendFuncSeparate(L[ht],L[mt],L[et],L[Et]),C=ht,A=mt,P=et,I=Et),(kt.equals(U)===!1||Qt!==O)&&(i.blendColor(kt.r,kt.g,kt.b,Qt),U.copy(kt),O=Qt),y=F,w=!1}function it(F,gt){F.side===hn?At(i.CULL_FACE):ct(i.CULL_FACE);let ht=F.side===Se;gt&&(ht=!ht),st(ht),F.blending===si&&F.transparent===!1?ot(wn):ot(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let mt=F.stencilWrite;o.setTest(mt),mt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ft(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function $(F){F!==Ac?(ct(i.CULL_FACE),F!==D&&(F===Zo?i.cullFace(i.BACK):F===Rc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),D=F}function vt(F){F!==V&&(Z&&i.lineWidth(F),V=F)}function ft(F,gt,ht){F?(ct(i.POLYGON_OFFSET_FILL),(J!==gt||K!==ht)&&(i.polygonOffset(gt,ht),J=gt,K=ht)):At(i.POLYGON_OFFSET_FILL)}function yt(F){F?ct(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Ht(F){F===void 0&&(F=i.TEXTURE0+Q-1),Mt!==F&&(i.activeTexture(F),Mt=F)}function d(F,gt,ht){ht===void 0&&(Mt===null?ht=i.TEXTURE0+Q-1:ht=Mt);let mt=bt[ht];mt===void 0&&(mt={type:void 0,texture:void 0},bt[ht]=mt),(mt.type!==F||mt.texture!==gt)&&(Mt!==ht&&(i.activeTexture(ht),Mt=ht),i.bindTexture(F,gt||nt[F]),mt.type=F,mt.texture=gt)}function h(){let F=bt[Mt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function c(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function v(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function E(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function N(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function R(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(F){zt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),zt.copy(F))}function xt(F){Xt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Xt.copy(F))}function dt(F,gt){let ht=p.get(gt);ht===void 0&&(ht=new WeakMap,p.set(gt,ht));let mt=ht.get(F);mt===void 0&&(mt=i.getUniformBlockIndex(gt,F.name),ht.set(F,mt))}function rt(F,gt){let mt=p.get(gt).get(F);f.get(gt)!==mt&&(i.uniformBlockBinding(gt,mt,F.__bindingPointIndex),f.set(gt,mt))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),g={},Mt=null,bt={},l={},m=new WeakMap,u=[],x=null,M=!1,y=null,_=null,C=null,A=null,S=null,P=null,I=null,U=new Wt(0,0,0),O=0,w=!1,b=null,D=null,V=null,J=null,K=null,zt.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:At,bindFramebuffer:Lt,drawBuffers:It,useProgram:qt,setBlending:ot,setMaterial:it,setFlipSided:st,setCullFace:$,setLineWidth:vt,setPolygonOffset:ft,setScissorTest:yt,activeTexture:Ht,bindTexture:d,unbindTexture:h,compressedTexImage2D:c,compressedTexImage3D:v,texImage2D:j,texImage3D:X,updateUBOMapping:dt,uniformBlockBinding:rt,texStorage2D:z,texStorage3D:tt,texSubImage2D:E,texSubImage3D:N,compressedTexSubImage2D:R,compressedTexSubImage3D:G,scissor:lt,viewport:xt,reset:Rt}}function G0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new pt,g=new WeakMap,l,m=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(h,c){return u?new OffscreenCanvas(h,c):bs("canvas")}function M(h,c,v){let E=1,N=d(h);if((N.width>v||N.height>v)&&(E=v/Math.max(N.width,N.height)),E<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){let R=Math.floor(E*N.width),G=Math.floor(E*N.height);l===void 0&&(l=x(R,G));let z=c?x(R,G):l;return z.width=R,z.height=G,z.getContext("2d").drawImage(h,0,0,R,G),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+R+"x"+G+")."),z}else return"data"in h&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),h;return h}function y(h){return h.generateMipmaps}function _(h){i.generateMipmap(h)}function C(h){return h.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?i.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(h,c,v,E,N=!1){if(h!==null){if(i[h]!==void 0)return i[h];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let R=c;if(c===i.RED&&(v===i.FLOAT&&(R=i.R32F),v===i.HALF_FLOAT&&(R=i.R16F),v===i.UNSIGNED_BYTE&&(R=i.R8)),c===i.RED_INTEGER&&(v===i.UNSIGNED_BYTE&&(R=i.R8UI),v===i.UNSIGNED_SHORT&&(R=i.R16UI),v===i.UNSIGNED_INT&&(R=i.R32UI),v===i.BYTE&&(R=i.R8I),v===i.SHORT&&(R=i.R16I),v===i.INT&&(R=i.R32I)),c===i.RG&&(v===i.FLOAT&&(R=i.RG32F),v===i.HALF_FLOAT&&(R=i.RG16F),v===i.UNSIGNED_BYTE&&(R=i.RG8)),c===i.RG_INTEGER&&(v===i.UNSIGNED_BYTE&&(R=i.RG8UI),v===i.UNSIGNED_SHORT&&(R=i.RG16UI),v===i.UNSIGNED_INT&&(R=i.RG32UI),v===i.BYTE&&(R=i.RG8I),v===i.SHORT&&(R=i.RG16I),v===i.INT&&(R=i.RG32I)),c===i.RGB_INTEGER&&(v===i.UNSIGNED_BYTE&&(R=i.RGB8UI),v===i.UNSIGNED_SHORT&&(R=i.RGB16UI),v===i.UNSIGNED_INT&&(R=i.RGB32UI),v===i.BYTE&&(R=i.RGB8I),v===i.SHORT&&(R=i.RGB16I),v===i.INT&&(R=i.RGB32I)),c===i.RGBA_INTEGER&&(v===i.UNSIGNED_BYTE&&(R=i.RGBA8UI),v===i.UNSIGNED_SHORT&&(R=i.RGBA16UI),v===i.UNSIGNED_INT&&(R=i.RGBA32UI),v===i.BYTE&&(R=i.RGBA8I),v===i.SHORT&&(R=i.RGBA16I),v===i.INT&&(R=i.RGBA32I)),c===i.RGB&&(v===i.UNSIGNED_INT_5_9_9_9_REV&&(R=i.RGB9_E5),v===i.UNSIGNED_INT_10F_11F_11F_REV&&(R=i.R11F_G11F_B10F)),c===i.RGBA){let G=N?Ms:ee.getTransfer(E);v===i.FLOAT&&(R=i.RGBA32F),v===i.HALF_FLOAT&&(R=i.RGBA16F),v===i.UNSIGNED_BYTE&&(R=G===ie?i.SRGB8_ALPHA8:i.RGBA8),v===i.UNSIGNED_SHORT_4_4_4_4&&(R=i.RGBA4),v===i.UNSIGNED_SHORT_5_5_5_1&&(R=i.RGB5_A1)}return(R===i.R16F||R===i.R32F||R===i.RG16F||R===i.RG32F||R===i.RGBA16F||R===i.RGBA32F)&&t.get("EXT_color_buffer_float"),R}function S(h,c){let v;return h?c===null||c===qn||c===ji?v=i.DEPTH24_STENCIL8:c===un?v=i.DEPTH32F_STENCIL8:c===Ki&&(v=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===qn||c===ji?v=i.DEPTH_COMPONENT24:c===un?v=i.DEPTH_COMPONENT32F:c===Ki&&(v=i.DEPTH_COMPONENT16),v}function P(h,c){return y(h)===!0||h.isFramebufferTexture&&h.minFilter!==ve&&h.minFilter!==Ge?Math.log2(Math.max(c.width,c.height))+1:h.mipmaps!==void 0&&h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?c.mipmaps.length:1}function I(h){let c=h.target;c.removeEventListener("dispose",I),O(c),c.isVideoTexture&&g.delete(c)}function U(h){let c=h.target;c.removeEventListener("dispose",U),b(c)}function O(h){let c=n.get(h);if(c.__webglInit===void 0)return;let v=h.source,E=m.get(v);if(E){let N=E[c.__cacheKey];N.usedTimes--,N.usedTimes===0&&w(h),Object.keys(E).length===0&&m.delete(v)}n.remove(h)}function w(h){let c=n.get(h);i.deleteTexture(c.__webglTexture);let v=h.source,E=m.get(v);delete E[c.__cacheKey],a.memory.textures--}function b(h){let c=n.get(h);if(h.depthTexture&&(h.depthTexture.dispose(),n.remove(h.depthTexture)),h.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(c.__webglFramebuffer[E]))for(let N=0;N<c.__webglFramebuffer[E].length;N++)i.deleteFramebuffer(c.__webglFramebuffer[E][N]);else i.deleteFramebuffer(c.__webglFramebuffer[E]);c.__webglDepthbuffer&&i.deleteRenderbuffer(c.__webglDepthbuffer[E])}else{if(Array.isArray(c.__webglFramebuffer))for(let E=0;E<c.__webglFramebuffer.length;E++)i.deleteFramebuffer(c.__webglFramebuffer[E]);else i.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&i.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&i.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let E=0;E<c.__webglColorRenderbuffer.length;E++)c.__webglColorRenderbuffer[E]&&i.deleteRenderbuffer(c.__webglColorRenderbuffer[E]);c.__webglDepthRenderbuffer&&i.deleteRenderbuffer(c.__webglDepthRenderbuffer)}let v=h.textures;for(let E=0,N=v.length;E<N;E++){let R=n.get(v[E]);R.__webglTexture&&(i.deleteTexture(R.__webglTexture),a.memory.textures--),n.remove(v[E])}n.remove(h)}let D=0;function V(){D=0}function J(){let h=D;return h>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+h+" texture units while this GPU supports only "+s.maxTextures),D+=1,h}function K(h){let c=[];return c.push(h.wrapS),c.push(h.wrapT),c.push(h.wrapR||0),c.push(h.magFilter),c.push(h.minFilter),c.push(h.anisotropy),c.push(h.internalFormat),c.push(h.format),c.push(h.type),c.push(h.generateMipmaps),c.push(h.premultiplyAlpha),c.push(h.flipY),c.push(h.unpackAlignment),c.push(h.colorSpace),c.join()}function Q(h,c){let v=n.get(h);if(h.isVideoTexture&&yt(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&v.__version!==h.version){let E=h.image;if(E===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(E.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(v,h,c);return}}else h.isExternalTexture&&(v.__webglTexture=h.sourceTexture?h.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,v.__webglTexture,i.TEXTURE0+c)}function Z(h,c){let v=n.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&v.__version!==h.version){nt(v,h,c);return}e.bindTexture(i.TEXTURE_2D_ARRAY,v.__webglTexture,i.TEXTURE0+c)}function ut(h,c){let v=n.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&v.__version!==h.version){nt(v,h,c);return}e.bindTexture(i.TEXTURE_3D,v.__webglTexture,i.TEXTURE0+c)}function W(h,c){let v=n.get(h);if(h.version>0&&v.__version!==h.version){ct(v,h,c);return}e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+c)}let Mt={[Ir]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},bt={[ve]:i.NEAREST,[ih]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},Tt={[oh]:i.NEVER,[fh]:i.ALWAYS,[lh]:i.LESS,[hl]:i.LEQUAL,[ch]:i.EQUAL,[dh]:i.GEQUAL,[hh]:i.GREATER,[uh]:i.NOTEQUAL};function Dt(h,c){if(c.type===un&&t.has("OES_texture_float_linear")===!1&&(c.magFilter===Ge||c.magFilter===pa||c.magFilter===Zs||c.magFilter===Xn||c.minFilter===Ge||c.minFilter===pa||c.minFilter===Zs||c.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(h,i.TEXTURE_WRAP_S,Mt[c.wrapS]),i.texParameteri(h,i.TEXTURE_WRAP_T,Mt[c.wrapT]),(h===i.TEXTURE_3D||h===i.TEXTURE_2D_ARRAY)&&i.texParameteri(h,i.TEXTURE_WRAP_R,Mt[c.wrapR]),i.texParameteri(h,i.TEXTURE_MAG_FILTER,bt[c.magFilter]),i.texParameteri(h,i.TEXTURE_MIN_FILTER,bt[c.minFilter]),c.compareFunction&&(i.texParameteri(h,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(h,i.TEXTURE_COMPARE_FUNC,Tt[c.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===ve||c.minFilter!==Zs&&c.minFilter!==Xn||c.type===un&&t.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||n.get(c).__currentAnisotropy){let v=t.get("EXT_texture_filter_anisotropic");i.texParameterf(h,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,s.getMaxAnisotropy())),n.get(c).__currentAnisotropy=c.anisotropy}}}function zt(h,c){let v=!1;h.__webglInit===void 0&&(h.__webglInit=!0,c.addEventListener("dispose",I));let E=c.source,N=m.get(E);N===void 0&&(N={},m.set(E,N));let R=K(c);if(R!==h.__cacheKey){N[R]===void 0&&(N[R]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,v=!0),N[R].usedTimes++;let G=N[h.__cacheKey];G!==void 0&&(N[h.__cacheKey].usedTimes--,G.usedTimes===0&&w(c)),h.__cacheKey=R,h.__webglTexture=N[R].texture}return v}function Xt(h,c,v){return Math.floor(Math.floor(h/v)/c)}function $t(h,c,v,E){let R=h.updateRanges;if(R.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,c.width,c.height,v,E,c.data);else{R.sort((X,lt)=>X.start-lt.start);let G=0;for(let X=1;X<R.length;X++){let lt=R[G],xt=R[X],dt=lt.start+lt.count,rt=Xt(xt.start,c.width,4),Rt=Xt(lt.start,c.width,4);xt.start<=dt+1&&rt===Rt&&Xt(xt.start+xt.count-1,c.width,4)===rt?lt.count=Math.max(lt.count,xt.start+xt.count-lt.start):(++G,R[G]=xt)}R.length=G+1;let z=i.getParameter(i.UNPACK_ROW_LENGTH),tt=i.getParameter(i.UNPACK_SKIP_PIXELS),j=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,c.width);for(let X=0,lt=R.length;X<lt;X++){let xt=R[X],dt=Math.floor(xt.start/4),rt=Math.ceil(xt.count/4),Rt=dt%c.width,F=Math.floor(dt/c.width),gt=rt,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Rt,F,gt,ht,v,E,c.data)}h.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,z),i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,j)}}function nt(h,c,v){let E=i.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(E=i.TEXTURE_2D_ARRAY),c.isData3DTexture&&(E=i.TEXTURE_3D);let N=zt(h,c),R=c.source;e.bindTexture(E,h.__webglTexture,i.TEXTURE0+v);let G=n.get(R);if(R.version!==G.__version||N===!0){e.activeTexture(i.TEXTURE0+v);let z=ee.getPrimaries(ee.workingColorSpace),tt=c.colorSpace===Rn?null:ee.getPrimaries(c.colorSpace),j=c.colorSpace===Rn||z===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,c.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,c.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let X=M(c.image,!1,s.maxTextureSize);X=Ht(c,X);let lt=r.convert(c.format,c.colorSpace),xt=r.convert(c.type),dt=A(c.internalFormat,lt,xt,c.colorSpace,c.isVideoTexture);Dt(E,c);let rt,Rt=c.mipmaps,F=c.isVideoTexture!==!0,gt=G.__version===void 0||N===!0,ht=R.dataReady,mt=P(c,X);if(c.isDepthTexture)dt=S(c.format===ts,c.type),gt&&(F?e.texStorage2D(i.TEXTURE_2D,1,dt,X.width,X.height):e.texImage2D(i.TEXTURE_2D,0,dt,X.width,X.height,0,lt,xt,null));else if(c.isDataTexture)if(Rt.length>0){F&&gt&&e.texStorage2D(i.TEXTURE_2D,mt,dt,Rt[0].width,Rt[0].height);for(let at=0,et=Rt.length;at<et;at++)rt=Rt[at],F?ht&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,rt.width,rt.height,lt,xt,rt.data):e.texImage2D(i.TEXTURE_2D,at,dt,rt.width,rt.height,0,lt,xt,rt.data);c.generateMipmaps=!1}else F?(gt&&e.texStorage2D(i.TEXTURE_2D,mt,dt,X.width,X.height),ht&&$t(c,X,lt,xt)):e.texImage2D(i.TEXTURE_2D,0,dt,X.width,X.height,0,lt,xt,X.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){F&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,dt,Rt[0].width,Rt[0].height,X.depth);for(let at=0,et=Rt.length;at<et;at++)if(rt=Rt[at],c.format!==Le)if(lt!==null)if(F){if(ht)if(c.layerUpdates.size>0){let Et=_l(rt.width,rt.height,c.format,c.type);for(let kt of c.layerUpdates){let Qt=rt.data.subarray(kt*Et/rt.data.BYTES_PER_ELEMENT,(kt+1)*Et/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,kt,rt.width,rt.height,1,lt,Qt)}c.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,rt.width,rt.height,X.depth,lt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,dt,rt.width,rt.height,X.depth,0,rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,rt.width,rt.height,X.depth,lt,xt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,dt,rt.width,rt.height,X.depth,0,lt,xt,rt.data)}else{F&&gt&&e.texStorage2D(i.TEXTURE_2D,mt,dt,Rt[0].width,Rt[0].height);for(let at=0,et=Rt.length;at<et;at++)rt=Rt[at],c.format!==Le?lt!==null?F?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,rt.width,rt.height,lt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,dt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ht&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,rt.width,rt.height,lt,xt,rt.data):e.texImage2D(i.TEXTURE_2D,at,dt,rt.width,rt.height,0,lt,xt,rt.data)}else if(c.isDataArrayTexture)if(F){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,dt,X.width,X.height,X.depth),ht)if(c.layerUpdates.size>0){let at=_l(X.width,X.height,c.format,c.type);for(let et of c.layerUpdates){let Et=X.data.subarray(et*at/X.data.BYTES_PER_ELEMENT,(et+1)*at/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,X.width,X.height,1,lt,xt,Et)}c.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,lt,xt,X.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,dt,X.width,X.height,X.depth,0,lt,xt,X.data);else if(c.isData3DTexture)F?(gt&&e.texStorage3D(i.TEXTURE_3D,mt,dt,X.width,X.height,X.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,lt,xt,X.data)):e.texImage3D(i.TEXTURE_3D,0,dt,X.width,X.height,X.depth,0,lt,xt,X.data);else if(c.isFramebufferTexture){if(gt)if(F)e.texStorage2D(i.TEXTURE_2D,mt,dt,X.width,X.height);else{let at=X.width,et=X.height;for(let Et=0;Et<mt;Et++)e.texImage2D(i.TEXTURE_2D,Et,dt,at,et,0,lt,xt,null),at>>=1,et>>=1}}else if(Rt.length>0){if(F&&gt){let at=d(Rt[0]);e.texStorage2D(i.TEXTURE_2D,mt,dt,at.width,at.height)}for(let at=0,et=Rt.length;at<et;at++)rt=Rt[at],F?ht&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,lt,xt,rt):e.texImage2D(i.TEXTURE_2D,at,dt,lt,xt,rt);c.generateMipmaps=!1}else if(F){if(gt){let at=d(X);e.texStorage2D(i.TEXTURE_2D,mt,dt,at.width,at.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,xt,X)}else e.texImage2D(i.TEXTURE_2D,0,dt,lt,xt,X);y(c)&&_(E),G.__version=R.version,c.onUpdate&&c.onUpdate(c)}h.__version=c.version}function ct(h,c,v){if(c.image.length!==6)return;let E=zt(h,c),N=c.source;e.bindTexture(i.TEXTURE_CUBE_MAP,h.__webglTexture,i.TEXTURE0+v);let R=n.get(N);if(N.version!==R.__version||E===!0){e.activeTexture(i.TEXTURE0+v);let G=ee.getPrimaries(ee.workingColorSpace),z=c.colorSpace===Rn?null:ee.getPrimaries(c.colorSpace),tt=c.colorSpace===Rn||G===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,c.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,c.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let j=c.isCompressedTexture||c.image[0].isCompressedTexture,X=c.image[0]&&c.image[0].isDataTexture,lt=[];for(let et=0;et<6;et++)!j&&!X?lt[et]=M(c.image[et],!0,s.maxCubemapSize):lt[et]=X?c.image[et].image:c.image[et],lt[et]=Ht(c,lt[et]);let xt=lt[0],dt=r.convert(c.format,c.colorSpace),rt=r.convert(c.type),Rt=A(c.internalFormat,dt,rt,c.colorSpace),F=c.isVideoTexture!==!0,gt=R.__version===void 0||E===!0,ht=N.dataReady,mt=P(c,xt);Dt(i.TEXTURE_CUBE_MAP,c);let at;if(j){F&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Rt,xt.width,xt.height);for(let et=0;et<6;et++){at=lt[et].mipmaps;for(let Et=0;Et<at.length;Et++){let kt=at[Et];c.format!==Le?dt!==null?F?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et,0,0,kt.width,kt.height,dt,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et,Rt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et,0,0,kt.width,kt.height,dt,rt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et,Rt,kt.width,kt.height,0,dt,rt,kt.data)}}}else{if(at=c.mipmaps,F&&gt){at.length>0&&mt++;let et=d(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Rt,et.width,et.height)}for(let et=0;et<6;et++)if(X){F?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,lt[et].width,lt[et].height,dt,rt,lt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Rt,lt[et].width,lt[et].height,0,dt,rt,lt[et].data);for(let Et=0;Et<at.length;Et++){let Qt=at[Et].image[et].image;F?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et+1,0,0,Qt.width,Qt.height,dt,rt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et+1,Rt,Qt.width,Qt.height,0,dt,rt,Qt.data)}}else{F?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,dt,rt,lt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Rt,dt,rt,lt[et]);for(let Et=0;Et<at.length;Et++){let kt=at[Et];F?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et+1,0,0,dt,rt,kt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et+1,Rt,dt,rt,kt.image[et])}}}y(c)&&_(i.TEXTURE_CUBE_MAP),R.__version=N.version,c.onUpdate&&c.onUpdate(c)}h.__version=c.version}function At(h,c,v,E,N,R){let G=r.convert(v.format,v.colorSpace),z=r.convert(v.type),tt=A(v.internalFormat,G,z,v.colorSpace),j=n.get(c),X=n.get(v);if(X.__renderTarget=c,!j.__hasExternalTextures){let lt=Math.max(1,c.width>>R),xt=Math.max(1,c.height>>R);N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?e.texImage3D(N,R,tt,lt,xt,c.depth,0,G,z,null):e.texImage2D(N,R,tt,lt,xt,0,G,z,null)}e.bindFramebuffer(i.FRAMEBUFFER,h),ft(c)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,N,X.__webglTexture,0,vt(c)):(N===i.TEXTURE_2D||N>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,E,N,X.__webglTexture,R),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(h,c,v){if(i.bindRenderbuffer(i.RENDERBUFFER,h),c.depthBuffer){let E=c.depthTexture,N=E&&E.isDepthTexture?E.type:null,R=S(c.stencilBuffer,N),G=c.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=vt(c);ft(c)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,R,c.width,c.height):v?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,R,c.width,c.height):i.renderbufferStorage(i.RENDERBUFFER,R,c.width,c.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,h)}else{let E=c.textures;for(let N=0;N<E.length;N++){let R=E[N],G=r.convert(R.format,R.colorSpace),z=r.convert(R.type),tt=A(R.internalFormat,G,z,R.colorSpace),j=vt(c);v&&ft(c)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,tt,c.width,c.height):ft(c)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,tt,c.width,c.height):i.renderbufferStorage(i.RENDERBUFFER,tt,c.width,c.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(h,c){if(c&&c.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,h),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let E=n.get(c.depthTexture);E.__renderTarget=c,(!E.__webglTexture||c.depthTexture.image.width!==c.width||c.depthTexture.image.height!==c.height)&&(c.depthTexture.image.width=c.width,c.depthTexture.image.height=c.height,c.depthTexture.needsUpdate=!0),Q(c.depthTexture,0);let N=E.__webglTexture,R=vt(c);if(c.depthTexture.format===Oi)ft(c)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,N,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,N,0);else if(c.depthTexture.format===ts)ft(c)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,N,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,N,0);else throw new Error("Unknown depthTexture format")}function qt(h){let c=n.get(h),v=h.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==h.depthTexture){let E=h.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),E){let N=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,E.removeEventListener("dispose",N)};E.addEventListener("dispose",N),c.__depthDisposeCallback=N}c.__boundDepthTexture=E}if(h.depthTexture&&!c.__autoAllocateDepthBuffer){if(v)throw new Error("target.depthTexture not supported in Cube render targets");let E=h.texture.mipmaps;E&&E.length>0?It(c.__webglFramebuffer[0],h):It(c.__webglFramebuffer,h)}else if(v){c.__webglDepthbuffer=[];for(let E=0;E<6;E++)if(e.bindFramebuffer(i.FRAMEBUFFER,c.__webglFramebuffer[E]),c.__webglDepthbuffer[E]===void 0)c.__webglDepthbuffer[E]=i.createRenderbuffer(),Lt(c.__webglDepthbuffer[E],h,!1);else{let N=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=c.__webglDepthbuffer[E];i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,R)}}else{let E=h.texture.mipmaps;if(E&&E.length>0?e.bindFramebuffer(i.FRAMEBUFFER,c.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=i.createRenderbuffer(),Lt(c.__webglDepthbuffer,h,!1);else{let N=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=c.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,R)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(h,c,v){let E=n.get(h);c!==void 0&&At(E.__webglFramebuffer,h,h.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),v!==void 0&&qt(h)}function L(h){let c=h.texture,v=n.get(h),E=n.get(c);h.addEventListener("dispose",U);let N=h.textures,R=h.isWebGLCubeRenderTarget===!0,G=N.length>1;if(G||(E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture()),E.__version=c.version,a.memory.textures++),R){v.__webglFramebuffer=[];for(let z=0;z<6;z++)if(c.mipmaps&&c.mipmaps.length>0){v.__webglFramebuffer[z]=[];for(let tt=0;tt<c.mipmaps.length;tt++)v.__webglFramebuffer[z][tt]=i.createFramebuffer()}else v.__webglFramebuffer[z]=i.createFramebuffer()}else{if(c.mipmaps&&c.mipmaps.length>0){v.__webglFramebuffer=[];for(let z=0;z<c.mipmaps.length;z++)v.__webglFramebuffer[z]=i.createFramebuffer()}else v.__webglFramebuffer=i.createFramebuffer();if(G)for(let z=0,tt=N.length;z<tt;z++){let j=n.get(N[z]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),a.memory.textures++)}if(h.samples>0&&ft(h)===!1){v.__webglMultisampledFramebuffer=i.createFramebuffer(),v.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let z=0;z<N.length;z++){let tt=N[z];v.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,v.__webglColorRenderbuffer[z]);let j=r.convert(tt.format,tt.colorSpace),X=r.convert(tt.type),lt=A(tt.internalFormat,j,X,tt.colorSpace,h.isXRRenderTarget===!0),xt=vt(h);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,lt,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,v.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),h.depthBuffer&&(v.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(v.__webglDepthRenderbuffer,h,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(R){e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,c);for(let z=0;z<6;z++)if(c.mipmaps&&c.mipmaps.length>0)for(let tt=0;tt<c.mipmaps.length;tt++)At(v.__webglFramebuffer[z][tt],h,c,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,tt);else At(v.__webglFramebuffer[z],h,c,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);y(c)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(G){for(let z=0,tt=N.length;z<tt;z++){let j=N[z],X=n.get(j),lt=i.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(lt=h.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,X.__webglTexture),Dt(lt,j),At(v.__webglFramebuffer,h,j,i.COLOR_ATTACHMENT0+z,lt,0),y(j)&&_(lt)}e.unbindTexture()}else{let z=i.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(z=h.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,E.__webglTexture),Dt(z,c),c.mipmaps&&c.mipmaps.length>0)for(let tt=0;tt<c.mipmaps.length;tt++)At(v.__webglFramebuffer[tt],h,c,i.COLOR_ATTACHMENT0,z,tt);else At(v.__webglFramebuffer,h,c,i.COLOR_ATTACHMENT0,z,0);y(c)&&_(z),e.unbindTexture()}h.depthBuffer&&qt(h)}function ot(h){let c=h.textures;for(let v=0,E=c.length;v<E;v++){let N=c[v];if(y(N)){let R=C(h),G=n.get(N).__webglTexture;e.bindTexture(R,G),_(R),e.unbindTexture()}}}let it=[],st=[];function $(h){if(h.samples>0){if(ft(h)===!1){let c=h.textures,v=h.width,E=h.height,N=i.COLOR_BUFFER_BIT,R=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=n.get(h),z=c.length>1;if(z)for(let j=0;j<c.length;j++)e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer);let tt=h.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let j=0;j<c.length;j++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(N|=i.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(N|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let X=n.get(c[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,v,E,0,0,v,E,N,i.NEAREST),f===!0&&(it.length=0,st.length=0,it.push(i.COLOR_ATTACHMENT0+j),h.depthBuffer&&h.resolveDepthBuffer===!1&&(it.push(R),st.push(R),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let j=0;j<c.length;j++){e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let X=n.get(c[j]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.resolveDepthBuffer===!1&&f){let c=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[c])}}}function vt(h){return Math.min(s.maxSamples,h.samples)}function ft(h){let c=n.get(h);return h.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function yt(h){let c=a.render.frame;g.get(h)!==c&&(g.set(h,c),h.update())}function Ht(h,c){let v=h.colorSpace,E=h.format,N=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||v!==ai&&v!==Rn&&(ee.getTransfer(v)===ie?(E!==Le||N!==sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",v)),c}function d(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(p.width=h.naturalWidth||h.width,p.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(p.width=h.displayWidth,p.height=h.displayHeight):(p.width=h.width,p.height=h.height),p}this.allocateTextureUnit=J,this.resetTextureUnits=V,this.setTexture2D=Q,this.setTexture2DArray=Z,this.setTexture3D=ut,this.setTextureCube=W,this.rebindTextures=Yt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ft}function W0(i,t){function e(n,s=Rn){let r,a=ee.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===el)return i.BYTE;if(n===nl)return i.SHORT;if(n===Ki)return i.UNSIGNED_SHORT;if(n===ma)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===rl)return i.ALPHA;if(n===al)return i.RGB;if(n===Le)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===ll)return i.RG;if(n===ya)return i.RG_INTEGER;if(n===va)return i.RGBA_INTEGER;if(n===Js||n===$s||n===Ks||n===Qs)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===Sa||n===ba||n===Ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===wa||n===Aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ta||n===wa)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ra)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ca)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ia)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Da)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ba)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ka)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Va||n===Ga||n===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Va)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var X0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q0=`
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

}`,Il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ls(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new en({vertexShader:X0,fragmentShader:q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends Sn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",f=1,p=null,g=null,l=null,m=null,u=null,x=null,M=typeof XRWebGLBinding<"u",y=new Il,_={},C=e.getContextAttributes(),A=null,S=null,P=[],I=[],U=new pt,O=null,w=new ye;w.viewport=new de;let b=new ye;b.viewport=new de;let D=[w,b],V=new sa,J=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ct=P[nt];return ct===void 0&&(ct=new Hi,P[nt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(nt){let ct=P[nt];return ct===void 0&&(ct=new Hi,P[nt]=ct),ct.getGripSpace()},this.getHand=function(nt){let ct=P[nt];return ct===void 0&&(ct=new Hi,P[nt]=ct),ct.getHandSpace()};function Q(nt){let ct=I.indexOf(nt.inputSource);if(ct===-1)return;let At=P[ct];At!==void 0&&(At.update(nt.inputSource,nt.frame,p||a),At.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Z(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ut);for(let nt=0;nt<P.length;nt++){let ct=I[nt];ct!==null&&(I[nt]=null,P[nt].disconnect(ct))}J=null,K=null,y.reset();for(let nt in _)delete _[nt];t.setRenderTarget(A),u=null,m=null,l=null,s=null,S=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||a},this.setReferenceSpace=function(nt){p=nt},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return l===null&&M&&(l=new XRWebGLBinding(s,e)),l},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ut),C.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(U),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Lt=null,It=null;C.depth&&(It=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=C.stencil?ts:Oi,Lt=C.stencil?ji:qn);let qt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};l=this.getBinding(),m=l.createProjectionLayer(qt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),S=new on(m.textureWidth,m.textureHeight,{format:Le,type:sn,depthTexture:new Ps(m.textureWidth,m.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let At={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new on(u.framebufferWidth,u.framebufferHeight,{format:Le,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(f),p=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ut(nt){for(let ct=0;ct<nt.removed.length;ct++){let At=nt.removed[ct],Lt=I.indexOf(At);Lt>=0&&(I[Lt]=null,P[Lt].disconnect(At))}for(let ct=0;ct<nt.added.length;ct++){let At=nt.added[ct],Lt=I.indexOf(At);if(Lt===-1){for(let qt=0;qt<P.length;qt++)if(qt>=I.length){I.push(At),Lt=qt;break}else if(I[qt]===null){I[qt]=At,Lt=qt;break}if(Lt===-1)break}let It=P[Lt];It&&It.connect(At)}}let W=new B,Mt=new B;function bt(nt,ct,At){W.setFromMatrixPosition(ct.matrixWorld),Mt.setFromMatrixPosition(At.matrixWorld);let Lt=W.distanceTo(Mt),It=ct.projectionMatrix.elements,qt=At.projectionMatrix.elements,Yt=It[14]/(It[10]-1),L=It[14]/(It[10]+1),ot=(It[9]+1)/It[5],it=(It[9]-1)/It[5],st=(It[8]-1)/It[0],$=(qt[8]+1)/qt[0],vt=Yt*st,ft=Yt*$,yt=Lt/(-st+$),Ht=yt*-st;if(ct.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ht),nt.translateZ(yt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),It[10]===-1)nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let d=Yt+yt,h=L+yt,c=vt-Ht,v=ft+(Lt-Ht),E=ot*L/h*d,N=it*L/h*d;nt.projectionMatrix.makePerspective(c,v,E,N,d,h),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Tt(nt,ct){ct===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ct.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ct=nt.near,At=nt.far;y.texture!==null&&(y.depthNear>0&&(ct=y.depthNear),y.depthFar>0&&(At=y.depthFar)),V.near=b.near=w.near=ct,V.far=b.far=w.far=At,(J!==V.near||K!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),J=V.near,K=V.far),V.layers.mask=nt.layers.mask|6,w.layers.mask=V.layers.mask&3,b.layers.mask=V.layers.mask&5;let Lt=nt.parent,It=V.cameras;Tt(V,Lt);for(let qt=0;qt<It.length;qt++)Tt(It[qt],Lt);It.length===2?bt(V,w,b):V.projectionMatrix.copy(w.projectionMatrix),Dt(nt,V,Lt)};function Dt(nt,ct,At){At===null?nt.matrix.copy(ct.matrixWorld):(nt.matrix.copy(At.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ct.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Dr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(m===null&&u===null))return f},this.setFoveation=function(nt){f=nt,m!==null&&(m.fixedFoveation=nt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=nt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(V)},this.getCameraTexture=function(nt){return _[nt]};let zt=null;function Xt(nt,ct){if(g=ct.getViewerPose(p||a),x=ct,g!==null){let At=g.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let Lt=!1;At.length!==V.cameras.length&&(V.cameras.length=0,Lt=!0);for(let L=0;L<At.length;L++){let ot=At[L],it=null;if(u!==null)it=u.getViewport(ot);else{let $=l.getViewSubImage(m,ot);it=$.viewport,L===0&&(t.setRenderTargetTextures(S,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(S))}let st=D[L];st===void 0&&(st=new ye,st.layers.enable(L),st.viewport=new de,D[L]=st),st.matrix.fromArray(ot.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ot.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(it.x,it.y,it.width,it.height),L===0&&(V.matrix.copy(st.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Lt===!0&&V.cameras.push(st)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){l=n.getBinding();let L=l.getDepthInformation(At[0]);L&&L.isValid&&L.texture&&y.init(L,s.renderState)}if(It&&It.includes("camera-access")&&M){t.state.unbindTexture(),l=n.getBinding();for(let L=0;L<At.length;L++){let ot=At[L].camera;if(ot){let it=_[ot];it||(it=new Ls,_[ot]=it);let st=l.getCameraImage(ot);it.sourceTexture=st}}}}for(let At=0;At<P.length;At++){let Lt=I[At],It=P[At];Lt!==null&&It!==void 0&&It.update(Lt,ct,p||a)}zt&&zt(nt,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),x=null}let $t=new qh;$t.setAnimationLoop(Xt),this.setAnimationLoop=function(nt){zt=nt},this.dispose=function(){}}},pi=new ln,Y0=new pe;function Z0(i,t){function e(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function n(y,_){_.color.getRGB(y.fogColor.value,fl(i)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function s(y,_,C,A,S){_.isMeshBasicMaterial||_.isMeshLambertMaterial?r(y,_):_.isMeshToonMaterial?(r(y,_),l(y,_)):_.isMeshPhongMaterial?(r(y,_),g(y,_)):_.isMeshStandardMaterial?(r(y,_),m(y,_),_.isMeshPhysicalMaterial&&u(y,_,S)):_.isMeshMatcapMaterial?(r(y,_),x(y,_)):_.isMeshDepthMaterial?r(y,_):_.isMeshDistanceMaterial?(r(y,_),M(y,_)):_.isMeshNormalMaterial?r(y,_):_.isLineBasicMaterial?(a(y,_),_.isLineDashedMaterial&&o(y,_)):_.isPointsMaterial?f(y,_,C,A):_.isSpriteMaterial?p(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,e(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,e(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Se&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,e(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Se&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,e(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,e(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);let C=t.get(_),A=C.envMap,S=C.envMapRotation;A&&(y.envMap.value=A,pi.copy(S),pi.x*=-1,pi.y*=-1,pi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),y.envMapRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(pi)),y.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,y.aoMapTransform))}function a(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,e(_.map,y.mapTransform))}function o(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function f(y,_,C,A){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*C,y.scale.value=A*.5,_.map&&(y.map.value=_.map,e(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function p(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,e(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function g(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function l(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function m(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function u(y,_,C){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Se&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=C.texture,y.transmissionSamplerSize.value.set(C.width,C.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,_){_.matcap&&(y.matcap.value=_.matcap)}function M(y,_){let C=t.get(_).light;y.referencePosition.value.setFromMatrixPosition(C.matrixWorld),y.nearDistance.value=C.shadow.camera.near,y.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(C,A){let S=A.program;n.uniformBlockBinding(C,S)}function p(C,A){let S=s[C.id];S===void 0&&(x(C),S=g(C),s[C.id]=S,C.addEventListener("dispose",y));let P=A.program;n.updateUBOMapping(C,P);let I=t.render.frame;r[C.id]!==I&&(m(C),r[C.id]=I)}function g(C){let A=l();C.__bindingPointIndex=A;let S=i.createBuffer(),P=C.__size,I=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,P,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,S),S}function l(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(C){let A=s[C.id],S=C.uniforms,P=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let I=0,U=S.length;I<U;I++){let O=Array.isArray(S[I])?S[I]:[S[I]];for(let w=0,b=O.length;w<b;w++){let D=O[w];if(u(D,I,w,P)===!0){let V=D.__offset,J=Array.isArray(D.value)?D.value:[D.value],K=0;for(let Q=0;Q<J.length;Q++){let Z=J[Q],ut=M(Z);typeof Z=="number"||typeof Z=="boolean"?(D.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,V+K,D.__data)):Z.isMatrix3?(D.__data[0]=Z.elements[0],D.__data[1]=Z.elements[1],D.__data[2]=Z.elements[2],D.__data[3]=0,D.__data[4]=Z.elements[3],D.__data[5]=Z.elements[4],D.__data[6]=Z.elements[5],D.__data[7]=0,D.__data[8]=Z.elements[6],D.__data[9]=Z.elements[7],D.__data[10]=Z.elements[8],D.__data[11]=0):(Z.toArray(D.__data,K),K+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(C,A,S,P){let I=C.value,U=A+"_"+S;if(P[U]===void 0)return typeof I=="number"||typeof I=="boolean"?P[U]=I:P[U]=I.clone(),!0;{let O=P[U];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return P[U]=I,!0}else if(O.equals(I)===!1)return O.copy(I),!0}return!1}function x(C){let A=C.uniforms,S=0,P=16;for(let U=0,O=A.length;U<O;U++){let w=Array.isArray(A[U])?A[U]:[A[U]];for(let b=0,D=w.length;b<D;b++){let V=w[b],J=Array.isArray(V.value)?V.value:[V.value];for(let K=0,Q=J.length;K<Q;K++){let Z=J[K],ut=M(Z),W=S%P,Mt=W%ut.boundary,bt=W+Mt;S+=Mt,bt!==0&&P-bt<ut.storage&&(S+=P-bt),V.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=S,S+=ut.storage}}}let I=S%P;return I>0&&(S+=P-I),C.__size=S,C.__cache={},this}function M(C){let A={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(A.boundary=4,A.storage=4):C.isVector2?(A.boundary=8,A.storage=8):C.isVector3||C.isColor?(A.boundary=16,A.storage=12):C.isVector4?(A.boundary=16,A.storage=16):C.isMatrix3?(A.boundary=48,A.storage=48):C.isMatrix4?(A.boundary=64,A.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),A}function y(C){let A=C.target;A.removeEventListener("dispose",y);let S=a.indexOf(A.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let C in s)i.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:f,update:p,dispose:_}}var tr=class{constructor(t={}){let{canvas:e=ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let x=new Uint32Array(4),M=new Int32Array(4),y=null,_=null,C=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,P=!1;this._outputColorSpace=Ce;let I=0,U=0,O=null,w=-1,b=null,D=new de,V=new de,J=null,K=new Wt(0),Q=0,Z=e.width,ut=e.height,W=1,Mt=null,bt=null,Tt=new de(0,0,Z,ut),Dt=new de(0,0,Z,ut),zt=!1,Xt=new Wi,$t=!1,nt=!1,ct=new pe,At=new B,Lt=new de,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Yt(){return O===null?W:1}let L=n;function ot(T,k){return e.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",at,!1),L===null){let k="webgl2";if(L=ot(k,T),L===null)throw ot(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let it,st,$,vt,ft,yt,Ht,d,h,c,v,E,N,R,G,z,tt,j,X,lt,xt,dt,rt,Rt;function F(){it=new fm(L),it.init(),dt=new W0(L,it),st=new am(L,it,t,dt),$=new V0(L,it),st.reversedDepthBuffer&&m&&$.buffers.depth.setReversed(!0),vt=new gm(L),ft=new C0,yt=new G0(L,it,$,ft,st,dt,vt),Ht=new lm(S),d=new dm(S),h=new Md(L),rt=new sm(L,h),c=new pm(L,h,vt,rt),v=new xm(L,c,h,vt),X=new _m(L,st,yt),z=new om(ft),E=new R0(S,Ht,d,it,st,rt,z),N=new Z0(S,ft),R=new P0,G=new O0(it),j=new im(S,Ht,d,$,v,u,f),tt=new k0(S,v,st),Rt=new J0(L,vt,st,$),lt=new rm(L,it,vt),xt=new mm(L,it,vt),vt.programs=E.programs,S.capabilities=st,S.extensions=it,S.properties=ft,S.renderLists=R,S.shadowMap=tt,S.state=$,S.info=vt}F();let gt=new Pl(S,L);this.xr=gt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=it.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=it.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(Z,ut,!1))},this.getSize=function(T){return T.set(Z,ut)},this.setSize=function(T,k,q=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,ut=k,e.width=Math.floor(T*W),e.height=Math.floor(k*W),q===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Z*W,ut*W).floor()},this.setDrawingBufferSize=function(T,k,q){Z=T,ut=k,W=q,e.width=Math.floor(T*q),e.height=Math.floor(k*q),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Tt)},this.setViewport=function(T,k,q,Y){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,k,q,Y),$.viewport(D.copy(Tt).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Dt)},this.setScissor=function(T,k,q,Y){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,k,q,Y),$.scissor(V.copy(Dt).multiplyScalar(W).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){$.setScissorTest(zt=T)},this.setOpaqueSort=function(T){Mt=T},this.setTransparentSort=function(T){bt=T},this.getClearColor=function(T){return T.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,q=!0){let Y=0;if(T){let H=!1;if(O!==null){let _t=O.texture.format;H=_t===va||_t===ya||_t===xa}if(H){let _t=O.texture.type,wt=_t===sn||_t===qn||_t===Ki||_t===ji||_t===ga||_t===_a,Pt=j.getClearColor(),Ct=j.getClearAlpha(),Ot=Pt.r,Bt=Pt.g,Ut=Pt.b;wt?(x[0]=Ot,x[1]=Bt,x[2]=Ut,x[3]=Ct,L.clearBufferuiv(L.COLOR,0,x)):(M[0]=Ot,M[1]=Bt,M[2]=Ut,M[3]=Ct,L.clearBufferiv(L.COLOR,0,M))}else Y|=L.COLOR_BUFFER_BIT}k&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),j.dispose(),R.dispose(),G.dispose(),ft.dispose(),Ht.dispose(),d.dispose(),v.dispose(),rt.dispose(),Rt.dispose(),E.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",rn),gt.removeEventListener("sessionend",Ql),$n.stop()};function ht(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=vt.autoReset,k=tt.enabled,q=tt.autoUpdate,Y=tt.needsUpdate,H=tt.type;F(),vt.autoReset=T,tt.enabled=k,tt.autoUpdate=q,tt.needsUpdate=Y,tt.type=H}function at(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){let k=T.target;k.removeEventListener("dispose",et),Et(k)}function Et(T){kt(T),ft.remove(T)}function kt(T){let k=ft.get(T).programs;k!==void 0&&(k.forEach(function(q){E.releaseProgram(q)}),T.isShaderMaterial&&E.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,q,Y,H,_t){k===null&&(k=It);let wt=H.isMesh&&H.matrixWorld.determinant()<0,Pt=hu(T,k,q,Y,H);$.setMaterial(Y,wt);let Ct=q.index,Ot=1;if(Y.wireframe===!0){if(Ct=c.getWireframeAttribute(q),Ct===void 0)return;Ot=2}let Bt=q.drawRange,Ut=q.attributes.position,Kt=Bt.start*Ot,se=(Bt.start+Bt.count)*Ot;_t!==null&&(Kt=Math.max(Kt,_t.start*Ot),se=Math.min(se,(_t.start+_t.count)*Ot)),Ct!==null?(Kt=Math.max(Kt,0),se=Math.min(se,Ct.count)):Ut!=null&&(Kt=Math.max(Kt,0),se=Math.min(se,Ut.count));let fe=se-Kt;if(fe<0||fe===1/0)return;rt.setup(H,Y,Pt,q,Ct);let oe,re=lt;if(Ct!==null&&(oe=h.get(Ct),re=xt,re.setIndex(oe)),H.isMesh)Y.wireframe===!0?($.setLineWidth(Y.wireframeLinewidth*Yt()),re.setMode(L.LINES)):re.setMode(L.TRIANGLES);else if(H.isLine){let Ft=Y.linewidth;Ft===void 0&&(Ft=1),$.setLineWidth(Ft*Yt()),H.isLineSegments?re.setMode(L.LINES):H.isLineLoop?re.setMode(L.LINE_LOOP):re.setMode(L.LINE_STRIP)}else H.isPoints?re.setMode(L.POINTS):H.isSprite&&re.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Bi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))re.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ft=H._multiDrawStarts,ce=H._multiDrawCounts,ne=H._multiDrawCount,ze=Ct?h.get(Ct).bytesPerElement:1,bi=ft.get(Y).currentProgram.getUniforms();for(let ke=0;ke<ne;ke++)bi.setValue(L,"_gl_DrawID",ke),re.render(Ft[ke]/ze,ce[ke])}else if(H.isInstancedMesh)re.renderInstances(Kt,fe,H.count);else if(q.isInstancedBufferGeometry){let Ft=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ce=Math.min(q.instanceCount,Ft);re.renderInstances(Kt,fe,ce)}else re.render(Kt,fe)};function Qt(T,k,q){T.transparent===!0&&T.side===hn&&T.forceSinglePass===!1?(T.side=Se,T.needsUpdate=!0,rr(T,k,q),T.side=Mn,T.needsUpdate=!0,rr(T,k,q),T.side=hn):rr(T,k,q)}this.compile=function(T,k,q=null){q===null&&(q=T),_=G.get(q),_.init(k),A.push(_),q.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(_.pushLight(H),H.castShadow&&_.pushShadow(H))}),T!==q&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(_.pushLight(H),H.castShadow&&_.pushShadow(H))}),_.setupLights();let Y=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _t=H.material;if(_t)if(Array.isArray(_t))for(let wt=0;wt<_t.length;wt++){let Pt=_t[wt];Qt(Pt,q,H),Y.add(Pt)}else Qt(_t,q,H),Y.add(_t)}),_=A.pop(),Y},this.compileAsync=function(T,k,q=null){let Y=this.compile(T,k,q);return new Promise(H=>{function _t(){if(Y.forEach(function(wt){ft.get(wt).currentProgram.isReady()&&Y.delete(wt)}),Y.size===0){H(T);return}setTimeout(_t,10)}it.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let te=null;function pn(T){te&&te(T)}function rn(){$n.stop()}function Ql(){$n.start()}let $n=new qh;$n.setAnimationLoop(pn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(T){te=T,gt.setAnimationLoop(T),T===null?$n.stop():$n.start()},gt.addEventListener("sessionstart",rn),gt.addEventListener("sessionend",Ql),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(k),k=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,k,O),_=G.get(T,A.length),_.init(k),A.push(_),ct.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Xt.setFromProjectionMatrix(ct,je,k.reversedDepth),nt=this.localClippingEnabled,$t=z.init(this.clippingPlanes,nt),y=R.get(T,C.length),y.init(),C.push(y),gt.enabled===!0&&gt.isPresenting===!0){let _t=S.xr.getDepthSensingMesh();_t!==null&&ao(_t,k,-1/0,S.sortObjects)}ao(T,k,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(Mt,bt),qt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,qt&&j.addToRenderList(y,T),this.info.render.frame++,$t===!0&&z.beginShadows();let q=_.state.shadowsArray;tt.render(q,T,k),$t===!0&&z.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=y.opaque,H=y.transmissive;if(_.setupLights(),k.isArrayCamera){let _t=k.cameras;if(H.length>0)for(let wt=0,Pt=_t.length;wt<Pt;wt++){let Ct=_t[wt];tc(Y,H,T,Ct)}qt&&j.render(T);for(let wt=0,Pt=_t.length;wt<Pt;wt++){let Ct=_t[wt];jl(y,T,Ct,Ct.viewport)}}else H.length>0&&tc(Y,H,T,k),qt&&j.render(T),jl(y,T,k);O!==null&&U===0&&(yt.updateMultisampleRenderTarget(O),yt.updateRenderTargetMipmap(O)),T.isScene===!0&&T.onAfterRender(S,T,k),rt.resetDefaultState(),w=-1,b=null,A.pop(),A.length>0?(_=A[A.length-1],$t===!0&&z.setGlobalState(S.clippingPlanes,_.state.camera)):_=null,C.pop(),C.length>0?y=C[C.length-1]:y=null};function ao(T,k,q,Y){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Xt.intersectsSprite(T)){Y&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);let wt=v.update(T),Pt=T.material;Pt.visible&&y.push(T,wt,Pt,q,Lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Xt.intersectsObject(T))){let wt=v.update(T),Pt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Lt.copy(wt.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(Pt)){let Ct=wt.groups;for(let Ot=0,Bt=Ct.length;Ot<Bt;Ot++){let Ut=Ct[Ot],Kt=Pt[Ut.materialIndex];Kt&&Kt.visible&&y.push(T,wt,Kt,q,Lt.z,Ut)}}else Pt.visible&&y.push(T,wt,Pt,q,Lt.z,null)}}let _t=T.children;for(let wt=0,Pt=_t.length;wt<Pt;wt++)ao(_t[wt],k,q,Y)}function jl(T,k,q,Y){let H=T.opaque,_t=T.transmissive,wt=T.transparent;_.setupLightsView(q),$t===!0&&z.setGlobalState(S.clippingPlanes,q),Y&&$.viewport(D.copy(Y)),H.length>0&&sr(H,k,q),_t.length>0&&sr(_t,k,q),wt.length>0&&sr(wt,k,q),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function tc(T,k,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[Y.id]===void 0&&(_.state.transmissionRenderTarget[Y.id]=new on(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Qi:sn,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let _t=_.state.transmissionRenderTarget[Y.id],wt=Y.viewport||D;_t.setSize(wt.z*S.transmissionResolutionScale,wt.w*S.transmissionResolutionScale);let Pt=S.getRenderTarget(),Ct=S.getActiveCubeFace(),Ot=S.getActiveMipmapLevel();S.setRenderTarget(_t),S.getClearColor(K),Q=S.getClearAlpha(),Q<1&&S.setClearColor(16777215,.5),S.clear(),qt&&j.render(q);let Bt=S.toneMapping;S.toneMapping=An;let Ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),$t===!0&&z.setGlobalState(S.clippingPlanes,Y),sr(T,q,Y),yt.updateMultisampleRenderTarget(_t),yt.updateRenderTargetMipmap(_t),it.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let se=0,fe=k.length;se<fe;se++){let oe=k[se],re=oe.object,Ft=oe.geometry,ce=oe.material,ne=oe.group;if(ce.side===hn&&re.layers.test(Y.layers)){let ze=ce.side;ce.side=Se,ce.needsUpdate=!0,ec(re,q,Y,Ft,ce,ne),ce.side=ze,ce.needsUpdate=!0,Kt=!0}}Kt===!0&&(yt.updateMultisampleRenderTarget(_t),yt.updateRenderTargetMipmap(_t))}S.setRenderTarget(Pt,Ct,Ot),S.setClearColor(K,Q),Ut!==void 0&&(Y.viewport=Ut),S.toneMapping=Bt}function sr(T,k,q){let Y=k.isScene===!0?k.overrideMaterial:null;for(let H=0,_t=T.length;H<_t;H++){let wt=T[H],Pt=wt.object,Ct=wt.geometry,Ot=wt.group,Bt=wt.material;Bt.allowOverride===!0&&Y!==null&&(Bt=Y),Pt.layers.test(q.layers)&&ec(Pt,k,q,Ct,Bt,Ot)}}function ec(T,k,q,Y,H,_t){T.onBeforeRender(S,k,q,Y,H,_t),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(S,k,q,Y,T,_t),H.transparent===!0&&H.side===hn&&H.forceSinglePass===!1?(H.side=Se,H.needsUpdate=!0,S.renderBufferDirect(q,k,Y,H,T,_t),H.side=Mn,H.needsUpdate=!0,S.renderBufferDirect(q,k,Y,H,T,_t),H.side=hn):S.renderBufferDirect(q,k,Y,H,T,_t),T.onAfterRender(S,k,q,Y,H,_t)}function rr(T,k,q){k.isScene!==!0&&(k=It);let Y=ft.get(T),H=_.state.lights,_t=_.state.shadowsArray,wt=H.state.version,Pt=E.getParameters(T,H.state,_t,k,q),Ct=E.getProgramCacheKey(Pt),Ot=Y.programs;Y.environment=T.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(T.isMeshStandardMaterial?d:Ht).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",et),Ot=new Map,Y.programs=Ot);let Bt=Ot.get(Ct);if(Bt!==void 0){if(Y.currentProgram===Bt&&Y.lightsStateVersion===wt)return ic(T,Pt),Bt}else Pt.uniforms=E.getUniforms(T),T.onBeforeCompile(Pt,S),Bt=E.acquireProgram(Pt,Ct),Ot.set(Ct,Bt),Y.uniforms=Pt.uniforms;let Ut=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=z.uniform),ic(T,Pt),Y.needsLights=du(T),Y.lightsStateVersion=wt,Y.needsLights&&(Ut.ambientLightColor.value=H.state.ambient,Ut.lightProbe.value=H.state.probe,Ut.directionalLights.value=H.state.directional,Ut.directionalLightShadows.value=H.state.directionalShadow,Ut.spotLights.value=H.state.spot,Ut.spotLightShadows.value=H.state.spotShadow,Ut.rectAreaLights.value=H.state.rectArea,Ut.ltc_1.value=H.state.rectAreaLTC1,Ut.ltc_2.value=H.state.rectAreaLTC2,Ut.pointLights.value=H.state.point,Ut.pointLightShadows.value=H.state.pointShadow,Ut.hemisphereLights.value=H.state.hemi,Ut.directionalShadowMap.value=H.state.directionalShadowMap,Ut.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ut.spotShadowMap.value=H.state.spotShadowMap,Ut.spotLightMatrix.value=H.state.spotLightMatrix,Ut.spotLightMap.value=H.state.spotLightMap,Ut.pointShadowMap.value=H.state.pointShadowMap,Ut.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Bt,Y.uniformsList=null,Bt}function nc(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=ss.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function ic(T,k){let q=ft.get(T);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function hu(T,k,q,Y,H){k.isScene!==!0&&(k=It),yt.resetTextureUnits();let _t=k.fog,wt=Y.isMeshStandardMaterial?k.environment:null,Pt=O===null?S.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ai,Ct=(Y.isMeshStandardMaterial?d:Ht).get(Y.envMap||wt),Ot=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Bt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!q.morphAttributes.position,Kt=!!q.morphAttributes.normal,se=!!q.morphAttributes.color,fe=An;Y.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(fe=S.toneMapping);let oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,re=oe!==void 0?oe.length:0,Ft=ft.get(Y),ce=_.state.lights;if($t===!0&&(nt===!0||T!==b)){let Re=T===b&&Y.id===w;z.setState(Y,T,Re)}let ne=!1;Y.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ce.state.version||Ft.outputColorSpace!==Pt||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==Ct||Y.fog===!0&&Ft.fog!==_t||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==z.numPlanes||Ft.numIntersection!==z.numIntersection)||Ft.vertexAlphas!==Ot||Ft.vertexTangents!==Bt||Ft.morphTargets!==Ut||Ft.morphNormals!==Kt||Ft.morphColors!==se||Ft.toneMapping!==fe||Ft.morphTargetsCount!==re)&&(ne=!0):(ne=!0,Ft.__version=Y.version);let ze=Ft.currentProgram;ne===!0&&(ze=rr(Y,k,H));let bi=!1,ke=!1,us=!1,he=ze.getUniforms(),qe=Ft.uniforms;if($.useProgram(ze.program)&&(bi=!0,ke=!0,us=!0),Y.id!==w&&(w=Y.id,ke=!0),bi||b!==T){$.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(L,"projectionMatrix",T.projectionMatrix),he.setValue(L,"viewMatrix",T.matrixWorldInverse);let Ue=he.map.cameraPosition;Ue!==void 0&&Ue.setValue(L,At.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&he.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&he.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,ke=!0,us=!0)}if(H.isSkinnedMesh){he.setOptional(L,H,"bindMatrix"),he.setOptional(L,H,"bindMatrixInverse");let Re=H.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),he.setValue(L,"boneTexture",Re.boneTexture,yt))}H.isBatchedMesh&&(he.setOptional(L,H,"batchingTexture"),he.setValue(L,"batchingTexture",H._matricesTexture,yt),he.setOptional(L,H,"batchingIdTexture"),he.setValue(L,"batchingIdTexture",H._indirectTexture,yt),he.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&he.setValue(L,"batchingColorTexture",H._colorsTexture,yt));let Ye=q.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&X.update(H,q,ze),(ke||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,he.setValue(L,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(qe.envMap.value=Ct,qe.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(qe.envMapIntensity.value=k.environmentIntensity),ke&&(he.setValue(L,"toneMappingExposure",S.toneMappingExposure),Ft.needsLights&&uu(qe,us),_t&&Y.fog===!0&&N.refreshFogUniforms(qe,_t),N.refreshMaterialUniforms(qe,Y,W,ut,_.state.transmissionRenderTarget[T.id]),ss.upload(L,nc(Ft),qe,yt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ss.upload(L,nc(Ft),qe,yt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&he.setValue(L,"center",H.center),he.setValue(L,"modelViewMatrix",H.modelViewMatrix),he.setValue(L,"normalMatrix",H.normalMatrix),he.setValue(L,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Re=Y.uniformsGroups;for(let Ue=0,oo=Re.length;Ue<oo;Ue++){let Kn=Re[Ue];Rt.update(Kn,ze),Rt.bind(Kn,ze)}}return ze}function uu(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function du(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(T,k,q){let Y=ft.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ft.get(T.texture).__webglTexture=k,ft.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let q=ft.get(T);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};let fu=L.createFramebuffer();this.setRenderTarget=function(T,k=0,q=0){O=T,I=k,U=q;let Y=!0,H=null,_t=!1,wt=!1;if(T){let Ct=ft.get(T);if(Ct.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Ct.__webglFramebuffer===void 0)yt.setupRenderTarget(T);else if(Ct.__hasExternalTextures)yt.rebindTextures(T,ft.get(T.texture).__webglTexture,ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(Ct.__boundDepthTexture!==Ut){if(Ut!==null&&ft.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(T)}}let Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(wt=!0);let Bt=ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?H=Bt[k][q]:H=Bt[k],_t=!0):T.samples>0&&yt.useMultisampledRTT(T)===!1?H=ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[q]:H=Bt,D.copy(T.viewport),V.copy(T.scissor),J=T.scissorTest}else D.copy(Tt).multiplyScalar(W).floor(),V.copy(Dt).multiplyScalar(W).floor(),J=zt;if(q!==0&&(H=fu),$.bindFramebuffer(L.FRAMEBUFFER,H)&&Y&&$.drawBuffers(T,H),$.viewport(D),$.scissor(V),$.setScissorTest(J),_t){let Ct=ft.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ct.__webglTexture,q)}else if(wt){let Ct=k;for(let Ot=0;Ot<T.textures.length;Ot++){let Bt=ft.get(T.textures[Ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ot,Bt.__webglTexture,q,Ct)}}else if(T!==null&&q!==0){let Ct=ft.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(T,k,q,Y,H,_t,wt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct){$.bindFramebuffer(L.FRAMEBUFFER,Ct);try{let Ot=T.textures[Pt],Bt=Ot.format,Ut=Ot.type;if(!st.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Y&&q>=0&&q<=T.height-H&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pt),L.readPixels(k,q,Y,H,dt.convert(Bt),dt.convert(Ut),_t))}finally{let Ot=O!==null?ft.get(O).__webglFramebuffer:null;$.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,k,q,Y,H,_t,wt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct)if(k>=0&&k<=T.width-Y&&q>=0&&q<=T.height-H){$.bindFramebuffer(L.FRAMEBUFFER,Ct);let Ot=T.textures[Pt],Bt=Ot.format,Ut=Ot.type;if(!st.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,_t.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pt),L.readPixels(k,q,Y,H,dt.convert(Bt),dt.convert(Ut),0);let se=O!==null?ft.get(O).__webglFramebuffer:null;$.bindFramebuffer(L.FRAMEBUFFER,se);let fe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await mh(L,fe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_t),L.deleteBuffer(Kt),L.deleteSync(fe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,q=0){let Y=Math.pow(2,-q),H=Math.floor(T.image.width*Y),_t=Math.floor(T.image.height*Y),wt=k!==null?k.x:0,Pt=k!==null?k.y:0;yt.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,wt,Pt,H,_t),$.unbindTexture()};let pu=L.createFramebuffer(),mu=L.createFramebuffer();this.copyTextureToTexture=function(T,k,q=null,Y=null,H=0,_t=null){_t===null&&(H!==0?(Bi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=H,H=0):_t=0);let wt,Pt,Ct,Ot,Bt,Ut,Kt,se,fe,oe=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(q!==null)wt=q.max.x-q.min.x,Pt=q.max.y-q.min.y,Ct=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,Bt=q.min.y,Ut=q.isBox3?q.min.z:0;else{let Ye=Math.pow(2,-H);wt=Math.floor(oe.width*Ye),Pt=Math.floor(oe.height*Ye),T.isDataArrayTexture?Ct=oe.depth:T.isData3DTexture?Ct=Math.floor(oe.depth*Ye):Ct=1,Ot=0,Bt=0,Ut=0}Y!==null?(Kt=Y.x,se=Y.y,fe=Y.z):(Kt=0,se=0,fe=0);let re=dt.convert(k.format),Ft=dt.convert(k.type),ce;k.isData3DTexture?(yt.setTexture3D(k,0),ce=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(yt.setTexture2DArray(k,0),ce=L.TEXTURE_2D_ARRAY):(yt.setTexture2D(k,0),ce=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let ne=L.getParameter(L.UNPACK_ROW_LENGTH),ze=L.getParameter(L.UNPACK_IMAGE_HEIGHT),bi=L.getParameter(L.UNPACK_SKIP_PIXELS),ke=L.getParameter(L.UNPACK_SKIP_ROWS),us=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,oe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,oe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ut);let he=T.isDataArrayTexture||T.isData3DTexture,qe=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Ye=ft.get(T),Re=ft.get(k),Ue=ft.get(Ye.__renderTarget),oo=ft.get(Re.__renderTarget);$.bindFramebuffer(L.READ_FRAMEBUFFER,Ue.__webglFramebuffer),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,oo.__webglFramebuffer);for(let Kn=0;Kn<Ct;Kn++)he&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ft.get(T).__webglTexture,H,Ut+Kn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ft.get(k).__webglTexture,_t,fe+Kn)),L.blitFramebuffer(Ot,Bt,wt,Pt,Kt,se,wt,Pt,L.DEPTH_BUFFER_BIT,L.NEAREST);$.bindFramebuffer(L.READ_FRAMEBUFFER,null),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||ft.has(T)){let Ye=ft.get(T),Re=ft.get(k);$.bindFramebuffer(L.READ_FRAMEBUFFER,pu),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,mu);for(let Ue=0;Ue<Ct;Ue++)he?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ye.__webglTexture,H,Ut+Ue):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ye.__webglTexture,H),qe?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.__webglTexture,_t,fe+Ue):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Re.__webglTexture,_t),H!==0?L.blitFramebuffer(Ot,Bt,wt,Pt,Kt,se,wt,Pt,L.COLOR_BUFFER_BIT,L.NEAREST):qe?L.copyTexSubImage3D(ce,_t,Kt,se,fe+Ue,Ot,Bt,wt,Pt):L.copyTexSubImage2D(ce,_t,Kt,se,Ot,Bt,wt,Pt);$.bindFramebuffer(L.READ_FRAMEBUFFER,null),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else qe?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(ce,_t,Kt,se,fe,wt,Pt,Ct,re,Ft,oe.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(ce,_t,Kt,se,fe,wt,Pt,Ct,re,oe.data):L.texSubImage3D(ce,_t,Kt,se,fe,wt,Pt,Ct,re,Ft,oe):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_t,Kt,se,wt,Pt,re,Ft,oe.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_t,Kt,se,oe.width,oe.height,re,oe.data):L.texSubImage2D(L.TEXTURE_2D,_t,Kt,se,wt,Pt,re,Ft,oe);L.pixelStorei(L.UNPACK_ROW_LENGTH,ne),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ze),L.pixelStorei(L.UNPACK_SKIP_PIXELS,bi),L.pixelStorei(L.UNPACK_SKIP_ROWS,ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,us),_t===0&&k.generateMipmaps&&L.generateMipmap(ce),$.unbindTexture()},this.initRenderTarget=function(T){ft.get(T).__webglFramebuffer===void 0&&yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?yt.setTextureCube(T,0):T.isData3DTexture?yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?yt.setTexture2DArray(T,0):yt.setTexture2D(T,0),$.unbindTexture()},this.resetState=function(){I=0,U=0,O=null,$.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};async function Kh(i,t=[]){try{await Promise.all([document.fonts.load("900 40px Nunito"),document.fonts.load('900 40px "M PLUS Rounded 1c"')])}catch{}let e;try{if(e=new tr({canvas:document.createElement("canvas"),antialias:!1,alpha:!0}),!e.getContext())return null}catch{return null}let n={bg:1318936,deep:2175783,mid:3494465,sage:11913626,matcha:13623720,mint:15332827,cream:15263699,pink:15118274,ink:725518,tan:14272928,dark:989715},s=1,r=()=>{s|=0,s=s+1831565813|0;let d=Math.imul(s^s>>>15,1|s);return d=d+Math.imul(d^d>>>7,61|d)^d,((d^d>>>14)>>>0)/4294967296},a=new Gi(new Uint8Array([115,115,115,255,170,170,170,255,225,225,225,255,255,255,255,255]),4,1,Le);a.minFilter=a.magFilter=ve,a.needsUpdate=!0;let o=new Gi(Uint8Array.from({length:1024*4},(d,h)=>h%4===3?255:226+(h>>2)*7919%30),32,32,Le);o.minFilter=o.magFilter=Ge,o.needsUpdate=!0;let f=new Gs({vertexColors:!0,gradientMap:a,map:o}),p=new En({color:725518,side:Se});p.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position * 1.025 + normalize(position) * 0.012;")};function g(d,h,c=.05,v){let E=d.index?d.toNonIndexed():d;E.computeVertexNormals();let N=E.attributes.position.count,R=E.attributes.normal,G=new Float32Array(N*3),z=new Wt(h),tt=new Wt(v??h),j=new Wt;for(let X=0;X<N;X+=3){j.copy(v!==void 0&&Math.abs(R.getZ(X))<.8?tt:z).offsetHSL(0,0,0);for(let lt=0;lt<3;lt++)G[(X+lt)*3]=j.r,G[(X+lt)*3+1]=j.g,G[(X+lt)*3+2]=j.b}return E.setAttribute("color",new Ie(G,3)),E}let l=(d,h,c,v=0,E=0,N=0,R,G)=>{let z=new Me(g(h,c,R,G),f);return z.position.set(v,E,N),d.add(z),z},m=(d,h,c,v=0,E=0,N=0)=>{let R=new Me(h,new En({color:c}));return R.position.set(v,E,N),d.add(R),R},u=(d,h,c)=>new kn(d,h,c),x=(d,h,c,v=8)=>new Xi(d,h,c,v),M=(d,h=0)=>new Hs(d,h);function y(d,h=1){let c=[[0,.85],[.2,.84],[.38,.76],[.5,.6],[.52,.42],[.44,.22],[.34,.08],[.33,-.04],[.4,-.2],[.54,-.36],[.62,-.55],[.58,-.74],[.4,-.85],[.18,-.88],[0,-.88]],v=[...c.map(([j,X])=>new pt(j,X)),...c.slice(1,-1).reverse().map(([j,X])=>new pt(-j,X))],E=new Hn(new Tn(v),{depth:.26,bevelEnabled:!1,curveSegments:1});E.translate(0,0,-.13);let N=new Nt;N.scale.setScalar(h),d.add(N);let R=10902060,G=6961440,z=1511693;l(N,E,R,0,0,0,.05,G),l(N,u(.15,1.2,.13),G,0,1.35,0),l(N,u(.17,1.55,.05),z,0,1.1,.18,0);for(let j of[-1,1]){let X=l(N,u(.045,.3,.02),z,j*.2,-.05,.2,0);X.rotation.z=j*.18}l(N,u(.22,.34,.15),G,0,2.08,0);for(let j of[1.98,2.1])for(let X of[-1,1])l(N,u(.09,.06,.07),z,X*.13,j,0,0);l(N,M(.17),R,0,2.3,0,0),l(N,u(.3,.05,.12),n.cream,0,-.2,.25,0),l(N,u(.15,.42,.05),z,0,-.62,.2,0),l(N,new Zi(.16,6,4),z,-.28,-.7,.22,0);let tt=l(N,u(.04,2.3,.04),4860952,.72,.15,.24,0);return tt.rotation.z=.1,m(N,u(.02,2,.02),n.cream,.71,.15,.27).rotation.z=.1,N}let _={viola:d=>y(d),successor:d=>{l(d,u(3,.14,1.5),n.mid,0,.07,0),l(d,u(.5,.12,.4),n.dark,-.6,.2,.1,0),l(d,u(1.9,1.3,.22),n.deep,-.55,1.45,-.2),m(d,u(1.65,1.05,.04),n.dark,-.55,1.45,-.08);for(let c=0;c<4;c++)m(d,u(1-c*.15,.1,.02),c===3?n.pink:n.matcha,-.85+(.5-c*.08)*0-0+(1-c*.15)*0-0,1.75-c*.24,-.05);l(d,u(.3,.5,.25),n.mid,-.55,.6,-.2),l(d,u(.9,.1,.5),n.mid,-.55,.18,-.2);let h=new Nt;h.position.set(1.05,.14,.1),h.rotation.y=-.5,d.add(h),l(h,u(.6,.7,.42),n.sage,0,.7,0,.03),l(h,u(.7,.5,.5),n.matcha,0,1.3,0,.03),m(h,u(.14,.16,.04),n.dark,-.16,1.34,.26),m(h,u(.14,.16,.04),n.dark,.16,1.34,.26),m(h,u(.3,.05,.04),n.pink,0,1.14,.26),l(h,x(.03,.03,.35,5),n.deep,0,1.72,0,0),l(h,M(.08),n.pink,0,1.94,0,0);for(let c of[-1,1])l(h,u(.14,.55,.16),n.sage,c*.4,.75,0,0),l(h,u(.2,.3,.24),n.mid,c*.17,.15,0,0)},teraton:d=>{l(d,u(2.2,1.9,1.5),n.tan,0,1.15,0),l(d,u(1.5,1.3,1),n.tan,0,1.1,-1.1,.06),m(d,u(1.75,1.45,.05),n.dark,0,1.25,.78),m(d,M(.28),n.matcha,0,1.55,.82),m(d,x(.22,.3,.6,6),n.matcha,0,1,.82),m(d,u(1.4,.05,.02),n.pink,0,.68,.82),l(d,x(.08,.08,.08,6),n.pink,.85,.35,.78),l(d,u(2.4,.2,1.7),n.mid,0,.1,0),l(d,u(1.9,.12,.6),n.cream,0,.26,1.3,0),m(d,u(1.6,.04,.3),n.dark,0,.33,1.3);for(let[h,c,v]of[[0,1.25,1.95],[0,2.18,1.95]])l(d,u(v,.1,1.62),n.tan,h,c+(c>2?0:-1.2),0,0)},gym:d=>{l(d,u(3,.12,1.8),n.mid,0,.06,0),l(d,u(2.8,.04,.08),14726730,0,.13,.75,0);for(let c of[-.7,.7]){l(d,u(.12,.75,.16),n.dark,c,.5,-.35,0);let v=l(d,u(.3,.08,.2),n.dark,c,.92,-.35,0)}let h=new Nt;h.position.set(0,1.1,-.35),d.add(h),l(h,x(.09,.09,2,8),n.cream,0,0,0,0).rotation.z=Math.PI/2;for(let c of[-1,1])l(h,x(.46,.46,.46,6),n.deep,c*.95,0,0,0).rotation.z=Math.PI/2,l(h,x(.34,.34,.14,6),n.matcha,c*1.24,0,0,0).rotation.z=Math.PI/2,l(h,x(.47,.47,.06,6),n.pink,c*.66,0,0,0).rotation.z=Math.PI/2;l(d,M(.42,1),n.pink,.9,.5,.5,.03),l(d,new Vn(.22,.06,5,8),n.pink,.9,1,.5,0)},paws:d=>{l(d,M(.95,1),n.pink,0,.9,0,.05).scale.set(1,.8,.9),[[-.95,1.65,.3],[-.38,2,.36],[.38,2,.36],[.95,1.65,.3]].forEach(([h,c,v],E)=>l(d,M(v,1),n.pink,h,c-.35,0,.05).scale.set(1,1.2,.9)),l(d,x(1.2,1.3,.14,8),n.mid,0,.07,0)},shield:d=>{let h=new Tn([new pt(0,1.3),new pt(1,1),new pt(1,.1),new pt(.55,-.6),new pt(0,-1.1),new pt(-.55,-.6),new pt(-1,.1),new pt(-1,1)]),c=new Hn(h,{depth:.3,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:1,curveSegments:1});c.translate(0,0,-.15),l(d,c,n.matcha,0,1.6,0,.05,n.sage),m(d,x(.22,.22,.1,8),n.dark,0,1.85,.42).rotation.x=Math.PI/2,m(d,u(.14,.5,.06),n.dark,0,1.45,.42),l(d,x(1.1,1.2,.14,8),n.mid,0,.07,0)},face:d=>{l(d,M(1.05,1),n.cream,0,1.4,0,.04),m(d,u(.22,.3,.06),n.dark,-.38,1.65,.98),m(d,u(.22,.3,.06),n.dark,.38,1.65,.98),[[-.5,1],[-.25,.88],[0,.84],[.25,.88],[.5,1]].forEach(([h,c])=>m(d,u(.2,.12,.06),n.pink,h,c+.05,.98));for(let[h,c]of[[-1,1],[1,1],[-1,-1],[1,-1]])m(d,u(.5,.08,.06),n.matcha,h*1.1-h*.2,1.4+c*1.15,1.05),m(d,u(.08,.5,.06),n.matcha,h*1.3,1.4+c*.95,1.05);l(d,x(.9,1,.14,8),n.mid,0,.07,0)},vinyl:d=>{l(d,u(2.8,.3,2.3),n.deep,0,.15,0),l(d,x(1.05,1.05,.08,16),n.mid,-.1,.34,.05,0),l(d,x(.98,.98,.05,16),n.dark,-.1,.4,.05,0);for(let v of[.78,.58])m(d,new Vn(v,.012,3,20),n.deep,-.1,.43,.05).rotation.x=Math.PI/2;l(d,x(.33,.33,.05,12),n.pink,-.1,.44,.05,0),m(d,x(.05,.05,.1,6),n.cream,-.1,.5,.05);let h=new Nt;h.position.set(1.05,.3,-.8),h.rotation.y=.75,d.add(h),l(h,x(.16,.2,.2,8),n.cream,0,.1,0,0),l(h,u(.06,.06,1.35),n.cream,0,.3,.62,0),l(h,u(.16,.05,.22),n.pink,0,.28,1.35,0);let c=l(d,u(1.35,1.35,.06),n.cream,-.75,1,-1,0);c.rotation.set(-.12,.3,0),m(c,x(.5,.5,.02,14),n.dark,0,0,.04).rotation.x=Math.PI/2,m(c,x(.17,.17,.03,10),n.pink,0,0,.05).rotation.x=Math.PI/2},ship:d=>{let h=new Tn;h.moveTo(-1.7,-.4),h.lineTo(1,-.42),h.lineTo(1.9,0),h.lineTo(1,.42),h.lineTo(-1.7,.4),h.closePath();let c=new Hn(h,{depth:.5,bevelEnabled:!1});c.rotateX(-Math.PI/2),l(d,c,n.sage,0,.12,0,.04,n.mid),l(d,u(3.4,.1,.7),n.pink,0,.2,0,0),l(d,u(3,.05,.6),n.tan,-.1,.64,0,0);for(let[v,E]of[[1,1],[-1.15,-1]]){l(d,x(.3,.34,.2,8),n.mid,v,.76,0,0);for(let N of[-.1,.1])l(d,u(.75,.07,.07),n.deep,v+E*.45,.84,N,0)}l(d,u(.8,.5,.55),n.cream,-.15,.92,0),l(d,u(.6,.4,.45),n.cream,-.15,1.37,0),l(d,u(.4,.3,.5),n.mint,-.15,1.7,0),m(d,u(.5,.08,.02),n.dark,-.15,1.4,.24),l(d,x(.03,.03,.6,4),n.deep,-.15,2.1,0,0),l(d,u(.3,.05,.05),n.deep,-.15,1.95,0,0),m(d,u(.3,.18,.02),n.pink,0,2.3,0),l(d,x(.15,.19,.5,6),n.deep,-.75,.95,0,0),l(d,u(4,.06,1.7),n.mid,0,.03,0);for(let v=-1;v<=1;v++)m(d,u(.02,.02,1.6),n.matcha,v*1.2,.07,0)},clip:d=>{l(d,u(1.7,2.3,.14),n.tan,0,1.4,0),l(d,u(1.45,2,.08),n.cream,0,1.4,.1,.03),l(d,u(.7,.3,.16),n.deep,0,2.5,.08,0),m(d,u(.15,.5,.04),n.matcha,-.3,1.85,.18).rotation.z=-.7,m(d,u(.15,.9,.04),n.matcha,.08,1.95,.18).rotation.z=.6;for(let h=0;h<3;h++)m(d,u(1-h*.15,.1,.02),h===2?n.pink:n.mid,0,1.2-h*.3,.17);l(d,x(1,1.1,.12,8),n.mid,0,.06,0)},cup:d=>{let h=[[0,0],[.5,0],[.58,.1],[1,.32],[1.2,.72],[1.22,1],[1.14,1],[0,1]].map(([c,v])=>new pt(c,v));l(d,new Vs(h,10),n.cream,0,.1,0,.04,n.sage),l(d,x(1.12,1.12,.04,10),9679967,0,1,0,0),m(d,new Vn(1.17,.04,3,10),n.mint,0,1.1,0).rotation.x=Math.PI/2,m(d,x(.35,.35,.02,8),12047492,-.2,1.13,.1),l(d,x(.1,.12,.7,8),n.tan,1.65,.45,.3,.03),l(d,x(.38,.13,.6,10),n.tan,1.65,1.05,.3,.03),l(d,M(.3,1),n.tan,1.65,1.35,.3,0).scale.y=.5,l(d,x(.3,.32,.05,8),n.mid,1.65,.02,.3,0),l(d,M(.12),n.pink,-1.2,1.7,.3,0)},lab:d=>{l(d,x(1.3,1.4,.14,8),n.mid,0,.07,0);let h=l(d,M(.8,1),n.cream,-.5,1,0,.04);h.scale.y=1.1,l(d,x(.3,.4,.4,6),n.cream,-.5,.35,0,.03);let c=new Me(g(new Zi(.84,9,5,0,6.283,0,1.25),n.sage,.03),f);c.position.set(-.5,1,0),c.scale.y=1.1,d.add(c),m(d,u(.14,.18,.04),n.dark,-.78,1.05,.78),m(d,u(.14,.18,.04),n.dark,-.22,1.05,.78),m(d,u(.26,.05,.04),n.pink,-.5,.8,.78);for(let v=0;v<7;v++){let E=v/7*6.28,N=v?.66:0,R=l(d,M(.07),n.pink,-.5+Math.cos(E)*N*.8,1+Math.sqrt(Math.max(.01,.71-N*N))*1.1*(v?.85:1)+.04,Math.sin(E)*N*.8,0)}l(d,u(1.2,.9,.12),n.deep,1.2,1.15,-.2),m(d,u(1.05,.75,.02),n.dark,1.2,1.15,-.13),l(d,u(.2,.35,.15),n.mid,1.2,.5,-.2),l(d,u(.7,.08,.4),n.mid,1.2,.3,-.2),[.15,.35,.2,.5,.3,.12,.4].forEach((v,E)=>m(d,u(.07,v,.02),E%3?n.matcha:n.pink,.82+E*.12,1.15-.1,-.12))},thesis:d=>{y(d,1),l(d,u(1.3,.95,.1),n.deep,1.45,1.1,-.1),m(d,u(1.15,.8,.02),n.dark,1.45,1.1,-.04),l(d,u(.2,.35,.15),n.mid,1.45,.45,-.1),l(d,u(.7,.08,.4),n.mid,1.45,.25,-.1),[.15,.35,.2,.5,.3,.12,.4].forEach((h,c)=>m(d,u(.07,h,.02),c%3?n.matcha:n.pink,1.1+c*.12,1.1,-.03))},chase:d=>{let h=y(d,.92);h.position.x=-.6;let c=new Nt;c.position.set(-.6,2.65,0),c.rotation.z=.12,d.add(c),l(c,u(.7,.06,.7),n.dark,0,.12,0,0),l(c,x(.22,.26,.16,6),n.dark,0,0,0,0),m(c,x(.03,.03,.35,4),n.pink,.3,0,.3),l(d,u(1.3,.08,.9),n.cream,1.1,.12,.3,0);let v=l(d,u(1.3,.85,.06),n.deep,1.1,.6,-.15,0);v.rotation.x=-.2,m(v,u(1.15,.7,.02),n.dark,0,0,.04),m(v,u(.5,.06,.02),n.matcha,-.2,.15,.05),m(v,u(.7,.06,.02),n.pink,-.1,-.05,.05)},emotion:d=>{l(d,x(1,1.1,.14,8),n.mid,0,.07,0),l(d,x(.08,.1,.7,6),n.deep,0,.5,-.1);let h=l(d,M(1,1),n.tan,0,1.6,0,.04);h.scale.y=1.05,m(d,u(.2,.26,.06),n.dark,-.38,1.72,.94),m(d,u(.2,.26,.06),n.dark,.38,1.72,.94);for(let c of[-1,1])m(d,u(.34,.06,.06),n.dark,c*.38,2.02,.9).rotation.z=c*-.35;for(let[c,v]of[[-.45,1.2],[-.25,1.08],[0,1.04],[.25,1.08],[.45,1.2]])m(d,u(.2,.1,.06),n.dark,c,v,.96);l(d,u(.55,.22,.3),n.deep,0,2.9,0),m(d,x(.08,.08,.1,8),n.matcha,0,2.9,.17).rotation.x=Math.PI/2,[[-1.4,2,n.pink],[1.4,2.2,n.matcha],[-1.2,.9,10473927],[1.3,1,14726730]].forEach(([c,v,E])=>l(d,M(.14),E,c,v,.2,0))},profcheck:d=>{l(d,u(2.4,1.8,.14),n.cream,0,1.25,0),l(d,u(2.4,.3,.16),n.mid,0,2,0);for(let[h,c]of[[-1,n.pink],[-.8,n.matcha],[-.6,n.mint]])m(d,x(.06,.06,.02,8),c,h,2,.09).rotation.x=Math.PI/2;m(d,u(1.2,.12,.02),n.dark,.3,2,.09);for(let h=0;h<3;h++){m(d,u(.9-h*.15,.09,.02),n.deep,-.55,1.55-h*.35,.09);for(let c=0;c<5;c++)m(d,u(.1,.1,.02),c<4-h%2?14726730:13619128,.35+c*.17,1.55-h*.35,.09)}l(d,u(.5,.5,.14),n.pink,1.3,2.4,0),l(d,M(.13),n.pink,1.3,2.75,0,0),l(d,M(.13),n.pink,1.6,2.4,0,0),l(d,x(1.2,1.3,.14,8),n.mid,0,.07,0),l(d,u(.2,.4,.1),n.deep,0,.35,-.1)},tips:d=>{l(d,u(2.7,.14,1.7),n.mid,0,.15,0);for(let h of[-1,1]){let c=l(d,u(1.2,.1,1.5),n.cream,h*.62,.26,0,0);c.rotation.z=h*-.08;for(let v=0;v<4;v++)m(c,u(.8-v*.1,.04,.02),v===3?n.pink:n.deep,0,.06,-.4+v*.25).rotation.x=Math.PI/2}for(let[h,c]of[[-.9,1],[.9,-1]])for(let v of[1,-1]){let E=m(d,u(.1,.5,.1),n.matcha,h+c*.06,1.65+v*.2,0);E.rotation.z=c*v*-.6}m(d,u(.1,.9,.1),n.pink,0,1.65,0).rotation.z=.35,l(d,u(.18,.6,.04),n.pink,1.2,.2,.85,0)},intern:d=>{l(d,x(1.5,1.6,.14,8),n.mid,0,.07,0),l(d,u(1.5,2.6,1.2),n.cream,0,1.45,0),l(d,u(1.6,.15,1.3),n.deep,0,2.8,0,0),l(d,x(.03,.03,.5,4),n.deep,.4,3.1,0,0),l(d,M(.08),n.pink,.4,3.4,0,0);for(let h=0;h<5;h++)for(let c=0;c<3;c++)m(d,u(.3,.26,.02),(h+c)%3?n.dark:n.matcha,-.45+c*.45,.95+h*.42,.62);l(d,u(.7,.1,.35),n.pink,0,.6,.75,0),m(d,u(.4,.5,.02),n.dark,0,.38,.62),l(d,u(.3,.4,.04),n.pink,1.1,.6,.55,0),m(d,u(.02,.5,.02),n.deep,1.1,1,.55)},mail:d=>{l(d,u(.22,1.7,.22),n.tan,0,.85,0),l(d,u(1.5,.9,1),n.pink,0,2,0,.05),l(d,u(1.4,.15,.9),n.pink,0,2.52,0,.05),m(d,u(1,.1,.05),n.dark,0,2.1,.52);let h=l(d,u(.08,.7,.3),n.matcha,.85,2.35,0,0);h.rotation.z=-.2,l(d,x(.9,1,.14,8),n.mid,0,.07,0),l(d,u(.5,.06,.36),n.cream,-1.1,1.3,.3,0).rotation.z=.3}},C={Experience:d=>{l(d,u(.95,.6,.12),n.mid,0,.55,.2),l(d,u(.4,.14,.12),n.mid,0,.95,.2)},Hackathons:d=>{l(d,u(.24,.72,.1),n.mid,.1,.85,.2).rotation.z=.45,l(d,u(.24,.72,.1),n.mid,-.1,.42,.2).rotation.z=.45},Tools:d=>{l(d,u(.22,1.05,.12),n.mid,-.1,.6,.2).rotation.z=.6,l(d,x(.32,.32,.12,6),n.mid,.32,.95,.2).rotation.x=Math.PI/2}},A=Object.fromEntries(i.map(d=>[d.i,d.model])),S=Object.fromEntries(i.map(d=>[d.i,_[d.model]])),P=1.5,I=d=>(d/6.2832%1+1)%1,U={mail:{ground:15127490,scatter:"cherry",land:"windmill",cart:"cart"},intern:{ground:12175754,scatter:"hedge",land:"tower",cart:"cart"},lab:{ground:n.mint,scatter:"dish",land:"globe",cart:"none"},thesis:{ground:n.sage,scatter:"stand",land:"lantern",cart:"none"},chase:{ground:129e5,scatter:"stand",land:"speakers",cart:"cart"},profcheck:{ground:n.matcha,scatter:"shelf",land:"lantern",cart:"cart"},tips:{ground:11126159,scatter:"shelf",land:"mast",cart:"none"},face:{ground:9416326,scatter:"pine",land:"camera",cart:"none",under:6969925},emotion:{ground:14276256,scatter:"crystal",land:"camera",cart:"none"},successor:{ground:8364170,scatter:"block",land:"mast",cart:"none",under:4938322},teraton:{ground:14272928,scatter:"cactus",land:"globe",cart:"cart",under:11045466},gym:{ground:n.mint,scatter:"plate",land:"pullup",cart:"cart"},paws:{ground:15785163,scatter:"cherry",land:"fountain",cart:"cart"},shield:{ground:10860687,scatter:"crystal",land:"arch",cart:"none",under:6254438},vinyl:{ground:9085071,scatter:"speaker",land:"speakers",cart:"none",under:4938322},ship:{ground:14272928,scatter:"container",land:"lighthouse",cart:"boat",under:7307146},cup:{ground:12113034,scatter:"bamboo",land:"torii",cart:"none"},clip:{ground:n.matcha,scatter:"shelf",land:"windmill",cart:"cart"},viola:{ground:n.sage,scatter:"stand",land:"lantern",cart:"none"}},O={pine:(d,h)=>(l(d,u(.14*h,.4*h,.14*h),n.tan,0,.2*h,0,0),l(d,new nn(.4*h,.85*h,6),n.mid,0,.75*h,0,0)),cherry:(d,h)=>(l(d,u(.12*h,.5*h,.12*h),n.tan,0,.25*h,0,0),l(d,M(.42*h),n.pink,0,.78*h,0,0)),bamboo:(d,h)=>{let c=new Nt;d.add(c);for(let v=0;v<3;v++)l(c,x(.05*h,.05*h,(1+v*.25)*h,5),10273914,(v-1)*.14,(.5+v*.12)*h,v%2*.1,0);return c},crystal:(d,h)=>{let c=new Nt;return d.add(c),l(c,new nn(.2*h,.9*h,5),n.mint,0,.45*h,0,0),l(c,new nn(.14*h,.6*h,5),n.pink,.25*h,.3*h,.1,0).rotation.z=-.3,c},block:(d,h)=>{let c=new Nt;d.add(c),l(c,u(.5*h,(.9+h*.3)*h,.5*h),n.mid,0,.5*h,0,0);for(let v=0;v<3;v++)m(c,u(.3*h,.07,.02),n.matcha,0,(.35+v*.3)*h,.26*h);return c},stand:(d,h)=>{l(d,x(.025,.025,.7*h,4),n.deep,0,.35*h,0,0);let c=l(d,u(.45*h,.3*h,.03),n.cream,0,.8*h,0,0);return c.rotation.x=-.3,c},dish:(d,h)=>{l(d,x(.04,.04,.6*h,5),n.deep,0,.3*h,0,0);let c=l(d,new nn(.3*h,.2*h,8),n.cream,0,.68*h,0,0);return c.rotation.x=Math.PI*.75,c},shelf:(d,h)=>{let c=new Nt;return d.add(c),l(c,u(.6*h,.8*h,.2*h),n.tan,0,.4*h,0,0),[n.pink,n.matcha,n.mint].forEach((v,E)=>m(c,u(.5*h,.1*h,.02),v,0,(.2+E*.25)*h,.11*h)),c},speaker:(d,h)=>{let c=new Nt;return d.add(c),l(c,u(.45*h,.7*h,.35*h),n.dark,0,.35*h,0,0),m(c,x(.14*h,.14*h,.02,8),n.pink,0,.2*h,.18*h).rotation.x=Math.PI/2,m(c,x(.09*h,.09*h,.02,8),n.mid,0,.5*h,.18*h).rotation.x=Math.PI/2,c},container:(d,h)=>{let c=new Nt;return d.add(c),l(c,u(.7*h,.35*h,.35*h),[n.pink,n.matcha,n.tan][Math.floor(h*10)%3],0,.18*h,0,0),l(c,u(.6*h,.3*h,.3*h),n.mid,0,.5*h,0,0),c},plate:(d,h)=>{let c=new Nt;d.add(c);for(let v=0;v<3;v++)l(c,x((.4-v*.08)*h,(.4-v*.08)*h,.1*h,8),v%2?n.pink:n.deep,0,(.06+v*.11)*h,0,0);return c},cactus:(d,h)=>{let c=new Nt;return d.add(c),l(c,x(.1*h,.12*h,.8*h,6),8234602,0,.4*h,0,0),l(c,u(.3*h,.08*h,.08*h),8234602,-.2*h,.5*h,0,0),l(c,u(.08*h,.25*h,.08*h),8234602,-.33*h,.62*h,0,0),c},hedge:(d,h)=>(l(d,u(.5*h,.2*h,.5*h),n.tan,0,.1*h,0,0),l(d,M(.38*h,1),8826479,0,.5*h,0,0))},w={windmill:d=>{l(d,x(.16,.26,.8,6),n.cream,0,.4,0,0),l(d,new nn(.26,.3,6),n.mid,0,.95,0,0);let h=new Nt;return h.position.set(0,.75,.22),d.add(h),l(h,u(.08,.95,.03),n.mint,0,0,0,0),l(h,u(.95,.08,.03),n.mint,0,0,0,0),c=>{h.rotation.z=c*2}},lighthouse:d=>{l(d,x(.2,.32,1.3,8),n.cream,0,.65,0,0);for(let c of[.35,.85])l(d,x(.24-c*.08,.27-c*.08,.18,8),n.pink,0,c,0,0);l(d,x(.3,.3,.1,8),n.deep,0,1.35,0,0),m(d,x(.15,.15,.25,6),n.matcha,0,1.5,0),l(d,new nn(.28,.3,8),n.deep,0,1.78,0,0);let h=new Nt;return h.position.y=1.5,d.add(h),m(h,u(.9,.06,.12),n.matcha,.55,0,0),c=>{h.rotation.y=c*2}},mast:d=>{l(d,x(.04,.1,1.6,5),n.deep,0,.8,0,0);for(let c of[.6,1,1.3])l(d,u(.5-c*.2,.04,.04),n.cream,0,c,0,0);let h=l(d,M(.1),n.pink,0,1.7,0,0);return c=>h.scale.setScalar(.8+.5*Math.abs(Math.sin(2*c)))},fountain:d=>{l(d,x(.55,.6,.16,10),n.cream,0,.08,0,0),l(d,x(.1,.14,.5,6),n.cream,0,.4,0,0),l(d,x(.3,.1,.1,8),n.cream,0,.68,0,0);let h=[0,1,2].map(()=>l(d,M(.05),n.mint,0,.8,0,0));return c=>h.forEach((v,E)=>{let N=.18+.1*Math.sin(2*c+E*2.1);v.position.set(Math.cos(c+E*2.1)*N,.8+.35*Math.abs(Math.sin(2*c+E*2.1)),Math.sin(c+E*2.1)*N)})},lantern:d=>{l(d,x(.04,.05,1.2,5),n.deep,0,.6,0,0),l(d,u(.25,.04,.04),n.deep,.1,1.25,0,0);let h=new Nt;return h.position.set(.2,1.15,0),d.add(h),l(h,u(.2,.26,.2),n.cream,0,0,0,0),m(h,u(.12,.18,.12),n.matcha,0,0,0),c=>{h.rotation.z=Math.sin(2*c)*.15}},tower:d=>{l(d,u(.8,1.4,.7),n.mid,0,.7,0,0),l(d,u(.6,.8,.55),n.deep,0,1.8,0,0);for(let c=0;c<4;c++)m(d,u(.5,.07,.02),c%2?n.matcha:n.pink,0,.3+c*.3,.36);l(d,x(.02,.02,.5,4),n.cream,0,2.4,0,0);let h=l(d,M(.07),n.pink,0,2.7,0,0);return c=>h.scale.setScalar(.8+.5*Math.abs(Math.sin(3*c)))},torii:d=>{for(let c of[-.5,.5])l(d,x(.07,.09,1.2,6),n.pink,c,.6,0,0);l(d,u(1.5,.12,.14),n.pink,0,1.25,0,0),l(d,u(1.2,.08,.1),n.pink,0,1,0,0);let h=l(d,M(.1),n.matcha,0,.7,0,0);return c=>{h.position.y=.7+.1*Math.sin(2*c)}},arch:d=>{for(let c of[-.55,.55])l(d,u(.25,1.3,.25),n.cream,c,.65,0,0);l(d,u(1.4,.25,.3),n.cream,0,1.4,0,0),m(d,x(.1,.1,.05,6),n.dark,0,1.45,.17).rotation.x=Math.PI/2;let h=l(d,M(.12),n.matcha,0,.9,0,0);return c=>{h.position.y=.9+.15*Math.sin(2*c),h.rotation.y=c}},pullup:d=>{for(let c of[-.6,.6])l(d,x(.05,.06,1.5,5),n.deep,c,.75,0,0);l(d,x(.04,.04,1.3,5),n.cream,0,1.45,0,0).rotation.z=Math.PI/2;let h=new Nt;return h.position.set(0,.9,0),d.add(h),l(h,u(.14,.5,.1),n.pink,0,0,0,0),l(h,M(.1),n.pink,0,.32,0,0),c=>{h.position.y=.8+.15*Math.sin(2*c)}},camera:d=>{l(d,x(.03,.05,1,5),n.deep,0,.5,0,0);let h=new Nt;return h.position.y=1.1,d.add(h),l(h,u(.5,.3,.3),n.deep,0,0,0,0),m(h,x(.1,.1,.12,8),n.matcha,0,0,.2).rotation.x=Math.PI/2,c=>{h.rotation.y=Math.sin(c)*.7}},speakers:d=>{for(let[c,v]of[[-.3,1],[.3,.8]])l(d,u(.5,v,.4),n.dark,c,v/2,0,0),m(d,x(.15,.15,.02,8),n.pink,c,v*.3,.21).rotation.x=Math.PI/2,m(d,x(.09,.09,.02,8),n.mid,c,v*.75,.21).rotation.x=Math.PI/2;let h=l(d,M(.2,1),n.cream,0,1.4,0,0);return c=>{h.rotation.y=c*2,h.position.y=1.4+.05*Math.sin(2*c)}},globe:d=>{l(d,x(.08,.14,.8,6),n.deep,0,.4,0,0);let h=new Nt;return h.position.y=.95,d.add(h),l(h,new nn(.5,.25,10),n.cream,0,0,0,0).rotation.x=Math.PI*.7,c=>{h.rotation.y=c*2}}};function b(d,h){let c=U[h]||U.mail,v=new Nt;d.add(v),l(v,x(2.3,2.1,.4,10),c.ground,0,0,0,0).scale.x=P,l(v,x(2.1,.5,1.5,10),c.under||9071171,0,-.95,0,0).scale.x=P,l(v,M(.4),7230004,1.1*P,-.9,.35,0),l(v,M(.32),7230004,-.8*P,-1,-.7,0);let E=null;if(c.cart!=="none"){let xt=l(v,new Vn(1.6,c.cart==="boat"?.12:.04,4,28),c.cart==="boat"?8368312:n.tan,0,.2,0,0);xt.rotation.x=Math.PI/2,xt.scale.x=P,E=new Nt,v.add(E),c.cart==="boat"?(l(E,u(.5,.14,.22),n.cream,0,.3,0,0),l(E,u(.03,.4,.03),n.deep,0,.55,0,0),l(E,u(.02,.3,.22),n.pink,0,.55,0,0)):(l(E,u(.3,.14,.2),n.mid,0,.3,0,0),l(E,M(.09),n.pink,0,.43,0,0))}let N=new Nt;N.position.set(-1.5*P,.2,-1.2),v.add(N);let R=w[c.land](N),G=new Nt;G.position.set(1.4*P,.2,1.1),v.add(G),l(G,x(.025,.025,.95,4),n.deep,0,.47,0,0);let z=new Nt;z.position.set(0,.8,0),G.add(z),l(z,u(.42,.22,.02),n.pink,.21,0,0,0);let tt=[[-1.9,.5,1],[1.85,-.6,.9],[-.8,-1.85,.8],[.9,-1.75,1],[-3.2,-.2,.9],[3.1,.6,1]].map(([xt,dt,rt])=>{let Rt=new Nt;return Rt.position.set(xt,.2,dt),v.add(Rt),{f:O[c.scatter](Rt,rt),ph:r()*6.28}});for(let xt=0;xt<9;xt++){let dt=r()*6.28,rt=1.05+r()*.35;l(v,M(.07),xt%2?n.pink:n.cream,Math.cos(dt)*rt*P,.22,Math.sin(dt)*rt,0)}let j=new Nt;v.add(j),l(j,M(.2,1),n.pink,0,0,0,0);let X=[0,1].map(xt=>{let dt=new Nt;v.add(dt);let rt=[-1,1].map(Rt=>{let F=new Nt;return dt.add(F),l(F,u(.22,.02,.09),n.cream,Rt*.11,0,0,0),F});return{b:dt,w:rt,ph:xt*3.1}}),lt=[0,1,2].map(xt=>{let dt=new Nt;return v.add(dt),l(dt,M(.26),n.cream,0,0,0,0),l(dt,M(.19),n.cream,.26,-.04,0,0),l(dt,M(.17),n.cream,-.24,-.05,0,0),{c:dt,ph:xt*2.09,y:1.4+xt*.6}});return v.userData.extra=[],v.userData.tick=xt=>{v.position.y=Math.sin(xt)*.08,E&&(E.position.set(Math.cos(xt)*1.6*P,0,Math.sin(xt)*1.6),E.rotation.y=-xt),R?.(xt),z.rotation.y=Math.sin(2*xt)*.4,j.position.y=3.5+Math.sin(2*xt)*.12,j.rotation.y=xt;for(let dt of tt)dt.f.rotation.z=Math.sin(2*xt+dt.ph)*.07;for(let dt of X){let rt=xt+dt.ph;dt.b.position.set(Math.cos(rt)*2.3*P,2.6+Math.sin(2*rt)*.15,Math.sin(rt)*1.8),dt.b.rotation.y=-rt,dt.w[0].rotation.z=Math.sin(8*xt)*.6,dt.w[1].rotation.z=-Math.sin(8*xt)*.6}for(let dt of lt){let rt=xt+dt.ph;dt.c.position.set(Math.cos(rt)*2.45*P,dt.y,Math.sin(rt)*1.3-.3)}for(let dt of v.userData.extra)dt(xt)},v.userData.tick(0),v}let D={viola:(d,h,c)=>{l(d,x(.03,.03,.8,5),n.deep,h[0],.6,h[1]),l(d,u(.5,.36,.04),n.cream,h[0],1,h[1]).rotation.x=-.3;let v=l(d,u(.14,.14,.14),n.pink,c[0],.9,c[1]);return E=>{v.position.y=.9+Math.sin(2*E)*.15,v.rotation.y=E*2}},successor:(d,h,c)=>{for(let E of[h,c])l(d,u(.36,.8,.3),n.mid,E[0],.6,E[1]),l(d,u(.3,.06,.02),n.matcha,E[0],.75,E[1]+.16);let v=l(d,u(.1,.06,.02),n.pink,h[0],.55,h[1]+.16);return E=>v.scale.setScalar(Math.sin(4*E)>0?1:.3)},teraton:(d,h,c)=>{l(d,u(.4,.7,.32),n.mid,h[0],.55,h[1]),l(d,x(.02,.02,.6,4),n.cream,c[0],.5,c[1]);let v=l(d,M(.09),n.pink,c[0],.85,c[1]);return E=>v.scale.setScalar(1+Math.sin(4*E)*.4)},gym:(d,h,c)=>{let v=new Nt;v.position.set(h[0],.3,h[1]),d.add(v),l(v,x(.04,.04,.6,5),n.deep,0,0,0).rotation.z=Math.PI/2;for(let E of[-1,1])l(v,x(.16,.16,.08,6),n.mid,E*.3,0,0).rotation.z=Math.PI/2;return l(d,u(.3,.3,.3),n.tan,c[0],.35,c[1]),E=>{v.position.y=.3+Math.abs(Math.sin(2*E))*.35}},paws:(d,h,c)=>{let v=new Nt;v.position.set(h[0],.3,h[1]),d.add(v),l(v,u(.5,.1,.1),n.cream,0,0,0);for(let E of[-1,1])l(v,M(.1),n.cream,E*.27,0,0);return l(d,x(.1,.1,.03,6),n.pink,c[0],.22,c[1]),E=>{v.position.y=.3+Math.abs(Math.sin(3*E))*.25}},shield:(d,h,c)=>{for(let E=0;E<3;E++)l(d,u(.08,.5,.08),n.tan,h[0]+E*.28-.28,.45,h[1]);l(d,u(.8,.07,.05),n.tan,h[0],.55,h[1]);let v=l(d,M(.14),n.deep,c[0],.45,c[1]);return E=>{v.rotation.y=E*2,v.position.y=.45+Math.sin(2*E)*.08}},face:(d,h,c)=>{l(d,x(.03,.03,.7,5),n.deep,h[0],.55,h[1]);let v=new Nt;return v.position.set(h[0],.95,h[1]),d.add(v),l(v,u(.3,.22,.22),n.deep,0,0,0),l(v,M(.08),n.sage,0,0,.14),l(d,u(.2,.2,.03),n.pink,c[0],.35,c[1]),l(d,u(.2,.2,.03),n.cream,c[0]+.22,.33,c[1]+.1),E=>{v.rotation.y=Math.sin(E)*.8}},vinyl:(d,h,c)=>{l(d,u(.4,.6,.3),n.deep,h[0],.5,h[1]);let v=l(d,u(.1,.1,.1),n.pink,c[0],.7,c[1]),E=l(d,u(.1,.1,.1),n.matcha,c[0]+.2,.9,c[1]);return N=>{v.position.y=.7+Math.sin(2*N)*.15,E.position.y=.9+Math.cos(2*N)*.15}},ship:(d,h,c)=>{let v=new Nt;return v.position.set(h[0],.3,h[1]),d.add(v),l(v,u(.5,.14,.24),n.tan,0,0,0),l(v,x(.02,.02,.5,4),n.deep,0,.3,0),l(v,u(.02,.3,.26),n.cream,0,.32,.02),l(d,x(.25,.25,.04,8),n.mid,h[0],.2,h[1]),E=>{v.position.y=.3+Math.sin(2*E)*.05,v.rotation.z=Math.sin(2*E)*.1}},clip:(d,h,c)=>{let v=[];for(let E=0;E<3;E++)v.push(l(d,u(.42,.03,.3),E%2?n.cream:n.mint,h[0],.24+E*.04,h[1]));return E=>{v[2].rotation.y=E,v[2].position.y=.32+Math.sin(2*E)*.04}},cup:(d,h,c)=>{for(let E of[h,c])l(d,x(.13,.1,.22,8),n.cream,E[0],.32,E[1]),l(d,x(.11,.11,.02,8),n.tan,E[0],.43,E[1]);let v=l(d,M(.07),n.mint,h[0],.6,h[1]);return E=>{let N=I(E);v.position.y=.5+N*.5,v.scale.setScalar(1-N*.7)}},lab:(d,h,c)=>{l(d,x(.12,.12,.3,8),n.mint,h[0],.36,h[1]),l(d,x(.05,.1,.4,6),n.mint,c[0],.4,c[1]);let v=l(d,M(.06),n.pink,c[0],.6,c[1]);return E=>{let N=I(E);v.position.y=.5+N*.6,v.scale.setScalar(1-N*.6)}},mail:(d,h,c)=>{l(d,u(.3,.03,.2),n.cream,h[0],.22,h[1]);let v=l(d,u(.24,.03,.16),n.pink,c[0],.6,c[1]);return E=>{v.position.y=.7+Math.sin(2*E)*.2,v.rotation.y=E,v.rotation.z=Math.sin(E)*.3}}};Object.assign(D,{thesis:D.viola,chase:D.viola,emotion:D.lab,intern:D.successor,profcheck:(d,h,c)=>{let v=[0,1,2].map(E=>l(d,M(.1),14726730,h[0]+E*.28-.28,.9,h[1],0));return l(d,x(.03,.03,.7,5),n.deep,c[0],.4,c[1],0),l(d,u(.5,.3,.04),n.cream,c[0],.8,c[1],0),E=>v.forEach((N,R)=>{N.position.y=.9+.12*Math.sin(2*E+R*1.4),N.rotation.y=E})},tips:(d,h,c)=>{for(let E=0;E<3;E++)l(d,u(.5-E*.06,.12,.36),[n.pink,n.matcha,n.cream][E],h[0],.2+E*.12,h[1],0);let v=l(d,u(.16,.16,.04),n.mint,c[0],.8,c[1],0);return E=>{v.position.y=.8+.15*Math.sin(2*E),v.rotation.z=E}}});function V(d,h){let c=new Nt;h(c);let v=new tn().setFromObject(c),E=v.getSize(new B),N=v.getCenter(new B),R=new Nt;R.add(c),c.position.set(-N.x,-v.min.y,-N.z),R.scale.setScalar(Math.min(2.8/Math.max(E.x,E.z),3/E.y)),R.position.set(0,.2,0),d.add(R)}let J=Object.fromEntries(i.map(d=>[d.i,parseInt(d.color.slice(1),16)])),K=(d,h)=>c=>{let v=new Nt;v.rotation.set(.02,.45,0),c.add(v);let E=n.sage,N=n.matcha,R=10729861,G=3.2,z=new Nt;v.add(z);let tt=new Nt;tt.rotation.x=-.32,z.add(tt),l(tt,u(G,2.1,.06),E,0,1.05,0,.02),l(tt,u(1.1,.26,.06),R,.85,2.23,0,.02),l(z,u(G,.12,.16),R,0,.04,0,0);let j=Math.min(h.length,6),X={};h.slice(0,j).forEach((ht,mt)=>{X[Math.floor((mt+.5)*6/j)]=ht});let lt=[n.mint,n.pink,n.tan,n.cream,n.sage,n.mint],xt=[0,1,2,3,4,5].map(ht=>{let mt=ht%3,at=1.75-mt*.38,et=X[ht],Et=new Nt;Et.position.set(-1.12+ht*.45,.08,.1+mt*.12),Et.rotation.z=(ht%2?1:-1)*.03,tt.add(Et);let kt=et!==void 0?J[et]:lt[ht];if(l(Et,u(.88,at,.04),et!==void 0?n.cream:kt,0,at/2,0,0),l(Et,u(.4,.16,.04),kt,(ht*37%5-2)*.1,at+.06,0,0),et!==void 0&&At[et]){let Qt=new Is(At[et]);Qt.colorSpace=Ce,Qt.magFilter=ve;let te=new Me(new li(.78,.61),new En({map:Qt,toneMapped:!1}));te.position.set(0,at-.4,.03),Et.add(te),m(Et,u(.7,.05,.02),n.deep,0,at-.85,.03),m(Et,u(.5,.05,.02),n.mid,-.08,at-.98,.03)}else{for(let Qt=0;Qt<4;Qt++)m(Et,u(.62-Qt%2*.14,.05,.02),n.mid,-.05,at-.4-Qt*.2,.03);l(Et,M(.09),n.pink,.25,at-.22,.04,0)}return{card:Et,y0:Et.position.y,k:ht,kid:et!==void 0}});l(tt,u(.34,.16,.1),10473927,-1,1.9,.5,0),l(tt,u(.34,.16,.1),n.pink,.55,1.9,.5,0);let dt=h.slice(0,4).map((ht,mt,at)=>{let et=Q(ht,null,!0);return et.scale.multiplyScalar(.36),et.position.set((mt-(at.length-1)/2)*.85,1.9,.3),v.add(et),{m:et,x:et.position.x,ph:mt*1.7}}),rt=new Tn;rt.moveTo(-G/2,0),rt.lineTo(-G/2,1.15),rt.lineTo(-.7,1.15),rt.lineTo(-.55,1.32),rt.lineTo(.2,1.32),rt.lineTo(.35,1.15),rt.lineTo(G/2,1.15),rt.lineTo(G/2,0),rt.closePath();let Rt=new Nt;z.add(Rt),l(Rt,new Hn(rt,{depth:.06,bevelEnabled:!1}),N,0,0,0,.02);let F=new Nt;F.position.set(0,-.12,.07),Rt.add(F),(C[d]||C.Tools)(F);let gt=[0,1,2,3].map(ht=>({m:l(v,M(.07),ht%2?n.pink:n.cream,0,0,.3),ph:ht*1.6}));c.userData.tick=ht=>{Rt.rotation.x=.72+Math.sin(2*ht)*.03;for(let mt of dt){let at=.5+.5*Math.sin(ht+mt.ph);mt.m.position.set(mt.x,1.9+at*1.2,.3),mt.m.rotation.z=Math.sin(2*ht+mt.ph)*.12,mt.m.rotation.y=Math.sin(ht+mt.ph)*.4}for(let mt of xt){let at=.5+.5*Math.sin(ht+mt.k*1.1);mt.card.position.y=mt.y0+(mt.kid?at*.22:at*.08),mt.card.rotation.z=(mt.k%2?1:-1)*.03+Math.sin(2*ht+mt.k)*.015}for(let mt of gt){let at=3*ht+mt.ph;mt.m.position.set(Math.cos(at)*1.7,3.6+Math.sin(2*at)*.3,.3),mt.m.scale.setScalar(.7+.5*Math.sin(at))}}};function Q(d,h,c,v=2.5){s=100+d*17;let E=new Nt,N=h||S[d];if(c)N(E);else{let lt=b(E,A[d]);V(E,N);let xt=D[A[d]]?.(lt,[.9*P,.75],[-1*P,.65]);xt&&lt.userData.extra.push(xt),E.userData.tick=lt.userData.tick}let R=E.userData.tick,G=new tn;for(let lt=0;lt<8;lt++)R?.(lt*.785),E.updateMatrixWorld(!0),G.expandByObject(E);R?.(0);let z=G.getSize(new B),tt=G.getCenter(new B),j=new Nt;j.add(E),E.position.set(-tt.x,-G.min.y,-tt.z);let X=new Nt;return X.add(j),X.userData.tick=E.userData.tick,X.scale.setScalar(c?2.2/Math.max(z.y,z.x*1.05,z.z*1.05):Math.min(v/Math.max(z.x,z.z),2.4/z.y)),X}let Z=new Vi;Z.add(new Ji(15332827,2175783,1.8));let ut=new $i(16773328,2.4);ut.position.set(-3,6,6),Z.add(ut);let W=new ye(28,1,.1,50);W.position.set(1.4,2.5,5.2),W.lookAt(0,1.15,0),e.setClearColor(0,0);let Mt=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function bt(d,h,c,v=c){let E=d.getImageData(h,0,c,v),N=E.data;for(let R=0;R<N.length;R+=4){let G=(R>>2)%c,z=(R>>2)/c|0,tt=Mt[(z&3)*4+(G&3)]/16-.5;N[R+3]=N[R+3]>100?255:0;for(let j=0;j<3;j++)N[R+j]=Math.max(0,Math.min(255,Math.round(N[R+j]/8+tt*.5)*8))}d.putImageData(E,h,0)}let Tt=128,Dt=16,zt=128,Xt=100,$t=[],nt=[],ct=[],At=[],Lt='"M PLUS Rounded 1c", Nunito, sans-serif',It={work:"WORK",hacks:"HACKATHON",tools:"TOOLS",featured:"PROJECT",me:"ABOUT"},qt=(d,h)=>{let c=parseInt(d.slice(1),16);return`rgba(${c>>16},${c>>8&255},${c&255},${h})`},Yt=(d,h,c,v,E)=>{let N=d.createLinearGradient(0,0,0,c);N.addColorStop(0,v),N.addColorStop(1,E),d.fillStyle=N,d.fillRect(0,0,h,c)},L=(d,h,c,v,E)=>{d.fillStyle=v,d.fillRect(0,c*.82,h,c),d.fillStyle=E,d.fillRect(0,c*.93,h,c),d.fillStyle="rgba(11,18,14,.28)",d.beginPath(),d.ellipse(h/2,c*.87,h*.22,c*.045,0,0,7),d.fill()},ot=(d,h,c,v,E,N="#fff")=>{d.fillStyle=N;for(let R=0;R<5;R++){let G=1.5+1.5*Math.abs(Math.sin(E+R*1.3)),z=(R*29+v.i*11)%(h-16)+8,tt=c*(.3+R*37%40/100);d.fillRect(z-G,tt-.5,G*2+1,1.5),d.fillRect(z-.5,tt-G,1.5,G*2+1)}},it=(d,h,c,v,E,N,R)=>{d.fillStyle=v,d.beginPath(),d.moveTo(0,c);for(let G=0;G<=h;G+=4)d.lineTo(G,c*E+N*Math.sin(G/14+R));d.lineTo(h,c),d.fill()},st=(d,h,c,v,E="#fff")=>{d.fillStyle=E,d.beginPath(),d.arc(h,c,5*v,0,7),d.arc(h+6*v,c+1,4*v,0,7),d.arc(h-6*v,c+1,4*v,0,7),d.fill()},$={sun:(d,h,c,v,E,N)=>{let R=h*.5,G=c*.66;Yt(d,h,c,qt(v.color,1),"#f4f1dc"),d.fillStyle="rgba(255,255,255,.35)";for(let z=0;z<14;z+=2){let tt=N/7+z*Math.PI/7,j=tt+Math.PI/14;d.beginPath(),d.moveTo(R,G),d.lineTo(R+Math.cos(tt)*h,G+Math.sin(tt)*h),d.lineTo(R+Math.cos(j)*h,G+Math.sin(j)*h),d.fill()}it(d,h,c,"#6f9a5c",.78,3,v.i),L(d,h,c,"#6f9a5c","#355241"),ot(d,h,c,v,N)},city:(d,h,c,v,E,N)=>{let R=v.model==="successor";Yt(d,h,c,R?"#213327":"#cfe1a8",R?"#e6afc2":"#f4f1dc"),d.fillStyle=R?"#f4f1dc":"#fff",d.beginPath(),d.arc(h*.78,c*.3,9,0,7),d.fill(),R||st(d,(E/Dt*(h+40)+20)%(h+40)-20,c*.22,1.2);for(let G=0;G<9;G++){let z=14+G*7%9,tt=G*15-4,j=c*(.3+G*37%30/100);d.fillStyle=R?"#142018":"#7da38a",d.fillRect(tt,c*.85-j,z,j),d.fillStyle=R?"#e8e7d3":"#e9f5db";for(let X=c*.85-j+4;X<c*.8;X+=7)for(let lt=tt+3;lt<tt+z-3;lt+=5)(lt*7+X*3)%3&&!(R&&(lt+X)%5===0&&Math.sin(N+lt)>.4)&&d.fillRect(lt,X,2,3)}L(d,h,c,R?"#213327":"#5d8a63","#142018")},crt:(d,h,c,v,E,N)=>{Yt(d,h,c,"#0b120e","#213327"),d.fillStyle="#cfe1a8",d.beginPath(),d.arc(h/2,c*.55,22,Math.PI,0),d.fill(),d.fillStyle="#0b120e";for(let R=c*.36;R<c*.55;R+=4)d.fillRect(h/2-24,R+E/Dt*4,48,1.6+(R-c*.36)/14);d.fillStyle="#142018",d.fillRect(0,c*.55,h,c),d.strokeStyle="rgba(207,225,168,.7)",d.lineWidth=1;for(let R=-6;R<=6;R++)d.beginPath(),d.moveTo(h/2,c*.55),d.lineTo(h/2+R*h*.22,c),d.stroke();for(let R=0;R<6;R++){let G=(R+E/Dt)%6/6,z=c*.55+G*G*c*.45;d.beginPath(),d.moveTo(0,z),d.lineTo(h,z),d.stroke()}d.fillStyle="rgba(11,18,14,.25)";for(let R=0;R<c;R+=3)d.fillRect(0,R,h,1)},night:(d,h,c,v,E,N)=>{Yt(d,h,c,"#142018","#355241"),d.fillStyle="#f4f1dc",d.beginPath(),d.arc(h*.74,c*.3,13,0,7),d.fill(),d.fillStyle="#d9d6b8",d.beginPath(),d.arc(h*.7,c*.27,3,0,7),d.arc(h*.78,c*.36,2,0,7),d.fill(),ot(d,h,c,v,N,"#e9f5db"),it(d,h,c,"#213327",.74,4,v.i),it(d,h,c,"#142018",.84,3,v.i+2),L(d,h,c,"#142018","#0b120e")},mood:(d,h,c,v,E,N)=>{let R=["#e6afc2","#cfe1a8","#9fd1c7","#e0b64a"],G=h/2,z=c*.6;for(let tt=0;tt<8;tt++){let j=tt*Math.PI/4+E/Dt*Math.PI/2,X=j+Math.PI/4;d.fillStyle=R[tt%4],d.beginPath(),d.moveTo(G,z),d.lineTo(G+Math.cos(j)*h,z+Math.sin(j)*h),d.lineTo(G+Math.cos(X)*h,z+Math.sin(X)*h),d.fill()}d.fillStyle="rgba(255,255,255,.25)",d.beginPath(),d.arc(G,z,30+3*Math.sin(N),0,7),d.fill(),L(d,h,c,"#a8c97f","#355241"),ot(d,h,c,v,N)},track:(d,h,c,v,E,N)=>{Yt(d,h,c,"#e9f5db","#cfe1a8"),d.fillStyle="rgba(255,255,255,.85)";for(let R of[.15,.4,.65,.88])d.beginPath(),d.arc(h*R,c*.13,4+Math.sin(N+R*9)*.8,0,7),d.fill();it(d,h,c,"#6f9a5c",.5,2,1),d.fillStyle="#e6afc2",d.beginPath(),d.moveTo(h*.42,c*.52),d.lineTo(h*.58,c*.52),d.lineTo(h*1.1,c),d.lineTo(-h*.1,c),d.fill(),d.strokeStyle="#fff",d.lineWidth=1.2;for(let R=-2;R<=2;R++)d.beginPath(),d.moveTo(h/2+R*h*.035,c*.52),d.lineTo(h/2+R*h*.3,c),d.stroke();L(d,h,c,"rgba(0,0,0,0)","rgba(0,0,0,0)")},meadow:(d,h,c,v,E,N)=>{Yt(d,h,c,"#f2c9d7","#fdf3e0");for(let R=0;R<3;R++)st(d,(R*50+E/Dt*(h+60))%(h+60)-30,c*(.18+R*.09),1.1);it(d,h,c,"#b8d48a",.66,4,1),it(d,h,c,"#8fb872",.78,3,3);for(let R=0;R<16;R++)d.fillStyle=R%2?"#fff":"#e6afc2",d.fillRect(R*37%h,c*(.84+R*13%10/100),2,2);L(d,h,c,"#6f9a5c","#355241"),ot(d,h,c,v,N)},sky:(d,h,c,v,E,N)=>{Yt(d,h,c,"#cfe1a8","#fdf3e0");for(let R=0;R<3;R++)st(d,(R*55+E/Dt*(h+70))%(h+70)-35,c*(.2+R*.15),1.6);for(let R=0;R<3;R++){let G=18+R*42,z=c*(.3+R*.08)+3*Math.sin(N+R*2);d.fillStyle="#fff",d.fillRect(G,z,14,9),d.fillStyle="#e6afc2",d.beginPath(),d.moveTo(G,z),d.lineTo(G+7,z+5),d.lineTo(G+14,z),d.fill()}it(d,h,c,"#8fb872",.8,3,2),L(d,h,c,"#6f9a5c","#355241")},tiles:(d,h,c,v,E,N)=>{d.fillStyle="#213327",d.fillRect(0,0,h,c);let R=E/Dt*16;for(let z=-1;z<9;z++)for(let tt=-1;tt<10;tt++){d.fillStyle=z+tt&1?"#355241":"#2c4636";let j=tt*16+R+(z&1)*8-8,X=z*12;d.beginPath(),d.moveTo(j,X),d.lineTo(j+8,X+6),d.lineTo(j,X+12),d.lineTo(j-8,X+6),d.fill()}let G=d.createRadialGradient(h/2,c*.5,5,h/2,c*.5,h*.6);G.addColorStop(0,"rgba(233,245,219,.35)"),G.addColorStop(1,"rgba(233,245,219,0)"),d.fillStyle=G,d.fillRect(0,0,h,c),L(d,h,c,"#142018","#0b120e")},stage:(d,h,c,v,E,N)=>{Yt(d,h,c,"#0b120e","#355241");for(let R=0;R<3;R++){let G=h*(.2+R*.3),z=G+Math.sin(N+R*2.1)*34;d.fillStyle="rgba(233,245,219,.17)",d.beginPath(),d.moveTo(G-2,0),d.lineTo(G+2,0),d.lineTo(z+16,c*.85),d.lineTo(z-16,c*.85),d.fill(),d.fillStyle="#e6afc2",d.fillRect(G-3,0,6,3)}d.fillStyle="#e8e7d3";for(let R=0;R<6;R++)d.fillRect((R*23+9)%h,c*(.5+R%3*.06),2,2);L(d,h,c,"#213327","#0b120e")},sea:(d,h,c,v,E,N)=>{Yt(d,h,c,"#f2c9d7","#f4f1dc"),d.fillStyle="#fff3c4",d.beginPath(),d.arc(h*.7,c*.42,11,0,7),d.fill(),["#7fb0b8","#5d8f9c","#3d6f7c"].forEach((R,G)=>{d.fillStyle=R,d.beginPath(),d.moveTo(0,c);for(let z=0;z<=h;z+=4)d.lineTo(z,c*(.62+G*.1)+3*Math.sin(z/10-N+G));d.lineTo(h,c),d.fill()})},bamboo:(d,h,c,v,E,N)=>{Yt(d,h,c,"#f4f1dc","#cfe1a8"),d.fillStyle="rgba(255,255,255,.7)",d.beginPath(),d.arc(h/2,c*.55,24,0,7),d.fill();for(let R=0;R<9;R++){let G=R*16+4+R%2*3;d.fillStyle=R%2?"#7da66a":"#9cc47a",d.fillRect(G,0,5,c),d.fillStyle="#4b7a4f";for(let z=6+R*11%18;z<c;z+=22)d.fillRect(G-1,z,7,2)}d.fillStyle="rgba(255,255,255,.35)",d.fillRect(0,c*.5+3*Math.sin(N),h,10),L(d,h,c,"#6f9a5c","#355241")},shelves:(d,h,c,v,E,N)=>{let R=v.model==="tips";d.fillStyle=R?"#213327":"#355241",d.fillRect(0,0,h,c);let G=R?["#cfe1a8","#9fd1c7","#e9f5db","#b5c99a"]:["#e6afc2","#cfe1a8","#d9c9a0","#e0b64a"];for(let tt=0;tt<3;tt++){let j=c*(.3+tt*.24);d.fillStyle="#8a6a43",d.fillRect(0,j,h,3);for(let X=2,lt=0;X<h;lt++){let xt=5+(lt*7+tt*3)%4,dt=12+(lt*5+tt*7)%9;d.fillStyle=G[(lt+tt)%4],d.fillRect(X,j-dt,xt,dt),X+=xt+1}}let z=d.createRadialGradient(h*.85,c*.1,2,h*.85,c*.1,50);z.addColorStop(0,`rgba(255,240,200,${.45+.08*Math.sin(N)})`),z.addColorStop(1,"rgba(255,240,200,0)"),d.fillStyle=z,d.fillRect(0,0,h,c),L(d,h,c,"#213327","#142018")},lab:(d,h,c,v,E,N)=>{Yt(d,h,c,"#142018","#213327"),d.strokeStyle="#355241",d.lineWidth=1;for(let R=0;R<h;R+=16)d.beginPath(),d.moveTo(R,0),d.lineTo(R,c),d.stroke();for(let R=0;R<c;R+=16)d.beginPath(),d.moveTo(0,R),d.lineTo(h,R),d.stroke();[["#cfe1a8",.3,0],["#e6afc2",.45,2]].forEach(([R,G,z])=>{d.strokeStyle=R,d.lineWidth=1.6,d.beginPath();for(let tt=0;tt<=h;tt+=2){let j=Math.sin(tt/7-N+z)*6*Math.sin(tt/31+z);tt?d.lineTo(tt,c*G+j):d.moveTo(tt,c*G+j)}d.stroke()}),d.strokeStyle="rgba(233,245,219,.3)";for(let R=1;R<4;R++)d.beginPath(),d.arc(h*.85,c*.75,R*9+2*Math.sin(N),0,7),d.stroke();L(d,h,c,"#213327","#0b120e")}};Object.assign($,{successor:$.city,intern:$.city,teraton:$.crt,face:$.night,emotion:$.mood,gym:$.track,paws:$.meadow,mail:$.sky,shield:$.tiles,vinyl:$.stage,chase:$.stage,ship:$.sea,cup:$.bamboo,profcheck:$.shelves,tips:$.shelves,clip:$.shelves,lab:$.lab});let vt=(d,h,c,v,E)=>{d.save(),d.beginPath(),d.rect(0,0,h,c),d.clip(),($[v.model]||$.sun)(d,h,c,v,E,E/Dt*Math.PI*2),d.restore()};function ft(d,h,c,v){let E=v.title.toLowerCase()===v.short.toLowerCase(),N=(E?It[v.cat]||"CB":v.title).split(" "),R=[];for(let z=10;z<=18;z+=2){R.length=0;for(let tt of N){let j=R[R.length-1];j&&(j+" "+tt).length<=z?R[R.length-1]=j+" "+tt:R.push(tt)}if(R.length<=2)break}let G=19;for(d.font=`900 ${G}px ${Lt}`;G>9&&Math.max(...R.map(z=>d.measureText(z).width))>h*.86;)d.font=`900 ${--G}px ${Lt}`;d.save(),d.translate(h/2,c*(.1+R.length*.075)),d.rotate(-.05),d.textAlign="center",d.textBaseline="middle",d.lineJoin="round",R.forEach((z,tt)=>{let j=(tt-(R.length-1)/2)*G*1;d.lineWidth=G*.3,d.strokeStyle="#0b120e",d.strokeText(z,1,j+2),d.strokeText(z,0,j);let X=d.createLinearGradient(0,j-G/2,0,j+G/2);X.addColorStop(0,"#fff"),X.addColorStop(1,v.color),d.fillStyle=X,d.fillText(z,0,j)}),d.restore()}for(let d of i){let h=Q(d.i,null,!0);h.scale.multiplyScalar(.9),Z.add(h),e.setSize(zt,Xt,!1),W.aspect=zt/Xt,W.updateProjectionMatrix(),W.position.set(1,1.6,4.8),W.lookAt(0,1.05,0);let c=document.createElement("canvas");c.width=zt*Dt,c.height=Xt;let v=c.getContext("2d",{willReadFrequently:!0});for(let R=0;R<Dt;R++){let G=R/Dt*Math.PI*2;h.rotation.y=-.5+Math.sin(G)*.45,h.position.y=Math.sin(2*G)*.04,v.save(),v.translate(R*zt,0),vt(v,zt,Xt,d,R),v.restore();let z=document.createElement("canvas");z.width=zt,z.height=Xt;let tt=z.getContext("2d",{willReadFrequently:!0});e.render(Z,W),tt.drawImage(e.domElement,0,0),bt(tt,0,zt,Xt),v.drawImage(z,R*zt,0),v.save(),v.translate(R*zt,0),ft(v,zt,Xt,d),v.restore()}ct.push(c.toDataURL("image/png")),Z.remove(h);let E=document.createElement("canvas");E.width=zt,E.height=Xt,E.getContext("2d").drawImage(c,0,0);let N=E.toDataURL("image/png");nt.push(N),$t.push(N),At[d.i]=E}W.aspect=1,W.updateProjectionMatrix(),W.position.set(1.4,2.5,5.2),W.lookAt(0,1.15,0);let yt={};for(let d of t){let h=Q(0,K(d.title,d.kids.map(E=>E.i)),!0);Z.add(h),e.setSize(Tt,Tt,!1);let c=document.createElement("canvas");c.width=Tt*Dt,c.height=Tt;let v=c.getContext("2d",{willReadFrequently:!0});for(let E=0;E<Dt;E++)h.userData.tick?.(E/Dt*Math.PI*2),e.render(Z,W),v.drawImage(e.domElement,E*Tt,0),bt(v,E*Tt,Tt,Tt);yt[d.title]=c.toDataURL("image/png"),Z.remove(h)}e.dispose();function Ht(d){let h;try{h=new tr({canvas:d,antialias:!1,alpha:!0})}catch{return null}let c=new Vi;c.add(new Ji(15332827,2175783,1.8));let v=new $i(16773328,2.4);v.position.set(-3,6,6),c.add(v);let E=new ye(28,1,.1,50);E.position.set(1.4,2.5,5.2),E.lookAt(0,1.15,0);let N=matchMedia("(prefers-reduced-motion: reduce)").matches,R=null,G=0,z=0,tt=0,j=0,X=[];function lt(){let rt=d.clientWidth||300,Rt=d.clientHeight||300;h.setSize(Math.max(1,Math.round(rt/2)),Math.max(1,Math.round(Rt/2)),!1),E.aspect=rt/Rt,E.updateProjectionMatrix()}function xt(rt){if(!R)return;let Rt=(rt-G)/1e3;for(let F of X)F(N?.7:Rt*1.05);R.rotation.y=-.25+(N?0:Math.sin(Rt*.6)*.22)+z*.3,R.rotation.x=tt*.12,R.position.y=N?0:Math.sin(Rt*2.2)*.05,R.scale.setScalar(N?1:1-Math.exp(-Rt*7)*Math.cos(Rt*13)),h.render(c,E)}function dt(rt){j=document.hidden?0:requestAnimationFrame(dt),xt(rt)}return document.addEventListener("visibilitychange",()=>{!document.hidden&&!N&&!j&&(j=requestAnimationFrame(dt))}),{size:lt,show(rt,Rt){R&&c.remove(R),R=new Nt,X=[];let F=Rt?Q(0,K(Rt,rt),!0):Q(rt[0],null,!1,2.35*E.aspect);R.add(F),F.userData.tick&&X.push(F.userData.tick),R.position.x=.1,c.add(R),G=performance.now(),lt(),N?xt(G):j||(j=requestAnimationFrame(dt))},point(rt,Rt){z=rt,tt=Rt}}}return{icon:$t,art:nt,strip:ct,fstrip:yt,makeStage:Ht}}var Jt=(i,t=document)=>t.querySelector(i),K0=document.getElementById("reach"),jt=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Q0=[...document.querySelectorAll("#s-works .proj"),Jt("#s-about"),Jt("#s-contact")],vi=Q0.map((i,t)=>({i:t,el:i,model:i.dataset.model,title:i.dataset.name||i.querySelector("h3").textContent,short:i.dataset.short,color:i.dataset.color||"#cfe1a8",cat:i.dataset.cat||"me",meta:i.dataset.meta||i.querySelector(".meta")?.textContent||"",blurb:i.dataset.blurb||"",link:i.dataset.link||i.querySelector(".links a.btn")?.href||""})),Nl=i=>vi.find(t=>t.el.id===i),j0=100,tg={Experience:'<path d="M3 8h18v12H3zM9 8V5h6v3M3 13h18"/>',Hackathons:'<path d="M13 2 5 14h6l-1 8 9-13h-6z"/>',Tools:'<path d="M14.5 3.5a5 5 0 0 0-4.7 6.6L3 17l4 4 6.9-6.8a5 5 0 0 0 6.6-4.7l-3.4 3.4-3-1-1-3z"/>'},eg='<svg class="fshape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q0 0 8 0H36Q41 0 43 5L46 13H92Q100 13 100 21V92Q100 100 92 100H8Q0 100 0 92Z" fill="#8fb07a" stroke="#6f8f66" stroke-width="1.4"/><rect x="0" y="21" width="100" height="79" rx="8" fill="#cfe1a8" stroke="#6f8f66" stroke-width="1.4"/><rect x="10" y="28" width="30" height="5" rx="2.5" fill="#6f8f66" fill-opacity=".55"/></svg>',Dl=(i,t,e,n="projects")=>({folder:!0,icon:tg[i],i:j0++,title:i,short:i,color:e,kids:t,meta:`${t.length} ${n}`,blurb:t.map(s=>s.short).join(" \xB7 ")}),cs=[Nl("s-about"),Dl("Experience",vi.filter(i=>i.cat==="work"),"#E6AFC2","roles"),...vi.filter(i=>i.cat==="featured"),Dl("Hackathons",vi.filter(i=>i.cat==="hacks"),"#E6AFC2"),Dl("Tools",vi.filter(i=>i.cat==="tools"),"#CFE1A8"),Nl("s-contact")],Yn=null,os=null,De=!1;try{De=localStorage.getItem("mute")==="1"}catch{}function Vl(){return Yn||(Yn=new(window.AudioContext||window.webkitAudioContext),os=Yn.createGain(),os.gain.value=De?0:1,os.connect(Yn.destination)),Yn.state==="suspended"&&Yn.resume(),Yn}function xi(i,t,e,n,s,r="triangle"){let a=Vl(),o=a.createOscillator(),f=a.createGain(),p=a.currentTime+e;o.type=r,o.frequency.setValueAtTime(i,p),o.frequency.exponentialRampToValueAtTime(t,p+n*.8),f.gain.setValueAtTime(1e-4,p),f.gain.exponentialRampToValueAtTime(s,p+.006),f.gain.exponentialRampToValueAtTime(1e-4,p+n),o.connect(f).connect(os),o.start(p),o.stop(p+n+.03)}function Qh(i,t,e=.6,n=.09){xi(i,i*.998,t,e,n,"sine"),xi(i*4,i*4,t,e*.12,n*.4,"sine")}var Gl={boot(){[659,784,988,1319].forEach((i,t)=>Qh(i,t*.12,.7))},tick(){xi(1e3,1e3,0,.03,.05,"square")},snap(){xi(1250,950,0,.06,.07)},select(){xi(700,1050,0,.09,.09),xi(1050,1400,.08,.12,.08),Qh(1568,.17,.5,.05)},back(){xi(900,560,0,.12,.08)}},Cn=i=>{!De&&Yn&&Gl[i]()},jh=!1;function iu(){jh||(jh=!0,De||(Vl(),Gl.boot()))}addEventListener("pointerdown",iu,{once:!0});addEventListener("keydown",iu,{once:!0});var er=Jt("#dash"),Mi=Jt("#topscr"),Je=Jt("#banner"),be=Jt("#manual"),eo=Jt("#mframe"),yi=Jt("#list"),io=Jt("#body"),no=Jt("#toc"),to=Jt("#bubble"),as=(i,t="currentColor")=>`<svg viewBox="0 0 24 24" fill="${t}" aria-hidden="true">${i}</svg>`,Wl=[],Xl=[],Fl=[],Ol={},nr=null,fn="row",Si=null,Be=0,Jn="home",Oe=cs,ir=()=>5,Bl=(i,t)=>{let e=new Image;return e.alt="",e.src=i,t&&(e.className=t),e},ng=i=>Xl[i.i],tu=i=>Wl[i.i],Zn=jt("div","toast");Zn.setAttribute("role","status");Jt("#applets").closest(".screen").append(Zn);var su=()=>{let i=window.open("","_blank");return i&&(i.opener=null),t=>{if(!i){location.href=t;return}i.location.href=t,t.startsWith("mailto")&&setTimeout(()=>i.close(),900)}},zl,Ul=!1,eu=(i,t)=>{if(Ul)return;Ul=!0;let e=su();Zn.textContent=i,Zn.classList.add("on"),clearTimeout(zl),setTimeout(()=>{Ul=!1,Zn.classList.remove("on"),e(t)},450)},ig=[["Settings and help","#cfe1a8",as('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),()=>lu()],["Chase Beeler","#e6afc2",as('<circle cx="12" cy="12" r="10"/><circle cx="8.6" cy="10" r="1.5" fill="#142018"/><circle cx="15.4" cy="10" r="1.5" fill="#142018"/><path d="M7.5 14.5c1.2 2.4 7.8 2.4 9 0" stroke="#142018" stroke-width="1.8" fill="none" stroke-linecap="round"/>'),()=>lg(0)],["Email","#9fd7e6",as('<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.5 2.2 7.5 5.6 7.5-5.6" fill-rule="evenodd"/>'),()=>eu("Opening your mail app\u2026",Nl("s-contact").el.querySelector('a[href^="mailto:"]').href)],["GitHub","#b5c99a",as('<path d="M8 6 2.5 12 8 18M16 6l5.5 6L16 18M14 4l-4 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),()=>eu("Opening GitHub\u2026","https://github.com/chaseum")],["Sound on","#f4f1dc",as('<path d="M3 9v6h4l5 4V5L7 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),()=>$l()]],sg='<path d="M3 9v6h4l5 4V5L7 9zM16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',rg='<path d="M3 9v6h4l5 4V5L7 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',_i;ig.forEach(([i,t,e,n])=>{let s=jt("button","applet");s.type="button",s.ariaLabel=i,s.dataset.tip=i,s.style.setProperty("--c",t),s.innerHTML=e,(i==="Email"||i==="GitHub")&&(s.classList.add("wide"),s.append(jt("span","lbl",i))),s.addEventListener("click",r=>{if(i.startsWith("Sound")){n();return}r.detail>1||(Cn("select"),n())}),i.startsWith("Sound")&&(_i=s),Jt("#applets").append(s)});Jt("#vRow").addEventListener("click",()=>ql("row"));Jt("#vGrid").addEventListener("click",()=>ql("grid"));function hs(){let i=yi.contains(document.activeElement)||document.activeElement===Jt("#back");yi.replaceChildren(),yi.className="list "+fn;let t=ir(),e=fn==="grid"?Math.max(t*3,Math.ceil(Oe.length/t)*t):Oe.length;for(let n=0;n<e;n++){let s=jt("li");if(n<Oe.length){let r=Oe[n],a=jt("button","tile"+(r.folder?" folder":""));if(a.type="button",a.style.setProperty("--c",r.color),a.style.setProperty("--i",n),a.setAttribute("aria-label",r.title),r.folder&&Ol[r.title]){let o=jt("span","spr");o.style.backgroundImage=`url(${Ol[r.title]})`,a.append(o)}else if(r.folder){a.insertAdjacentHTML("beforeend",eg);let o=jt("span","ficon");o.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${r.icon}</svg>`,a.append(o)}else if(Fl.length){let o=jt("span","spr");o.style.backgroundImage=`url(${Fl[r.i]})`,a.append(o),a.append(jt("span","rib",r.short),jt("span","badge",(r.cat||"me")[0].toUpperCase()),jt("span","seal"),jt("span","code",`CB-${r.short.replace(/[^A-Za-z0-9]/g,"").toUpperCase()}-USA`))}else a.append(Xl.length?Bl(ng(r)):jt("span","ph",r.short[0]));a.addEventListener("click",()=>n===Be?Yl(r):ls(n)),a.addEventListener("pointerenter",o=>{o.pointerType==="mouse"&&!Hl&&n!==Be&&ls(n,!1)}),s.append(a)}else s.className="ghost";yi.append(s)}yi.style.setProperty("--cols",t),Jt("#back").hidden=!Si;for(let[n,s]of[[Jt("#vRow"),"row"],[Jt("#vGrid"),"grid"]])n.classList.toggle("on",fn===s),n.setAttribute("aria-pressed",String(fn===s));ls(Math.min(Be,Oe.length-1),i,!0)}var so=()=>[...yi.querySelectorAll(".tile")];function ls(i,t=!0,e=!1){if(i<0||i>=Oe.length)return;!e&&i!==Be&&Cn("snap"),Be=i,so().forEach((s,r)=>{s.classList.toggle("on",r===i),s.tabIndex=r===i?0:-1}),io.style.setProperty("--sel",i),yi.style.setProperty("--sel",i),e||(to.classList.remove("swing"),to.offsetWidth,to.classList.add("swing"));let n=Oe[i];Jt("#bt").textContent=n.title,Jt("#bs").textContent=n.meta,Jt("#more").hidden=!!n.folder,to.hidden=!1,io.classList.toggle("gridv",fn==="grid"),Jt("#edgeL").classList.toggle("off",i===0),Jt("#edgeR").classList.toggle("off",i===Oe.length-1),ag(n),t&&so()[i]?.focus({preventScroll:!0})}var ru=jt("canvas","stage");function ag(i){Je.replaceChildren(),Je.style.setProperty("--c",i.color),Je.classList.add("isfolder");let t=jt("div","logo"),e=jt("h2");i.title.split(" ").reduce((s,r)=>{let a=s[s.length-1];return a&&(a+" "+r).length<=11?s[s.length-1]=a+" "+r:s.push(r),s},[]).forEach((s,r)=>{r&&e.append(document.createElement("br")),e.append(s)});let n=jt("p","",i.blurb);n.prepend(jt("b","tag",i.short));for(let s of["d1","d2","d3","d4"]){let r=jt("i",s);r.setAttribute("aria-hidden","true"),n.append(r)}if(t.append(e,n),i===cs[0]&&t.append(K0),Je.append(jt("div","glow"),t),nr)Je.append(ru),nr.show(i.folder?i.kids.slice(0,4).map(s=>s.i):[i.i],i.folder?i.title:null);else if(i.folder){let s=jt("div","collage");i.kids.forEach(r=>s.append(Bl(tu(r)))),Je.append(s)}else Wl.length&&Je.append(Bl(tu(i),"art"));Je.classList.remove("pop"),Je.offsetWidth,Je.classList.add("pop")}function ql(i){Jn==="manual"&&ro(),i!==fn&&(fn=i,Cn("tick"),hs())}function og(i){Si=i,Oe=i.kids,Be=0,Cn("select"),hs()}function au(){if(Jn==="manual")return ro();if(!Si)return;let i=Si;Si=null,Oe=cs,Be=cs.indexOf(i),Cn("back"),hs()}function lg(i){Jn==="manual"&&ro(),Si=null,Oe=cs,Be=i,hs()}function Yl(i=Oe[Be]){if(Jn==="home"){if(i.folder)return og(i);if(!i.link)return Zl(i);cg(i)}}function cg(i){if(Mi.classList.contains("flash"))return;let t=su(),e=so()[Oe.indexOf(i)];Cn("select"),e?.classList.add("launch"),Mi.classList.add("flash"),setTimeout(()=>{Mi.classList.remove("flash"),e?.classList.remove("launch"),t(i.link)},420)}var kl=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";function hg(i){let t=i.el,e=[];if(t.classList.contains("proj")){e.push({t:"Overview",n:[...t.querySelectorAll(":scope > p:not(.meta):not(.links)")]}),t.querySelectorAll(".case dl > div").forEach(s=>e.push({t:s.querySelector("dt").textContent,n:[s.querySelector("dd")]}));let n=t.querySelector(".links");n&&e.push({t:"Links",n:[n]})}else{let n={t:"Overview",n:[]};e.push(n),[...t.children].forEach(s=>{s.tagName!=="H2"&&(s.tagName==="H3"?(n={t:s.textContent,n:[]},e.push(n)):n.n.push(s))})}return e.filter(n=>n.n.length)}function ou(i,t,e,n){if(Jn="manual",Mi.classList.add("reading"),er.classList.add("reading"),be.replaceChildren(),be.hidden=!1,eo.hidden=!1,Je.hidden=!0,be.style.setProperty("--c",n||"#e6afc2"),eo.style.setProperty("--c",n||"#e6afc2"),be.append(jt("h2","",i)),t){let r=jt("p","meta");t.split(" \xB7 ").forEach(a=>r.append(jt("span","",a))),be.append(r)}no.replaceChildren(jt("p","tochead","Table of contents")),e.forEach((r,a)=>{let o=jt("section");o.id="sec"+a,o.style.setProperty("--k",a),(r.t!=="Overview"||e.length>1)&&o.append(jt("h3","",r.t));let f=jt("div","bub");r.n.forEach(g=>f.append(g.isConnected?g.cloneNode(!0):g)),o.append(f),be.append(o);let p=jt("button","tocrow",r.t);p.type="button",p.addEventListener("click",()=>{Cn("tick"),be.scrollTo({top:o.offsetTop-be.offsetTop-6,behavior:kl()}),f.classList.remove("pulse"),f.offsetWidth,f.classList.add("pulse")}),no.append(p)});let s=()=>eo.classList.toggle("more",be.scrollHeight-be.scrollTop-be.clientHeight>8);be.onscroll=s,setTimeout(s,60),be.scrollTop=0,io.hidden=!0,no.hidden=!1,Jt("#open").hidden=!0,Jt("#back").hidden=!1,Cn("select"),be.focus({preventScroll:!0})}function Zl(i=Oe[Be]){i.folder||Jn!=="home"||ou(i.title,i.meta,hg(i),i.color)}function ro(){Jn="home",Mi.classList.remove("reading"),er.classList.remove("reading"),be.hidden=!0,eo.hidden=!0,Je.hidden=!1,io.hidden=!1,no.hidden=!0,Jt("#open").hidden=!1,Jt("#back").hidden=!Si,Cn("back"),so()[Be]?.focus({preventScroll:!0})}function lu(){let i=jt("ul","keys");[["Arrows or WASD","Move"],["Enter","Open"],["M","Details"],["Esc / B","Back"],["V","Row or grid view"],["N","Sound on/off"]].forEach(([n,s])=>{let r=jt("li");r.append(jt("b","",n),s),i.append(r)});let t=jt("button","btn");t.type="button",t.id="sndh",t.addEventListener("click",$l);let e=jt("div");e.append(t),ou("Settings and help","",[{t:"Controls",n:[i]},{t:"Sound",n:[e]}]),Jl()}function Jl(){let i=Jt("#sndh");if(i&&(i.textContent=De?"Sound: off":"Sound: on"),!_i)return;let t=De?"Sound off":"Sound on";_i.ariaLabel=t,_i.dataset.tip=t,_i.setAttribute("aria-pressed",String(!De)),_i.classList.toggle("muted",De),_i.innerHTML=as(De?sg:rg)}function $l(){De=!De;try{localStorage.setItem("mute",De?"1":"0")}catch{}os&&(os.gain.value=De?0:1),De||(Vl(),Gl.select()),Jl(),Zn.textContent=De?"Sound off":"Sound on",Zn.classList.add("on"),clearTimeout(zl),zl=setTimeout(()=>Zn.classList.remove("on"),900)}Jl();Jt("#open").addEventListener("click",()=>Yl());Jt("#more").addEventListener("click",()=>Zl());Jt("#back").addEventListener("click",au);Jt("#edgeL").addEventListener("click",()=>ls(Be-1));Jt("#edgeR").addEventListener("click",()=>ls(Be+1));var Hl=!1,Kl=i=>{Hl!==i&&(Hl=i,document.body.classList.toggle("kbd",i))};addEventListener("pointerdown",()=>Kl(!1),!0);addEventListener("keydown",i=>{if(!i.metaKey&&!i.ctrlKey&&!i.altKey&&i.key.length>0&&i.key!=="Shift"&&i.key!=="Control"&&i.key!=="Alt"&&i.key!=="Meta"&&Kl(!0),er.hidden||i.metaKey||i.ctrlKey||i.altKey)return;let t=i.key;if(i.repeat&&!/^(Arrow|[wasd]$)/i.test(t)){(t==="Enter"||t===" ")&&i.target.closest?.("button, a")&&i.preventDefault();return}if(t==="n"||t==="N"){$l();return}if(Jn==="manual"){t==="Escape"||t==="Backspace"||t==="b"||t==="B"?(i.preventDefault(),ro()):t==="ArrowDown"||t==="s"||t==="S"?(i.preventDefault(),be.scrollBy({top:60,behavior:kl()})):(t==="ArrowUp"||t==="w"||t==="W")&&(i.preventDefault(),be.scrollBy({top:-60,behavior:kl()}));return}let e=ir(),n={w:"ArrowUp",a:"ArrowLeft",s:"ArrowDown",d:"ArrowRight"}[t.toLowerCase()]||t,s={ArrowRight:1,ArrowLeft:-1,ArrowDown:fn==="grid"?e:0,ArrowUp:fn==="grid"?-e:0}[n];if(s!==void 0)i.preventDefault(),s&&ls(Be+s);else if(t==="Enter"||t===" "){if(i.target.closest?.("button, a")&&!i.target.classList.contains("tile"))return;i.preventDefault(),Yl()}else t==="m"||t==="M"?Zl():t==="v"||t==="V"?ql(fn==="row"?"grid":"row"):t==="Escape"||t==="Backspace"||t==="b"||t==="B"?(i.preventDefault(),au()):(t==="?"||t==="h"||t==="H")&&lu()});addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(i.movementX||i.movementY)&&Kl(!1),Mi.style.setProperty("--px",((i.clientX/innerWidth-.5)*2).toFixed(3)),Mi.style.setProperty("--py",((i.clientY/innerHeight-.5)*2).toFixed(3)),nr?.point((i.clientX/innerWidth-.5)*2,(i.clientY/innerHeight-.5)*2)});var nu=ir();addEventListener("resize",()=>{nr?.size(),ir()!==nu&&(nu=ir(),hs())});var cu=()=>{let i=new Date;Jt("#time").textContent=`${String(i.getHours()).padStart(2,"0")} ${String(i.getMinutes()).padStart(2,"0")}`,Jt("#date").textContent=`${i.getMonth()+1}/${i.getDate()} (${i.toLocaleDateString("en",{weekday:"short"})})`};cu();setInterval(cu,2e4);Jt("#coins").textContent=vi.length;(async()=>{let i;addEventListener("pointerdown",()=>i?.(),{once:!0}),addEventListener("keydown",()=>i?.(),{once:!0});let[t]=await Promise.all([Kh(vi,cs.filter(n=>n.folder)),new Promise(n=>{i=n,setTimeout(n,1500)})]);t&&(Xl=t.icon,Wl=t.art,Fl=t.strip,Ol=t.fstrip,nr=t.makeStage(ru)),hs(),er.hidden=!1,document.documentElement.classList.add("dash-on"),requestAnimationFrame(()=>er.classList.add("in"));let e=Jt("#boot");e&&(e.classList.add("done"),setTimeout(()=>e.remove(),600))})().catch(i=>{console.error(i),document.documentElement.classList.add("plain-view")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
