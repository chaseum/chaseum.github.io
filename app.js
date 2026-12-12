var gc=0,Go=1,_c=2;var Wo=1,xc=2,ln=3,vn=0,ve=1,cn=2,En=0,ei=1,Xo=2,qo=3,Yo=4,yc=5,Fn=100,vc=101,Mc=102,Sc=103,bc=104,Ec=200,Tc=201,Ac=202,wc=203,br=204,Er=205,Rc=206,Cc=207,Ic=208,Pc=209,Lc=210,Dc=211,Uc=212,Nc=213,Fc=214,ta=0,ea=1,na=2,ni=3,ia=4,sa=5,ra=6,aa=7,Zo=0,Oc=1,Bc=2,Tn=0,zc=1,kc=2,Hc=3,Vc=4,Gc=5,Wc=6,Xc=7;var Jo=300,ai=301,oi=302,oa=303,la=304,Hs=306,Tr=1e3,Nn=1001,Ar=1002,be=1003,qc=1004;var Vs=1005;var He=1006,ca=1007;var Wn=1008;var en=1009,$o=1010,Ko=1011,Xi=1012,ha=1013,Xn=1014,hn=1015,qi=1016,ua=1017,da=1018,Yi=1020,Qo=35902,jo=35899,tl=1021,el=1022,Ce=1023,Pi=1026,Zi=1027,nl=1028,fa=1029,il=1030,pa=1031;var ma=1033,Gs=33776,Ws=33777,Xs=33778,qs=33779,ga=35840,_a=35841,xa=35842,ya=35843,va=36196,Ma=37492,Sa=37496,ba=37808,Ea=37809,Ta=37810,Aa=37811,wa=37812,Ra=37813,Ca=37814,Ia=37815,Pa=37816,La=37817,Da=37818,Ua=37819,Na=37820,Fa=37821,Oa=36492,Ba=36494,za=36495,ka=36283,Ha=36284,Va=36285,Ga=36286;var ps=2300,wr=2301,Sr=2302,Po=2400,Lo=2401,Do=2402;var Yc=3200,Zc=3201;var sl=0,Jc=1,An="",ke="srgb",ii="srgb-linear",ms="linear",ne="srgb";var jn=7680;var Uo=519,$c=512,Kc=513,Qc=514,rl=515,jc=516,th=517,eh=518,nh=519,No=35044;var al="300 es",Ke=2e3,gs=2001;var Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var io=Math.PI/180,Rr=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Me[i&255]+Me[i>>8&255]+Me[i>>16&255]+Me[i>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[n&255]+Me[n>>8&255]+Me[n>>16&255]+Me[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function au(i,t){return(i%t+t)%t}function so(i,t,e){return(1-e)*i+e*t}function as(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let u=n[s+0],d=n[s+1],p=n[s+2],l=n[s+3],f=r[a+0],h=r[a+1],y=r[a+2],S=r[a+3];if(o===0){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=l;return}if(o===1){t[e+0]=f,t[e+1]=h,t[e+2]=y,t[e+3]=S;return}if(l!==S||u!==f||d!==h||p!==y){let M=1-o,g=u*f+d*h+p*y+l*S,C=g>=0?1:-1,R=1-g*g;if(R>Number.EPSILON){let L=Math.sqrt(R),P=Math.atan2(L,g*C);M=Math.sin(M*P)/L,o=Math.sin(o*P)/L}let b=o*C;if(u=u*M+f*b,d=d*M+h*b,p=p*M+y*b,l=l*M+S*b,M===1-o){let L=1/Math.sqrt(u*u+d*d+p*p+l*l);u*=L,d*=L,p*=L,l*=L}}t[e]=u,t[e+1]=d,t[e+2]=p,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],u=n[s+1],d=n[s+2],p=n[s+3],l=r[a],f=r[a+1],h=r[a+2],y=r[a+3];return t[e]=o*y+p*l+u*h-d*f,t[e+1]=u*y+p*f+d*l-o*h,t[e+2]=d*y+p*h+o*f-u*l,t[e+3]=p*y-o*l-u*f-d*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,u=Math.sin,d=o(n/2),p=o(s/2),l=o(r/2),f=u(n/2),h=u(s/2),y=u(r/2);switch(a){case"XYZ":this._x=f*p*l+d*h*y,this._y=d*h*l-f*p*y,this._z=d*p*y+f*h*l,this._w=d*p*l-f*h*y;break;case"YXZ":this._x=f*p*l+d*h*y,this._y=d*h*l-f*p*y,this._z=d*p*y-f*h*l,this._w=d*p*l+f*h*y;break;case"ZXY":this._x=f*p*l-d*h*y,this._y=d*h*l+f*p*y,this._z=d*p*y+f*h*l,this._w=d*p*l-f*h*y;break;case"ZYX":this._x=f*p*l-d*h*y,this._y=d*h*l+f*p*y,this._z=d*p*y-f*h*l,this._w=d*p*l+f*h*y;break;case"YZX":this._x=f*p*l+d*h*y,this._y=d*h*l+f*p*y,this._z=d*p*y-f*h*l,this._w=d*p*l-f*h*y;break;case"XZY":this._x=f*p*l-d*h*y,this._y=d*h*l-f*p*y,this._z=d*p*y+f*h*l,this._w=d*p*l+f*h*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],u=e[9],d=e[2],p=e[6],l=e[10],f=n+o+l;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(p-u)*h,this._y=(r-d)*h,this._z=(a-s)*h}else if(n>o&&n>l){let h=2*Math.sqrt(1+n-o-l);this._w=(p-u)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+d)/h}else if(o>l){let h=2*Math.sqrt(1+o-n-l);this._w=(r-d)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(u+p)/h}else{let h=2*Math.sqrt(1+l-n-o);this._w=(a-s)/h,this._x=(r+d)/h,this._y=(u+p)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,u=e._y,d=e._z,p=e._w;return this._x=n*p+a*o+s*d-r*u,this._y=s*p+a*u+r*o-n*d,this._z=r*p+a*d+n*u-s*o,this._w=a*p-n*o-s*u-r*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let u=1-o*o;if(u<=Number.EPSILON){let h=1-e;return this._w=h*a+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let d=Math.sqrt(u),p=Math.atan2(d,o),l=Math.sin((1-e)*p)/d,f=Math.sin(e*p)/d;return this._w=a*l+this._w*f,this._x=n*l+this._x*f,this._y=s*l+this._y*f,this._z=r*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,u=t.w,d=2*(a*s-o*n),p=2*(o*e-r*s),l=2*(r*n-a*e);return this.x=e+u*d+a*l-o*p,this.y=n+u*p+o*d-r*l,this.z=s+u*l+r*p-a*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,u=e.z;return this.x=s*u-r*o,this.y=r*a-n*u,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ro.copy(this).projectOnVector(t),this.sub(ro)}reflect(t){return this.sub(ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ro=new k,Yl=new Sn,Gt=class i{constructor(t,e,n,s,r,a,o,u,d){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,u,d)}set(t,e,n,s,r,a,o,u,d){let p=this.elements;return p[0]=t,p[1]=s,p[2]=o,p[3]=e,p[4]=r,p[5]=u,p[6]=n,p[7]=a,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],u=n[6],d=n[1],p=n[4],l=n[7],f=n[2],h=n[5],y=n[8],S=s[0],M=s[3],g=s[6],C=s[1],R=s[4],b=s[7],L=s[2],P=s[5],F=s[8];return r[0]=a*S+o*C+u*L,r[3]=a*M+o*R+u*P,r[6]=a*g+o*b+u*F,r[1]=d*S+p*C+l*L,r[4]=d*M+p*R+l*P,r[7]=d*g+p*b+l*F,r[2]=f*S+h*C+y*L,r[5]=f*M+h*R+y*P,r[8]=f*g+h*b+y*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],u=t[6],d=t[7],p=t[8];return e*a*p-e*o*d-n*r*p+n*o*u+s*r*d-s*a*u}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],u=t[6],d=t[7],p=t[8],l=p*a-o*d,f=o*u-p*r,h=d*r-a*u,y=e*l+n*f+s*h;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return t[0]=l*S,t[1]=(s*d-p*n)*S,t[2]=(o*n-s*a)*S,t[3]=f*S,t[4]=(p*e-s*u)*S,t[5]=(s*r-o*e)*S,t[6]=h*S,t[7]=(n*u-d*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let u=Math.cos(r),d=Math.sin(r);return this.set(n*u,n*d,-n*(u*a+d*o)+a+t,-s*d,s*u,-s*(-d*a+u*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ao.makeScale(t,e)),this}rotate(t){return this.premultiply(ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ao=new Gt;function ol(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ih(){let i=_s("canvas");return i.style.display="block",i}var Zl={};function Li(i){i in Zl||(Zl[i]=!0,console.warn(i))}function sh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jl=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$l=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ou(){let i={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=yn(s.r),s.g=yn(s.g),s.b=yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===An?ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Li("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Li("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ii]:{primaries:t,whitePoint:n,transfer:ms,toXYZ:Jl,fromXYZ:$l,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Jl,fromXYZ:$l,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var $t=ou();function yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ii(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xi,Cr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xi===void 0&&(xi=_s("canvas")),xi.width=t.width,xi.height=t.height;let s=xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yn(e[n]/255)*255):e[n]=yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lu=0,Di=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oo(s[a].image)):r.push(oo(s[a]))}else r=oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cu=0,lo=new k,Le=class i extends Mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=He,a=Wn,o=Ce,u=en,d=i.DEFAULT_ANISOTROPY,p=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Ji(),this.name="",this.source=new Di(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=u,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lo).x}get height(){return this.source.getSize(lo).y}get depth(){return this.source.getSize(lo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Jo;Le.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,u=t.elements,d=u[0],p=u[4],l=u[8],f=u[1],h=u[5],y=u[9],S=u[2],M=u[6],g=u[10];if(Math.abs(p-f)<.01&&Math.abs(l-S)<.01&&Math.abs(y-M)<.01){if(Math.abs(p+f)<.1&&Math.abs(l+S)<.1&&Math.abs(y+M)<.1&&Math.abs(d+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(d+1)/2,b=(h+1)/2,L=(g+1)/2,P=(p+f)/4,F=(l+S)/4,O=(y+M)/4;return R>b&&R>L?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=P/n,r=F/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=P/s,r=O/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=F/r,s=O/r),this.set(n,s,r,e),this}let C=Math.sqrt((M-y)*(M-y)+(l-S)*(l-S)+(f-p)*(f-p));return Math.abs(C)<.001&&(C=1),this.x=(M-y)/C,this.y=(l-S)/C,this.z=(f-p)/C,this.w=Math.acos((d+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ir=class extends Mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Le(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Di(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Ir{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xs=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pr=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qe=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ze):Ze.fromBufferAttribute(r,a),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),nr.subVectors(this.max,os),yi.subVectors(t.a,os),vi.subVectors(t.b,os),Mi.subVectors(t.c,os),Rn.subVectors(vi,yi),Cn.subVectors(Mi,vi),Jn.subVectors(yi,Mi);let e=[0,-Rn.z,Rn.y,0,-Cn.z,Cn.y,0,-Jn.z,Jn.y,Rn.z,0,-Rn.x,Cn.z,0,-Cn.x,Jn.z,0,-Jn.x,-Rn.y,Rn.x,0,-Cn.y,Cn.x,0,-Jn.y,Jn.x,0];return!co(e,yi,vi,Mi,nr)||(e=[1,0,0,0,1,0,0,0,1],!co(e,yi,vi,Mi,nr))?!1:(ir.crossVectors(Rn,Cn),e=[ir.x,ir.y,ir.z],co(e,yi,vi,Mi,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pn=[new k,new k,new k,new k,new k,new k,new k,new k],Ze=new k,er=new Qe,yi=new k,vi=new k,Mi=new k,Rn=new k,Cn=new k,Jn=new k,os=new k,nr=new k,ir=new k,$n=new k;function co(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$n.fromArray(i,r);let o=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),u=t.dot($n),d=e.dot($n),p=n.dot($n);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>o)return!1}return!0}var hu=new Qe,ls=new k,ho=new k,Ui=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);let e=ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(ho)),this.expandByPoint(ls.copy(t.center).sub(ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mn=new k,uo=new k,sr=new k,In=new k,fo=new k,rr=new k,po=new k,Lr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uo.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),In.copy(this.origin).sub(uo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sr),o=In.dot(this.direction),u=-In.dot(sr),d=In.lengthSq(),p=Math.abs(1-a*a),l,f,h,y;if(p>0)if(l=a*u-o,f=a*o-u,y=r*p,l>=0)if(f>=-y)if(f<=y){let S=1/p;l*=S,f*=S,h=l*(l+a*f+2*o)+f*(a*l+f+2*u)+d}else f=r,l=Math.max(0,-(a*f+o)),h=-l*l+f*(f+2*u)+d;else f=-r,l=Math.max(0,-(a*f+o)),h=-l*l+f*(f+2*u)+d;else f<=-y?(l=Math.max(0,-(-a*r+o)),f=l>0?-r:Math.min(Math.max(-r,-u),r),h=-l*l+f*(f+2*u)+d):f<=y?(l=0,f=Math.min(Math.max(-r,-u),r),h=f*(f+2*u)+d):(l=Math.max(0,-(a*r+o)),f=l>0?r:Math.min(Math.max(-r,-u),r),h=-l*l+f*(f+2*u)+d);else f=a>0?-r:r,l=Math.max(0,-(a*f+o)),h=-l*l+f*(f+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(uo).addScaledVector(sr,f),h}intersectSphere(t,e){mn.subVectors(t.center,this.origin);let n=mn.dot(this.direction),s=mn.dot(mn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,u,d=1/this.direction.x,p=1/this.direction.y,l=1/this.direction.z,f=this.origin;return d>=0?(n=(t.min.x-f.x)*d,s=(t.max.x-f.x)*d):(n=(t.max.x-f.x)*d,s=(t.min.x-f.x)*d),p>=0?(r=(t.min.y-f.y)*p,a=(t.max.y-f.y)*p):(r=(t.max.y-f.y)*p,a=(t.min.y-f.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),l>=0?(o=(t.min.z-f.z)*l,u=(t.max.z-f.z)*l):(o=(t.max.z-f.z)*l,u=(t.min.z-f.z)*l),n>u||o>s)||((o>n||n!==n)&&(n=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,n,s,r){fo.subVectors(e,t),rr.subVectors(n,t),po.crossVectors(fo,rr);let a=this.direction.dot(po),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;In.subVectors(this.origin,t);let u=o*this.direction.dot(rr.crossVectors(In,rr));if(u<0)return null;let d=o*this.direction.dot(fo.cross(In));if(d<0||u+d>a)return null;let p=-o*In.dot(po);return p<0?null:this.at(p/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,a,o,u,d,p,l,f,h,y,S,M){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,u,d,p,l,f,h,y,S,M)}set(t,e,n,s,r,a,o,u,d,p,l,f,h,y,S,M){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=u,g[2]=d,g[6]=p,g[10]=l,g[14]=f,g[3]=h,g[7]=y,g[11]=S,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(s),d=Math.sin(s),p=Math.cos(r),l=Math.sin(r);if(t.order==="XYZ"){let f=a*p,h=a*l,y=o*p,S=o*l;e[0]=u*p,e[4]=-u*l,e[8]=d,e[1]=h+y*d,e[5]=f-S*d,e[9]=-o*u,e[2]=S-f*d,e[6]=y+h*d,e[10]=a*u}else if(t.order==="YXZ"){let f=u*p,h=u*l,y=d*p,S=d*l;e[0]=f+S*o,e[4]=y*o-h,e[8]=a*d,e[1]=a*l,e[5]=a*p,e[9]=-o,e[2]=h*o-y,e[6]=S+f*o,e[10]=a*u}else if(t.order==="ZXY"){let f=u*p,h=u*l,y=d*p,S=d*l;e[0]=f-S*o,e[4]=-a*l,e[8]=y+h*o,e[1]=h+y*o,e[5]=a*p,e[9]=S-f*o,e[2]=-a*d,e[6]=o,e[10]=a*u}else if(t.order==="ZYX"){let f=a*p,h=a*l,y=o*p,S=o*l;e[0]=u*p,e[4]=y*d-h,e[8]=f*d+S,e[1]=u*l,e[5]=S*d+f,e[9]=h*d-y,e[2]=-d,e[6]=o*u,e[10]=a*u}else if(t.order==="YZX"){let f=a*u,h=a*d,y=o*u,S=o*d;e[0]=u*p,e[4]=S-f*l,e[8]=y*l+h,e[1]=l,e[5]=a*p,e[9]=-o*p,e[2]=-d*p,e[6]=h*l+y,e[10]=f-S*l}else if(t.order==="XZY"){let f=a*u,h=a*d,y=o*u,S=o*d;e[0]=u*p,e[4]=-l,e[8]=d*p,e[1]=f*l+S,e[5]=a*p,e[9]=h*l-y,e[2]=y*l-h,e[6]=o*p,e[10]=S*l+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uu,t,du)}lookAt(t,e,n){let s=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Pn.crossVectors(n,Be),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Pn.crossVectors(n,Be)),Pn.normalize(),ar.crossVectors(Be,Pn),s[0]=Pn.x,s[4]=ar.x,s[8]=Be.x,s[1]=Pn.y,s[5]=ar.y,s[9]=Be.y,s[2]=Pn.z,s[6]=ar.z,s[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],u=n[8],d=n[12],p=n[1],l=n[5],f=n[9],h=n[13],y=n[2],S=n[6],M=n[10],g=n[14],C=n[3],R=n[7],b=n[11],L=n[15],P=s[0],F=s[4],O=s[8],A=s[12],E=s[1],N=s[5],G=s[9],Y=s[13],J=s[2],$=s[6],Q=s[10],ot=s[14],K=s[3],yt=s[7],vt=s[11],St=s[15];return r[0]=a*P+o*E+u*J+d*K,r[4]=a*F+o*N+u*$+d*yt,r[8]=a*O+o*G+u*Q+d*vt,r[12]=a*A+o*Y+u*ot+d*St,r[1]=p*P+l*E+f*J+h*K,r[5]=p*F+l*N+f*$+h*yt,r[9]=p*O+l*G+f*Q+h*vt,r[13]=p*A+l*Y+f*ot+h*St,r[2]=y*P+S*E+M*J+g*K,r[6]=y*F+S*N+M*$+g*yt,r[10]=y*O+S*G+M*Q+g*vt,r[14]=y*A+S*Y+M*ot+g*St,r[3]=C*P+R*E+b*J+L*K,r[7]=C*F+R*N+b*$+L*yt,r[11]=C*O+R*G+b*Q+L*vt,r[15]=C*A+R*Y+b*ot+L*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],u=t[9],d=t[13],p=t[2],l=t[6],f=t[10],h=t[14],y=t[3],S=t[7],M=t[11],g=t[15];return y*(+r*u*l-s*d*l-r*o*f+n*d*f+s*o*h-n*u*h)+S*(+e*u*h-e*d*f+r*a*f-s*a*h+s*d*p-r*u*p)+M*(+e*d*l-e*o*h-r*a*l+n*a*h+r*o*p-n*d*p)+g*(-s*o*p-e*u*l+e*o*f+s*a*l-n*a*f+n*u*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],u=t[6],d=t[7],p=t[8],l=t[9],f=t[10],h=t[11],y=t[12],S=t[13],M=t[14],g=t[15],C=l*M*d-S*f*d+S*u*h-o*M*h-l*u*g+o*f*g,R=y*f*d-p*M*d-y*u*h+a*M*h+p*u*g-a*f*g,b=p*S*d-y*l*d+y*o*h-a*S*h-p*o*g+a*l*g,L=y*l*u-p*S*u-y*o*f+a*S*f+p*o*M-a*l*M,P=e*C+n*R+s*b+r*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=C*F,t[1]=(S*f*r-l*M*r-S*s*h+n*M*h+l*s*g-n*f*g)*F,t[2]=(o*M*r-S*u*r+S*s*d-n*M*d-o*s*g+n*u*g)*F,t[3]=(l*u*r-o*f*r-l*s*d+n*f*d+o*s*h-n*u*h)*F,t[4]=R*F,t[5]=(p*M*r-y*f*r+y*s*h-e*M*h-p*s*g+e*f*g)*F,t[6]=(y*u*r-a*M*r-y*s*d+e*M*d+a*s*g-e*u*g)*F,t[7]=(a*f*r-p*u*r+p*s*d-e*f*d-a*s*h+e*u*h)*F,t[8]=b*F,t[9]=(y*l*r-p*S*r-y*n*h+e*S*h+p*n*g-e*l*g)*F,t[10]=(a*S*r-y*o*r+y*n*d-e*S*d-a*n*g+e*o*g)*F,t[11]=(p*o*r-a*l*r-p*n*d+e*l*d+a*n*h-e*o*h)*F,t[12]=L*F,t[13]=(p*S*s-y*l*s+y*n*f-e*S*f-p*n*M+e*l*M)*F,t[14]=(y*o*s-a*S*s-y*n*u+e*S*u+a*n*M-e*o*M)*F,t[15]=(a*l*s-p*o*s+p*n*u-e*l*u-a*n*f+e*o*f)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,u=t.z,d=r*a,p=r*o;return this.set(d*a+n,d*o-s*u,d*u+s*o,0,d*o+s*u,p*o+n,p*u-s*a,0,d*u-s*o,p*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,u=e._w,d=r+r,p=a+a,l=o+o,f=r*d,h=r*p,y=r*l,S=a*p,M=a*l,g=o*l,C=u*d,R=u*p,b=u*l,L=n.x,P=n.y,F=n.z;return s[0]=(1-(S+g))*L,s[1]=(h+b)*L,s[2]=(y-R)*L,s[3]=0,s[4]=(h-b)*P,s[5]=(1-(f+g))*P,s[6]=(M+C)*P,s[7]=0,s[8]=(y+R)*F,s[9]=(M-C)*F,s[10]=(1-(f+S))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Si.set(s[0],s[1],s[2]).length(),a=Si.set(s[4],s[5],s[6]).length(),o=Si.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Je.copy(this);let d=1/r,p=1/a,l=1/o;return Je.elements[0]*=d,Je.elements[1]*=d,Je.elements[2]*=d,Je.elements[4]*=p,Je.elements[5]*=p,Je.elements[6]*=p,Je.elements[8]*=l,Je.elements[9]*=l,Je.elements[10]*=l,e.setFromRotationMatrix(Je),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ke,u=!1){let d=this.elements,p=2*r/(e-t),l=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),y,S;if(u)y=r/(a-r),S=a*r/(a-r);else if(o===Ke)y=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===gs)y=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return d[0]=p,d[4]=0,d[8]=f,d[12]=0,d[1]=0,d[5]=l,d[9]=h,d[13]=0,d[2]=0,d[6]=0,d[10]=y,d[14]=S,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ke,u=!1){let d=this.elements,p=2/(e-t),l=2/(n-s),f=-(e+t)/(e-t),h=-(n+s)/(n-s),y,S;if(u)y=1/(a-r),S=a/(a-r);else if(o===Ke)y=-2/(a-r),S=-(a+r)/(a-r);else if(o===gs)y=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return d[0]=p,d[4]=0,d[8]=0,d[12]=f,d[1]=0,d[5]=l,d[9]=0,d[13]=h,d[2]=0,d[6]=0,d[10]=y,d[14]=S,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Si=new k,Je=new pe,uu=new k(0,0,0),du=new k(1,1,1),Pn=new k,ar=new k,Be=new k,Kl=new pe,Ql=new Sn,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],u=s[1],d=s[5],p=s[9],l=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,h),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fu=0,jl=new k,bi=new Sn,gn=new pe,or=new k,cs=new k,pu=new k,mu=new Sn,tc=new k(1,0,0),ec=new k(0,1,0),nc=new k(0,0,1),ic={type:"added"},gu={type:"removed"},Ei={type:"childadded",child:null},mo={type:"childremoved",child:null},Ee=class i extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new on,n=new Sn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Gt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(cs,or,this.up):gn.lookAt(or,cs,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(gn),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gu),mo.child=t,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){let l=u[d];r(t.shapes,l)}else r(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,d=this.material.length;u<d;u++)o.push(r(t.materials,this.material[u]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];s.animations.push(r(t.animations,u))}}if(e){let o=a(t.geometries),u=a(t.materials),d=a(t.textures),p=a(t.images),l=a(t.shapes),f=a(t.skeletons),h=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),p.length>0&&(n.images=p),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let u=[];for(let d in o){let p=o[d];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new k(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=new k,_n=new k,go=new k,xn=new k,Ti=new k,Ai=new k,sc=new k,_o=new k,xo=new k,yo=new k,vo=new de,Mo=new de,So=new de,Un=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$e.subVectors(t,e),s.cross($e);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$e.subVectors(s,e),_n.subVectors(n,e),go.subVectors(t,e);let a=$e.dot($e),o=$e.dot(_n),u=$e.dot(go),d=_n.dot(_n),p=_n.dot(go),l=a*d-o*o;if(l===0)return r.set(0,0,0),null;let f=1/l,h=(d*u-o*p)*f,y=(a*p-o*u)*f;return r.set(1-h-y,y,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,n,s,r,a,o,u){return this.getBarycoord(t,e,n,s,xn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,xn.x),u.addScaledVector(a,xn.y),u.addScaledVector(o,xn.z),u)}static getInterpolatedAttribute(t,e,n,s,r,a){return vo.setScalar(0),Mo.setScalar(0),So.setScalar(0),vo.fromBufferAttribute(t,e),Mo.fromBufferAttribute(t,n),So.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vo,r.x),a.addScaledVector(Mo,r.y),a.addScaledVector(So,r.z),a}static isFrontFacing(t,e,n,s){return $e.subVectors(n,e),_n.subVectors(t,e),$e.cross(_n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $e.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),$e.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ti.subVectors(s,n),Ai.subVectors(r,n),_o.subVectors(t,n);let u=Ti.dot(_o),d=Ai.dot(_o);if(u<=0&&d<=0)return e.copy(n);xo.subVectors(t,s);let p=Ti.dot(xo),l=Ai.dot(xo);if(p>=0&&l<=p)return e.copy(s);let f=u*l-p*d;if(f<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(n).addScaledVector(Ti,a);yo.subVectors(t,r);let h=Ti.dot(yo),y=Ai.dot(yo);if(y>=0&&h<=y)return e.copy(r);let S=h*d-u*y;if(S<=0&&d>=0&&y<=0)return o=d/(d-y),e.copy(n).addScaledVector(Ai,o);let M=p*y-h*l;if(M<=0&&l-p>=0&&h-y>=0)return sc.subVectors(r,s),o=(l-p)/(l-p+(h-y)),e.copy(s).addScaledVector(sc,o);let g=1/(M+S+f);return a=S*g,o=f*g,e.copy(n).addScaledVector(Ti,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},lr={h:0,s:0,l:0};function bo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=au(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bo(a,r,t+1/3),this.g=bo(a,r,t),this.b=bo(a,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return $t.workingToColorSpace(Se.copy(this),t),Math.round(qt(Se.r*255,0,255))*65536+Math.round(qt(Se.g*255,0,255))*256+Math.round(qt(Se.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Se.copy(this),e);let n=Se.r,s=Se.g,r=Se.b,a=Math.max(n,s,r),o=Math.min(n,s,r),u,d,p=(o+a)/2;if(o===a)u=0,d=0;else{let l=a-o;switch(d=p<=.5?l/(a+o):l/(2-a-o),a){case n:u=(s-r)/l+(s<r?6:0);break;case s:u=(r-n)/l+2;break;case r:u=(n-s)/l+4;break}u/=6}return t.h=u,t.s=d,t.l=p,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=ke){$t.workingToColorSpace(Se.copy(this),t);let e=Se.r,n=Se.g,s=Se.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(lr);let n=so(Ln.h,lr.h,e),s=so(Ln.s,lr.s,e),r=so(Ln.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Se=new Xt;Xt.NAMES=rh;var _u=0,On=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=ei,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=br,this.blendDst=Er,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ei&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==br&&(n.blendSrc=this.blendSrc),this.blendDst!==Er&&(n.blendDst=this.blendDst),this.blendEquation!==Fn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let u=r[o];delete u.metadata,a.push(u)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bn=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new k,cr=new pt,xu=0,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=No,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=as(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=as(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=as(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=as(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==No&&(t.usage=this.usage),t}};var vs=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ms=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},yu=0,qe=new pe,Eo=new Ee,wi=new k,ze=new Qe,hs=new Qe,xe=new k,De=class i extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ol(t)?Ms:vs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(xe.addVectors(ze.min,hs.min),ze.expandByPoint(xe),xe.addVectors(ze.max,hs.max),ze.expandByPoint(xe)):(ze.expandByPoint(hs.min),ze.expandByPoint(hs.max))}ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],u=this.morphTargetsRelative;for(let d=0,p=o.count;d<p;d++)xe.fromBufferAttribute(o,d),u&&(wi.fromBufferAttribute(t,d),xe.add(wi)),s=Math.max(s,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],u=[];for(let O=0;O<n.count;O++)o[O]=new k,u[O]=new k;let d=new k,p=new k,l=new k,f=new pt,h=new pt,y=new pt,S=new k,M=new k;function g(O,A,E){d.fromBufferAttribute(n,O),p.fromBufferAttribute(n,A),l.fromBufferAttribute(n,E),f.fromBufferAttribute(r,O),h.fromBufferAttribute(r,A),y.fromBufferAttribute(r,E),p.sub(d),l.sub(d),h.sub(f),y.sub(f);let N=1/(h.x*y.y-y.x*h.y);isFinite(N)&&(S.copy(p).multiplyScalar(y.y).addScaledVector(l,-h.y).multiplyScalar(N),M.copy(l).multiplyScalar(h.x).addScaledVector(p,-y.x).multiplyScalar(N),o[O].add(S),o[A].add(S),o[E].add(S),u[O].add(M),u[A].add(M),u[E].add(M))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let O=0,A=C.length;O<A;++O){let E=C[O],N=E.start,G=E.count;for(let Y=N,J=N+G;Y<J;Y+=3)g(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let R=new k,b=new k,L=new k,P=new k;function F(O){L.fromBufferAttribute(s,O),P.copy(L);let A=o[O];R.copy(A),R.sub(L.multiplyScalar(L.dot(A))).normalize(),b.crossVectors(P,A);let N=b.dot(u[O])<0?-1:1;a.setXYZW(O,R.x,R.y,R.z,N)}for(let O=0,A=C.length;O<A;++O){let E=C[O],N=E.start,G=E.count;for(let Y=N,J=N+G;Y<J;Y+=3)F(t.getX(Y+0)),F(t.getX(Y+1)),F(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,u=new k,d=new k,p=new k,l=new k;if(t)for(let f=0,h=t.count;f<h;f+=3){let y=t.getX(f+0),S=t.getX(f+1),M=t.getX(f+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,M),p.subVectors(a,r),l.subVectors(s,r),p.cross(l),o.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),o.add(p),u.add(p),d.add(p),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(S,u.x,u.y,u.z),n.setXYZ(M,d.x,d.y,d.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),p.subVectors(a,r),l.subVectors(s,r),p.cross(l),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(o,u){let d=o.array,p=o.itemSize,l=o.normalized,f=new d.constructor(u.length*p),h=0,y=0;for(let S=0,M=u.length;S<M;S++){o.isInterleavedBufferAttribute?h=u[S]*o.data.stride+o.offset:h=u[S]*p;for(let g=0;g<p;g++)f[y++]=d[h++]}return new Re(f,p,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let u=s[o],d=t(u,n);e.setAttribute(o,d)}let r=this.morphAttributes;for(let o in r){let u=[],d=r[o];for(let p=0,l=d.length;p<l;p++){let f=d[p],h=t(f,n);u.push(h)}e.morphAttributes[o]=u}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let d=a[o];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let d=n[u];t.data.attributes[u]=d.toJSON(t.data)}let s={},r=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],p=[];for(let l=0,f=d.length;l<f;l++){let h=d[l];p.push(h.toJSON(t.data))}p.length>0&&(s[u]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let d in s){let p=s[d];this.setAttribute(d,p.clone(e))}let r=t.morphAttributes;for(let d in r){let p=[],l=r[d];for(let f=0,h=l.length;f<h;f++)p.push(l[f].clone(e));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let d=0,p=a.length;d<p;d++){let l=a[d];this.addGroup(l.start,l.count,l.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=new pe,Kn=new Lr,hr=new Ui,ac=new k,ur=new k,dr=new k,fr=new k,To=new k,pr=new k,oc=new k,mr=new k,Te=class extends Ee{constructor(t=new De,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let u=0,d=r.length;u<d;u++){let p=o[u],l=r[u];p!==0&&(To.fromBufferAttribute(l,t),a?pr.addScaledVector(To,p):pr.addScaledVector(To.sub(e),p))}e.add(pr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!(hr.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(hr,ac)===null||Kn.origin.distanceToSquared(ac)>(t.far-t.near)**2))&&(rc.copy(r).invert(),Kn.copy(t.ray).applyMatrix4(rc),!(n.boundingBox!==null&&Kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,u=r.attributes.position,d=r.attributes.uv,p=r.attributes.uv1,l=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,S=f.length;y<S;y++){let M=f[y],g=a[M.materialIndex],C=Math.max(M.start,h.start),R=Math.min(o.count,Math.min(M.start+M.count,h.start+h.count));for(let b=C,L=R;b<L;b+=3){let P=o.getX(b),F=o.getX(b+1),O=o.getX(b+2);s=gr(this,g,t,n,d,p,l,P,F,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{let y=Math.max(0,h.start),S=Math.min(o.count,h.start+h.count);for(let M=y,g=S;M<g;M+=3){let C=o.getX(M),R=o.getX(M+1),b=o.getX(M+2);s=gr(this,a,t,n,d,p,l,C,R,b),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let y=0,S=f.length;y<S;y++){let M=f[y],g=a[M.materialIndex],C=Math.max(M.start,h.start),R=Math.min(u.count,Math.min(M.start+M.count,h.start+h.count));for(let b=C,L=R;b<L;b+=3){let P=b,F=b+1,O=b+2;s=gr(this,g,t,n,d,p,l,P,F,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{let y=Math.max(0,h.start),S=Math.min(u.count,h.start+h.count);for(let M=y,g=S;M<g;M+=3){let C=M,R=M+1,b=M+2;s=gr(this,a,t,n,d,p,l,C,R,b),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}}};function vu(i,t,e,n,s,r,a,o){let u;if(t.side===ve?u=n.intersectTriangle(a,r,s,!0,o):u=n.intersectTriangle(s,r,a,t.side===vn,o),u===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(mr);return d<e.near||d>e.far?null:{distance:d,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,a,o,u,d){i.getVertexPosition(o,ur),i.getVertexPosition(u,dr),i.getVertexPosition(d,fr);let p=vu(i,t,e,n,ur,dr,fr,oc);if(p){let l=new k;Un.getBarycoord(oc,ur,dr,fr,l),s&&(p.uv=Un.getInterpolatedAttribute(s,o,u,d,l,new pt)),r&&(p.uv1=Un.getInterpolatedAttribute(r,o,u,d,l,new pt)),a&&(p.normal=Un.getInterpolatedAttribute(a,o,u,d,l,new k),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let f={a:o,b:u,c:d,normal:new k,materialIndex:0};Un.getNormal(ur,dr,fr,f.normal),p.face=f,p.barycoord=l}return p}var zn=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],d=[],p=[],l=[],f=0,h=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(l,2));function y(S,M,g,C,R,b,L,P,F,O,A){let E=b/F,N=L/O,G=b/2,Y=L/2,J=P/2,$=F+1,Q=O+1,ot=0,K=0,yt=new k;for(let vt=0;vt<Q;vt++){let St=vt*N-Y;for(let Dt=0;Dt<$;Dt++){let Ht=Dt*E-G;yt[S]=Ht*C,yt[M]=St*R,yt[g]=J,d.push(yt.x,yt.y,yt.z),yt[S]=0,yt[M]=0,yt[g]=P>0?1:-1,p.push(yt.x,yt.y,yt.z),l.push(Dt/F),l.push(1-vt/O),ot+=1}}for(let vt=0;vt<O;vt++)for(let St=0;St<F;St++){let Dt=f+St+$*vt,Ht=f+St+$*(vt+1),Kt=f+(St+1)+$*(vt+1),Yt=f+(St+1)+$*vt;u.push(Dt,Ht,Yt),u.push(Ht,Kt,Yt),K+=6}o.addGroup(h,K,A),h+=K,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function li(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ae(i){let t={};for(let e=0;e<i.length;e++){let n=li(i[e]);for(let s in n)t[s]=n[s]}return t}function Mu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ll(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var ah={clone:li,merge:Ae},Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=li(t.uniforms),this.uniformsGroups=Mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ss=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dn=new k,lc=new pt,cc=new pt,ye=class extends Ss{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z)}getViewSize(t,e){return this.getViewBounds(t,lc,cc),e.subVectors(cc,lc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,d=a.fullHeight;r+=a.offsetX*s/u,e-=a.offsetY*n/d,s*=a.width/u,n*=a.height/d}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ri=-90,Ci=1,Dr=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ye(Ri,Ci,t,e);s.layers=this.layers,this.add(s);let r=new ye(Ri,Ci,t,e);r.layers=this.layers,this.add(r);let a=new ye(Ri,Ci,t,e);a.layers=this.layers,this.add(a);let o=new ye(Ri,Ci,t,e);o.layers=this.layers,this.add(o);let u=new ye(Ri,Ci,t,e);u.layers=this.layers,this.add(u);let d=new ye(Ri,Ci,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,u]=e;for(let d of e)this.remove(d);if(t===Ke)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,u,d,p]=this.children,l=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,u),t.setRenderTarget(n,4,s),t.render(e,d),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,p),t.setRenderTarget(l,f,h),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},bs=class extends Le{constructor(t=[],e=ai,n,s,r,a,o,u,d,p){super(t,e,n,s,r,a,o,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ur=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ve,blending:En});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===Wn&&(e.minFilter=He),new Dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nt=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eu={type:"move"},Ni=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){a=!0;for(let S of t.hand.values()){let M=e.getJointPose(S,n),g=this._getHandJoint(d,S);M!==null&&(g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius),g.visible=M!==null}let p=d.joints["index-finger-tip"],l=d.joints["thumb-tip"],f=p.position.distanceTo(l.position),h=.02,y=.005;d.inputState.pinching&&f>h+y?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&f<=h-y&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eu)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Fi=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Oi=class extends Le{constructor(t=null,e=1,n=1,s,r,a,o,u,d=be,p=be,l,f){super(null,a,o,u,d,p,s,r,l,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ao=new k,Tu=new k,Au=new Gt,rn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ao.subVectors(n,e).cross(Tu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ao),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Au.getNormalMatrix(t),s=this.coplanarPoint(Ao).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qn=new Ui,wu=new pt(.5,.5),_r=new k,Bi=class{constructor(t=new rn,e=new rn,n=new rn,s=new rn,r=new rn,a=new rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ke,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],u=r[2],d=r[3],p=r[4],l=r[5],f=r[6],h=r[7],y=r[8],S=r[9],M=r[10],g=r[11],C=r[12],R=r[13],b=r[14],L=r[15];if(s[0].setComponents(d-a,h-p,g-y,L-C).normalize(),s[1].setComponents(d+a,h+p,g+y,L+C).normalize(),s[2].setComponents(d+o,h+l,g+S,L+R).normalize(),s[3].setComponents(d-o,h-l,g-S,L-R).normalize(),n)s[4].setComponents(u,f,M,b).normalize(),s[5].setComponents(d-u,h-f,g-M,L-b).normalize();else if(s[4].setComponents(d-u,h-f,g-M,L-b).normalize(),e===Ke)s[5].setComponents(d+u,h+f,g+M,L+b).normalize();else if(e===gs)s[5].setComponents(u,f,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){Qn.center.set(0,0,0);let e=wu.distanceTo(t.center);return Qn.radius=.7071067811865476+e,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Es=class extends Le{constructor(t,e,n=Xn,s,r,a,o=be,u=be,d,p=Pi,l=1){if(p!==Pi&&p!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:l};super(f,s,r,a,o,u,p,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Di(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ts=class extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var zi=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:u};let d=this;s=Math.floor(s),r=Math.floor(r);let p=[],l=[],f=[],h=[],y=0,S=[],M=n/2,g=0;C(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(p),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(h,2));function C(){let b=new k,L=new k,P=0,F=(e-t)/n;for(let O=0;O<=r;O++){let A=[],E=O/r,N=E*(e-t)+t;for(let G=0;G<=s;G++){let Y=G/s,J=Y*u+o,$=Math.sin(J),Q=Math.cos(J);L.x=N*$,L.y=-E*n+M,L.z=N*Q,l.push(L.x,L.y,L.z),b.set($,F,Q).normalize(),f.push(b.x,b.y,b.z),h.push(Y,1-E),A.push(y++)}S.push(A)}for(let O=0;O<s;O++)for(let A=0;A<r;A++){let E=S[A][O],N=S[A+1][O],G=S[A+1][O+1],Y=S[A][O+1];(t>0||A!==0)&&(p.push(E,N,Y),P+=3),(e>0||A!==r-1)&&(p.push(N,G,Y),P+=3)}d.addGroup(g,P,0),g+=P}function R(b){let L=y,P=new pt,F=new k,O=0,A=b===!0?t:e,E=b===!0?1:-1;for(let G=1;G<=s;G++)l.push(0,M*E,0),f.push(0,E,0),h.push(.5,.5),y++;let N=y;for(let G=0;G<=s;G++){let J=G/s*u+o,$=Math.cos(J),Q=Math.sin(J);F.x=A*Q,F.y=M*E,F.z=A*$,l.push(F.x,F.y,F.z),f.push(0,E,0),P.x=$*.5+.5,P.y=Q*.5*E+.5,h.push(P.x,P.y),y++}for(let G=0;G<s;G++){let Y=L+G,J=N+G;b===!0?p.push(J,J+1,Y):p.push(J+1,J,Y),O+=3}d.addGroup(g,O,b===!0?1:2),g+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tn=class i extends zi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nr=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),d(n),p(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(C){let R=new k,b=new k,L=new k;for(let P=0;P<e.length;P+=3)h(e[P+0],R),h(e[P+1],b),h(e[P+2],L),u(R,b,L,C)}function u(C,R,b,L){let P=L+1,F=[];for(let O=0;O<=P;O++){F[O]=[];let A=C.clone().lerp(b,O/P),E=R.clone().lerp(b,O/P),N=P-O;for(let G=0;G<=N;G++)G===0&&O===P?F[O][G]=A:F[O][G]=A.clone().lerp(E,G/N)}for(let O=0;O<P;O++)for(let A=0;A<2*(P-O)-1;A++){let E=Math.floor(A/2);A%2===0?(f(F[O][E+1]),f(F[O+1][E]),f(F[O][E])):(f(F[O][E+1]),f(F[O+1][E+1]),f(F[O+1][E]))}}function d(C){let R=new k;for(let b=0;b<r.length;b+=3)R.x=r[b+0],R.y=r[b+1],R.z=r[b+2],R.normalize().multiplyScalar(C),r[b+0]=R.x,r[b+1]=R.y,r[b+2]=R.z}function p(){let C=new k;for(let R=0;R<r.length;R+=3){C.x=r[R+0],C.y=r[R+1],C.z=r[R+2];let b=M(C)/2/Math.PI+.5,L=g(C)/Math.PI+.5;a.push(b,1-L)}y(),l()}function l(){for(let C=0;C<a.length;C+=6){let R=a[C+0],b=a[C+2],L=a[C+4],P=Math.max(R,b,L),F=Math.min(R,b,L);P>.9&&F<.1&&(R<.2&&(a[C+0]+=1),b<.2&&(a[C+2]+=1),L<.2&&(a[C+4]+=1))}}function f(C){r.push(C.x,C.y,C.z)}function h(C,R){let b=C*3;R.x=t[b+0],R.y=t[b+1],R.z=t[b+2]}function y(){let C=new k,R=new k,b=new k,L=new k,P=new pt,F=new pt,O=new pt;for(let A=0,E=0;A<r.length;A+=9,E+=6){C.set(r[A+0],r[A+1],r[A+2]),R.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),P.set(a[E+0],a[E+1]),F.set(a[E+2],a[E+3]),O.set(a[E+4],a[E+5]),L.copy(C).add(R).add(b).divideScalar(3);let N=M(L);S(P,E+0,C,N),S(F,E+2,R,N),S(O,E+4,b,N)}}function S(C,R,b,L){L<0&&C.x===1&&(a[R]=C.x-1),b.x===0&&b.z===0&&(a[R]=L/2/Math.PI+.5)}function M(C){return Math.atan2(C.z,-C.x)}function g(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ve=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,u=r-1,d;for(;o<=u;)if(s=Math.floor(o+(u-o)/2),d=n[s]-a,d<0)o=s+1;else if(d>0)u=s-1;else{u=s;break}if(s=u,n[s]===a)return s/(r-1);let p=n[s],f=n[s+1]-p,h=(a-p)/f;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),u=e||(a.isVector2?new pt:new k);return u.copy(o).sub(a).normalize(),u}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,u=new pe;for(let h=0;h<=t;h++){let y=h/t;s[h]=this.getTangentAt(y,new k)}r[0]=new k,a[0]=new k;let d=Number.MAX_VALUE,p=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);p<=d&&(d=p,n.set(1,0,0)),l<=d&&(d=l,n.set(0,1,0)),f<=d&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(qt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(u.makeRotationAxis(o,y))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(qt(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let y=1;y<=t;y++)r[y].applyMatrix4(u.makeRotationAxis(s[y],h*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ki=class extends Ve{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,u=this.aX+this.xRadius*Math.cos(o),d=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=u-this.aX,h=d-this.aY;u=f*p-h*l+this.aX,d=f*l+h*p+this.aY}return n.set(u,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fr=class extends ki{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function cl(){let i=0,t=0,e=0,n=0;function s(r,a,o,u){i=r,t=o,e=-3*r+3*a-2*o-u,n=2*r-2*a+o+u}return{initCatmullRom:function(r,a,o,u,d){s(a,o,d*(o-r),d*(u-a))},initNonuniformCatmullRom:function(r,a,o,u,d,p,l){let f=(a-r)/d-(o-r)/(d+p)+(o-a)/p,h=(o-a)/p-(u-a)/(p+l)+(u-o)/l;f*=p,h*=p,s(a,o,f,h)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var xr=new k,wo=new cl,Ro=new cl,Co=new cl,Or=class extends Ve{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:u===0&&o===r-1&&(o=r-2,u=1);let d,p;this.closed||o>0?d=s[(o-1)%r]:(xr.subVectors(s[0],s[1]).add(s[0]),d=xr);let l=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?p=s[(o+2)%r]:(xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=xr),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,y=Math.pow(d.distanceToSquared(l),h),S=Math.pow(l.distanceToSquared(f),h),M=Math.pow(f.distanceToSquared(p),h);S<1e-4&&(S=1),y<1e-4&&(y=S),M<1e-4&&(M=S),wo.initNonuniformCatmullRom(d.x,l.x,f.x,p.x,y,S,M),Ro.initNonuniformCatmullRom(d.y,l.y,f.y,p.y,y,S,M),Co.initNonuniformCatmullRom(d.z,l.z,f.z,p.z,y,S,M)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(d.x,l.x,f.x,p.x,this.tension),Ro.initCatmullRom(d.y,l.y,f.y,p.y,this.tension),Co.initCatmullRom(d.z,l.z,f.z,p.z,this.tension));return n.set(wo.calc(u),Ro.calc(u),Co.calc(u)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,u=i*o;return(2*e-2*n+r+a)*u+(-3*e+3*n-2*r-a)*o+r*i+e}function Ru(i,t){let e=1-i;return e*e*t}function Cu(i,t){return 2*(1-i)*i*t}function Iu(i,t){return i*i*t}function ds(i,t,e,n){return Ru(i,t)+Cu(i,e)+Iu(i,n)}function Pu(i,t){let e=1-i;return e*e*e*t}function Lu(i,t){let e=1-i;return 3*e*e*i*t}function Du(i,t){return 3*(1-i)*i*i*t}function Uu(i,t){return i*i*i*t}function fs(i,t,e,n,s){return Pu(i,t)+Lu(i,e)+Du(i,n)+Uu(i,s)}var As=class extends Ve{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fs(t,s.x,r.x,a.x,o.x),fs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends Ve{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fs(t,s.x,r.x,a.x,o.x),fs(t,s.y,r.y,a.y,o.y),fs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ws=class extends Ve{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Ve{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Ve{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ds(t,s.x,r.x,a.x),ds(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Ve{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ds(t,s.x,r.x,a.x),ds(t,s.y,r.y,a.y),ds(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cs=class extends Ve{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,u=s[a===0?a:a-1],d=s[a],p=s[a>s.length-2?s.length-1:a+1],l=s[a>s.length-3?s.length-1:a+2];return n.set(hc(o,u.x,d.x,p.x,l.x),hc(o,u.y,d.y,p.y,l.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Fo=Object.freeze({__proto__:null,ArcCurve:Fr,CatmullRomCurve3:Or,CubicBezierCurve:As,CubicBezierCurve3:Br,EllipseCurve:ki,LineCurve:ws,LineCurve3:zr,QuadraticBezierCurve:Rs,QuadraticBezierCurve3:kr,SplineCurve:Cs}),Hr=class extends Ve{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],u=o.getLength(),d=u===0?0:1-a/u;return o.getPointAt(d,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,u=a.getPoints(o);for(let d=0;d<u.length;d++){let p=u[d];n&&n.equals(p)||(e.push(p),n=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fo[s.type]().fromJSON(s))}return this}},Is=class extends Hr{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ws(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Rs(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new As(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Cs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+o,e+u,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,u){let d=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+d,e+p,n,s,r,a,o,u),this}absellipse(t,e,n,s,r,a,o,u){let d=new ki(t,e,n,s,r,a,o,u);if(this.curves.length>0){let l=d.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(d);let p=d.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bn=class extends Is{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Is().fromJSON(s))}return this}};function Nu(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=oh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,u,d;if(n&&(r=ku(i,t,r,e)),i.length>80*e){o=1/0,u=1/0;let p=-1/0,l=-1/0;for(let f=e;f<s;f+=e){let h=i[f],y=i[f+1];h<o&&(o=h),y<u&&(u=y),h>p&&(p=h),y>l&&(l=y)}d=Math.max(p-o,l-u),d=d!==0?32767/d:0}return Ps(r,a,e,o,u,d,0),a}function oh(i,t,e,n,s){let r;if(s===Ku(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=uc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=uc(a/n|0,i[a],i[a+1],r);return r&&Hi(r,r.next)&&(Ds(r),r=r.next),r}function si(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hi(e,e.next)||ue(e.prev,e,e.next)===0)){if(Ds(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ps(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Xu(i,n,s,r);let o=i;for(;i.prev!==i.next;){let u=i.prev,d=i.next;if(r?Ou(i,n,s,r):Fu(i)){t.push(u.i,i.i,d.i),Ds(i),i=d.next,o=d.next;continue}if(i=d,i===o){a?a===1?(i=Bu(si(i),t),Ps(i,t,e,n,s,r,2)):a===2&&zu(i,t,e,n,s,r):Ps(si(i),t,e,n,s,r,1);break}}}function Fu(i){let t=i.prev,e=i,n=i.next;if(ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,u=e.y,d=n.y,p=Math.min(s,r,a),l=Math.min(o,u,d),f=Math.max(s,r,a),h=Math.max(o,u,d),y=n.next;for(;y!==t;){if(y.x>=p&&y.x<=f&&y.y>=l&&y.y<=h&&us(s,o,r,u,a,d,y.x,y.y)&&ue(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Ou(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ue(s,r,a)>=0)return!1;let o=s.x,u=r.x,d=a.x,p=s.y,l=r.y,f=a.y,h=Math.min(o,u,d),y=Math.min(p,l,f),S=Math.max(o,u,d),M=Math.max(p,l,f),g=Oo(h,y,t,e,n),C=Oo(S,M,t,e,n),R=i.prevZ,b=i.nextZ;for(;R&&R.z>=g&&b&&b.z<=C;){if(R.x>=h&&R.x<=S&&R.y>=y&&R.y<=M&&R!==s&&R!==a&&us(o,p,u,l,d,f,R.x,R.y)&&ue(R.prev,R,R.next)>=0||(R=R.prevZ,b.x>=h&&b.x<=S&&b.y>=y&&b.y<=M&&b!==s&&b!==a&&us(o,p,u,l,d,f,b.x,b.y)&&ue(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;R&&R.z>=g;){if(R.x>=h&&R.x<=S&&R.y>=y&&R.y<=M&&R!==s&&R!==a&&us(o,p,u,l,d,f,R.x,R.y)&&ue(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;b&&b.z<=C;){if(b.x>=h&&b.x<=S&&b.y>=y&&b.y<=M&&b!==s&&b!==a&&us(o,p,u,l,d,f,b.x,b.y)&&ue(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Bu(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Hi(n,s)&&ch(n,e,e.next,s)&&Ls(n,s)&&Ls(s,n)&&(t.push(n.i,e.i,s.i),Ds(e),Ds(e.next),e=i=s),e=e.next}while(e!==i);return si(e)}function zu(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zu(a,o)){let u=hh(a,o);a=si(a,a.next),u=si(u,u.next),Ps(a,t,e,n,s,r,0),Ps(u,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ku(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,u=r<a-1?t[r+1]*n:i.length,d=oh(i,o,u,n,!1);d===d.next&&(d.steiner=!0),s.push(Yu(d))}s.sort(Hu);for(let r=0;r<s.length;r++)e=Vu(s[r],e);return e}function Hu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vu(i,t){let e=Gu(i,t);if(!e)return t;let n=hh(e,i);return si(n,n.next),si(e,e.next)}function Gu(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Hi(i,e))return e;do{if(Hi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let l=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=n&&l>r&&(r=l,a=e.x<e.next.x?e:e.next,l===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,u=a.x,d=a.y,p=1/0;e=a;do{if(n>=e.x&&e.x>=u&&n!==e.x&&lh(s<d?n:r,s,u,d,s<d?r:n,s,e.x,e.y)){let l=Math.abs(s-e.y)/(n-e.x);Ls(e,i)&&(l<p||l===p&&(e.x>a.x||e.x===a.x&&Wu(a,e)))&&(a=e,p=l)}e=e.next}while(e!==o);return a}function Wu(i,t){return ue(i.prev,i,t.prev)<0&&ue(t.next,i,i.next)<0}function Xu(i,t,e,n){let s=i;do s.z===0&&(s.z=Oo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qu(s)}function qu(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let d=0;d<e&&(o++,a=a.nextZ,!!a);d++);let u=e;for(;o>0||u>0&&a;)o!==0&&(u===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Oo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function us(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&lh(i,t,e,n,s,r,a,o)}function Zu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ju(i,t)&&(Ls(i,t)&&Ls(t,i)&&$u(i,t)&&(ue(i.prev,i,t.prev)||ue(i,t.prev,t))||Hi(i,t)&&ue(i.prev,i,i.next)>0&&ue(t.prev,t,t.next)>0)}function ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hi(i,t){return i.x===t.x&&i.y===t.y}function ch(i,t,e,n){let s=vr(ue(i,t,e)),r=vr(ue(i,t,n)),a=vr(ue(e,n,i)),o=vr(ue(e,n,t));return!!(s!==r&&a!==o||s===0&&yr(i,e,t)||r===0&&yr(i,n,t)||a===0&&yr(e,i,n)||o===0&&yr(e,t,n))}function yr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vr(i){return i>0?1:i<0?-1:0}function Ju(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ch(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ls(i,t){return ue(i.prev,i,i.next)<0?ue(i,t,i.next)>=0&&ue(i,i.prev,t)>=0:ue(i,t,i.prev)<0||ue(i,i.next,t)<0}function $u(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hh(i,t){let e=Bo(i.i,i.x,i.y),n=Bo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function uc(i,t,e,n){let s=Bo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ku(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zo=class{static triangulate(t,e,n=2){return Nu(t,e,n)}},ti=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];dc(t),fc(n,t);let a=t.length;e.forEach(dc);for(let u=0;u<e.length;u++)s.push(a),a+=e[u].length,fc(n,e[u]);let o=zo.triangulate(n,s);for(let u=0;u<o.length;u+=3)r.push(o.slice(u,u+3));return r}};function dc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var kn=class i extends De{constructor(t=new bn([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,u=t.length;o<u;o++){let d=t[o];a(d)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let u=[],d=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,l=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:h-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,M=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:Qu,R,b=!1,L,P,F,O;g&&(R=g.getSpacedPoints(p),b=!0,f=!1,L=g.computeFrenetFrames(p,!1),P=new k,F=new k,O=new k),f||(M=0,h=0,y=0,S=0);let A=o.extractPoints(d),E=A.shape,N=A.holes;if(!ti.isClockWise(E)){E=E.reverse();for(let lt=0,j=N.length;lt<j;lt++){let it=N[lt];ti.isClockWise(it)&&(N[lt]=it.reverse())}}function Y(lt){let it=10000000000000001e-36,nt=lt[0];for(let xt=1;xt<=lt.length;xt++){let dt=xt%lt.length,c=lt[dt],_=c.x-nt.x,v=c.y-nt.y,x=_*_+v*v,m=Math.max(Math.abs(c.x),Math.abs(c.y),Math.abs(nt.x),Math.abs(nt.y)),I=it*m*m;if(x<=I){lt.splice(dt,1),xt--;continue}nt=c}}Y(E),N.forEach(Y);let J=N.length,$=E;for(let lt=0;lt<J;lt++){let j=N[lt];E=E.concat(j)}function Q(lt,j,it){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(j,it)}let ot=E.length;function K(lt,j,it){let nt,xt,dt,c=lt.x-j.x,_=lt.y-j.y,v=it.x-lt.x,x=it.y-lt.y,m=c*c+_*_,I=c*x-_*v;if(Math.abs(I)>Number.EPSILON){let w=Math.sqrt(m),B=Math.sqrt(v*v+x*x),U=j.x-_/w,tt=j.y+c/w,W=it.x-x/B,rt=it.y+v/B,ht=((W-U)*x-(rt-tt)*v)/(c*x-_*v);nt=U+c*ht-lt.x,xt=tt+_*ht-lt.y;let Z=nt*nt+xt*xt;if(Z<=2)return new pt(nt,xt);dt=Math.sqrt(Z/2)}else{let w=!1;c>Number.EPSILON?v>Number.EPSILON&&(w=!0):c<-Number.EPSILON?v<-Number.EPSILON&&(w=!0):Math.sign(_)===Math.sign(x)&&(w=!0),w?(nt=-_,xt=c,dt=Math.sqrt(m)):(nt=c,xt=_,dt=Math.sqrt(m/2))}return new pt(nt/dt,xt/dt)}let yt=[];for(let lt=0,j=$.length,it=j-1,nt=lt+1;lt<j;lt++,it++,nt++)it===j&&(it=0),nt===j&&(nt=0),yt[lt]=K($[lt],$[it],$[nt]);let vt=[],St,Dt=yt.concat();for(let lt=0,j=J;lt<j;lt++){let it=N[lt];St=[];for(let nt=0,xt=it.length,dt=xt-1,c=nt+1;nt<xt;nt++,dt++,c++)dt===xt&&(dt=0),c===xt&&(c=0),St[nt]=K(it[nt],it[dt],it[c]);vt.push(St),Dt=Dt.concat(St)}let Ht;if(M===0)Ht=ti.triangulateShape($,N);else{let lt=[],j=[];for(let it=0;it<M;it++){let nt=it/M,xt=h*Math.cos(nt*Math.PI/2),dt=y*Math.sin(nt*Math.PI/2)+S;for(let c=0,_=$.length;c<_;c++){let v=Q($[c],yt[c],dt);Lt(v.x,v.y,-xt),nt===0&&lt.push(v)}for(let c=0,_=J;c<_;c++){let v=N[c];St=vt[c];let x=[];for(let m=0,I=v.length;m<I;m++){let w=Q(v[m],St[m],dt);Lt(w.x,w.y,-xt),nt===0&&x.push(w)}nt===0&&j.push(x)}}Ht=ti.triangulateShape(lt,j)}let Kt=Ht.length,Yt=y+S;for(let lt=0;lt<ot;lt++){let j=f?Q(E[lt],Dt[lt],Yt):E[lt];b?(F.copy(L.normals[0]).multiplyScalar(j.x),P.copy(L.binormals[0]).multiplyScalar(j.y),O.copy(R[0]).add(F).add(P),Lt(O.x,O.y,O.z)):Lt(j.x,j.y,0)}for(let lt=1;lt<=p;lt++)for(let j=0;j<ot;j++){let it=f?Q(E[j],Dt[j],Yt):E[j];b?(F.copy(L.normals[lt]).multiplyScalar(it.x),P.copy(L.binormals[lt]).multiplyScalar(it.y),O.copy(R[lt]).add(F).add(P),Lt(O.x,O.y,O.z)):Lt(it.x,it.y,l/p*lt)}for(let lt=M-1;lt>=0;lt--){let j=lt/M,it=h*Math.cos(j*Math.PI/2),nt=y*Math.sin(j*Math.PI/2)+S;for(let xt=0,dt=$.length;xt<dt;xt++){let c=Q($[xt],yt[xt],nt);Lt(c.x,c.y,l+it)}for(let xt=0,dt=N.length;xt<dt;xt++){let c=N[xt];St=vt[xt];for(let _=0,v=c.length;_<v;_++){let x=Q(c[_],St[_],nt);b?Lt(x.x,x.y+R[p-1].y,R[p-1].x+it):Lt(x.x,x.y,l+it)}}}et(),ct();function et(){let lt=s.length/3;if(f){let j=0,it=ot*j;for(let nt=0;nt<Kt;nt++){let xt=Ht[nt];Tt(xt[2]+it,xt[1]+it,xt[0]+it)}j=p+M*2,it=ot*j;for(let nt=0;nt<Kt;nt++){let xt=Ht[nt];Tt(xt[0]+it,xt[1]+it,xt[2]+it)}}else{for(let j=0;j<Kt;j++){let it=Ht[j];Tt(it[2],it[1],it[0])}for(let j=0;j<Kt;j++){let it=Ht[j];Tt(it[0]+ot*p,it[1]+ot*p,it[2]+ot*p)}}n.addGroup(lt,s.length/3-lt,0)}function ct(){let lt=s.length/3,j=0;wt($,j),j+=$.length;for(let it=0,nt=N.length;it<nt;it++){let xt=N[it];wt(xt,j),j+=xt.length}n.addGroup(lt,s.length/3-lt,1)}function wt(lt,j){let it=lt.length;for(;--it>=0;){let nt=it,xt=it-1;xt<0&&(xt=lt.length-1);for(let dt=0,c=p+M*2;dt<c;dt++){let _=ot*dt,v=ot*(dt+1),x=j+nt+_,m=j+xt+_,I=j+xt+v,w=j+nt+v;Bt(x,m,I,w)}}}function Lt(lt,j,it){u.push(lt),u.push(j),u.push(it)}function Tt(lt,j,it){te(lt),te(j),te(it);let nt=s.length/3,xt=C.generateTopUV(n,s,nt-3,nt-2,nt-1);D(xt[0]),D(xt[1]),D(xt[2])}function Bt(lt,j,it,nt){te(lt),te(j),te(nt),te(j),te(it),te(nt);let xt=s.length/3,dt=C.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);D(dt[0]),D(dt[1]),D(dt[3]),D(dt[1]),D(dt[2]),D(dt[3])}function te(lt){s.push(u[lt*3+0]),s.push(u[lt*3+1]),s.push(u[lt*3+2])}function D(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ju(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fo[s.type]().fromJSON(s)),new i(n,t.options)}},Qu={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],u=t[n*3+1],d=t[s*3],p=t[s*3+1];return[new pt(r,a),new pt(o,u),new pt(d,p)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],u=t[e*3+2],d=t[n*3],p=t[n*3+1],l=t[n*3+2],f=t[s*3],h=t[s*3+1],y=t[s*3+2],S=t[r*3],M=t[r*3+1],g=t[r*3+2];return Math.abs(o-p)<Math.abs(a-d)?[new pt(a,1-u),new pt(d,1-l),new pt(f,1-y),new pt(S,1-g)]:[new pt(o,1-u),new pt(p,1-l),new pt(h,1-y),new pt(M,1-g)]}};function ju(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Us=class i extends Nr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ns=class i extends De{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qt(s,0,Math.PI*2);let r=[],a=[],o=[],u=[],d=[],p=1/e,l=new k,f=new pt,h=new k,y=new k,S=new k,M=0,g=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:M=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,h.x=g*1,h.y=-M,h.z=g*0,S.copy(h),h.normalize(),u.push(h.x,h.y,h.z);break;case t.length-1:u.push(S.x,S.y,S.z);break;default:M=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,h.x=g*1,h.y=-M,h.z=g*0,y.copy(h),h.x+=S.x,h.y+=S.y,h.z+=S.z,h.normalize(),u.push(h.x,h.y,h.z),S.copy(y)}for(let C=0;C<=e;C++){let R=n+C*p*s,b=Math.sin(R),L=Math.cos(R);for(let P=0;P<=t.length-1;P++){l.x=t[P].x*b,l.y=t[P].y,l.z=t[P].x*L,a.push(l.x,l.y,l.z),f.x=C/e,f.y=P/(t.length-1),o.push(f.x,f.y);let F=u[3*P+0]*b,O=u[3*P+1],A=u[3*P+0]*L;d.push(F,O,A)}}for(let C=0;C<e;C++)for(let R=0;R<t.length-1;R++){let b=R+C*t.length,L=b,P=b+t.length,F=b+t.length+1,O=b+1;r.push(L,P,O),r.push(F,O,P)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Fs=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),u=Math.floor(s),d=o+1,p=u+1,l=t/o,f=e/u,h=[],y=[],S=[],M=[];for(let g=0;g<p;g++){let C=g*f-a;for(let R=0;R<d;R++){let b=R*l-r;y.push(b,-C,0),S.push(0,0,1),M.push(R/o),M.push(1-g/u)}}for(let g=0;g<u;g++)for(let C=0;C<o;C++){let R=C+d*g,b=C+d*(g+1),L=C+1+d*(g+1),P=C+1+d*g;h.push(R,b,P),h.push(b,L,P)}this.setIndex(h),this.setAttribute("position",new re(y,3)),this.setAttribute("normal",new re(S,3)),this.setAttribute("uv",new re(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vi=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),d=0,p=[],l=new k,f=new k,h=[],y=[],S=[],M=[];for(let g=0;g<=n;g++){let C=[],R=g/n,b=0;g===0&&a===0?b=.5/e:g===n&&u===Math.PI&&(b=-.5/e);for(let L=0;L<=e;L++){let P=L/e;l.x=-t*Math.cos(s+P*r)*Math.sin(a+R*o),l.y=t*Math.cos(a+R*o),l.z=t*Math.sin(s+P*r)*Math.sin(a+R*o),y.push(l.x,l.y,l.z),f.copy(l).normalize(),S.push(f.x,f.y,f.z),M.push(P+b,1-R),C.push(d++)}p.push(C)}for(let g=0;g<n;g++)for(let C=0;C<e;C++){let R=p[g][C+1],b=p[g][C],L=p[g+1][C],P=p[g+1][C+1];(g!==0||a>0)&&h.push(R,b,P),(g!==n-1||u<Math.PI)&&h.push(b,L,P)}this.setIndex(h),this.setAttribute("position",new re(y,3)),this.setAttribute("normal",new re(S,3)),this.setAttribute("uv",new re(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hn=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],u=[],d=[],p=new k,l=new k,f=new k;for(let h=0;h<=n;h++)for(let y=0;y<=s;y++){let S=y/s*r,M=h/n*Math.PI*2;l.x=(t+e*Math.cos(M))*Math.cos(S),l.y=(t+e*Math.cos(M))*Math.sin(S),l.z=e*Math.sin(M),o.push(l.x,l.y,l.z),p.x=t*Math.cos(S),p.y=t*Math.sin(S),f.subVectors(l,p).normalize(),u.push(f.x,f.y,f.z),d.push(y/s),d.push(h/n)}for(let h=1;h<=n;h++)for(let y=1;y<=s;y++){let S=(s+1)*h+y-1,M=(s+1)*(h-1)+y-1,g=(s+1)*(h-1)+y,C=(s+1)*h+y;a.push(S,M,C),a.push(M,g,C)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Os=class extends On{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Vr=class extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gr=class extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wr=class extends ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Po,endingEnd:Po}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],u=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lo:r=t,o=2*e-n;break;case Do:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Lo:a=t,u=2*n-e;break;case Do:a=1,u=n+s[1]-s[0];break;default:a=t-1,u=e}let d=(n-e)*.5,p=this.valueSize;this._weightPrev=d/(e-o),this._weightNext=d/(u-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=t*o,d=u-o,p=this._offsetPrev,l=this._offsetNext,f=this._weightPrev,h=this._weightNext,y=(n-e)/(s-e),S=y*y,M=S*y,g=-f*M+2*f*S-f*y,C=(1+f)*M+(-1.5-2*f)*S+(-.5+f)*y+1,R=(-1-h)*M+(1.5+h)*S+.5*y,b=h*M-h*S;for(let L=0;L!==o;++L)r[L]=g*a[p+L]+C*a[d+L]+R*a[u+L]+b*a[l+L];return r}},Xr=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=t*o,d=u-o,p=(n-e)/(s-e),l=1-p;for(let f=0;f!==o;++f)r[f]=a[d+f]*l+a[u+f]*p;return r}},qr=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ge=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ps:e=this.InterpolantFactoryMethodDiscrete;break;case wr:e=this.InterpolantFactoryMethodLinear;break;case Sr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return Sr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),t=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),t=!1;break}a=u}if(s!==void 0&&td(s))for(let o=0,u=s.length;o!==u;++o){let d=s[o];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sr,r=t.length-1,a=1;for(let o=1;o<r;++o){let u=!1,d=t[o],p=t[o+1];if(d!==p&&(o!==1||d!==t[0]))if(s)u=!0;else{let l=o*n,f=l-n,h=l+n;for(let y=0;y!==n;++y){let S=e[l+y];if(S!==e[f+y]||S!==e[h+y]){u=!0;break}}}if(u){if(o!==a){t[a]=t[o];let l=o*n,f=a*n;for(let h=0;h!==n;++h)e[f+h]=e[l+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,u=a*n,d=0;d!==n;++d)e[u+d]=e[o+d];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ge.prototype.ValueTypeName="";Ge.prototype.TimeBufferType=Float32Array;Ge.prototype.ValueBufferType=Float32Array;Ge.prototype.DefaultInterpolation=wr;var Vn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=ps;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};Yr.prototype.ValueTypeName="color";var Zr=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};Zr.prototype.ValueTypeName="number";var Jr=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-e)/(s-e),d=t*o;for(let p=d+o;d!==p;d+=4)Sn.slerpFlat(r,0,a,d-o,a,d,u);return r}},Bs=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jr(this.times,this.values,this.getValueSize(),t)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=ps;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};$r.prototype.ValueTypeName="vector";var Kr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,u,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,l){return d.push(p,l),this},this.removeHandler=function(p){let l=d.indexOf(p);return l!==-1&&d.splice(l,2),this},this.getHandler=function(p){for(let l=0,f=d.length;l<f;l+=2){let h=d[l],y=d[l+1];if(h.global&&(h.lastIndex=0),h.test(p))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},uh=new Kr,Qr=class{constructor(t){this.manager=t!==void 0?t:uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Gi=class extends zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Io=new pe,pc=new k,mc=new k,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(pc),mc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mc),e.updateMatrixWorld(),Io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ks=class extends Ss{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,u=s-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ho=class extends ko{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Ho}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jr=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var hl="\\[\\]\\.:\\/",ed=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",nd="[^"+hl.replace("\\.","")+"]",id=/((?:WC+[\/:])*)/.source.replace("WC",ul),sd=/(WCOD+)?/.source.replace("WCOD",nd),rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),od=new RegExp("^"+id+sd+rd+ad+"$"),ld=["material","materials","bones","map"],Vo=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ed,"")}static parseTrackName(t){let e=od.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let u=n(o.children);if(u)return u}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===d){d=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let a=t[s];if(a===void 0){let d=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Vo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q0=new Float32Array(1);function dl(i,t,e,n){let s=cd(n);switch(e){case tl:return i*t;case nl:return i*t/s.components*s.byteLength;case fa:return i*t/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case pa:return i*t*2/s.components*s.byteLength;case el:return i*t*3/s.components*s.byteLength;case Ce:return i*t*4/s.components*s.byteLength;case ma:return i*t*4/s.components*s.byteLength;case Gs:case Ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xs:case qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:case ya:return Math.max(i,16)*Math.max(t,8)/4;case ga:case xa:return Math.max(i,8)*Math.max(t,8)/2;case va:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oa:case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ka:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Va:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cd(i){switch(i){case en:case $o:return{byteLength:1,components:1};case Xi:case Ko:case qi:return{byteLength:2,components:1};case ua:case da:return{byteLength:2,components:4};case Xn:case ha:case hn:return{byteLength:4,components:1};case Qo:case jo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Nh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ud(i){let t=new WeakMap;function e(o,u){let d=o.array,p=o.usage,l=d.byteLength,f=i.createBuffer();i.bindBuffer(u,f),i.bufferData(u,d,p),o.onUploadCallback();let h;if(d instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)h=i.HALF_FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)h=i.SHORT;else if(d instanceof Uint32Array)h=i.UNSIGNED_INT;else if(d instanceof Int32Array)h=i.INT;else if(d instanceof Int8Array)h=i.BYTE;else if(d instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:h,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:l}}function n(o,u,d){let p=u.array,l=u.updateRanges;if(i.bindBuffer(d,o),l.length===0)i.bufferSubData(d,0,p);else{l.sort((h,y)=>h.start-y.start);let f=0;for(let h=1;h<l.length;h++){let y=l[f],S=l[h];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++f,l[f]=S)}l.length=f+1;for(let h=0,y=l.length;h<y;h++){let S=l[h];i.bufferSubData(d,S.start*p.BYTES_PER_ELEMENT,p,S.start,S.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=t.get(o);u&&(i.deleteBuffer(u.buffer),t.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=t.get(o);if(d===void 0)t.set(o,e(o,u));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,u),d.version=o.version}}return{get:s,remove:r,update:a}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vd=`#ifdef USE_BATCHING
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
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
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
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hf=`PhysicalMaterial material;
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
#endif`,uf=`struct PhysicalMaterial {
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
}`,df=`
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Af=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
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
}`,Qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,yp=`#if DEPTH_PACKING == 3200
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
}`,vp=`#define DISTANCE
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
}`,Mp=`#define DISTANCE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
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
}`,Ip=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Up=`#define PHONG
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
}`,Np=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define TOON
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
}`,zp=`#define TOON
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
}`,kp=`uniform float size;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:dd,alphahash_pars_fragment:fd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:_d,aomap_fragment:xd,aomap_pars_fragment:yd,batching_pars_vertex:vd,batching_vertex:Md,begin_vertex:Sd,beginnormal_vertex:bd,bsdfs:Ed,iridescence_fragment:Td,bumpmap_pars_fragment:Ad,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Id,color_fragment:Pd,color_pars_fragment:Ld,color_pars_vertex:Dd,color_vertex:Ud,common:Nd,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Bd,displacementmap_vertex:zd,emissivemap_fragment:kd,emissivemap_pars_fragment:Hd,colorspace_fragment:Vd,colorspace_pars_fragment:Gd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:qd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:rf,envmap_vertex:Zd,fog_vertex:Jd,fog_pars_vertex:$d,fog_fragment:Kd,fog_pars_fragment:Qd,gradientmap_pars_fragment:jd,lightmap_pars_fragment:tf,lights_lambert_fragment:ef,lights_lambert_pars_fragment:nf,lights_pars_begin:sf,lights_toon_fragment:af,lights_toon_pars_fragment:of,lights_phong_fragment:lf,lights_phong_pars_fragment:cf,lights_physical_fragment:hf,lights_physical_pars_fragment:uf,lights_fragment_begin:df,lights_fragment_maps:ff,lights_fragment_end:pf,logdepthbuf_fragment:mf,logdepthbuf_pars_fragment:gf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:xf,map_fragment:yf,map_pars_fragment:vf,map_particle_fragment:Mf,map_particle_pars_fragment:Sf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:Ef,morphinstance_vertex:Tf,morphcolor_vertex:Af,morphnormal_vertex:wf,morphtarget_pars_vertex:Rf,morphtarget_vertex:Cf,normal_fragment_begin:If,normal_fragment_maps:Pf,normal_pars_fragment:Lf,normal_pars_vertex:Df,normal_vertex:Uf,normalmap_pars_fragment:Nf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:Bf,iridescence_pars_fragment:zf,opaque_fragment:kf,packing:Hf,premultiplied_alpha_fragment:Vf,project_vertex:Gf,dithering_fragment:Wf,dithering_pars_fragment:Xf,roughnessmap_fragment:qf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:Jf,shadowmap_vertex:$f,shadowmask_pars_fragment:Kf,skinbase_vertex:Qf,skinning_pars_vertex:jf,skinning_vertex:tp,skinnormal_vertex:ep,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:ap,transmission_pars_fragment:op,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:hp,worldpos_vertex:up,background_vert:dp,background_frag:fp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:_p,depth_vert:xp,depth_frag:yp,distanceRGBA_vert:vp,distanceRGBA_frag:Mp,equirect_vert:Sp,equirect_frag:bp,linedashed_vert:Ep,linedashed_frag:Tp,meshbasic_vert:Ap,meshbasic_frag:wp,meshlambert_vert:Rp,meshlambert_frag:Cp,meshmatcap_vert:Ip,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Dp,meshphong_vert:Up,meshphong_frag:Np,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:Bp,meshtoon_frag:zp,points_vert:kp,points_frag:Hp,shadow_vert:Vp,shadow_frag:Gp,sprite_vert:Wp,sprite_frag:Xp},Et={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},un={basic:{uniforms:Ae([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ae([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ae([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ae([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ae([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ae([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ae([Et.points,Et.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ae([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ae([Et.common,Et.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ae([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ae([Et.sprite,Et.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ae([Et.common,Et.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ae([Et.lights,Et.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};un.physical={uniforms:Ae([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Wa={r:0,b:0,g:0},ci=new on,qp=new pe;function Yp(i,t,e,n,s,r,a){let o=new Xt(0),u=r===!0?0:1,d,p,l=null,f=0,h=null;function y(R){let b=R.isScene===!0?R.background:null;return b&&b.isTexture&&(b=(R.backgroundBlurriness>0?e:t).get(b)),b}function S(R){let b=!1,L=y(R);L===null?g(o,u):L&&L.isColor&&(g(L,1),b=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,b){let L=y(b);L&&(L.isCubeTexture||L.mapping===Hs)?(p===void 0&&(p=new Te(new zn(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:li(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(P,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),ci.copy(b.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),p.material.uniforms.envMap.value=L,p.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(ci)),p.material.toneMapped=$t.getTransfer(L.colorSpace)!==ne,(l!==L||f!==L.version||h!==i.toneMapping)&&(p.material.needsUpdate=!0,l=L,f=L.version,h=i.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null)):L&&L.isTexture&&(d===void 0&&(d=new Te(new Fs(2,2),new je({name:"BackgroundMaterial",uniforms:li(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=L,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=$t.getTransfer(L.colorSpace)!==ne,L.matrixAutoUpdate===!0&&L.updateMatrix(),d.material.uniforms.uvTransform.value.copy(L.matrix),(l!==L||f!==L.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,l=L,f=L.version,h=i.toneMapping),d.layers.enableAll(),R.unshift(d,d.geometry,d.material,0,0,null))}function g(R,b){R.getRGB(Wa,ll(i)),n.buffers.color.setClear(Wa.r,Wa.g,Wa.b,b,a)}function C(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return o},setClearColor:function(R,b=1){o.set(R),u=b,g(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(R){u=R,g(o,u)},render:S,addToRenderList:M,dispose:C}}function Zp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(E,N,G,Y,J){let $=!1,Q=l(Y,G,N);r!==Q&&(r=Q,d(r.object)),$=h(E,Y,G,J),$&&y(E,Y,G,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(E,N,G,Y),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function u(){return i.createVertexArray()}function d(E){return i.bindVertexArray(E)}function p(E){return i.deleteVertexArray(E)}function l(E,N,G){let Y=G.wireframe===!0,J=n[E.id];J===void 0&&(J={},n[E.id]=J);let $=J[N.id];$===void 0&&($={},J[N.id]=$);let Q=$[Y];return Q===void 0&&(Q=f(u()),$[Y]=Q),Q}function f(E){let N=[],G=[],Y=[];for(let J=0;J<e;J++)N[J]=0,G[J]=0,Y[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:Y,object:E,attributes:{},index:null}}function h(E,N,G,Y){let J=r.attributes,$=N.attributes,Q=0,ot=G.getAttributes();for(let K in ot)if(ot[K].location>=0){let vt=J[K],St=$[K];if(St===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(St=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(St=E.instanceColor)),vt===void 0||vt.attribute!==St||St&&vt.data!==St.data)return!0;Q++}return r.attributesNum!==Q||r.index!==Y}function y(E,N,G,Y){let J={},$=N.attributes,Q=0,ot=G.getAttributes();for(let K in ot)if(ot[K].location>=0){let vt=$[K];vt===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(vt=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(vt=E.instanceColor));let St={};St.attribute=vt,vt&&vt.data&&(St.data=vt.data),J[K]=St,Q++}r.attributes=J,r.attributesNum=Q,r.index=Y}function S(){let E=r.newAttributes;for(let N=0,G=E.length;N<G;N++)E[N]=0}function M(E){g(E,0)}function g(E,N){let G=r.newAttributes,Y=r.enabledAttributes,J=r.attributeDivisors;G[E]=1,Y[E]===0&&(i.enableVertexAttribArray(E),Y[E]=1),J[E]!==N&&(i.vertexAttribDivisor(E,N),J[E]=N)}function C(){let E=r.newAttributes,N=r.enabledAttributes;for(let G=0,Y=N.length;G<Y;G++)N[G]!==E[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function R(E,N,G,Y,J,$,Q){Q===!0?i.vertexAttribIPointer(E,N,G,J,$):i.vertexAttribPointer(E,N,G,Y,J,$)}function b(E,N,G,Y){S();let J=Y.attributes,$=G.getAttributes(),Q=N.defaultAttributeValues;for(let ot in $){let K=$[ot];if(K.location>=0){let yt=J[ot];if(yt===void 0&&(ot==="instanceMatrix"&&E.instanceMatrix&&(yt=E.instanceMatrix),ot==="instanceColor"&&E.instanceColor&&(yt=E.instanceColor)),yt!==void 0){let vt=yt.normalized,St=yt.itemSize,Dt=t.get(yt);if(Dt===void 0)continue;let Ht=Dt.buffer,Kt=Dt.type,Yt=Dt.bytesPerElement,et=Kt===i.INT||Kt===i.UNSIGNED_INT||yt.gpuType===ha;if(yt.isInterleavedBufferAttribute){let ct=yt.data,wt=ct.stride,Lt=yt.offset;if(ct.isInstancedInterleavedBuffer){for(let Tt=0;Tt<K.locationSize;Tt++)g(K.location+Tt,ct.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Tt=0;Tt<K.locationSize;Tt++)M(K.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Tt=0;Tt<K.locationSize;Tt++)R(K.location+Tt,St/K.locationSize,Kt,vt,wt*Yt,(Lt+St/K.locationSize*Tt)*Yt,et)}else{if(yt.isInstancedBufferAttribute){for(let ct=0;ct<K.locationSize;ct++)g(K.location+ct,yt.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ct=0;ct<K.locationSize;ct++)M(K.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let ct=0;ct<K.locationSize;ct++)R(K.location+ct,St/K.locationSize,Kt,vt,St*Yt,St/K.locationSize*ct*Yt,et)}}else if(Q!==void 0){let vt=Q[ot];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(K.location,vt);break;case 3:i.vertexAttrib3fv(K.location,vt);break;case 4:i.vertexAttrib4fv(K.location,vt);break;default:i.vertexAttrib1fv(K.location,vt)}}}}C()}function L(){O();for(let E in n){let N=n[E];for(let G in N){let Y=N[G];for(let J in Y)p(Y[J].object),delete Y[J];delete N[G]}delete n[E]}}function P(E){if(n[E.id]===void 0)return;let N=n[E.id];for(let G in N){let Y=N[G];for(let J in Y)p(Y[J].object),delete Y[J];delete N[G]}delete n[E.id]}function F(E){for(let N in n){let G=n[N];if(G[E.id]===void 0)continue;let Y=G[E.id];for(let J in Y)p(Y[J].object),delete Y[J];delete G[E.id]}}function O(){A(),a=!0,r!==s&&(r=s,d(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:F,initAttributes:S,enableAttribute:M,disableUnusedAttributes:C}}function Jp(i,t,e){let n;function s(d){n=d}function r(d,p){i.drawArrays(n,d,p),e.update(p,n,1)}function a(d,p,l){l!==0&&(i.drawArraysInstanced(n,d,p,l),e.update(p,n,l))}function o(d,p,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,p,0,l);let h=0;for(let y=0;y<l;y++)h+=p[y];e.update(h,n,1)}function u(d,p,l,f){if(l===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let y=0;y<d.length;y++)a(d[y],p[y],f[y]);else{h.multiDrawArraysInstancedWEBGL(n,d,0,p,0,f,0,l);let y=0;for(let S=0;S<l;S++)y+=p[S]*f[S];e.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function $p(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Ce&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let O=F===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==en&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==hn&&!O)}function u(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",p=u(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let l=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=y>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:M,maxAttributes:g,maxVertexUniforms:C,maxVaryings:R,maxFragmentUniforms:b,vertexTextures:L,maxSamples:P}}function Kp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new rn,o=new Gt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){let h=l.length!==0||f||n!==0||s;return s=f,n=l.length,h},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){e=p(l,f,0)},this.setState=function(l,f,h){let y=l.clippingPlanes,S=l.clipIntersection,M=l.clipShadows,g=i.get(l);if(!s||y===null||y.length===0||r&&!M)r?p(null):d();else{let C=r?0:n,R=C*4,b=g.clippingState||null;u.value=b,b=p(y,f,R,h);for(let L=0;L!==R;++L)b[L]=e[L];g.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=C}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(l,f,h,y){let S=l!==null?l.length:0,M=null;if(S!==0){if(M=u.value,y!==!0||M===null){let g=h+S*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(M===null||M.length<g)&&(M=new Float32Array(g));for(let R=0,b=h;R!==S;++R,b+=4)a.copy(l[R]).applyMatrix4(C,o),a.normal.toArray(M,b),M[b+3]=a.constant}u.value=M,u.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,M}}function Qp(i){let t=new WeakMap;function e(a,o){return o===oa?a.mapping=ai:o===la&&(a.mapping=oi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===oa||o===la)if(t.has(a)){let u=t.get(a).texture;return e(u,a.mapping)}else{let u=a.image;if(u&&u.height>0){let d=new Ur(u.height);return d.fromEquirectangularTexture(i,a),t.set(a,d),a.addEventListener("dispose",s),e(d.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let u=t.get(o);u!==void 0&&(t.delete(o),u.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ki=4,dh=[.125,.215,.35,.446,.526,.582],di=20,fl=new ks,fh=new Xt,pl=null,ml=0,gl=0,_l=!1,ui=(1+Math.sqrt(5))/2,$i=1/ui,ph=[new k(-ui,$i,0),new k(ui,$i,0),new k(-$i,0,ui),new k($i,0,ui),new k(0,ui,-$i),new k(0,ui,$i),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],jp=new k,Ya=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=jp}=r;pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,n,s,u,o),e>0&&this._blur(u,0,0,e),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=_l,t.scissorTest=!1,Xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ai||t.mapping===oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:qi,format:Ce,colorSpace:ii,depthBuffer:!1},s=mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tm(r)),this._blurMaterial=em(r,t,e)}return s}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,fl)}_sceneToCubeUV(t,e,n,s,r){let u=new ye(90,1,e,n),d=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,h=l.toneMapping;l.getClearColor(fh),l.toneMapping=Tn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(s),l.clearDepth(),l.setRenderTarget(null));let S=new Bn({name:"PMREM.Background",side:ve,depthWrite:!1,depthTest:!1}),M=new Te(new zn,S),g=!1,C=t.background;C?C.isColor&&(S.color.copy(C),t.background=null,g=!0):(S.color.copy(fh),g=!0);for(let R=0;R<6;R++){let b=R%3;b===0?(u.up.set(0,d[R],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x+p[R],r.y,r.z)):b===1?(u.up.set(0,0,d[R]),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y+p[R],r.z)):(u.up.set(0,d[R],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y,r.z+p[R]));let L=this._cubeSize;Xa(s,b*L,R>2?L:0,L,L),l.setRenderTarget(s),g&&l.render(M,u),l.render(t,u)}M.geometry.dispose(),M.material.dispose(),l.toneMapping=h,l.autoClear=f,t.background=C}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ai||t.mapping===oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let u=this._cubeSize;Xa(e,0,0,3*u,2*u),n.setRenderTarget(e),n.render(a,fl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ph[(s-r-1)%ph.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let u=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,l=new Te(this._lodPlanes[s],d),f=d.uniforms,h=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*di-1),S=r/y,M=isFinite(r)?1+Math.floor(p*S):di;M>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${di}`);let g=[],C=0;for(let F=0;F<di;++F){let O=F/S,A=Math.exp(-O*O/2);g.push(A),F===0?C+=A:F<M&&(C+=2*A)}for(let F=0;F<g.length;F++)g[F]=g[F]/C;f.envMap.value=t.texture,f.samples.value=M,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:R}=this;f.dTheta.value=y,f.mipInt.value=R-n;let b=this._sizeLods[s],L=3*b*(s>R-Ki?s-R+Ki:0),P=4*(this._cubeSize-b);Xa(e,L,P,3*b,2*b),u.setRenderTarget(e),u.render(l,fl)}};function tm(i){let t=[],e=[],n=[],s=i,r=i-Ki+1+dh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let u=1/o;a>i-Ki?u=dh[a-i+Ki-1]:a===0&&(u=0),n.push(u);let d=1/(o-2),p=-d,l=1+d,f=[p,p,l,p,l,l,p,p,l,l,p,l],h=6,y=6,S=3,M=2,g=1,C=new Float32Array(S*y*h),R=new Float32Array(M*y*h),b=new Float32Array(g*y*h);for(let P=0;P<h;P++){let F=P%3*2/3-1,O=P>2?0:-1,A=[F,O,0,F+2/3,O,0,F+2/3,O+1,0,F,O,0,F+2/3,O+1,0,F,O+1,0];C.set(A,S*y*P),R.set(f,M*y*P);let E=[P,P,P,P,P,P];b.set(E,g*y*P)}let L=new De;L.setAttribute("position",new Re(C,S)),L.setAttribute("uv",new Re(R,M)),L.setAttribute("faceIndex",new Re(b,g)),t.push(L),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mh(i,t,e){let n=new an(i,t,e);return n.texture.mapping=Hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function em(i,t,e){let n=new Float32Array(di),s=new k(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wl(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function gh(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function _h(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function nm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let u=o.mapping,d=u===oa||u===la,p=u===ai||u===oi;if(d||p){let l=t.get(o),f=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ya(i)),l=d?e.fromEquirectangular(o,l):e.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),l.texture;if(l!==void 0)return l.texture;{let h=o.image;return d&&h&&h.height>0||p&&h&&s(h)?(e===null&&(e=new Ya(i)),l=d?e.fromEquirectangular(o):e.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),o.addEventListener("dispose",r),l.texture):null}}}return o}function s(o){let u=0,d=6;for(let p=0;p<d;p++)o[p]!==void 0&&u++;return u===d}function r(o){let u=o.target;u.removeEventListener("dispose",r);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function im(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Li("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sm(i,t,e,n){let s={},r=new WeakMap;function a(l){let f=l.target;f.index!==null&&t.remove(f.index);for(let y in f.attributes)t.remove(f.attributes[y]);f.removeEventListener("dispose",a),delete s[f.id];let h=r.get(f);h&&(t.remove(h),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(l,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function u(l){let f=l.attributes;for(let h in f)t.update(f[h],i.ARRAY_BUFFER)}function d(l){let f=[],h=l.index,y=l.attributes.position,S=0;if(h!==null){let C=h.array;S=h.version;for(let R=0,b=C.length;R<b;R+=3){let L=C[R+0],P=C[R+1],F=C[R+2];f.push(L,P,P,F,F,L)}}else if(y!==void 0){let C=y.array;S=y.version;for(let R=0,b=C.length/3-1;R<b;R+=3){let L=R+0,P=R+1,F=R+2;f.push(L,P,P,F,F,L)}}else return;let M=new(ol(f)?Ms:vs)(f,1);M.version=S;let g=r.get(l);g&&t.remove(g),r.set(l,M)}function p(l){let f=r.get(l);if(f){let h=l.index;h!==null&&f.version<h.version&&d(l)}else d(l);return r.get(l)}return{get:o,update:u,getWireframeAttribute:p}}function rm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function u(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function d(f,h,y){y!==0&&(i.drawElementsInstanced(n,h,r,f*a,y),e.update(h,n,y))}function p(f,h,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,y);let M=0;for(let g=0;g<y;g++)M+=h[g];e.update(M,n,1)}function l(f,h,y,S){if(y===0)return;let M=t.get("WEBGL_multi_draw");if(M===null)for(let g=0;g<f.length;g++)d(f[g]/a,h[g],S[g]);else{M.multiDrawElementsInstancedWEBGL(n,h,0,r,f,0,S,0,y);let g=0;for(let C=0;C<y;C++)g+=h[C]*S[C];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=l}function am(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function om(i,t,e){let n=new WeakMap,s=new de;function r(a,o,u){let d=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=p!==void 0?p.length:0,f=n.get(o);if(f===void 0||f.count!==l){let A=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,M=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],R=0;h===!0&&(R=1),y===!0&&(R=2),S===!0&&(R=3);let b=o.attributes.position.count*R,L=1;b>t.maxTextureSize&&(L=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let P=new Float32Array(b*L*4*l),F=new xs(P,b,L,l);F.type=hn,F.needsUpdate=!0;let O=R*4;for(let E=0;E<l;E++){let N=M[E],G=g[E],Y=C[E],J=b*L*4*E;for(let $=0;$<N.count;$++){let Q=$*O;h===!0&&(s.fromBufferAttribute(N,$),P[J+Q+0]=s.x,P[J+Q+1]=s.y,P[J+Q+2]=s.z,P[J+Q+3]=0),y===!0&&(s.fromBufferAttribute(G,$),P[J+Q+4]=s.x,P[J+Q+5]=s.y,P[J+Q+6]=s.z,P[J+Q+7]=0),S===!0&&(s.fromBufferAttribute(Y,$),P[J+Q+8]=s.x,P[J+Q+9]=s.y,P[J+Q+10]=s.z,P[J+Q+11]=Y.itemSize===4?s.w:1)}}f={count:l,texture:F,size:new pt(b,L)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let S=0;S<d.length;S++)h+=d[S];let y=o.morphTargetsRelative?1:1-h;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lm(i,t,e,n){let s=new WeakMap;function r(u){let d=n.render.frame,p=u.geometry,l=t.get(u,p);if(s.get(l)!==d&&(t.update(l),s.set(l,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),s.get(u)!==d&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){let f=u.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return l}function a(){s=new WeakMap}function o(u){let d=u.target;d.removeEventListener("dispose",o),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:a}}var Fh=new Le,xh=new Es(1,1),Oh=new xs,Bh=new Pr,zh=new bs,yh=[],vh=[],Mh=new Float32Array(16),Sh=new Float32Array(9),bh=new Float32Array(4);function ji(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yh[s];if(r===void 0&&(r=new Float32Array(s),yh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Za(i,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;bh.set(n),i.uniformMatrix2fv(this.addr,!1,bh),_e(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Sh.set(n),i.uniformMatrix3fv(this.addr,!1,Sh),_e(e,n)}}function mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Mh.set(n),i.uniformMatrix4fv(this.addr,!1,Mh),_e(e,n)}}function gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xh.compareFunction=rl,r=xh):r=Fh,e.setTexture2D(t||r,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bh,s)}function Am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zh,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Oh,s)}function Rm(i){switch(i){case 5126:return cm;case 35664:return hm;case 35665:return um;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return _m;case 35668:case 35672:return xm;case 35669:case 35673:return ym;case 5125:return vm;case 36294:return Mm;case 36295:return Sm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return wm}}function Cm(i,t){i.uniform1fv(this.addr,t)}function Im(i,t){let e=ji(t,this.size,2);i.uniform2fv(this.addr,e)}function Pm(i,t){let e=ji(t,this.size,3);i.uniform3fv(this.addr,e)}function Lm(i,t){let e=ji(t,this.size,4);i.uniform4fv(this.addr,e)}function Dm(i,t){let e=ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Um(i,t){let e=ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nm(i,t){let e=ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fm(i,t){i.uniform1iv(this.addr,t)}function Om(i,t){i.uniform2iv(this.addr,t)}function Bm(i,t){i.uniform3iv(this.addr,t)}function zm(i,t){i.uniform4iv(this.addr,t)}function km(i,t){i.uniform1uiv(this.addr,t)}function Hm(i,t){i.uniform2uiv(this.addr,t)}function Vm(i,t){i.uniform3uiv(this.addr,t)}function Gm(i,t){i.uniform4uiv(this.addr,t)}function Wm(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Fh,r[a])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bh,r[a])}function qm(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||zh,r[a])}function Ym(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Oh,r[a])}function Zm(i){switch(i){case 5126:return Cm;case 35664:return Im;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Hm;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}var yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}},vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zm(e.type)}},Ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},xl=/(\w+)(\])?(\[|\.)?/g;function Eh(i,t){i.seq.push(t),i.map[t.id]=t}function Jm(i,t,e){let n=i.name,s=n.length;for(xl.lastIndex=0;;){let r=xl.exec(n),a=xl.lastIndex,o=r[1],u=r[2]==="]",d=r[3];if(u&&(o=o|0),d===void 0||d==="["&&a+2===s){Eh(e,d===void 0?new yl(o,i,t):new vl(o,i,t));break}else{let l=e.map[o];l===void 0&&(l=new Ml(o),Eh(e,l)),e=l}}}var Qi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Jm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],u=n[o.id];u.needsUpdate!==!1&&o.setValue(t,u.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Th(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $m=37297,Km=0;function Qm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ah=new Gt;function jm(i){$t._getMatrix(Ah,$t.workingColorSpace,i);let t=`mat3( ${Ah.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case ms:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Qm(i.getShaderSource(t),o)}else return r}function t0(i,t){let e=jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e0(i,t){let e;switch(t){case zc:e="Linear";break;case kc:e="Reinhard";break;case Hc:e="Cineon";break;case Vc:e="ACESFilmic";break;case Wc:e="AgX";break;case Xc:e="Neutral";break;case Gc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qa=new k;function n0(){$t.getLuminanceCoefficients(qa);let i=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function s0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ys(i){return i!==""}function Rh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(i){return i.replace(a0,l0)}var o0=new Map;function l0(i,t){let e=Wt[t];if(e===void 0){let n=o0.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sl(e)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace(c0,h0)}function h0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function u0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ln&&(t="SHADOWMAP_TYPE_VSM"),t}function d0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ai:case oi:t="ENVMAP_TYPE_CUBE";break;case Hs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case oi:t="ENVMAP_MODE_REFRACTION";break}return t}function p0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zo:t="ENVMAP_BLENDING_MULTIPLY";break;case Oc:t="ENVMAP_BLENDING_MIX";break;case Bc:t="ENVMAP_BLENDING_ADD";break}return t}function m0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,u=u0(e),d=d0(e),p=f0(e),l=p0(e),f=m0(e),h=i0(e),y=s0(r),S=s.createProgram(),M,g,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ys).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ys).join(`
`),g.length>0&&(g+=`
`)):(M=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),g=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Tn?e0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,t0("linearToOutputTexel",e.outputColorSpace),n0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),a=Sl(a),a=Rh(a,e),a=Ch(a,e),o=Sl(o),o=Rh(o,e),o=Ch(o,e),a=Ih(a),o=Ih(o),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=C+M+a,b=C+g+o,L=Th(s,s.VERTEX_SHADER,R),P=Th(s,s.FRAGMENT_SHADER,b);s.attachShader(S,L),s.attachShader(S,P),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function F(N){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(S)||"",Y=s.getShaderInfoLog(L)||"",J=s.getShaderInfoLog(P)||"",$=G.trim(),Q=Y.trim(),ot=J.trim(),K=!0,yt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,L,P);else{let vt=wh(s,L,"vertex"),St=wh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+$+`
`+vt+`
`+St)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(Q===""||ot==="")&&(yt=!1);yt&&(N.diagnostics={runnable:K,programLog:$,vertexShader:{log:Q,prefix:M},fragmentShader:{log:ot,prefix:g}})}s.deleteShader(L),s.deleteShader(P),O=new Qi(s,S),A=r0(s,S)}let O;this.getUniforms=function(){return O===void 0&&F(this),O};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(S,$m)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=L,this.fragmentShader=P,this}var _0=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new El(t),e.set(t,n)),n}},El=class{constructor(t){this.id=_0++,this.code=t,this.usedTimes=0}};function x0(i,t,e,n,s,r,a){let o=new ys,u=new bl,d=new Set,p=[],l=s.logarithmicDepthBuffer,f=s.vertexTextures,h=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(A){return d.add(A),A===0?"uv":`uv${A}`}function M(A,E,N,G,Y){let J=G.fog,$=Y.geometry,Q=A.isMeshStandardMaterial?G.environment:null,ot=(A.isMeshStandardMaterial?e:t).get(A.envMap||Q),K=ot&&ot.mapping===Hs?ot.image.height:null,yt=y[A.type];A.precision!==null&&(h=s.getMaxPrecision(A.precision),h!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",h,"instead."));let vt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,St=vt!==void 0?vt.length:0,Dt=0;$.morphAttributes.position!==void 0&&(Dt=1),$.morphAttributes.normal!==void 0&&(Dt=2),$.morphAttributes.color!==void 0&&(Dt=3);let Ht,Kt,Yt,et;if(yt){let ee=un[yt];Ht=ee.vertexShader,Kt=ee.fragmentShader}else Ht=A.vertexShader,Kt=A.fragmentShader,u.update(A),Yt=u.getVertexShaderID(A),et=u.getFragmentShaderID(A);let ct=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Lt=Y.isInstancedMesh===!0,Tt=Y.isBatchedMesh===!0,Bt=!!A.map,te=!!A.matcap,D=!!ot,lt=!!A.aoMap,j=!!A.lightMap,it=!!A.bumpMap,nt=!!A.normalMap,xt=!!A.displacementMap,dt=!!A.emissiveMap,c=!!A.metalnessMap,_=!!A.roughnessMap,v=A.anisotropy>0,x=A.clearcoat>0,m=A.dispersion>0,I=A.iridescence>0,w=A.sheen>0,B=A.transmission>0,U=v&&!!A.anisotropyMap,tt=x&&!!A.clearcoatMap,W=x&&!!A.clearcoatNormalMap,rt=x&&!!A.clearcoatRoughnessMap,ht=I&&!!A.iridescenceMap,Z=I&&!!A.iridescenceThicknessMap,st=w&&!!A.sheenColorMap,bt=w&&!!A.sheenRoughnessMap,ft=!!A.specularMap,ut=!!A.specularColorMap,Ft=!!A.specularIntensityMap,z=B&&!!A.transmissionMap,_t=B&&!!A.thicknessMap,Mt=!!A.gradientMap,Ct=!!A.alphaMap,mt=A.alphaTest>0,at=!!A.alphaHash,Pt=!!A.extensions,Vt=Tn;A.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let ae={shaderID:yt,shaderType:A.type,shaderName:A.name,vertexShader:Ht,fragmentShader:Kt,defines:A.defines,customVertexShaderID:Yt,customFragmentShaderID:et,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:h,batching:Tt,batchingColor:Tt&&Y._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&Y.instanceColor!==null,instancingMorph:Lt&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ii,alphaToCoverage:!!A.alphaToCoverage,map:Bt,matcap:te,envMap:D,envMapMode:D&&ot.mapping,envMapCubeUVHeight:K,aoMap:lt,lightMap:j,bumpMap:it,normalMap:nt,displacementMap:f&&xt,emissiveMap:dt,normalMapObjectSpace:nt&&A.normalMapType===Jc,normalMapTangentSpace:nt&&A.normalMapType===sl,metalnessMap:c,roughnessMap:_,anisotropy:v,anisotropyMap:U,clearcoat:x,clearcoatMap:tt,clearcoatNormalMap:W,clearcoatRoughnessMap:rt,dispersion:m,iridescence:I,iridescenceMap:ht,iridescenceThicknessMap:Z,sheen:w,sheenColorMap:st,sheenRoughnessMap:bt,specularMap:ft,specularColorMap:ut,specularIntensityMap:Ft,transmission:B,transmissionMap:z,thicknessMap:_t,gradientMap:Mt,opaque:A.transparent===!1&&A.blending===ei&&A.alphaToCoverage===!1,alphaMap:Ct,alphaTest:mt,alphaHash:at,combine:A.combine,mapUv:Bt&&S(A.map.channel),aoMapUv:lt&&S(A.aoMap.channel),lightMapUv:j&&S(A.lightMap.channel),bumpMapUv:it&&S(A.bumpMap.channel),normalMapUv:nt&&S(A.normalMap.channel),displacementMapUv:xt&&S(A.displacementMap.channel),emissiveMapUv:dt&&S(A.emissiveMap.channel),metalnessMapUv:c&&S(A.metalnessMap.channel),roughnessMapUv:_&&S(A.roughnessMap.channel),anisotropyMapUv:U&&S(A.anisotropyMap.channel),clearcoatMapUv:tt&&S(A.clearcoatMap.channel),clearcoatNormalMapUv:W&&S(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&S(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&S(A.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&S(A.iridescenceThicknessMap.channel),sheenColorMapUv:st&&S(A.sheenColorMap.channel),sheenRoughnessMapUv:bt&&S(A.sheenRoughnessMap.channel),specularMapUv:ft&&S(A.specularMap.channel),specularColorMapUv:ut&&S(A.specularColorMap.channel),specularIntensityMapUv:Ft&&S(A.specularIntensityMap.channel),transmissionMapUv:z&&S(A.transmissionMap.channel),thicknessMapUv:_t&&S(A.thicknessMap.channel),alphaMapUv:Ct&&S(A.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(nt||v),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!$.attributes.uv&&(Bt||Ct),fog:!!J,useFog:A.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:wt,skinning:Y.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Dt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Bt&&A.map.isVideoTexture===!0&&$t.getTransfer(A.map.colorSpace)===ne,decodeVideoTextureEmissive:dt&&A.emissiveMap.isVideoTexture===!0&&$t.getTransfer(A.emissiveMap.colorSpace)===ne,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===cn,flipSided:A.side===ve,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Pt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&A.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ae.vertexUv1s=d.has(1),ae.vertexUv2s=d.has(2),ae.vertexUv3s=d.has(3),d.clear(),ae}function g(A){let E=[];if(A.shaderID?E.push(A.shaderID):(E.push(A.customVertexShaderID),E.push(A.customFragmentShaderID)),A.defines!==void 0)for(let N in A.defines)E.push(N),E.push(A.defines[N]);return A.isRawShaderMaterial===!1&&(C(E,A),R(E,A),E.push(i.outputColorSpace)),E.push(A.customProgramCacheKey),E.join()}function C(A,E){A.push(E.precision),A.push(E.outputColorSpace),A.push(E.envMapMode),A.push(E.envMapCubeUVHeight),A.push(E.mapUv),A.push(E.alphaMapUv),A.push(E.lightMapUv),A.push(E.aoMapUv),A.push(E.bumpMapUv),A.push(E.normalMapUv),A.push(E.displacementMapUv),A.push(E.emissiveMapUv),A.push(E.metalnessMapUv),A.push(E.roughnessMapUv),A.push(E.anisotropyMapUv),A.push(E.clearcoatMapUv),A.push(E.clearcoatNormalMapUv),A.push(E.clearcoatRoughnessMapUv),A.push(E.iridescenceMapUv),A.push(E.iridescenceThicknessMapUv),A.push(E.sheenColorMapUv),A.push(E.sheenRoughnessMapUv),A.push(E.specularMapUv),A.push(E.specularColorMapUv),A.push(E.specularIntensityMapUv),A.push(E.transmissionMapUv),A.push(E.thicknessMapUv),A.push(E.combine),A.push(E.fogExp2),A.push(E.sizeAttenuation),A.push(E.morphTargetsCount),A.push(E.morphAttributeCount),A.push(E.numDirLights),A.push(E.numPointLights),A.push(E.numSpotLights),A.push(E.numSpotLightMaps),A.push(E.numHemiLights),A.push(E.numRectAreaLights),A.push(E.numDirLightShadows),A.push(E.numPointLightShadows),A.push(E.numSpotLightShadows),A.push(E.numSpotLightShadowsWithMaps),A.push(E.numLightProbes),A.push(E.shadowMapType),A.push(E.toneMapping),A.push(E.numClippingPlanes),A.push(E.numClipIntersection),A.push(E.depthPacking)}function R(A,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),A.push(o.mask)}function b(A){let E=y[A.type],N;if(E){let G=un[E];N=ah.clone(G.uniforms)}else N=A.uniforms;return N}function L(A,E){let N;for(let G=0,Y=p.length;G<Y;G++){let J=p[G];if(J.cacheKey===E){N=J,++N.usedTimes;break}}return N===void 0&&(N=new g0(i,E,A,r),p.push(N)),N}function P(A){if(--A.usedTimes===0){let E=p.indexOf(A);p[E]=p[p.length-1],p.pop(),A.destroy()}}function F(A){u.remove(A)}function O(){u.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:b,acquireProgram:L,releaseProgram:P,releaseShaderCache:F,programs:p,dispose:O}}function y0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,u){i.get(a)[o]=u}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(l,f,h,y,S,M){let g=i[t];return g===void 0?(g={id:l.id,object:l,geometry:f,material:h,groupOrder:y,renderOrder:l.renderOrder,z:S,group:M},i[t]=g):(g.id=l.id,g.object=l,g.geometry=f,g.material=h,g.groupOrder=y,g.renderOrder=l.renderOrder,g.z=S,g.group=M),t++,g}function o(l,f,h,y,S,M){let g=a(l,f,h,y,S,M);h.transmission>0?n.push(g):h.transparent===!0?s.push(g):e.push(g)}function u(l,f,h,y,S,M){let g=a(l,f,h,y,S,M);h.transmission>0?n.unshift(g):h.transparent===!0?s.unshift(g):e.unshift(g)}function d(l,f){e.length>1&&e.sort(l||v0),n.length>1&&n.sort(f||Lh),s.length>1&&s.sort(f||Lh)}function p(){for(let l=t,f=i.length;l<f;l++){let h=i[l];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:u,finish:p,sort:d}}function M0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Dh,i.set(n,[a])):s>=r.length?(a=new Dh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function S0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Xt};break;case"SpotLight":e={position:new k,direction:new k,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function b0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var E0=0;function T0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A0(i){let t=new S0,e=b0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new k);let s=new k,r=new pe,a=new pe;function o(d){let p=0,l=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let h=0,y=0,S=0,M=0,g=0,C=0,R=0,b=0,L=0,P=0,F=0;d.sort(T0);for(let A=0,E=d.length;A<E;A++){let N=d[A],G=N.color,Y=N.intensity,J=N.distance,$=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)p+=G.r*Y,l+=G.g*Y,f+=G.b*Y;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(N.sh.coefficients[Q],Y);F++}else if(N.isDirectionalLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ot=N.shadow,K=e.get(N);K.shadowIntensity=ot.intensity,K.shadowBias=ot.bias,K.shadowNormalBias=ot.normalBias,K.shadowRadius=ot.radius,K.shadowMapSize=ot.mapSize,n.directionalShadow[h]=K,n.directionalShadowMap[h]=$,n.directionalShadowMatrix[h]=N.shadow.matrix,C++}n.directional[h]=Q,h++}else if(N.isSpotLight){let Q=t.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(G).multiplyScalar(Y),Q.distance=J,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[S]=Q;let ot=N.shadow;if(N.map&&(n.spotLightMap[L]=N.map,L++,ot.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[S]=ot.matrix,N.castShadow){let K=e.get(N);K.shadowIntensity=ot.intensity,K.shadowBias=ot.bias,K.shadowNormalBias=ot.normalBias,K.shadowRadius=ot.radius,K.shadowMapSize=ot.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=$,b++}S++}else if(N.isRectAreaLight){let Q=t.get(N);Q.color.copy(G).multiplyScalar(Y),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=Q,M++}else if(N.isPointLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let ot=N.shadow,K=e.get(N);K.shadowIntensity=ot.intensity,K.shadowBias=ot.bias,K.shadowNormalBias=ot.normalBias,K.shadowRadius=ot.radius,K.shadowMapSize=ot.mapSize,K.shadowCameraNear=ot.camera.near,K.shadowCameraFar=ot.camera.far,n.pointShadow[y]=K,n.pointShadowMap[y]=$,n.pointShadowMatrix[y]=N.shadow.matrix,R++}n.point[y]=Q,y++}else if(N.isHemisphereLight){let Q=t.get(N);Q.skyColor.copy(N.color).multiplyScalar(Y),Q.groundColor.copy(N.groundColor).multiplyScalar(Y),n.hemi[g]=Q,g++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=l,n.ambient[2]=f;let O=n.hash;(O.directionalLength!==h||O.pointLength!==y||O.spotLength!==S||O.rectAreaLength!==M||O.hemiLength!==g||O.numDirectionalShadows!==C||O.numPointShadows!==R||O.numSpotShadows!==b||O.numSpotMaps!==L||O.numLightProbes!==F)&&(n.directional.length=h,n.spot.length=S,n.rectArea.length=M,n.point.length=y,n.hemi.length=g,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=b+L-P,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=F,O.directionalLength=h,O.pointLength=y,O.spotLength=S,O.rectAreaLength=M,O.hemiLength=g,O.numDirectionalShadows=C,O.numPointShadows=R,O.numSpotShadows=b,O.numSpotMaps=L,O.numLightProbes=F,n.version=E0++)}function u(d,p){let l=0,f=0,h=0,y=0,S=0,M=p.matrixWorldInverse;for(let g=0,C=d.length;g<C;g++){let R=d[g];if(R.isDirectionalLight){let b=n.directional[l];b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(M),l++}else if(R.isSpotLight){let b=n.spot[h];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(M),b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(M),h++}else if(R.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(M),a.identity(),r.copy(R.matrixWorld),r.premultiply(M),a.extractRotation(r),b.halfWidth.set(R.width*.5,0,0),b.halfHeight.set(0,R.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(R.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(M),f++}else if(R.isHemisphereLight){let b=n.hemi[S];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(M),S++}}}return{setup:o,setupView:u,state:n}}function Uh(i){let t=new A0(i),e=[],n=[];function s(p){d.camera=p,e.length=0,n.length=0}function r(p){e.push(p)}function a(p){n.push(p)}function o(){t.setup(e)}function u(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:o,setupLightsView:u,pushLight:r,pushShadow:a}}function w0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uh(i),t.set(s,[o])):r>=a.length?(o=new Uh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var R0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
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
}`;function I0(i,t,e){let n=new Bi,s=new pt,r=new pt,a=new de,o=new Vr({depthPacking:Zc}),u=new Gr,d={},p=e.maxTextureSize,l={[vn]:ve,[ve]:vn,[cn]:cn},f=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:R0,fragmentShader:C0}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let y=new De;y.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Te(y,f),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let g=this.type;this.render=function(P,F,O){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;let A=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(En),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Y=g!==ln&&this.type===ln,J=g===ln&&this.type!==ln;for(let $=0,Q=P.length;$<Q;$++){let ot=P[$],K=ot.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let yt=K.getFrameExtents();if(s.multiply(yt),r.copy(K.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/yt.x),s.x=r.x*yt.x,K.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/yt.y),s.y=r.y*yt.y,K.mapSize.y=r.y)),K.map===null||Y===!0||J===!0){let St=this.type!==ln?{minFilter:be,magFilter:be}:{};K.map!==null&&K.map.dispose(),K.map=new an(s.x,s.y,St),K.map.texture.name=ot.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let vt=K.getViewportCount();for(let St=0;St<vt;St++){let Dt=K.getViewport(St);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),G.viewport(a),K.updateMatrices(ot,St),n=K.getFrustum(),b(F,O,K.camera,ot,this.type)}K.isPointLightShadow!==!0&&this.type===ln&&C(K,O),K.needsUpdate=!1}g=this.type,M.needsUpdate=!1,i.setRenderTarget(A,E,N)};function C(P,F){let O=t.update(S);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,h.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new an(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(F,null,O,f,S,null),h.uniforms.shadow_pass.value=P.mapPass.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(F,null,O,h,S,null)}function R(P,F,O,A){let E=null,N=O.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)E=N;else if(E=O.isPointLight===!0?u:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let G=E.uuid,Y=F.uuid,J=d[G];J===void 0&&(J={},d[G]=J);let $=J[Y];$===void 0&&($=E.clone(),J[Y]=$,F.addEventListener("dispose",L)),E=$}if(E.visible=F.visible,E.wireframe=F.wireframe,A===ln?E.side=F.shadowSide!==null?F.shadowSide:F.side:E.side=F.shadowSide!==null?F.shadowSide:l[F.side],E.alphaMap=F.alphaMap,E.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,E.map=F.map,E.clipShadows=F.clipShadows,E.clippingPlanes=F.clippingPlanes,E.clipIntersection=F.clipIntersection,E.displacementMap=F.displacementMap,E.displacementScale=F.displacementScale,E.displacementBias=F.displacementBias,E.wireframeLinewidth=F.wireframeLinewidth,E.linewidth=F.linewidth,O.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let G=i.properties.get(E);G.light=O}return E}function b(P,F,O,A,E){if(P.visible===!1)return;if(P.layers.test(F.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&E===ln)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,P.matrixWorld);let Y=t.update(P),J=P.material;if(Array.isArray(J)){let $=Y.groups;for(let Q=0,ot=$.length;Q<ot;Q++){let K=$[Q],yt=J[K.materialIndex];if(yt&&yt.visible){let vt=R(P,yt,A,E);P.onBeforeShadow(i,P,F,O,Y,vt,K),i.renderBufferDirect(O,null,Y,vt,P,K),P.onAfterShadow(i,P,F,O,Y,vt,K)}}}else if(J.visible){let $=R(P,J,A,E);P.onBeforeShadow(i,P,F,O,Y,$,null),i.renderBufferDirect(O,null,Y,$,P,null),P.onAfterShadow(i,P,F,O,Y,$,null)}}let G=P.children;for(let Y=0,J=G.length;Y<J;Y++)b(G[Y],F,O,A,E)}function L(P){P.target.removeEventListener("dispose",L);for(let O in d){let A=d[O],E=P.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}var P0={[ta]:ea,[na]:ra,[ia]:aa,[ni]:sa,[ea]:ta,[ra]:na,[aa]:ia,[sa]:ni};function L0(i,t){function e(){let z=!1,_t=new de,Mt=null,Ct=new de(0,0,0,0);return{setMask:function(mt){Mt!==mt&&!z&&(i.colorMask(mt,mt,mt,mt),Mt=mt)},setLocked:function(mt){z=mt},setClear:function(mt,at,Pt,Vt,ae){ae===!0&&(mt*=Vt,at*=Vt,Pt*=Vt),_t.set(mt,at,Pt,Vt),Ct.equals(_t)===!1&&(i.clearColor(mt,at,Pt,Vt),Ct.copy(_t))},reset:function(){z=!1,Mt=null,Ct.set(-1,0,0,0)}}}function n(){let z=!1,_t=!1,Mt=null,Ct=null,mt=null;return{setReversed:function(at){if(_t!==at){let Pt=t.get("EXT_clip_control");at?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),_t=at;let Vt=mt;mt=null,this.setClear(Vt)}},getReversed:function(){return _t},setTest:function(at){at?ct(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(at){Mt!==at&&!z&&(i.depthMask(at),Mt=at)},setFunc:function(at){if(_t&&(at=P0[at]),Ct!==at){switch(at){case ta:i.depthFunc(i.NEVER);break;case ea:i.depthFunc(i.ALWAYS);break;case na:i.depthFunc(i.LESS);break;case ni:i.depthFunc(i.LEQUAL);break;case ia:i.depthFunc(i.EQUAL);break;case sa:i.depthFunc(i.GEQUAL);break;case ra:i.depthFunc(i.GREATER);break;case aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=at}},setLocked:function(at){z=at},setClear:function(at){mt!==at&&(_t&&(at=1-at),i.clearDepth(at),mt=at)},reset:function(){z=!1,Mt=null,Ct=null,mt=null,_t=!1}}}function s(){let z=!1,_t=null,Mt=null,Ct=null,mt=null,at=null,Pt=null,Vt=null,ae=null;return{setTest:function(ee){z||(ee?ct(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ee){_t!==ee&&!z&&(i.stencilMask(ee),_t=ee)},setFunc:function(ee,fn,sn){(Mt!==ee||Ct!==fn||mt!==sn)&&(i.stencilFunc(ee,fn,sn),Mt=ee,Ct=fn,mt=sn)},setOp:function(ee,fn,sn){(at!==ee||Pt!==fn||Vt!==sn)&&(i.stencilOp(ee,fn,sn),at=ee,Pt=fn,Vt=sn)},setLocked:function(ee){z=ee},setClear:function(ee){ae!==ee&&(i.clearStencil(ee),ae=ee)},reset:function(){z=!1,_t=null,Mt=null,Ct=null,mt=null,at=null,Pt=null,Vt=null,ae=null}}}let r=new e,a=new n,o=new s,u=new WeakMap,d=new WeakMap,p={},l={},f=new WeakMap,h=[],y=null,S=!1,M=null,g=null,C=null,R=null,b=null,L=null,P=null,F=new Xt(0,0,0),O=0,A=!1,E=null,N=null,G=null,Y=null,J=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ot=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(K)[1]),Q=ot>=1):K.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Q=ot>=2);let yt=null,vt={},St=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Ht=new de().fromArray(St),Kt=new de().fromArray(Dt);function Yt(z,_t,Mt,Ct){let mt=new Uint8Array(4),at=i.createTexture();i.bindTexture(z,at),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<Mt;Pt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(_t+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return at}let et={};et[i.TEXTURE_2D]=Yt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(ni),it(!1),nt(Go),ct(i.CULL_FACE),lt(En);function ct(z){p[z]!==!0&&(i.enable(z),p[z]=!0)}function wt(z){p[z]!==!1&&(i.disable(z),p[z]=!1)}function Lt(z,_t){return l[z]!==_t?(i.bindFramebuffer(z,_t),l[z]=_t,z===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=_t),z===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Tt(z,_t){let Mt=h,Ct=!1;if(z){Mt=f.get(_t),Mt===void 0&&(Mt=[],f.set(_t,Mt));let mt=z.textures;if(Mt.length!==mt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Pt=mt.length;at<Pt;at++)Mt[at]=i.COLOR_ATTACHMENT0+at;Mt.length=mt.length,Ct=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(Mt)}function Bt(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let te={[Fn]:i.FUNC_ADD,[vc]:i.FUNC_SUBTRACT,[Mc]:i.FUNC_REVERSE_SUBTRACT};te[Sc]=i.MIN,te[bc]=i.MAX;let D={[Ec]:i.ZERO,[Tc]:i.ONE,[Ac]:i.SRC_COLOR,[br]:i.SRC_ALPHA,[Lc]:i.SRC_ALPHA_SATURATE,[Ic]:i.DST_COLOR,[Rc]:i.DST_ALPHA,[wc]:i.ONE_MINUS_SRC_COLOR,[Er]:i.ONE_MINUS_SRC_ALPHA,[Pc]:i.ONE_MINUS_DST_COLOR,[Cc]:i.ONE_MINUS_DST_ALPHA,[Dc]:i.CONSTANT_COLOR,[Uc]:i.ONE_MINUS_CONSTANT_COLOR,[Nc]:i.CONSTANT_ALPHA,[Fc]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(z,_t,Mt,Ct,mt,at,Pt,Vt,ae,ee){if(z===En){S===!0&&(wt(i.BLEND),S=!1);return}if(S===!1&&(ct(i.BLEND),S=!0),z!==yc){if(z!==M||ee!==A){if((g!==Fn||b!==Fn)&&(i.blendEquation(i.FUNC_ADD),g=Fn,b=Fn),ee)switch(z){case ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xo:i.blendFunc(i.ONE,i.ONE);break;case qo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}C=null,R=null,L=null,P=null,F.set(0,0,0),O=0,M=z,A=ee}return}mt=mt||_t,at=at||Mt,Pt=Pt||Ct,(_t!==g||mt!==b)&&(i.blendEquationSeparate(te[_t],te[mt]),g=_t,b=mt),(Mt!==C||Ct!==R||at!==L||Pt!==P)&&(i.blendFuncSeparate(D[Mt],D[Ct],D[at],D[Pt]),C=Mt,R=Ct,L=at,P=Pt),(Vt.equals(F)===!1||ae!==O)&&(i.blendColor(Vt.r,Vt.g,Vt.b,ae),F.copy(Vt),O=ae),M=z,A=!1}function j(z,_t){z.side===cn?wt(i.CULL_FACE):ct(i.CULL_FACE);let Mt=z.side===ve;_t&&(Mt=!Mt),it(Mt),z.blending===ei&&z.transparent===!1?lt(En):lt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ct=z.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),dt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(z){E!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),E=z)}function nt(z){z!==gc?(ct(i.CULL_FACE),z!==N&&(z===Go?i.cullFace(i.BACK):z===_c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),N=z}function xt(z){z!==G&&(Q&&i.lineWidth(z),G=z)}function dt(z,_t,Mt){z?(ct(i.POLYGON_OFFSET_FILL),(Y!==_t||J!==Mt)&&(i.polygonOffset(_t,Mt),Y=_t,J=Mt)):wt(i.POLYGON_OFFSET_FILL)}function c(z){z?ct(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function _(z){z===void 0&&(z=i.TEXTURE0+$-1),yt!==z&&(i.activeTexture(z),yt=z)}function v(z,_t,Mt){Mt===void 0&&(yt===null?Mt=i.TEXTURE0+$-1:Mt=yt);let Ct=vt[Mt];Ct===void 0&&(Ct={type:void 0,texture:void 0},vt[Mt]=Ct),(Ct.type!==z||Ct.texture!==_t)&&(yt!==Mt&&(i.activeTexture(Mt),yt=Mt),i.bindTexture(z,_t||et[z]),Ct.type=z,Ct.texture=_t)}function x(){let z=vt[yt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function m(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function w(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function B(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function U(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(z){Ht.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Ht.copy(z))}function bt(z){Kt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Kt.copy(z))}function ft(z,_t){let Mt=d.get(_t);Mt===void 0&&(Mt=new WeakMap,d.set(_t,Mt));let Ct=Mt.get(z);Ct===void 0&&(Ct=i.getUniformBlockIndex(_t,z.name),Mt.set(z,Ct))}function ut(z,_t){let Ct=d.get(_t).get(z);u.get(_t)!==Ct&&(i.uniformBlockBinding(_t,Ct,z.__bindingPointIndex),u.set(_t,Ct))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},yt=null,vt={},l={},f=new WeakMap,h=[],y=null,S=!1,M=null,g=null,C=null,R=null,b=null,L=null,P=null,F=new Xt(0,0,0),O=0,A=!1,E=null,N=null,G=null,Y=null,J=null,Ht.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:wt,bindFramebuffer:Lt,drawBuffers:Tt,useProgram:Bt,setBlending:lt,setMaterial:j,setFlipSided:it,setCullFace:nt,setLineWidth:xt,setPolygonOffset:dt,setScissorTest:c,activeTexture:_,bindTexture:v,unbindTexture:x,compressedTexImage2D:m,compressedTexImage3D:I,texImage2D:ht,texImage3D:Z,updateUBOMapping:ft,uniformBlockBinding:ut,texStorage2D:W,texStorage3D:rt,texSubImage2D:w,texSubImage3D:B,compressedTexSubImage2D:U,compressedTexSubImage3D:tt,scissor:st,viewport:bt,reset:Ft}}function D0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new pt,p=new WeakMap,l,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(x,m){return h?new OffscreenCanvas(x,m):_s("canvas")}function S(x,m,I){let w=1,B=v(x);if((B.width>I||B.height>I)&&(w=I/Math.max(B.width,B.height)),w<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let U=Math.floor(w*B.width),tt=Math.floor(w*B.height);l===void 0&&(l=y(U,tt));let W=m?y(U,tt):l;return W.width=U,W.height=tt,W.getContext("2d").drawImage(x,0,0,U,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+U+"x"+tt+")."),W}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),x;return x}function M(x){return x.generateMipmaps}function g(x){i.generateMipmap(x)}function C(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(x,m,I,w,B=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let U=m;if(m===i.RED&&(I===i.FLOAT&&(U=i.R32F),I===i.HALF_FLOAT&&(U=i.R16F),I===i.UNSIGNED_BYTE&&(U=i.R8)),m===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(U=i.R8UI),I===i.UNSIGNED_SHORT&&(U=i.R16UI),I===i.UNSIGNED_INT&&(U=i.R32UI),I===i.BYTE&&(U=i.R8I),I===i.SHORT&&(U=i.R16I),I===i.INT&&(U=i.R32I)),m===i.RG&&(I===i.FLOAT&&(U=i.RG32F),I===i.HALF_FLOAT&&(U=i.RG16F),I===i.UNSIGNED_BYTE&&(U=i.RG8)),m===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(U=i.RG8UI),I===i.UNSIGNED_SHORT&&(U=i.RG16UI),I===i.UNSIGNED_INT&&(U=i.RG32UI),I===i.BYTE&&(U=i.RG8I),I===i.SHORT&&(U=i.RG16I),I===i.INT&&(U=i.RG32I)),m===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(U=i.RGB8UI),I===i.UNSIGNED_SHORT&&(U=i.RGB16UI),I===i.UNSIGNED_INT&&(U=i.RGB32UI),I===i.BYTE&&(U=i.RGB8I),I===i.SHORT&&(U=i.RGB16I),I===i.INT&&(U=i.RGB32I)),m===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),I===i.UNSIGNED_INT&&(U=i.RGBA32UI),I===i.BYTE&&(U=i.RGBA8I),I===i.SHORT&&(U=i.RGBA16I),I===i.INT&&(U=i.RGBA32I)),m===i.RGB&&(I===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),m===i.RGBA){let tt=B?ms:$t.getTransfer(w);I===i.FLOAT&&(U=i.RGBA32F),I===i.HALF_FLOAT&&(U=i.RGBA16F),I===i.UNSIGNED_BYTE&&(U=tt===ne?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function b(x,m){let I;return x?m===null||m===Xn||m===Yi?I=i.DEPTH24_STENCIL8:m===hn?I=i.DEPTH32F_STENCIL8:m===Xi&&(I=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Xn||m===Yi?I=i.DEPTH_COMPONENT24:m===hn?I=i.DEPTH_COMPONENT32F:m===Xi&&(I=i.DEPTH_COMPONENT16),I}function L(x,m){return M(x)===!0||x.isFramebufferTexture&&x.minFilter!==be&&x.minFilter!==He?Math.log2(Math.max(m.width,m.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?m.mipmaps.length:1}function P(x){let m=x.target;m.removeEventListener("dispose",P),O(m),m.isVideoTexture&&p.delete(m)}function F(x){let m=x.target;m.removeEventListener("dispose",F),E(m)}function O(x){let m=n.get(x);if(m.__webglInit===void 0)return;let I=x.source,w=f.get(I);if(w){let B=w[m.__cacheKey];B.usedTimes--,B.usedTimes===0&&A(x),Object.keys(w).length===0&&f.delete(I)}n.remove(x)}function A(x){let m=n.get(x);i.deleteTexture(m.__webglTexture);let I=x.source,w=f.get(I);delete w[m.__cacheKey],a.memory.textures--}function E(x){let m=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(m.__webglFramebuffer[w]))for(let B=0;B<m.__webglFramebuffer[w].length;B++)i.deleteFramebuffer(m.__webglFramebuffer[w][B]);else i.deleteFramebuffer(m.__webglFramebuffer[w]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[w])}else{if(Array.isArray(m.__webglFramebuffer))for(let w=0;w<m.__webglFramebuffer.length;w++)i.deleteFramebuffer(m.__webglFramebuffer[w]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let w=0;w<m.__webglColorRenderbuffer.length;w++)m.__webglColorRenderbuffer[w]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[w]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let I=x.textures;for(let w=0,B=I.length;w<B;w++){let U=n.get(I[w]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),a.memory.textures--),n.remove(I[w])}n.remove(x)}let N=0;function G(){N=0}function Y(){let x=N;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),N+=1,x}function J(x){let m=[];return m.push(x.wrapS),m.push(x.wrapT),m.push(x.wrapR||0),m.push(x.magFilter),m.push(x.minFilter),m.push(x.anisotropy),m.push(x.internalFormat),m.push(x.format),m.push(x.type),m.push(x.generateMipmaps),m.push(x.premultiplyAlpha),m.push(x.flipY),m.push(x.unpackAlignment),m.push(x.colorSpace),m.join()}function $(x,m){let I=n.get(x);if(x.isVideoTexture&&c(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&I.__version!==x.version){let w=x.image;if(w===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(I,x,m);return}}else x.isExternalTexture&&(I.__webglTexture=x.sourceTexture?x.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+m)}function Q(x,m){let I=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&I.__version!==x.version){et(I,x,m);return}e.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+m)}function ot(x,m){let I=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&I.__version!==x.version){et(I,x,m);return}e.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+m)}function K(x,m){let I=n.get(x);if(x.version>0&&I.__version!==x.version){ct(I,x,m);return}e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+m)}let yt={[Tr]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},vt={[be]:i.NEAREST,[qc]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[ca]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},St={[$c]:i.NEVER,[nh]:i.ALWAYS,[Kc]:i.LESS,[rl]:i.LEQUAL,[Qc]:i.EQUAL,[eh]:i.GEQUAL,[jc]:i.GREATER,[th]:i.NOTEQUAL};function Dt(x,m){if(m.type===hn&&t.has("OES_texture_float_linear")===!1&&(m.magFilter===He||m.magFilter===ca||m.magFilter===Vs||m.magFilter===Wn||m.minFilter===He||m.minFilter===ca||m.minFilter===Vs||m.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,yt[m.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,yt[m.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,yt[m.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,vt[m.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,vt[m.minFilter]),m.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,St[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===be||m.minFilter!==Vs&&m.minFilter!==Wn||m.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");i.texParameterf(x,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Ht(x,m){let I=!1;x.__webglInit===void 0&&(x.__webglInit=!0,m.addEventListener("dispose",P));let w=m.source,B=f.get(w);B===void 0&&(B={},f.set(w,B));let U=J(m);if(U!==x.__cacheKey){B[U]===void 0&&(B[U]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),B[U].usedTimes++;let tt=B[x.__cacheKey];tt!==void 0&&(B[x.__cacheKey].usedTimes--,tt.usedTimes===0&&A(m)),x.__cacheKey=U,x.__webglTexture=B[U].texture}return I}function Kt(x,m,I){return Math.floor(Math.floor(x/I)/m)}function Yt(x,m,I,w){let U=x.updateRanges;if(U.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,I,w,m.data);else{U.sort((Z,st)=>Z.start-st.start);let tt=0;for(let Z=1;Z<U.length;Z++){let st=U[tt],bt=U[Z],ft=st.start+st.count,ut=Kt(bt.start,m.width,4),Ft=Kt(st.start,m.width,4);bt.start<=ft+1&&ut===Ft&&Kt(bt.start+bt.count-1,m.width,4)===ut?st.count=Math.max(st.count,bt.start+bt.count-st.start):(++tt,U[tt]=bt)}U.length=tt+1;let W=i.getParameter(i.UNPACK_ROW_LENGTH),rt=i.getParameter(i.UNPACK_SKIP_PIXELS),ht=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let Z=0,st=U.length;Z<st;Z++){let bt=U[Z],ft=Math.floor(bt.start/4),ut=Math.ceil(bt.count/4),Ft=ft%m.width,z=Math.floor(ft/m.width),_t=ut,Mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Ft,z,_t,Mt,I,w,m.data)}x.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,W),i.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function et(x,m,I){let w=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(w=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(w=i.TEXTURE_3D);let B=Ht(x,m),U=m.source;e.bindTexture(w,x.__webglTexture,i.TEXTURE0+I);let tt=n.get(U);if(U.version!==tt.__version||B===!0){e.activeTexture(i.TEXTURE0+I);let W=$t.getPrimaries($t.workingColorSpace),rt=m.colorSpace===An?null:$t.getPrimaries(m.colorSpace),ht=m.colorSpace===An||W===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Z=S(m.image,!1,s.maxTextureSize);Z=_(m,Z);let st=r.convert(m.format,m.colorSpace),bt=r.convert(m.type),ft=R(m.internalFormat,st,bt,m.colorSpace,m.isVideoTexture);Dt(w,m);let ut,Ft=m.mipmaps,z=m.isVideoTexture!==!0,_t=tt.__version===void 0||B===!0,Mt=U.dataReady,Ct=L(m,Z);if(m.isDepthTexture)ft=b(m.format===Zi,m.type),_t&&(z?e.texStorage2D(i.TEXTURE_2D,1,ft,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,ft,Z.width,Z.height,0,st,bt,null));else if(m.isDataTexture)if(Ft.length>0){z&&_t&&e.texStorage2D(i.TEXTURE_2D,Ct,ft,Ft[0].width,Ft[0].height);for(let mt=0,at=Ft.length;mt<at;mt++)ut=Ft[mt],z?Mt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,ut.width,ut.height,st,bt,ut.data):e.texImage2D(i.TEXTURE_2D,mt,ft,ut.width,ut.height,0,st,bt,ut.data);m.generateMipmaps=!1}else z?(_t&&e.texStorage2D(i.TEXTURE_2D,Ct,ft,Z.width,Z.height),Mt&&Yt(m,Z,st,bt)):e.texImage2D(i.TEXTURE_2D,0,ft,Z.width,Z.height,0,st,bt,Z.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){z&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,ft,Ft[0].width,Ft[0].height,Z.depth);for(let mt=0,at=Ft.length;mt<at;mt++)if(ut=Ft[mt],m.format!==Ce)if(st!==null)if(z){if(Mt)if(m.layerUpdates.size>0){let Pt=dl(ut.width,ut.height,m.format,m.type);for(let Vt of m.layerUpdates){let ae=ut.data.subarray(Vt*Pt/ut.data.BYTES_PER_ELEMENT,(Vt+1)*Pt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Vt,ut.width,ut.height,1,st,ae)}m.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,ut.width,ut.height,Z.depth,st,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,ft,ut.width,ut.height,Z.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,ut.width,ut.height,Z.depth,st,bt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,ft,ut.width,ut.height,Z.depth,0,st,bt,ut.data)}else{z&&_t&&e.texStorage2D(i.TEXTURE_2D,Ct,ft,Ft[0].width,Ft[0].height);for(let mt=0,at=Ft.length;mt<at;mt++)ut=Ft[mt],m.format!==Ce?st!==null?z?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,ut.width,ut.height,st,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,ft,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Mt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,ut.width,ut.height,st,bt,ut.data):e.texImage2D(i.TEXTURE_2D,mt,ft,ut.width,ut.height,0,st,bt,ut.data)}else if(m.isDataArrayTexture)if(z){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,ft,Z.width,Z.height,Z.depth),Mt)if(m.layerUpdates.size>0){let mt=dl(Z.width,Z.height,m.format,m.type);for(let at of m.layerUpdates){let Pt=Z.data.subarray(at*mt/Z.data.BYTES_PER_ELEMENT,(at+1)*mt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,Z.width,Z.height,1,st,bt,Pt)}m.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,st,bt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,Z.width,Z.height,Z.depth,0,st,bt,Z.data);else if(m.isData3DTexture)z?(_t&&e.texStorage3D(i.TEXTURE_3D,Ct,ft,Z.width,Z.height,Z.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,st,bt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,ft,Z.width,Z.height,Z.depth,0,st,bt,Z.data);else if(m.isFramebufferTexture){if(_t)if(z)e.texStorage2D(i.TEXTURE_2D,Ct,ft,Z.width,Z.height);else{let mt=Z.width,at=Z.height;for(let Pt=0;Pt<Ct;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,ft,mt,at,0,st,bt,null),mt>>=1,at>>=1}}else if(Ft.length>0){if(z&&_t){let mt=v(Ft[0]);e.texStorage2D(i.TEXTURE_2D,Ct,ft,mt.width,mt.height)}for(let mt=0,at=Ft.length;mt<at;mt++)ut=Ft[mt],z?Mt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,st,bt,ut):e.texImage2D(i.TEXTURE_2D,mt,ft,st,bt,ut);m.generateMipmaps=!1}else if(z){if(_t){let mt=v(Z);e.texStorage2D(i.TEXTURE_2D,Ct,ft,mt.width,mt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,bt,Z)}else e.texImage2D(i.TEXTURE_2D,0,ft,st,bt,Z);M(m)&&g(w),tt.__version=U.version,m.onUpdate&&m.onUpdate(m)}x.__version=m.version}function ct(x,m,I){if(m.image.length!==6)return;let w=Ht(x,m),B=m.source;e.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+I);let U=n.get(B);if(B.version!==U.__version||w===!0){e.activeTexture(i.TEXTURE0+I);let tt=$t.getPrimaries($t.workingColorSpace),W=m.colorSpace===An?null:$t.getPrimaries(m.colorSpace),rt=m.colorSpace===An||tt===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ht=m.isCompressedTexture||m.image[0].isCompressedTexture,Z=m.image[0]&&m.image[0].isDataTexture,st=[];for(let at=0;at<6;at++)!ht&&!Z?st[at]=S(m.image[at],!0,s.maxCubemapSize):st[at]=Z?m.image[at].image:m.image[at],st[at]=_(m,st[at]);let bt=st[0],ft=r.convert(m.format,m.colorSpace),ut=r.convert(m.type),Ft=R(m.internalFormat,ft,ut,m.colorSpace),z=m.isVideoTexture!==!0,_t=U.__version===void 0||w===!0,Mt=B.dataReady,Ct=L(m,bt);Dt(i.TEXTURE_CUBE_MAP,m);let mt;if(ht){z&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ft,bt.width,bt.height);for(let at=0;at<6;at++){mt=st[at].mipmaps;for(let Pt=0;Pt<mt.length;Pt++){let Vt=mt[Pt];m.format!==Ce?ft!==null?z?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,Vt.width,Vt.height,ft,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,Ft,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,Vt.width,Vt.height,ft,ut,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,Ft,Vt.width,Vt.height,0,ft,ut,Vt.data)}}}else{if(mt=m.mipmaps,z&&_t){mt.length>0&&Ct++;let at=v(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ft,at.width,at.height)}for(let at=0;at<6;at++)if(Z){z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,st[at].width,st[at].height,ft,ut,st[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ft,st[at].width,st[at].height,0,ft,ut,st[at].data);for(let Pt=0;Pt<mt.length;Pt++){let ae=mt[Pt].image[at].image;z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,ae.width,ae.height,ft,ut,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,Ft,ae.width,ae.height,0,ft,ut,ae.data)}}else{z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,ft,ut,st[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ft,ft,ut,st[at]);for(let Pt=0;Pt<mt.length;Pt++){let Vt=mt[Pt];z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,ft,ut,Vt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,Ft,ft,ut,Vt.image[at])}}}M(m)&&g(i.TEXTURE_CUBE_MAP),U.__version=B.version,m.onUpdate&&m.onUpdate(m)}x.__version=m.version}function wt(x,m,I,w,B,U){let tt=r.convert(I.format,I.colorSpace),W=r.convert(I.type),rt=R(I.internalFormat,tt,W,I.colorSpace),ht=n.get(m),Z=n.get(I);if(Z.__renderTarget=m,!ht.__hasExternalTextures){let st=Math.max(1,m.width>>U),bt=Math.max(1,m.height>>U);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?e.texImage3D(B,U,rt,st,bt,m.depth,0,tt,W,null):e.texImage2D(B,U,rt,st,bt,0,tt,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,x),dt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,w,B,Z.__webglTexture,0,xt(m)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,w,B,Z.__webglTexture,U),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(x,m,I){if(i.bindRenderbuffer(i.RENDERBUFFER,x),m.depthBuffer){let w=m.depthTexture,B=w&&w.isDepthTexture?w.type:null,U=b(m.stencilBuffer,B),tt=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=xt(m);dt(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,U,m.width,m.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,U,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,U,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,x)}else{let w=m.textures;for(let B=0;B<w.length;B++){let U=w[B],tt=r.convert(U.format,U.colorSpace),W=r.convert(U.type),rt=R(U.internalFormat,tt,W,U.colorSpace),ht=xt(m);I&&dt(m)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,rt,m.width,m.height):dt(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,rt,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,rt,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(x,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,x),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let w=n.get(m.depthTexture);w.__renderTarget=m,(!w.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),$(m.depthTexture,0);let B=w.__webglTexture,U=xt(m);if(m.depthTexture.format===Pi)dt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0);else if(m.depthTexture.format===Zi)dt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Bt(x){let m=n.get(x),I=x.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==x.depthTexture){let w=x.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),w){let B=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,w.removeEventListener("dispose",B)};w.addEventListener("dispose",B),m.__depthDisposeCallback=B}m.__boundDepthTexture=w}if(x.depthTexture&&!m.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");let w=x.texture.mipmaps;w&&w.length>0?Tt(m.__webglFramebuffer[0],x):Tt(m.__webglFramebuffer,x)}else if(I){m.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[w]),m.__webglDepthbuffer[w]===void 0)m.__webglDepthbuffer[w]=i.createRenderbuffer(),Lt(m.__webglDepthbuffer[w],x,!1);else{let B=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=m.__webglDepthbuffer[w];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,U)}}else{let w=x.texture.mipmaps;if(w&&w.length>0?e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),Lt(m.__webglDepthbuffer,x,!1);else{let B=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,U)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(x,m,I){let w=n.get(x);m!==void 0&&wt(w.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Bt(x)}function D(x){let m=x.texture,I=n.get(x),w=n.get(m);x.addEventListener("dispose",F);let B=x.textures,U=x.isWebGLCubeRenderTarget===!0,tt=B.length>1;if(tt||(w.__webglTexture===void 0&&(w.__webglTexture=i.createTexture()),w.__version=m.version,a.memory.textures++),U){I.__webglFramebuffer=[];for(let W=0;W<6;W++)if(m.mipmaps&&m.mipmaps.length>0){I.__webglFramebuffer[W]=[];for(let rt=0;rt<m.mipmaps.length;rt++)I.__webglFramebuffer[W][rt]=i.createFramebuffer()}else I.__webglFramebuffer[W]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){I.__webglFramebuffer=[];for(let W=0;W<m.mipmaps.length;W++)I.__webglFramebuffer[W]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(tt)for(let W=0,rt=B.length;W<rt;W++){let ht=n.get(B[W]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(x.samples>0&&dt(x)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let W=0;W<B.length;W++){let rt=B[W];I.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[W]);let ht=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),st=R(rt.internalFormat,ht,Z,rt.colorSpace,x.isXRRenderTarget===!0),bt=xt(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,st,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,I.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(I.__webglDepthRenderbuffer,x,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,m);for(let W=0;W<6;W++)if(m.mipmaps&&m.mipmaps.length>0)for(let rt=0;rt<m.mipmaps.length;rt++)wt(I.__webglFramebuffer[W][rt],x,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,rt);else wt(I.__webglFramebuffer[W],x,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);M(m)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){for(let W=0,rt=B.length;W<rt;W++){let ht=B[W],Z=n.get(ht),st=i.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(st=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,Z.__webglTexture),Dt(st,ht),wt(I.__webglFramebuffer,x,ht,i.COLOR_ATTACHMENT0+W,st,0),M(ht)&&g(st)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(W=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,w.__webglTexture),Dt(W,m),m.mipmaps&&m.mipmaps.length>0)for(let rt=0;rt<m.mipmaps.length;rt++)wt(I.__webglFramebuffer[rt],x,m,i.COLOR_ATTACHMENT0,W,rt);else wt(I.__webglFramebuffer,x,m,i.COLOR_ATTACHMENT0,W,0);M(m)&&g(W),e.unbindTexture()}x.depthBuffer&&Bt(x)}function lt(x){let m=x.textures;for(let I=0,w=m.length;I<w;I++){let B=m[I];if(M(B)){let U=C(x),tt=n.get(B).__webglTexture;e.bindTexture(U,tt),g(U),e.unbindTexture()}}}let j=[],it=[];function nt(x){if(x.samples>0){if(dt(x)===!1){let m=x.textures,I=x.width,w=x.height,B=i.COLOR_BUFFER_BIT,U=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(x),W=m.length>1;if(W)for(let ht=0;ht<m.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer);let rt=x.texture.mipmaps;rt&&rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let ht=0;ht<m.length;ht++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[ht]);let Z=n.get(m[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,I,w,0,0,I,w,B,i.NEAREST),u===!0&&(j.length=0,it.length=0,j.push(i.COLOR_ATTACHMENT0+ht),x.depthBuffer&&x.resolveDepthBuffer===!1&&(j.push(U),it.push(U),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let ht=0;ht<m.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,tt.__webglColorRenderbuffer[ht]);let Z=n.get(m[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&u){let m=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function xt(x){return Math.min(s.maxSamples,x.samples)}function dt(x){let m=n.get(x);return x.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function c(x){let m=a.render.frame;p.get(x)!==m&&(p.set(x,m),x.update())}function _(x,m){let I=x.colorSpace,w=x.format,B=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||I!==ii&&I!==An&&($t.getTransfer(I)===ne?(w!==Ce||B!==en)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),m}function v(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(d.width=x.naturalWidth||x.width,d.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(d.width=x.displayWidth,d.height=x.displayHeight):(d.width=x.width,d.height=x.height),d}this.allocateTextureUnit=Y,this.resetTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=Q,this.setTexture3D=ot,this.setTextureCube=K,this.rebindTextures=te,this.setupRenderTarget=D,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=dt}function U0(i,t){function e(n,s=An){let r,a=$t.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$o)return i.BYTE;if(n===Ko)return i.SHORT;if(n===Xi)return i.UNSIGNED_SHORT;if(n===ha)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===tl)return i.ALPHA;if(n===el)return i.RGB;if(n===Ce)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===fa)return i.RED_INTEGER;if(n===il)return i.RG;if(n===pa)return i.RG_INTEGER;if(n===ma)return i.RGBA_INTEGER;if(n===Gs||n===Ws||n===Xs||n===qs)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===_a||n===xa||n===ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===Ma)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===Ea||n===Ta||n===Aa||n===wa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ta)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Ba||n===za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ka||n===Ha||n===Va||n===Ga)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`,Tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ts(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:N0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Al=class extends Mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",u=1,d=null,p=null,l=null,f=null,h=null,y=null,S=typeof XRWebGLBinding<"u",M=new Tl,g={},C=e.getContextAttributes(),R=null,b=null,L=[],P=[],F=new pt,O=null,A=new ye;A.viewport=new de;let E=new ye;E.viewport=new de;let N=[A,E],G=new jr,Y=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ct=L[et];return ct===void 0&&(ct=new Ni,L[et]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(et){let ct=L[et];return ct===void 0&&(ct=new Ni,L[et]=ct),ct.getGripSpace()},this.getHand=function(et){let ct=L[et];return ct===void 0&&(ct=new Ni,L[et]=ct),ct.getHandSpace()};function $(et){let ct=P.indexOf(et.inputSource);if(ct===-1)return;let wt=L[ct];wt!==void 0&&(wt.update(et.inputSource,et.frame,d||a),wt.dispatchEvent({type:et.type,data:et.inputSource}))}function Q(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ot);for(let et=0;et<L.length;et++){let ct=P[et];ct!==null&&(P[et]=null,L[et].disconnect(ct))}Y=null,J=null,M.reset();for(let et in g)delete g[et];t.setRenderTarget(R),h=null,f=null,l=null,s=null,b=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(et){d=et},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return l===null&&S&&(l=new XRWebGLBinding(s,e)),l},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ot),C.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(F),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,Tt=null;C.depth&&(Tt=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=C.stencil?Zi:Pi,Lt=C.stencil?Yi:Xn);let Bt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};l=this.getBinding(),f=l.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new an(f.textureWidth,f.textureHeight,{format:Ce,type:en,depthTexture:new Es(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new an(h.framebufferWidth,h.framebufferHeight,{format:Ce,type:en,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(u),d=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ot(et){for(let ct=0;ct<et.removed.length;ct++){let wt=et.removed[ct],Lt=P.indexOf(wt);Lt>=0&&(P[Lt]=null,L[Lt].disconnect(wt))}for(let ct=0;ct<et.added.length;ct++){let wt=et.added[ct],Lt=P.indexOf(wt);if(Lt===-1){for(let Bt=0;Bt<L.length;Bt++)if(Bt>=P.length){P.push(wt),Lt=Bt;break}else if(P[Bt]===null){P[Bt]=wt,Lt=Bt;break}if(Lt===-1)break}let Tt=L[Lt];Tt&&Tt.connect(wt)}}let K=new k,yt=new k;function vt(et,ct,wt){K.setFromMatrixPosition(ct.matrixWorld),yt.setFromMatrixPosition(wt.matrixWorld);let Lt=K.distanceTo(yt),Tt=ct.projectionMatrix.elements,Bt=wt.projectionMatrix.elements,te=Tt[14]/(Tt[10]-1),D=Tt[14]/(Tt[10]+1),lt=(Tt[9]+1)/Tt[5],j=(Tt[9]-1)/Tt[5],it=(Tt[8]-1)/Tt[0],nt=(Bt[8]+1)/Bt[0],xt=te*it,dt=te*nt,c=Lt/(-it+nt),_=c*-it;if(ct.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(_),et.translateZ(c),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Tt[10]===-1)et.projectionMatrix.copy(ct.projectionMatrix),et.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let v=te+c,x=D+c,m=xt-_,I=dt+(Lt-_),w=lt*D/x*v,B=j*D/x*v;et.projectionMatrix.makePerspective(m,I,w,B,v,x),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function St(et,ct){ct===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ct.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let ct=et.near,wt=et.far;M.texture!==null&&(M.depthNear>0&&(ct=M.depthNear),M.depthFar>0&&(wt=M.depthFar)),G.near=E.near=A.near=ct,G.far=E.far=A.far=wt,(Y!==G.near||J!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),Y=G.near,J=G.far),G.layers.mask=et.layers.mask|6,A.layers.mask=G.layers.mask&3,E.layers.mask=G.layers.mask&5;let Lt=et.parent,Tt=G.cameras;St(G,Lt);for(let Bt=0;Bt<Tt.length;Bt++)St(Tt[Bt],Lt);Tt.length===2?vt(G,A,E):G.projectionMatrix.copy(A.projectionMatrix),Dt(et,G,Lt)};function Dt(et,ct,wt){wt===null?et.matrix.copy(ct.matrixWorld):(et.matrix.copy(wt.matrixWorld),et.matrix.invert(),et.matrix.multiply(ct.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ct.projectionMatrix),et.projectionMatrixInverse.copy(ct.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Rr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&h===null))return u},this.setFoveation=function(et){u=et,f!==null&&(f.fixedFoveation=et),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=et)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(G)},this.getCameraTexture=function(et){return g[et]};let Ht=null;function Kt(et,ct){if(p=ct.getViewerPose(d||a),y=ct,p!==null){let wt=p.views;h!==null&&(t.setRenderTargetFramebuffer(b,h.framebuffer),t.setRenderTarget(b));let Lt=!1;wt.length!==G.cameras.length&&(G.cameras.length=0,Lt=!0);for(let D=0;D<wt.length;D++){let lt=wt[D],j=null;if(h!==null)j=h.getViewport(lt);else{let nt=l.getViewSubImage(f,lt);j=nt.viewport,D===0&&(t.setRenderTargetTextures(b,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(b))}let it=N[D];it===void 0&&(it=new ye,it.layers.enable(D),it.viewport=new de,N[D]=it),it.matrix.fromArray(lt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(lt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(j.x,j.y,j.width,j.height),D===0&&(G.matrix.copy(it.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Lt===!0&&G.cameras.push(it)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){l=n.getBinding();let D=l.getDepthInformation(wt[0]);D&&D.isValid&&D.texture&&M.init(D,s.renderState)}if(Tt&&Tt.includes("camera-access")&&S){t.state.unbindTexture(),l=n.getBinding();for(let D=0;D<wt.length;D++){let lt=wt[D].camera;if(lt){let j=g[lt];j||(j=new Ts,g[lt]=j);let it=l.getCameraImage(lt);j.sourceTexture=it}}}}for(let wt=0;wt<L.length;wt++){let Lt=P[wt],Tt=L[wt];Lt!==null&&Tt!==void 0&&Tt.update(Lt,ct,d||a)}Ht&&Ht(et,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),y=null}let Yt=new Nh;Yt.setAnimationLoop(Kt),this.setAnimationLoop=function(et){Ht=et},this.dispose=function(){}}},hi=new on,O0=new pe;function B0(i,t){function e(M,g){M.matrixAutoUpdate===!0&&M.updateMatrix(),g.value.copy(M.matrix)}function n(M,g){g.color.getRGB(M.fogColor.value,ll(i)),g.isFog?(M.fogNear.value=g.near,M.fogFar.value=g.far):g.isFogExp2&&(M.fogDensity.value=g.density)}function s(M,g,C,R,b){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(M,g):g.isMeshToonMaterial?(r(M,g),l(M,g)):g.isMeshPhongMaterial?(r(M,g),p(M,g)):g.isMeshStandardMaterial?(r(M,g),f(M,g),g.isMeshPhysicalMaterial&&h(M,g,b)):g.isMeshMatcapMaterial?(r(M,g),y(M,g)):g.isMeshDepthMaterial?r(M,g):g.isMeshDistanceMaterial?(r(M,g),S(M,g)):g.isMeshNormalMaterial?r(M,g):g.isLineBasicMaterial?(a(M,g),g.isLineDashedMaterial&&o(M,g)):g.isPointsMaterial?u(M,g,C,R):g.isSpriteMaterial?d(M,g):g.isShadowMaterial?(M.color.value.copy(g.color),M.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(M,g){M.opacity.value=g.opacity,g.color&&M.diffuse.value.copy(g.color),g.emissive&&M.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(M.map.value=g.map,e(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,e(g.alphaMap,M.alphaMapTransform)),g.bumpMap&&(M.bumpMap.value=g.bumpMap,e(g.bumpMap,M.bumpMapTransform),M.bumpScale.value=g.bumpScale,g.side===ve&&(M.bumpScale.value*=-1)),g.normalMap&&(M.normalMap.value=g.normalMap,e(g.normalMap,M.normalMapTransform),M.normalScale.value.copy(g.normalScale),g.side===ve&&M.normalScale.value.negate()),g.displacementMap&&(M.displacementMap.value=g.displacementMap,e(g.displacementMap,M.displacementMapTransform),M.displacementScale.value=g.displacementScale,M.displacementBias.value=g.displacementBias),g.emissiveMap&&(M.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,M.emissiveMapTransform)),g.specularMap&&(M.specularMap.value=g.specularMap,e(g.specularMap,M.specularMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest);let C=t.get(g),R=C.envMap,b=C.envMapRotation;R&&(M.envMap.value=R,hi.copy(b),hi.x*=-1,hi.y*=-1,hi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),M.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(hi)),M.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=g.reflectivity,M.ior.value=g.ior,M.refractionRatio.value=g.refractionRatio),g.lightMap&&(M.lightMap.value=g.lightMap,M.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,M.lightMapTransform)),g.aoMap&&(M.aoMap.value=g.aoMap,M.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,M.aoMapTransform))}function a(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,g.map&&(M.map.value=g.map,e(g.map,M.mapTransform))}function o(M,g){M.dashSize.value=g.dashSize,M.totalSize.value=g.dashSize+g.gapSize,M.scale.value=g.scale}function u(M,g,C,R){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.size.value=g.size*C,M.scale.value=R*.5,g.map&&(M.map.value=g.map,e(g.map,M.uvTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,e(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function d(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.rotation.value=g.rotation,g.map&&(M.map.value=g.map,e(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,e(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function p(M,g){M.specular.value.copy(g.specular),M.shininess.value=Math.max(g.shininess,1e-4)}function l(M,g){g.gradientMap&&(M.gradientMap.value=g.gradientMap)}function f(M,g){M.metalness.value=g.metalness,g.metalnessMap&&(M.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,M.metalnessMapTransform)),M.roughness.value=g.roughness,g.roughnessMap&&(M.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,M.roughnessMapTransform)),g.envMap&&(M.envMapIntensity.value=g.envMapIntensity)}function h(M,g,C){M.ior.value=g.ior,g.sheen>0&&(M.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),M.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(M.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,M.sheenColorMapTransform)),g.sheenRoughnessMap&&(M.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,M.sheenRoughnessMapTransform))),g.clearcoat>0&&(M.clearcoat.value=g.clearcoat,M.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(M.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,M.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(M.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ve&&M.clearcoatNormalScale.value.negate())),g.dispersion>0&&(M.dispersion.value=g.dispersion),g.iridescence>0&&(M.iridescence.value=g.iridescence,M.iridescenceIOR.value=g.iridescenceIOR,M.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(M.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,M.iridescenceMapTransform)),g.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),g.transmission>0&&(M.transmission.value=g.transmission,M.transmissionSamplerMap.value=C.texture,M.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(M.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,M.transmissionMapTransform)),M.thickness.value=g.thickness,g.thicknessMap&&(M.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=g.attenuationDistance,M.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(M.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(M.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=g.specularIntensity,M.specularColor.value.copy(g.specularColor),g.specularColorMap&&(M.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,M.specularColorMapTransform)),g.specularIntensityMap&&(M.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,M.specularIntensityMapTransform))}function y(M,g){g.matcap&&(M.matcap.value=g.matcap)}function S(M,g){let C=t.get(g).light;M.referencePosition.value.setFromMatrixPosition(C.matrixWorld),M.nearDistance.value=C.shadow.camera.near,M.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(C,R){let b=R.program;n.uniformBlockBinding(C,b)}function d(C,R){let b=s[C.id];b===void 0&&(y(C),b=p(C),s[C.id]=b,C.addEventListener("dispose",M));let L=R.program;n.updateUBOMapping(C,L);let P=t.render.frame;r[C.id]!==P&&(f(C),r[C.id]=P)}function p(C){let R=l();C.__bindingPointIndex=R;let b=i.createBuffer(),L=C.__size,P=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,b),b}function l(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let R=s[C.id],b=C.uniforms,L=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let P=0,F=b.length;P<F;P++){let O=Array.isArray(b[P])?b[P]:[b[P]];for(let A=0,E=O.length;A<E;A++){let N=O[A];if(h(N,P,A,L)===!0){let G=N.__offset,Y=Array.isArray(N.value)?N.value:[N.value],J=0;for(let $=0;$<Y.length;$++){let Q=Y[$],ot=S(Q);typeof Q=="number"||typeof Q=="boolean"?(N.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,G+J,N.__data)):Q.isMatrix3?(N.__data[0]=Q.elements[0],N.__data[1]=Q.elements[1],N.__data[2]=Q.elements[2],N.__data[3]=0,N.__data[4]=Q.elements[3],N.__data[5]=Q.elements[4],N.__data[6]=Q.elements[5],N.__data[7]=0,N.__data[8]=Q.elements[6],N.__data[9]=Q.elements[7],N.__data[10]=Q.elements[8],N.__data[11]=0):(Q.toArray(N.__data,J),J+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(C,R,b,L){let P=C.value,F=R+"_"+b;if(L[F]===void 0)return typeof P=="number"||typeof P=="boolean"?L[F]=P:L[F]=P.clone(),!0;{let O=L[F];if(typeof P=="number"||typeof P=="boolean"){if(O!==P)return L[F]=P,!0}else if(O.equals(P)===!1)return O.copy(P),!0}return!1}function y(C){let R=C.uniforms,b=0,L=16;for(let F=0,O=R.length;F<O;F++){let A=Array.isArray(R[F])?R[F]:[R[F]];for(let E=0,N=A.length;E<N;E++){let G=A[E],Y=Array.isArray(G.value)?G.value:[G.value];for(let J=0,$=Y.length;J<$;J++){let Q=Y[J],ot=S(Q),K=b%L,yt=K%ot.boundary,vt=K+yt;b+=yt,vt!==0&&L-vt<ot.storage&&(b+=L-vt),G.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=b,b+=ot.storage}}}let P=b%L;return P>0&&(b+=L-P),C.__size=b,C.__cache={},this}function S(C){let R={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(R.boundary=4,R.storage=4):C.isVector2?(R.boundary=8,R.storage=8):C.isVector3||C.isColor?(R.boundary=16,R.storage=12):C.isVector4?(R.boundary=16,R.storage=16):C.isMatrix3?(R.boundary=48,R.storage=48):C.isMatrix4?(R.boundary=64,R.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),R}function M(C){let R=C.target;R.removeEventListener("dispose",M);let b=a.indexOf(R.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let C in s)i.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:u,update:d,dispose:g}}var Zs=class{constructor(t={}){let{canvas:e=ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let y=new Uint32Array(4),S=new Int32Array(4),M=null,g=null,C=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,L=!1;this._outputColorSpace=ke;let P=0,F=0,O=null,A=-1,E=null,N=new de,G=new de,Y=null,J=new Xt(0),$=0,Q=e.width,ot=e.height,K=1,yt=null,vt=null,St=new de(0,0,Q,ot),Dt=new de(0,0,Q,ot),Ht=!1,Kt=new Bi,Yt=!1,et=!1,ct=new pe,wt=new k,Lt=new de,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function te(){return O===null?K:1}let D=n;function lt(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){let H="webgl2";if(D=lt(H,T),D===null)throw lt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let j,it,nt,xt,dt,c,_,v,x,m,I,w,B,U,tt,W,rt,ht,Z,st,bt,ft,ut,Ft;function z(){j=new im(D),j.init(),ft=new U0(D,j),it=new $p(D,j,t,ft),nt=new L0(D,j),it.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),xt=new am(D),dt=new y0,c=new D0(D,j,nt,dt,it,ft,xt),_=new Qp(b),v=new nm(b),x=new ud(D),ut=new Zp(D,x),m=new sm(D,x,xt,ut),I=new lm(D,m,x,xt),Z=new om(D,it,c),W=new Kp(dt),w=new x0(b,_,v,j,it,ut,W),B=new B0(b,dt),U=new M0,tt=new w0(j),ht=new Yp(b,_,v,nt,I,h,u),rt=new I0(b,I,it),Ft=new z0(D,xt,it,nt),st=new Jp(D,j,xt),bt=new rm(D,j,xt),xt.programs=w.programs,b.capabilities=it,b.extensions=j,b.properties=dt,b.renderLists=U,b.shadowMap=rt,b.state=nt,b.info=xt}z();let _t=new Al(b,D);this.xr=_t,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=j.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=j.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(Q,ot,!1))},this.getSize=function(T){return T.set(Q,ot)},this.setSize=function(T,H,X=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,ot=H,e.width=Math.floor(T*K),e.height=Math.floor(H*K),X===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Q*K,ot*K).floor()},this.setDrawingBufferSize=function(T,H,X){Q=T,ot=H,K=X,e.width=Math.floor(T*X),e.height=Math.floor(H*X),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(St)},this.setViewport=function(T,H,X,q){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,H,X,q),nt.viewport(N.copy(St).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(Dt)},this.setScissor=function(T,H,X,q){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,H,X,q),nt.scissor(G.copy(Dt).multiplyScalar(K).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(T){nt.setScissorTest(Ht=T)},this.setOpaqueSort=function(T){yt=T},this.setTransparentSort=function(T){vt=T},this.getClearColor=function(T){return T.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,X=!0){let q=0;if(T){let V=!1;if(O!==null){let gt=O.texture.format;V=gt===ma||gt===pa||gt===fa}if(V){let gt=O.texture.type,At=gt===en||gt===Xn||gt===Xi||gt===Yi||gt===ua||gt===da,It=ht.getClearColor(),Rt=ht.getClearAlpha(),zt=It.r,kt=It.g,Ut=It.b;At?(y[0]=zt,y[1]=kt,y[2]=Ut,y[3]=Rt,D.clearBufferuiv(D.COLOR,0,y)):(S[0]=zt,S[1]=kt,S[2]=Ut,S[3]=Rt,D.clearBufferiv(D.COLOR,0,S))}else q|=D.COLOR_BUFFER_BIT}H&&(q|=D.DEPTH_BUFFER_BIT),X&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),ht.dispose(),U.dispose(),tt.dispose(),dt.dispose(),_.dispose(),v.dispose(),I.dispose(),ut.dispose(),Ft.dispose(),w.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",sn),_t.removeEventListener("sessionend",Hl),Yn.stop()};function Mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let T=xt.autoReset,H=rt.enabled,X=rt.autoUpdate,q=rt.needsUpdate,V=rt.type;z(),xt.autoReset=T,rt.enabled=H,rt.autoUpdate=X,rt.needsUpdate=q,rt.type=V}function mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function at(T){let H=T.target;H.removeEventListener("dispose",at),Pt(H)}function Pt(T){Vt(T),dt.remove(T)}function Vt(T){let H=dt.get(T).programs;H!==void 0&&(H.forEach(function(X){w.releaseProgram(X)}),T.isShaderMaterial&&w.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,X,q,V,gt){H===null&&(H=Tt);let At=V.isMesh&&V.matrixWorld.determinant()<0,It=tu(T,H,X,q,V);nt.setMaterial(q,At);let Rt=X.index,zt=1;if(q.wireframe===!0){if(Rt=m.getWireframeAttribute(X),Rt===void 0)return;zt=2}let kt=X.drawRange,Ut=X.attributes.position,Zt=kt.start*zt,ie=(kt.start+kt.count)*zt;gt!==null&&(Zt=Math.max(Zt,gt.start*zt),ie=Math.min(ie,(gt.start+gt.count)*zt)),Rt!==null?(Zt=Math.max(Zt,0),ie=Math.min(ie,Rt.count)):Ut!=null&&(Zt=Math.max(Zt,0),ie=Math.min(ie,Ut.count));let fe=ie-Zt;if(fe<0||fe===1/0)return;ut.setup(V,q,It,X,Rt);let oe,se=st;if(Rt!==null&&(oe=x.get(Rt),se=bt,se.setIndex(oe)),V.isMesh)q.wireframe===!0?(nt.setLineWidth(q.wireframeLinewidth*te()),se.setMode(D.LINES)):se.setMode(D.TRIANGLES);else if(V.isLine){let Ot=q.linewidth;Ot===void 0&&(Ot=1),nt.setLineWidth(Ot*te()),V.isLineSegments?se.setMode(D.LINES):V.isLineLoop?se.setMode(D.LINE_LOOP):se.setMode(D.LINE_STRIP)}else V.isPoints?se.setMode(D.POINTS):V.isSprite&&se.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Li("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))se.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ot=V._multiDrawStarts,ce=V._multiDrawCounts,Qt=V._multiDrawCount,Fe=Rt?x.get(Rt).bytesPerElement:1,_i=dt.get(q).currentProgram.getUniforms();for(let Oe=0;Oe<Qt;Oe++)_i.setValue(D,"_gl_DrawID",Oe),se.render(Ot[Oe]/Fe,ce[Oe])}else if(V.isInstancedMesh)se.renderInstances(Zt,fe,V.count);else if(X.isInstancedBufferGeometry){let Ot=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ce=Math.min(X.instanceCount,Ot);se.renderInstances(Zt,fe,ce)}else se.render(Zt,fe)};function ae(T,H,X){T.transparent===!0&&T.side===cn&&T.forceSinglePass===!1?(T.side=ve,T.needsUpdate=!0,tr(T,H,X),T.side=vn,T.needsUpdate=!0,tr(T,H,X),T.side=cn):tr(T,H,X)}this.compile=function(T,H,X=null){X===null&&(X=T),g=tt.get(X),g.init(H),R.push(g),X.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),T!==X&&T.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights();let q=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let gt=V.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let It=gt[At];ae(It,X,V),q.add(It)}else ae(gt,X,V),q.add(gt)}),g=R.pop(),q},this.compileAsync=function(T,H,X=null){let q=this.compile(T,H,X);return new Promise(V=>{function gt(){if(q.forEach(function(At){dt.get(At).currentProgram.isReady()&&q.delete(At)}),q.size===0){V(T);return}setTimeout(gt,10)}j.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let ee=null;function fn(T){ee&&ee(T)}function sn(){Yn.stop()}function Hl(){Yn.start()}let Yn=new Nh;Yn.setAnimationLoop(fn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(T){ee=T,_t.setAnimationLoop(T),T===null?Yn.stop():Yn.start()},_t.addEventListener("sessionstart",sn),_t.addEventListener("sessionend",Hl),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(H),H=_t.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,H,O),g=tt.get(T,R.length),g.init(H),R.push(g),ct.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Kt.setFromProjectionMatrix(ct,Ke,H.reversedDepth),et=this.localClippingEnabled,Yt=W.init(this.clippingPlanes,et),M=U.get(T,C.length),M.init(),C.push(M),_t.enabled===!0&&_t.isPresenting===!0){let gt=b.xr.getDepthSensingMesh();gt!==null&&eo(gt,H,-1/0,b.sortObjects)}eo(T,H,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(yt,vt),Bt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Bt&&ht.addToRenderList(M,T),this.info.render.frame++,Yt===!0&&W.beginShadows();let X=g.state.shadowsArray;rt.render(X,T,H),Yt===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=M.opaque,V=M.transmissive;if(g.setupLights(),H.isArrayCamera){let gt=H.cameras;if(V.length>0)for(let At=0,It=gt.length;At<It;At++){let Rt=gt[At];Gl(q,V,T,Rt)}Bt&&ht.render(T);for(let At=0,It=gt.length;At<It;At++){let Rt=gt[At];Vl(M,T,Rt,Rt.viewport)}}else V.length>0&&Gl(q,V,T,H),Bt&&ht.render(T),Vl(M,T,H);O!==null&&F===0&&(c.updateMultisampleRenderTarget(O),c.updateRenderTargetMipmap(O)),T.isScene===!0&&T.onAfterRender(b,T,H),ut.resetDefaultState(),A=-1,E=null,R.pop(),R.length>0?(g=R[R.length-1],Yt===!0&&W.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,C.pop(),C.length>0?M=C[C.length-1]:M=null};function eo(T,H,X,q){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Kt.intersectsSprite(T)){q&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);let At=I.update(T),It=T.material;It.visible&&M.push(T,At,It,X,Lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Kt.intersectsObject(T))){let At=I.update(T),It=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Lt.copy(At.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(It)){let Rt=At.groups;for(let zt=0,kt=Rt.length;zt<kt;zt++){let Ut=Rt[zt],Zt=It[Ut.materialIndex];Zt&&Zt.visible&&M.push(T,At,Zt,X,Lt.z,Ut)}}else It.visible&&M.push(T,At,It,X,Lt.z,null)}}let gt=T.children;for(let At=0,It=gt.length;At<It;At++)eo(gt[At],H,X,q)}function Vl(T,H,X,q){let V=T.opaque,gt=T.transmissive,At=T.transparent;g.setupLightsView(X),Yt===!0&&W.setGlobalState(b.clippingPlanes,X),q&&nt.viewport(N.copy(q)),V.length>0&&js(V,H,X),gt.length>0&&js(gt,H,X),At.length>0&&js(At,H,X),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Gl(T,H,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[q.id]===void 0&&(g.state.transmissionRenderTarget[q.id]=new an(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?qi:en,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let gt=g.state.transmissionRenderTarget[q.id],At=q.viewport||N;gt.setSize(At.z*b.transmissionResolutionScale,At.w*b.transmissionResolutionScale);let It=b.getRenderTarget(),Rt=b.getActiveCubeFace(),zt=b.getActiveMipmapLevel();b.setRenderTarget(gt),b.getClearColor(J),$=b.getClearAlpha(),$<1&&b.setClearColor(16777215,.5),b.clear(),Bt&&ht.render(X);let kt=b.toneMapping;b.toneMapping=Tn;let Ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),g.setupLightsView(q),Yt===!0&&W.setGlobalState(b.clippingPlanes,q),js(T,X,q),c.updateMultisampleRenderTarget(gt),c.updateRenderTargetMipmap(gt),j.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ie=0,fe=H.length;ie<fe;ie++){let oe=H[ie],se=oe.object,Ot=oe.geometry,ce=oe.material,Qt=oe.group;if(ce.side===cn&&se.layers.test(q.layers)){let Fe=ce.side;ce.side=ve,ce.needsUpdate=!0,Wl(se,X,q,Ot,ce,Qt),ce.side=Fe,ce.needsUpdate=!0,Zt=!0}}Zt===!0&&(c.updateMultisampleRenderTarget(gt),c.updateRenderTargetMipmap(gt))}b.setRenderTarget(It,Rt,zt),b.setClearColor(J,$),Ut!==void 0&&(q.viewport=Ut),b.toneMapping=kt}function js(T,H,X){let q=H.isScene===!0?H.overrideMaterial:null;for(let V=0,gt=T.length;V<gt;V++){let At=T[V],It=At.object,Rt=At.geometry,zt=At.group,kt=At.material;kt.allowOverride===!0&&q!==null&&(kt=q),It.layers.test(X.layers)&&Wl(It,H,X,Rt,kt,zt)}}function Wl(T,H,X,q,V,gt){T.onBeforeRender(b,H,X,q,V,gt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(b,H,X,q,T,gt),V.transparent===!0&&V.side===cn&&V.forceSinglePass===!1?(V.side=ve,V.needsUpdate=!0,b.renderBufferDirect(X,H,q,V,T,gt),V.side=vn,V.needsUpdate=!0,b.renderBufferDirect(X,H,q,V,T,gt),V.side=cn):b.renderBufferDirect(X,H,q,V,T,gt),T.onAfterRender(b,H,X,q,V,gt)}function tr(T,H,X){H.isScene!==!0&&(H=Tt);let q=dt.get(T),V=g.state.lights,gt=g.state.shadowsArray,At=V.state.version,It=w.getParameters(T,V.state,gt,H,X),Rt=w.getProgramCacheKey(It),zt=q.programs;q.environment=T.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(T.isMeshStandardMaterial?v:_).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",at),zt=new Map,q.programs=zt);let kt=zt.get(Rt);if(kt!==void 0){if(q.currentProgram===kt&&q.lightsStateVersion===At)return ql(T,It),kt}else It.uniforms=w.getUniforms(T),T.onBeforeCompile(It,b),kt=w.acquireProgram(It,Rt),zt.set(Rt,kt),q.uniforms=It.uniforms;let Ut=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=W.uniform),ql(T,It),q.needsLights=nu(T),q.lightsStateVersion=At,q.needsLights&&(Ut.ambientLightColor.value=V.state.ambient,Ut.lightProbe.value=V.state.probe,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.directionalShadowMap.value=V.state.directionalShadowMap,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotShadowMap.value=V.state.spotShadowMap,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMap.value=V.state.pointShadowMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=kt,q.uniformsList=null,kt}function Xl(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Qi.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function ql(T,H){let X=dt.get(T);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.batchingColor=H.batchingColor,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.instancingMorph=H.instancingMorph,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}function tu(T,H,X,q,V){H.isScene!==!0&&(H=Tt),c.resetTextureUnits();let gt=H.fog,At=q.isMeshStandardMaterial?H.environment:null,It=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ii,Rt=(q.isMeshStandardMaterial?v:_).get(q.envMap||At),zt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,kt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,ie=!!X.morphAttributes.color,fe=Tn;q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(fe=b.toneMapping);let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,se=oe!==void 0?oe.length:0,Ot=dt.get(q),ce=g.state.lights;if(Yt===!0&&(et===!0||T!==E)){let we=T===E&&q.id===A;W.setState(q,T,we)}let Qt=!1;q.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==ce.state.version||Ot.outputColorSpace!==It||V.isBatchedMesh&&Ot.batching===!1||!V.isBatchedMesh&&Ot.batching===!0||V.isBatchedMesh&&Ot.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ot.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ot.instancing===!1||!V.isInstancedMesh&&Ot.instancing===!0||V.isSkinnedMesh&&Ot.skinning===!1||!V.isSkinnedMesh&&Ot.skinning===!0||V.isInstancedMesh&&Ot.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ot.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ot.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ot.instancingMorph===!1&&V.morphTexture!==null||Ot.envMap!==Rt||q.fog===!0&&Ot.fog!==gt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==W.numPlanes||Ot.numIntersection!==W.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==kt||Ot.morphTargets!==Ut||Ot.morphNormals!==Zt||Ot.morphColors!==ie||Ot.toneMapping!==fe||Ot.morphTargetsCount!==se)&&(Qt=!0):(Qt=!0,Ot.__version=q.version);let Fe=Ot.currentProgram;Qt===!0&&(Fe=tr(q,H,V));let _i=!1,Oe=!1,rs=!1,he=Fe.getUniforms(),We=Ot.uniforms;if(nt.useProgram(Fe.program)&&(_i=!0,Oe=!0,rs=!0),q.id!==A&&(A=q.id,Oe=!0),_i||E!==T){nt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(D,"projectionMatrix",T.projectionMatrix),he.setValue(D,"viewMatrix",T.matrixWorldInverse);let Ie=he.map.cameraPosition;Ie!==void 0&&Ie.setValue(D,wt.setFromMatrixPosition(T.matrixWorld)),it.logarithmicDepthBuffer&&he.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&he.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,Oe=!0,rs=!0)}if(V.isSkinnedMesh){he.setOptional(D,V,"bindMatrix"),he.setOptional(D,V,"bindMatrixInverse");let we=V.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),he.setValue(D,"boneTexture",we.boneTexture,c))}V.isBatchedMesh&&(he.setOptional(D,V,"batchingTexture"),he.setValue(D,"batchingTexture",V._matricesTexture,c),he.setOptional(D,V,"batchingIdTexture"),he.setValue(D,"batchingIdTexture",V._indirectTexture,c),he.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&he.setValue(D,"batchingColorTexture",V._colorsTexture,c));let Xe=X.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&Z.update(V,X,Fe),(Oe||Ot.receiveShadow!==V.receiveShadow)&&(Ot.receiveShadow=V.receiveShadow,he.setValue(D,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(We.envMap.value=Rt,We.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(We.envMapIntensity.value=H.environmentIntensity),Oe&&(he.setValue(D,"toneMappingExposure",b.toneMappingExposure),Ot.needsLights&&eu(We,rs),gt&&q.fog===!0&&B.refreshFogUniforms(We,gt),B.refreshMaterialUniforms(We,q,K,ot,g.state.transmissionRenderTarget[T.id]),Qi.upload(D,Xl(Ot),We,c)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Qi.upload(D,Xl(Ot),We,c),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&he.setValue(D,"center",V.center),he.setValue(D,"modelViewMatrix",V.modelViewMatrix),he.setValue(D,"normalMatrix",V.normalMatrix),he.setValue(D,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let we=q.uniformsGroups;for(let Ie=0,no=we.length;Ie<no;Ie++){let Zn=we[Ie];Ft.update(Zn,Fe),Ft.bind(Zn,Fe)}}return Fe}function eu(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function nu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(T,H,X){let q=dt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),dt.get(T.texture).__webglTexture=H,dt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let X=dt.get(T);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0};let iu=D.createFramebuffer();this.setRenderTarget=function(T,H=0,X=0){O=T,P=H,F=X;let q=!0,V=null,gt=!1,At=!1;if(T){let Rt=dt.get(T);if(Rt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Rt.__webglFramebuffer===void 0)c.setupRenderTarget(T);else if(Rt.__hasExternalTextures)c.rebindTextures(T,dt.get(T.texture).__webglTexture,dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(Rt.__boundDepthTexture!==Ut){if(Ut!==null&&dt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");c.setupDepthRenderbuffer(T)}}let zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(At=!0);let kt=dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?V=kt[H][X]:V=kt[H],gt=!0):T.samples>0&&c.useMultisampledRTT(T)===!1?V=dt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?V=kt[X]:V=kt,N.copy(T.viewport),G.copy(T.scissor),Y=T.scissorTest}else N.copy(St).multiplyScalar(K).floor(),G.copy(Dt).multiplyScalar(K).floor(),Y=Ht;if(X!==0&&(V=iu),nt.bindFramebuffer(D.FRAMEBUFFER,V)&&q&&nt.drawBuffers(T,V),nt.viewport(N),nt.scissor(G),nt.setScissorTest(Y),gt){let Rt=dt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Rt.__webglTexture,X)}else if(At){let Rt=H;for(let zt=0;zt<T.textures.length;zt++){let kt=dt.get(T.textures[zt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+zt,kt.__webglTexture,X,Rt)}}else if(T!==null&&X!==0){let Rt=dt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,X)}A=-1},this.readRenderTargetPixels=function(T,H,X,q,V,gt,At,It=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Rt=Rt[At]),Rt){nt.bindFramebuffer(D.FRAMEBUFFER,Rt);try{let zt=T.textures[It],kt=zt.format,Ut=zt.type;if(!it.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-q&&X>=0&&X<=T.height-V&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(H,X,q,V,ft.convert(kt),ft.convert(Ut),gt))}finally{let zt=O!==null?dt.get(O).__webglFramebuffer:null;nt.bindFramebuffer(D.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,H,X,q,V,gt,At,It=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Rt=Rt[At]),Rt)if(H>=0&&H<=T.width-q&&X>=0&&X<=T.height-V){nt.bindFramebuffer(D.FRAMEBUFFER,Rt);let zt=T.textures[It],kt=zt.format,Ut=zt.type;if(!it.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.bufferData(D.PIXEL_PACK_BUFFER,gt.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(H,X,q,V,ft.convert(kt),ft.convert(Ut),0);let ie=O!==null?dt.get(O).__webglFramebuffer:null;nt.bindFramebuffer(D.FRAMEBUFFER,ie);let fe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await sh(D,fe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,gt),D.deleteBuffer(Zt),D.deleteSync(fe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,X=0){let q=Math.pow(2,-X),V=Math.floor(T.image.width*q),gt=Math.floor(T.image.height*q),At=H!==null?H.x:0,It=H!==null?H.y:0;c.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,At,It,V,gt),nt.unbindTexture()};let su=D.createFramebuffer(),ru=D.createFramebuffer();this.copyTextureToTexture=function(T,H,X=null,q=null,V=0,gt=null){gt===null&&(V!==0?(Li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=V,V=0):gt=0);let At,It,Rt,zt,kt,Ut,Zt,ie,fe,oe=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(X!==null)At=X.max.x-X.min.x,It=X.max.y-X.min.y,Rt=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,kt=X.min.y,Ut=X.isBox3?X.min.z:0;else{let Xe=Math.pow(2,-V);At=Math.floor(oe.width*Xe),It=Math.floor(oe.height*Xe),T.isDataArrayTexture?Rt=oe.depth:T.isData3DTexture?Rt=Math.floor(oe.depth*Xe):Rt=1,zt=0,kt=0,Ut=0}q!==null?(Zt=q.x,ie=q.y,fe=q.z):(Zt=0,ie=0,fe=0);let se=ft.convert(H.format),Ot=ft.convert(H.type),ce;H.isData3DTexture?(c.setTexture3D(H,0),ce=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(c.setTexture2DArray(H,0),ce=D.TEXTURE_2D_ARRAY):(c.setTexture2D(H,0),ce=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let Qt=D.getParameter(D.UNPACK_ROW_LENGTH),Fe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),_i=D.getParameter(D.UNPACK_SKIP_PIXELS),Oe=D.getParameter(D.UNPACK_SKIP_ROWS),rs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,oe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,oe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);let he=T.isDataArrayTexture||T.isData3DTexture,We=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let Xe=dt.get(T),we=dt.get(H),Ie=dt.get(Xe.__renderTarget),no=dt.get(we.__renderTarget);nt.bindFramebuffer(D.READ_FRAMEBUFFER,Ie.__webglFramebuffer),nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,no.__webglFramebuffer);for(let Zn=0;Zn<Rt;Zn++)he&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.get(T).__webglTexture,V,Ut+Zn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.get(H).__webglTexture,gt,fe+Zn)),D.blitFramebuffer(zt,kt,At,It,Zt,ie,At,It,D.DEPTH_BUFFER_BIT,D.NEAREST);nt.bindFramebuffer(D.READ_FRAMEBUFFER,null),nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||dt.has(T)){let Xe=dt.get(T),we=dt.get(H);nt.bindFramebuffer(D.READ_FRAMEBUFFER,su),nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ru);for(let Ie=0;Ie<Rt;Ie++)he?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xe.__webglTexture,V,Ut+Ie):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xe.__webglTexture,V),We?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.__webglTexture,gt,fe+Ie):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,we.__webglTexture,gt),V!==0?D.blitFramebuffer(zt,kt,At,It,Zt,ie,At,It,D.COLOR_BUFFER_BIT,D.NEAREST):We?D.copyTexSubImage3D(ce,gt,Zt,ie,fe+Ie,zt,kt,At,It):D.copyTexSubImage2D(ce,gt,Zt,ie,zt,kt,At,It);nt.bindFramebuffer(D.READ_FRAMEBUFFER,null),nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else We?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(ce,gt,Zt,ie,fe,At,It,Rt,se,Ot,oe.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(ce,gt,Zt,ie,fe,At,It,Rt,se,oe.data):D.texSubImage3D(ce,gt,Zt,ie,fe,At,It,Rt,se,Ot,oe):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,gt,Zt,ie,At,It,se,Ot,oe.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,gt,Zt,ie,oe.width,oe.height,se,oe.data):D.texSubImage2D(D.TEXTURE_2D,gt,Zt,ie,At,It,se,Ot,oe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Fe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_i),D.pixelStorei(D.UNPACK_SKIP_ROWS,Oe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,rs),gt===0&&H.generateMipmaps&&D.generateMipmap(ce),nt.unbindTexture()},this.initRenderTarget=function(T){dt.get(T).__webglFramebuffer===void 0&&c.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?c.setTextureCube(T,0):T.isData3DTexture?c.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?c.setTexture2DArray(T,0):c.setTexture2D(T,0),nt.unbindTexture()},this.resetState=function(){P=0,F=0,O=null,nt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};async function kh(i,t=[]){try{await Promise.all([document.fonts.load("900 40px Nunito"),document.fonts.load('900 40px "M PLUS Rounded 1c"')])}catch{}let e;try{if(e=new Zs({canvas:document.createElement("canvas"),antialias:!1,alpha:!0}),!e.getContext())return null}catch{return null}let n={bg:1318936,deep:2175783,mid:3494465,sage:11913626,matcha:13623720,mint:15332827,cream:15263699,pink:15118274,ink:725518,tan:14272928,dark:989715},s=1,r=()=>{s|=0,s=s+1831565813|0;let c=Math.imul(s^s>>>15,1|s);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296},a=new Oi(new Uint8Array([115,115,115,255,170,170,170,255,225,225,225,255,255,255,255,255]),4,1,Ce);a.minFilter=a.magFilter=be,a.needsUpdate=!0;let o=new Oi(Uint8Array.from({length:1024*4},(c,_)=>_%4===3?255:226+(_>>2)*7919%30),32,32,Ce);o.minFilter=o.magFilter=He,o.needsUpdate=!0;let u=new Os({vertexColors:!0,gradientMap:a,map:o}),d=new Bn({color:725518,side:ve});d.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position * 1.025 + normalize(position) * 0.012;")};function p(c,_,v=.05,x){let m=c.index?c.toNonIndexed():c;m.computeVertexNormals();let I=m.attributes.position.count,w=m.attributes.normal,B=new Float32Array(I*3),U=new Xt(_),tt=new Xt(x??_),W=new Xt;for(let rt=0;rt<I;rt+=3){W.copy(x!==void 0&&Math.abs(w.getZ(rt))<.8?tt:U).offsetHSL(0,0,0);for(let ht=0;ht<3;ht++)B[(rt+ht)*3]=W.r,B[(rt+ht)*3+1]=W.g,B[(rt+ht)*3+2]=W.b}return m.setAttribute("color",new Re(B,3)),m}let l=(c,_,v,x=0,m=0,I=0,w,B)=>{let U=new Te(p(_,v,w,B),u);return U.position.set(x,m,I),c.add(U),U},f=(c,_,v,x=0,m=0,I=0)=>{let w=new Te(_,new Bn({color:v}));return w.position.set(x,m,I),c.add(w),w},h=(c,_,v)=>new zn(c,_,v),y=(c,_,v,x=8)=>new zi(c,_,v,x),S=(c,_=0)=>new Us(c,_);function M(c,_=1){let v=[[0,.85],[.2,.84],[.38,.76],[.5,.6],[.52,.42],[.44,.22],[.34,.08],[.33,-.04],[.4,-.2],[.54,-.36],[.62,-.55],[.58,-.74],[.4,-.85],[.18,-.88],[0,-.88]],x=[...v.map(([W,rt])=>new pt(W,rt)),...v.slice(1,-1).reverse().map(([W,rt])=>new pt(-W,rt))],m=new kn(new bn(x),{depth:.26,bevelEnabled:!1,curveSegments:1});m.translate(0,0,-.13);let I=new Nt;I.scale.setScalar(_),c.add(I);let w=10902060,B=6961440,U=1511693;l(I,m,w,0,0,0,.05,B),l(I,h(.15,1.2,.13),B,0,1.35,0),l(I,h(.17,1.55,.05),U,0,1.1,.18,0);for(let W of[-1,1]){let rt=l(I,h(.045,.3,.02),U,W*.2,-.05,.2,0);rt.rotation.z=W*.18}l(I,h(.22,.34,.15),B,0,2.08,0);for(let W of[1.98,2.1])for(let rt of[-1,1])l(I,h(.09,.06,.07),U,rt*.13,W,0,0);l(I,S(.17),w,0,2.3,0,0),l(I,h(.3,.05,.12),n.cream,0,-.2,.25,0),l(I,h(.15,.42,.05),U,0,-.62,.2,0),l(I,new Vi(.16,6,4),U,-.28,-.7,.22,0);let tt=l(I,h(.04,2.3,.04),4860952,.72,.15,.24,0);return tt.rotation.z=.1,f(I,h(.02,2,.02),n.cream,.71,.15,.27).rotation.z=.1,I}let g={viola:c=>M(c),successor:c=>{l(c,h(3,.14,1.5),n.mid,0,.07,0),l(c,h(.5,.12,.4),n.dark,-.6,.2,.1,0),l(c,h(1.9,1.3,.22),n.deep,-.55,1.45,-.2),f(c,h(1.65,1.05,.04),n.dark,-.55,1.45,-.08);for(let v=0;v<4;v++)f(c,h(1-v*.15,.1,.02),v===3?n.pink:n.matcha,-.85+(.5-v*.08)*0-0+(1-v*.15)*0-0,1.75-v*.24,-.05);l(c,h(.3,.5,.25),n.mid,-.55,.6,-.2),l(c,h(.9,.1,.5),n.mid,-.55,.18,-.2);let _=new Nt;_.position.set(1.05,.14,.1),_.rotation.y=-.5,c.add(_),l(_,h(.6,.7,.42),n.sage,0,.7,0,.03),l(_,h(.7,.5,.5),n.matcha,0,1.3,0,.03),f(_,h(.14,.16,.04),n.dark,-.16,1.34,.26),f(_,h(.14,.16,.04),n.dark,.16,1.34,.26),f(_,h(.3,.05,.04),n.pink,0,1.14,.26),l(_,y(.03,.03,.35,5),n.deep,0,1.72,0,0),l(_,S(.08),n.pink,0,1.94,0,0);for(let v of[-1,1])l(_,h(.14,.55,.16),n.sage,v*.4,.75,0,0),l(_,h(.2,.3,.24),n.mid,v*.17,.15,0,0)},teraton:c=>{l(c,h(2.2,1.9,1.5),n.tan,0,1.15,0),l(c,h(1.5,1.3,1),n.tan,0,1.1,-1.1,.06),f(c,h(1.75,1.45,.05),n.dark,0,1.25,.78),f(c,S(.28),n.matcha,0,1.55,.82),f(c,y(.22,.3,.6,6),n.matcha,0,1,.82),f(c,h(1.4,.05,.02),n.pink,0,.68,.82),l(c,y(.08,.08,.08,6),n.pink,.85,.35,.78),l(c,h(2.4,.2,1.7),n.mid,0,.1,0),l(c,h(1.9,.12,.6),n.cream,0,.26,1.3,0),f(c,h(1.6,.04,.3),n.dark,0,.33,1.3);for(let[_,v,x]of[[0,1.25,1.95],[0,2.18,1.95]])l(c,h(x,.1,1.62),n.tan,_,v+(v>2?0:-1.2),0,0)},gym:c=>{l(c,h(3,.12,1.8),n.mid,0,.06,0),l(c,h(2.8,.04,.08),14726730,0,.13,.75,0);for(let v of[-.7,.7]){l(c,h(.12,.75,.16),n.dark,v,.5,-.35,0);let x=l(c,h(.3,.08,.2),n.dark,v,.92,-.35,0)}let _=new Nt;_.position.set(0,1.1,-.35),c.add(_),l(_,y(.09,.09,2,8),n.cream,0,0,0,0).rotation.z=Math.PI/2;for(let v of[-1,1])l(_,y(.46,.46,.46,6),n.deep,v*.95,0,0,0).rotation.z=Math.PI/2,l(_,y(.34,.34,.14,6),n.matcha,v*1.24,0,0,0).rotation.z=Math.PI/2,l(_,y(.47,.47,.06,6),n.pink,v*.66,0,0,0).rotation.z=Math.PI/2;l(c,S(.42,1),n.pink,.9,.5,.5,.03),l(c,new Hn(.22,.06,5,8),n.pink,.9,1,.5,0)},paws:c=>{l(c,S(.95,1),n.pink,0,.9,0,.05).scale.set(1,.8,.9),[[-.95,1.65,.3],[-.38,2,.36],[.38,2,.36],[.95,1.65,.3]].forEach(([_,v,x],m)=>l(c,S(x,1),n.pink,_,v-.35,0,.05).scale.set(1,1.2,.9)),l(c,y(1.2,1.3,.14,8),n.mid,0,.07,0)},shield:c=>{let _=new bn([new pt(0,1.3),new pt(1,1),new pt(1,.1),new pt(.55,-.6),new pt(0,-1.1),new pt(-.55,-.6),new pt(-1,.1),new pt(-1,1)]),v=new kn(_,{depth:.3,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:1,curveSegments:1});v.translate(0,0,-.15),l(c,v,n.matcha,0,1.6,0,.05,n.sage),f(c,y(.22,.22,.1,8),n.dark,0,1.85,.42).rotation.x=Math.PI/2,f(c,h(.14,.5,.06),n.dark,0,1.45,.42),l(c,y(1.1,1.2,.14,8),n.mid,0,.07,0)},face:c=>{l(c,S(1.05,1),n.cream,0,1.4,0,.04),f(c,h(.22,.3,.06),n.dark,-.38,1.65,.98),f(c,h(.22,.3,.06),n.dark,.38,1.65,.98),[[-.5,1],[-.25,.88],[0,.84],[.25,.88],[.5,1]].forEach(([_,v])=>f(c,h(.2,.12,.06),n.pink,_,v+.05,.98));for(let[_,v]of[[-1,1],[1,1],[-1,-1],[1,-1]])f(c,h(.5,.08,.06),n.matcha,_*1.1-_*.2,1.4+v*1.15,1.05),f(c,h(.08,.5,.06),n.matcha,_*1.3,1.4+v*.95,1.05);l(c,y(.9,1,.14,8),n.mid,0,.07,0)},vinyl:c=>{l(c,h(2.8,.3,2.3),n.deep,0,.15,0),l(c,y(1.05,1.05,.08,16),n.mid,-.1,.34,.05,0),l(c,y(.98,.98,.05,16),n.dark,-.1,.4,.05,0);for(let x of[.78,.58])f(c,new Hn(x,.012,3,20),n.deep,-.1,.43,.05).rotation.x=Math.PI/2;l(c,y(.33,.33,.05,12),n.pink,-.1,.44,.05,0),f(c,y(.05,.05,.1,6),n.cream,-.1,.5,.05);let _=new Nt;_.position.set(1.05,.3,-.8),_.rotation.y=.75,c.add(_),l(_,y(.16,.2,.2,8),n.cream,0,.1,0,0),l(_,h(.06,.06,1.35),n.cream,0,.3,.62,0),l(_,h(.16,.05,.22),n.pink,0,.28,1.35,0);let v=l(c,h(1.35,1.35,.06),n.cream,-.75,1,-1,0);v.rotation.set(-.12,.3,0),f(v,y(.5,.5,.02,14),n.dark,0,0,.04).rotation.x=Math.PI/2,f(v,y(.17,.17,.03,10),n.pink,0,0,.05).rotation.x=Math.PI/2},ship:c=>{let _=new bn;_.moveTo(-1.7,-.4),_.lineTo(1,-.42),_.lineTo(1.9,0),_.lineTo(1,.42),_.lineTo(-1.7,.4),_.closePath();let v=new kn(_,{depth:.5,bevelEnabled:!1});v.rotateX(-Math.PI/2),l(c,v,n.sage,0,.12,0,.04,n.mid),l(c,h(3.4,.1,.7),n.pink,0,.2,0,0),l(c,h(3,.05,.6),n.tan,-.1,.64,0,0);for(let[x,m]of[[1,1],[-1.15,-1]]){l(c,y(.3,.34,.2,8),n.mid,x,.76,0,0);for(let I of[-.1,.1])l(c,h(.75,.07,.07),n.deep,x+m*.45,.84,I,0)}l(c,h(.8,.5,.55),n.cream,-.15,.92,0),l(c,h(.6,.4,.45),n.cream,-.15,1.37,0),l(c,h(.4,.3,.5),n.mint,-.15,1.7,0),f(c,h(.5,.08,.02),n.dark,-.15,1.4,.24),l(c,y(.03,.03,.6,4),n.deep,-.15,2.1,0,0),l(c,h(.3,.05,.05),n.deep,-.15,1.95,0,0),f(c,h(.3,.18,.02),n.pink,0,2.3,0),l(c,y(.15,.19,.5,6),n.deep,-.75,.95,0,0),l(c,h(4,.06,1.7),n.mid,0,.03,0);for(let x=-1;x<=1;x++)f(c,h(.02,.02,1.6),n.matcha,x*1.2,.07,0)},clip:c=>{l(c,h(1.7,2.3,.14),n.tan,0,1.4,0),l(c,h(1.45,2,.08),n.cream,0,1.4,.1,.03),l(c,h(.7,.3,.16),n.deep,0,2.5,.08,0),f(c,h(.15,.5,.04),n.matcha,-.3,1.85,.18).rotation.z=-.7,f(c,h(.15,.9,.04),n.matcha,.08,1.95,.18).rotation.z=.6;for(let _=0;_<3;_++)f(c,h(1-_*.15,.1,.02),_===2?n.pink:n.mid,0,1.2-_*.3,.17);l(c,y(1,1.1,.12,8),n.mid,0,.06,0)},cup:c=>{let _=[[0,0],[.5,0],[.58,.1],[1,.32],[1.2,.72],[1.22,1],[1.14,1],[0,1]].map(([v,x])=>new pt(v,x));l(c,new Ns(_,10),n.cream,0,.1,0,.04,n.sage),l(c,y(1.12,1.12,.04,10),9679967,0,1,0,0),f(c,new Hn(1.17,.04,3,10),n.mint,0,1.1,0).rotation.x=Math.PI/2,f(c,y(.35,.35,.02,8),12047492,-.2,1.13,.1),l(c,y(.1,.12,.7,8),n.tan,1.65,.45,.3,.03),l(c,y(.38,.13,.6,10),n.tan,1.65,1.05,.3,.03),l(c,S(.3,1),n.tan,1.65,1.35,.3,0).scale.y=.5,l(c,y(.3,.32,.05,8),n.mid,1.65,.02,.3,0),l(c,S(.12),n.pink,-1.2,1.7,.3,0)},lab:c=>{l(c,y(1.3,1.4,.14,8),n.mid,0,.07,0);let _=l(c,S(.8,1),n.cream,-.5,1,0,.04);_.scale.y=1.1,l(c,y(.3,.4,.4,6),n.cream,-.5,.35,0,.03);let v=new Te(p(new Vi(.84,9,5,0,6.283,0,1.25),n.sage,.03),u);v.position.set(-.5,1,0),v.scale.y=1.1,c.add(v),f(c,h(.14,.18,.04),n.dark,-.78,1.05,.78),f(c,h(.14,.18,.04),n.dark,-.22,1.05,.78),f(c,h(.26,.05,.04),n.pink,-.5,.8,.78);for(let x=0;x<7;x++){let m=x/7*6.28,I=x?.66:0,w=l(c,S(.07),n.pink,-.5+Math.cos(m)*I*.8,1+Math.sqrt(Math.max(.01,.71-I*I))*1.1*(x?.85:1)+.04,Math.sin(m)*I*.8,0)}l(c,h(1.2,.9,.12),n.deep,1.2,1.15,-.2),f(c,h(1.05,.75,.02),n.dark,1.2,1.15,-.13),l(c,h(.2,.35,.15),n.mid,1.2,.5,-.2),l(c,h(.7,.08,.4),n.mid,1.2,.3,-.2),[.15,.35,.2,.5,.3,.12,.4].forEach((x,m)=>f(c,h(.07,x,.02),m%3?n.matcha:n.pink,.82+m*.12,1.15-.1,-.12))},thesis:c=>{M(c,1),l(c,h(1.3,.95,.1),n.deep,1.45,1.1,-.1),f(c,h(1.15,.8,.02),n.dark,1.45,1.1,-.04),l(c,h(.2,.35,.15),n.mid,1.45,.45,-.1),l(c,h(.7,.08,.4),n.mid,1.45,.25,-.1),[.15,.35,.2,.5,.3,.12,.4].forEach((_,v)=>f(c,h(.07,_,.02),v%3?n.matcha:n.pink,1.1+v*.12,1.1,-.03))},chase:c=>{let _=M(c,.92);_.position.x=-.6;let v=new Nt;v.position.set(-.6,2.65,0),v.rotation.z=.12,c.add(v),l(v,h(.7,.06,.7),n.dark,0,.12,0,0),l(v,y(.22,.26,.16,6),n.dark,0,0,0,0),f(v,y(.03,.03,.35,4),n.pink,.3,0,.3),l(c,h(1.3,.08,.9),n.cream,1.1,.12,.3,0);let x=l(c,h(1.3,.85,.06),n.deep,1.1,.6,-.15,0);x.rotation.x=-.2,f(x,h(1.15,.7,.02),n.dark,0,0,.04),f(x,h(.5,.06,.02),n.matcha,-.2,.15,.05),f(x,h(.7,.06,.02),n.pink,-.1,-.05,.05)},emotion:c=>{l(c,y(1,1.1,.14,8),n.mid,0,.07,0),l(c,y(.08,.1,.7,6),n.deep,0,.5,-.1);let _=l(c,S(1,1),n.tan,0,1.6,0,.04);_.scale.y=1.05,f(c,h(.2,.26,.06),n.dark,-.38,1.72,.94),f(c,h(.2,.26,.06),n.dark,.38,1.72,.94);for(let v of[-1,1])f(c,h(.34,.06,.06),n.dark,v*.38,2.02,.9).rotation.z=v*-.35;for(let[v,x]of[[-.45,1.2],[-.25,1.08],[0,1.04],[.25,1.08],[.45,1.2]])f(c,h(.2,.1,.06),n.dark,v,x,.96);l(c,h(.55,.22,.3),n.deep,0,2.9,0),f(c,y(.08,.08,.1,8),n.matcha,0,2.9,.17).rotation.x=Math.PI/2,[[-1.4,2,n.pink],[1.4,2.2,n.matcha],[-1.2,.9,10473927],[1.3,1,14726730]].forEach(([v,x,m])=>l(c,S(.14),m,v,x,.2,0))},profcheck:c=>{l(c,h(2.4,1.8,.14),n.cream,0,1.25,0),l(c,h(2.4,.3,.16),n.mid,0,2,0);for(let[_,v]of[[-1,n.pink],[-.8,n.matcha],[-.6,n.mint]])f(c,y(.06,.06,.02,8),v,_,2,.09).rotation.x=Math.PI/2;f(c,h(1.2,.12,.02),n.dark,.3,2,.09);for(let _=0;_<3;_++){f(c,h(.9-_*.15,.09,.02),n.deep,-.55,1.55-_*.35,.09);for(let v=0;v<5;v++)f(c,h(.1,.1,.02),v<4-_%2?14726730:13619128,.35+v*.17,1.55-_*.35,.09)}l(c,h(.5,.5,.14),n.pink,1.3,2.4,0),l(c,S(.13),n.pink,1.3,2.75,0,0),l(c,S(.13),n.pink,1.6,2.4,0,0),l(c,y(1.2,1.3,.14,8),n.mid,0,.07,0),l(c,h(.2,.4,.1),n.deep,0,.35,-.1)},tips:c=>{l(c,h(2.7,.14,1.7),n.mid,0,.15,0);for(let _ of[-1,1]){let v=l(c,h(1.2,.1,1.5),n.cream,_*.62,.26,0,0);v.rotation.z=_*-.08;for(let x=0;x<4;x++)f(v,h(.8-x*.1,.04,.02),x===3?n.pink:n.deep,0,.06,-.4+x*.25).rotation.x=Math.PI/2}for(let[_,v]of[[-.9,1],[.9,-1]])for(let x of[1,-1]){let m=f(c,h(.1,.5,.1),n.matcha,_+v*.06,1.65+x*.2,0);m.rotation.z=v*x*-.6}f(c,h(.1,.9,.1),n.pink,0,1.65,0).rotation.z=.35,l(c,h(.18,.6,.04),n.pink,1.2,.2,.85,0)},intern:c=>{l(c,y(1.5,1.6,.14,8),n.mid,0,.07,0),l(c,h(1.5,2.6,1.2),n.cream,0,1.45,0),l(c,h(1.6,.15,1.3),n.deep,0,2.8,0,0),l(c,y(.03,.03,.5,4),n.deep,.4,3.1,0,0),l(c,S(.08),n.pink,.4,3.4,0,0);for(let _=0;_<5;_++)for(let v=0;v<3;v++)f(c,h(.3,.26,.02),(_+v)%3?n.dark:n.matcha,-.45+v*.45,.95+_*.42,.62);l(c,h(.7,.1,.35),n.pink,0,.6,.75,0),f(c,h(.4,.5,.02),n.dark,0,.38,.62),l(c,h(.3,.4,.04),n.pink,1.1,.6,.55,0),f(c,h(.02,.5,.02),n.deep,1.1,1,.55)},mail:c=>{l(c,h(.22,1.7,.22),n.tan,0,.85,0),l(c,h(1.5,.9,1),n.pink,0,2,0,.05),l(c,h(1.4,.15,.9),n.pink,0,2.52,0,.05),f(c,h(1,.1,.05),n.dark,0,2.1,.52);let _=l(c,h(.08,.7,.3),n.matcha,.85,2.35,0,0);_.rotation.z=-.2,l(c,y(.9,1,.14,8),n.mid,0,.07,0),l(c,h(.5,.06,.36),n.cream,-1.1,1.3,.3,0).rotation.z=.3}},C={Experience:c=>{l(c,h(.95,.6,.12),n.mid,0,.55,.2),l(c,h(.4,.14,.12),n.mid,0,.95,.2)},Hackathons:c=>{l(c,h(.24,.72,.1),n.mid,.1,.85,.2).rotation.z=.45,l(c,h(.24,.72,.1),n.mid,-.1,.42,.2).rotation.z=.45},Tools:c=>{l(c,h(.22,1.05,.12),n.mid,-.1,.6,.2).rotation.z=.6,l(c,y(.32,.32,.12,6),n.mid,.32,.95,.2).rotation.x=Math.PI/2}},R=Object.fromEntries(i.map(c=>[c.i,c.model])),b=Object.fromEntries(i.map(c=>[c.i,g[c.model]])),L=1.5,P=c=>(c/6.2832%1+1)%1,F={mail:{ground:15127490,scatter:"cherry",land:"windmill",cart:"cart"},intern:{ground:12175754,scatter:"hedge",land:"tower",cart:"cart"},lab:{ground:n.mint,scatter:"dish",land:"globe",cart:"none"},thesis:{ground:n.sage,scatter:"stand",land:"lantern",cart:"none"},chase:{ground:129e5,scatter:"stand",land:"speakers",cart:"cart"},profcheck:{ground:n.matcha,scatter:"shelf",land:"lantern",cart:"cart"},tips:{ground:11126159,scatter:"shelf",land:"mast",cart:"none"},face:{ground:9416326,scatter:"pine",land:"camera",cart:"none",under:6969925},emotion:{ground:14276256,scatter:"crystal",land:"camera",cart:"none"},successor:{ground:8364170,scatter:"block",land:"mast",cart:"none",under:4938322},teraton:{ground:14272928,scatter:"cactus",land:"globe",cart:"cart",under:11045466},gym:{ground:n.mint,scatter:"plate",land:"pullup",cart:"cart"},paws:{ground:15785163,scatter:"cherry",land:"fountain",cart:"cart"},shield:{ground:10860687,scatter:"crystal",land:"arch",cart:"none",under:6254438},vinyl:{ground:9085071,scatter:"speaker",land:"speakers",cart:"none",under:4938322},ship:{ground:14272928,scatter:"container",land:"lighthouse",cart:"boat",under:7307146},cup:{ground:12113034,scatter:"bamboo",land:"torii",cart:"none"},clip:{ground:n.matcha,scatter:"shelf",land:"windmill",cart:"cart"},viola:{ground:n.sage,scatter:"stand",land:"lantern",cart:"none"}},O={pine:(c,_)=>(l(c,h(.14*_,.4*_,.14*_),n.tan,0,.2*_,0,0),l(c,new tn(.4*_,.85*_,6),n.mid,0,.75*_,0,0)),cherry:(c,_)=>(l(c,h(.12*_,.5*_,.12*_),n.tan,0,.25*_,0,0),l(c,S(.42*_),n.pink,0,.78*_,0,0)),bamboo:(c,_)=>{let v=new Nt;c.add(v);for(let x=0;x<3;x++)l(v,y(.05*_,.05*_,(1+x*.25)*_,5),10273914,(x-1)*.14,(.5+x*.12)*_,x%2*.1,0);return v},crystal:(c,_)=>{let v=new Nt;return c.add(v),l(v,new tn(.2*_,.9*_,5),n.mint,0,.45*_,0,0),l(v,new tn(.14*_,.6*_,5),n.pink,.25*_,.3*_,.1,0).rotation.z=-.3,v},block:(c,_)=>{let v=new Nt;c.add(v),l(v,h(.5*_,(.9+_*.3)*_,.5*_),n.mid,0,.5*_,0,0);for(let x=0;x<3;x++)f(v,h(.3*_,.07,.02),n.matcha,0,(.35+x*.3)*_,.26*_);return v},stand:(c,_)=>{l(c,y(.025,.025,.7*_,4),n.deep,0,.35*_,0,0);let v=l(c,h(.45*_,.3*_,.03),n.cream,0,.8*_,0,0);return v.rotation.x=-.3,v},dish:(c,_)=>{l(c,y(.04,.04,.6*_,5),n.deep,0,.3*_,0,0);let v=l(c,new tn(.3*_,.2*_,8),n.cream,0,.68*_,0,0);return v.rotation.x=Math.PI*.75,v},shelf:(c,_)=>{let v=new Nt;return c.add(v),l(v,h(.6*_,.8*_,.2*_),n.tan,0,.4*_,0,0),[n.pink,n.matcha,n.mint].forEach((x,m)=>f(v,h(.5*_,.1*_,.02),x,0,(.2+m*.25)*_,.11*_)),v},speaker:(c,_)=>{let v=new Nt;return c.add(v),l(v,h(.45*_,.7*_,.35*_),n.dark,0,.35*_,0,0),f(v,y(.14*_,.14*_,.02,8),n.pink,0,.2*_,.18*_).rotation.x=Math.PI/2,f(v,y(.09*_,.09*_,.02,8),n.mid,0,.5*_,.18*_).rotation.x=Math.PI/2,v},container:(c,_)=>{let v=new Nt;return c.add(v),l(v,h(.7*_,.35*_,.35*_),[n.pink,n.matcha,n.tan][Math.floor(_*10)%3],0,.18*_,0,0),l(v,h(.6*_,.3*_,.3*_),n.mid,0,.5*_,0,0),v},plate:(c,_)=>{let v=new Nt;c.add(v);for(let x=0;x<3;x++)l(v,y((.4-x*.08)*_,(.4-x*.08)*_,.1*_,8),x%2?n.pink:n.deep,0,(.06+x*.11)*_,0,0);return v},cactus:(c,_)=>{let v=new Nt;return c.add(v),l(v,y(.1*_,.12*_,.8*_,6),8234602,0,.4*_,0,0),l(v,h(.3*_,.08*_,.08*_),8234602,-.2*_,.5*_,0,0),l(v,h(.08*_,.25*_,.08*_),8234602,-.33*_,.62*_,0,0),v},hedge:(c,_)=>(l(c,h(.5*_,.2*_,.5*_),n.tan,0,.1*_,0,0),l(c,S(.38*_,1),8826479,0,.5*_,0,0))},A={windmill:c=>{l(c,y(.16,.26,.8,6),n.cream,0,.4,0,0),l(c,new tn(.26,.3,6),n.mid,0,.95,0,0);let _=new Nt;return _.position.set(0,.75,.22),c.add(_),l(_,h(.08,.95,.03),n.mint,0,0,0,0),l(_,h(.95,.08,.03),n.mint,0,0,0,0),v=>{_.rotation.z=v*2}},lighthouse:c=>{l(c,y(.2,.32,1.3,8),n.cream,0,.65,0,0);for(let v of[.35,.85])l(c,y(.24-v*.08,.27-v*.08,.18,8),n.pink,0,v,0,0);l(c,y(.3,.3,.1,8),n.deep,0,1.35,0,0),f(c,y(.15,.15,.25,6),n.matcha,0,1.5,0),l(c,new tn(.28,.3,8),n.deep,0,1.78,0,0);let _=new Nt;return _.position.y=1.5,c.add(_),f(_,h(.9,.06,.12),n.matcha,.55,0,0),v=>{_.rotation.y=v*2}},mast:c=>{l(c,y(.04,.1,1.6,5),n.deep,0,.8,0,0);for(let v of[.6,1,1.3])l(c,h(.5-v*.2,.04,.04),n.cream,0,v,0,0);let _=l(c,S(.1),n.pink,0,1.7,0,0);return v=>_.scale.setScalar(.8+.5*Math.abs(Math.sin(2*v)))},fountain:c=>{l(c,y(.55,.6,.16,10),n.cream,0,.08,0,0),l(c,y(.1,.14,.5,6),n.cream,0,.4,0,0),l(c,y(.3,.1,.1,8),n.cream,0,.68,0,0);let _=[0,1,2].map(()=>l(c,S(.05),n.mint,0,.8,0,0));return v=>_.forEach((x,m)=>{let I=.18+.1*Math.sin(2*v+m*2.1);x.position.set(Math.cos(v+m*2.1)*I,.8+.35*Math.abs(Math.sin(2*v+m*2.1)),Math.sin(v+m*2.1)*I)})},lantern:c=>{l(c,y(.04,.05,1.2,5),n.deep,0,.6,0,0),l(c,h(.25,.04,.04),n.deep,.1,1.25,0,0);let _=new Nt;return _.position.set(.2,1.15,0),c.add(_),l(_,h(.2,.26,.2),n.cream,0,0,0,0),f(_,h(.12,.18,.12),n.matcha,0,0,0),v=>{_.rotation.z=Math.sin(2*v)*.15}},tower:c=>{l(c,h(.8,1.4,.7),n.mid,0,.7,0,0),l(c,h(.6,.8,.55),n.deep,0,1.8,0,0);for(let v=0;v<4;v++)f(c,h(.5,.07,.02),v%2?n.matcha:n.pink,0,.3+v*.3,.36);l(c,y(.02,.02,.5,4),n.cream,0,2.4,0,0);let _=l(c,S(.07),n.pink,0,2.7,0,0);return v=>_.scale.setScalar(.8+.5*Math.abs(Math.sin(3*v)))},torii:c=>{for(let v of[-.5,.5])l(c,y(.07,.09,1.2,6),n.pink,v,.6,0,0);l(c,h(1.5,.12,.14),n.pink,0,1.25,0,0),l(c,h(1.2,.08,.1),n.pink,0,1,0,0);let _=l(c,S(.1),n.matcha,0,.7,0,0);return v=>{_.position.y=.7+.1*Math.sin(2*v)}},arch:c=>{for(let v of[-.55,.55])l(c,h(.25,1.3,.25),n.cream,v,.65,0,0);l(c,h(1.4,.25,.3),n.cream,0,1.4,0,0),f(c,y(.1,.1,.05,6),n.dark,0,1.45,.17).rotation.x=Math.PI/2;let _=l(c,S(.12),n.matcha,0,.9,0,0);return v=>{_.position.y=.9+.15*Math.sin(2*v),_.rotation.y=v}},pullup:c=>{for(let v of[-.6,.6])l(c,y(.05,.06,1.5,5),n.deep,v,.75,0,0);l(c,y(.04,.04,1.3,5),n.cream,0,1.45,0,0).rotation.z=Math.PI/2;let _=new Nt;return _.position.set(0,.9,0),c.add(_),l(_,h(.14,.5,.1),n.pink,0,0,0,0),l(_,S(.1),n.pink,0,.32,0,0),v=>{_.position.y=.8+.15*Math.sin(2*v)}},camera:c=>{l(c,y(.03,.05,1,5),n.deep,0,.5,0,0);let _=new Nt;return _.position.y=1.1,c.add(_),l(_,h(.5,.3,.3),n.deep,0,0,0,0),f(_,y(.1,.1,.12,8),n.matcha,0,0,.2).rotation.x=Math.PI/2,v=>{_.rotation.y=Math.sin(v)*.7}},speakers:c=>{for(let[v,x]of[[-.3,1],[.3,.8]])l(c,h(.5,x,.4),n.dark,v,x/2,0,0),f(c,y(.15,.15,.02,8),n.pink,v,x*.3,.21).rotation.x=Math.PI/2,f(c,y(.09,.09,.02,8),n.mid,v,x*.75,.21).rotation.x=Math.PI/2;let _=l(c,S(.2,1),n.cream,0,1.4,0,0);return v=>{_.rotation.y=v*2,_.position.y=1.4+.05*Math.sin(2*v)}},globe:c=>{l(c,y(.08,.14,.8,6),n.deep,0,.4,0,0);let _=new Nt;return _.position.y=.95,c.add(_),l(_,new tn(.5,.25,10),n.cream,0,0,0,0).rotation.x=Math.PI*.7,v=>{_.rotation.y=v*2}}};function E(c,_){let v=F[_]||F.mail,x=new Nt;c.add(x),l(x,y(2.3,2.1,.4,10),v.ground,0,0,0,0).scale.x=L,l(x,y(2.1,.5,1.5,10),v.under||9071171,0,-.95,0,0).scale.x=L,l(x,S(.4),7230004,1.1*L,-.9,.35,0),l(x,S(.32),7230004,-.8*L,-1,-.7,0);let m=null;if(v.cart!=="none"){let Z=l(x,new Hn(1.6,v.cart==="boat"?.12:.04,4,28),v.cart==="boat"?8368312:n.tan,0,.2,0,0);Z.rotation.x=Math.PI/2,Z.scale.x=L,m=new Nt,x.add(m),v.cart==="boat"?(l(m,h(.5,.14,.22),n.cream,0,.3,0,0),l(m,h(.03,.4,.03),n.deep,0,.55,0,0),l(m,h(.02,.3,.22),n.pink,0,.55,0,0)):(l(m,h(.3,.14,.2),n.mid,0,.3,0,0),l(m,S(.09),n.pink,0,.43,0,0))}let I=new Nt;I.position.set(-1.5*L,.2,-1.2),x.add(I);let w=A[v.land](I),B=new Nt;B.position.set(1.4*L,.2,1.1),x.add(B),l(B,y(.025,.025,.95,4),n.deep,0,.47,0,0);let U=new Nt;U.position.set(0,.8,0),B.add(U),l(U,h(.42,.22,.02),n.pink,.21,0,0,0);let tt=[[-1.9,.5,1],[1.85,-.6,.9],[-.8,-1.85,.8],[.9,-1.75,1],[-3.2,-.2,.9],[3.1,.6,1]].map(([Z,st,bt])=>{let ft=new Nt;return ft.position.set(Z,.2,st),x.add(ft),{f:O[v.scatter](ft,bt),ph:r()*6.28}});for(let Z=0;Z<9;Z++){let st=r()*6.28,bt=1.05+r()*.35;l(x,S(.07),Z%2?n.pink:n.cream,Math.cos(st)*bt*L,.22,Math.sin(st)*bt,0)}let W=new Nt;x.add(W),l(W,S(.2,1),n.pink,0,0,0,0);let rt=[0,1].map(Z=>{let st=new Nt;x.add(st);let bt=[-1,1].map(ft=>{let ut=new Nt;return st.add(ut),l(ut,h(.22,.02,.09),n.cream,ft*.11,0,0,0),ut});return{b:st,w:bt,ph:Z*3.1}}),ht=[0,1,2].map(Z=>{let st=new Nt;return x.add(st),l(st,S(.26),n.cream,0,0,0,0),l(st,S(.19),n.cream,.26,-.04,0,0),l(st,S(.17),n.cream,-.24,-.05,0,0),{c:st,ph:Z*2.09,y:1.4+Z*.6}});return x.userData.extra=[],x.userData.tick=Z=>{x.position.y=Math.sin(Z)*.08,m&&(m.position.set(Math.cos(Z)*1.6*L,0,Math.sin(Z)*1.6),m.rotation.y=-Z),w?.(Z),U.rotation.y=Math.sin(2*Z)*.4,W.position.y=3.5+Math.sin(2*Z)*.12,W.rotation.y=Z;for(let st of tt)st.f.rotation.z=Math.sin(2*Z+st.ph)*.07;for(let st of rt){let bt=Z+st.ph;st.b.position.set(Math.cos(bt)*2.3*L,2.6+Math.sin(2*bt)*.15,Math.sin(bt)*1.8),st.b.rotation.y=-bt,st.w[0].rotation.z=Math.sin(8*Z)*.6,st.w[1].rotation.z=-Math.sin(8*Z)*.6}for(let st of ht){let bt=Z+st.ph;st.c.position.set(Math.cos(bt)*2.45*L,st.y,Math.sin(bt)*1.3-.3)}for(let st of x.userData.extra)st(Z)},x.userData.tick(0),x}let N={viola:(c,_,v)=>{l(c,y(.03,.03,.8,5),n.deep,_[0],.6,_[1]),l(c,h(.5,.36,.04),n.cream,_[0],1,_[1]).rotation.x=-.3;let x=l(c,h(.14,.14,.14),n.pink,v[0],.9,v[1]);return m=>{x.position.y=.9+Math.sin(2*m)*.15,x.rotation.y=m*2}},successor:(c,_,v)=>{for(let m of[_,v])l(c,h(.36,.8,.3),n.mid,m[0],.6,m[1]),l(c,h(.3,.06,.02),n.matcha,m[0],.75,m[1]+.16);let x=l(c,h(.1,.06,.02),n.pink,_[0],.55,_[1]+.16);return m=>x.scale.setScalar(Math.sin(4*m)>0?1:.3)},teraton:(c,_,v)=>{l(c,h(.4,.7,.32),n.mid,_[0],.55,_[1]),l(c,y(.02,.02,.6,4),n.cream,v[0],.5,v[1]);let x=l(c,S(.09),n.pink,v[0],.85,v[1]);return m=>x.scale.setScalar(1+Math.sin(4*m)*.4)},gym:(c,_,v)=>{let x=new Nt;x.position.set(_[0],.3,_[1]),c.add(x),l(x,y(.04,.04,.6,5),n.deep,0,0,0).rotation.z=Math.PI/2;for(let m of[-1,1])l(x,y(.16,.16,.08,6),n.mid,m*.3,0,0).rotation.z=Math.PI/2;return l(c,h(.3,.3,.3),n.tan,v[0],.35,v[1]),m=>{x.position.y=.3+Math.abs(Math.sin(2*m))*.35}},paws:(c,_,v)=>{let x=new Nt;x.position.set(_[0],.3,_[1]),c.add(x),l(x,h(.5,.1,.1),n.cream,0,0,0);for(let m of[-1,1])l(x,S(.1),n.cream,m*.27,0,0);return l(c,y(.1,.1,.03,6),n.pink,v[0],.22,v[1]),m=>{x.position.y=.3+Math.abs(Math.sin(3*m))*.25}},shield:(c,_,v)=>{for(let m=0;m<3;m++)l(c,h(.08,.5,.08),n.tan,_[0]+m*.28-.28,.45,_[1]);l(c,h(.8,.07,.05),n.tan,_[0],.55,_[1]);let x=l(c,S(.14),n.deep,v[0],.45,v[1]);return m=>{x.rotation.y=m*2,x.position.y=.45+Math.sin(2*m)*.08}},face:(c,_,v)=>{l(c,y(.03,.03,.7,5),n.deep,_[0],.55,_[1]);let x=new Nt;return x.position.set(_[0],.95,_[1]),c.add(x),l(x,h(.3,.22,.22),n.deep,0,0,0),l(x,S(.08),n.sage,0,0,.14),l(c,h(.2,.2,.03),n.pink,v[0],.35,v[1]),l(c,h(.2,.2,.03),n.cream,v[0]+.22,.33,v[1]+.1),m=>{x.rotation.y=Math.sin(m)*.8}},vinyl:(c,_,v)=>{l(c,h(.4,.6,.3),n.deep,_[0],.5,_[1]);let x=l(c,h(.1,.1,.1),n.pink,v[0],.7,v[1]),m=l(c,h(.1,.1,.1),n.matcha,v[0]+.2,.9,v[1]);return I=>{x.position.y=.7+Math.sin(2*I)*.15,m.position.y=.9+Math.cos(2*I)*.15}},ship:(c,_,v)=>{let x=new Nt;return x.position.set(_[0],.3,_[1]),c.add(x),l(x,h(.5,.14,.24),n.tan,0,0,0),l(x,y(.02,.02,.5,4),n.deep,0,.3,0),l(x,h(.02,.3,.26),n.cream,0,.32,.02),l(c,y(.25,.25,.04,8),n.mid,_[0],.2,_[1]),m=>{x.position.y=.3+Math.sin(2*m)*.05,x.rotation.z=Math.sin(2*m)*.1}},clip:(c,_,v)=>{let x=[];for(let m=0;m<3;m++)x.push(l(c,h(.42,.03,.3),m%2?n.cream:n.mint,_[0],.24+m*.04,_[1]));return m=>{x[2].rotation.y=m,x[2].position.y=.32+Math.sin(2*m)*.04}},cup:(c,_,v)=>{for(let m of[_,v])l(c,y(.13,.1,.22,8),n.cream,m[0],.32,m[1]),l(c,y(.11,.11,.02,8),n.tan,m[0],.43,m[1]);let x=l(c,S(.07),n.mint,_[0],.6,_[1]);return m=>{let I=P(m);x.position.y=.5+I*.5,x.scale.setScalar(1-I*.7)}},lab:(c,_,v)=>{l(c,y(.12,.12,.3,8),n.mint,_[0],.36,_[1]),l(c,y(.05,.1,.4,6),n.mint,v[0],.4,v[1]);let x=l(c,S(.06),n.pink,v[0],.6,v[1]);return m=>{let I=P(m);x.position.y=.5+I*.6,x.scale.setScalar(1-I*.6)}},mail:(c,_,v)=>{l(c,h(.3,.03,.2),n.cream,_[0],.22,_[1]);let x=l(c,h(.24,.03,.16),n.pink,v[0],.6,v[1]);return m=>{x.position.y=.7+Math.sin(2*m)*.2,x.rotation.y=m,x.rotation.z=Math.sin(m)*.3}}};Object.assign(N,{thesis:N.viola,chase:N.viola,emotion:N.lab,intern:N.successor,profcheck:(c,_,v)=>{let x=[0,1,2].map(m=>l(c,S(.1),14726730,_[0]+m*.28-.28,.9,_[1],0));return l(c,y(.03,.03,.7,5),n.deep,v[0],.4,v[1],0),l(c,h(.5,.3,.04),n.cream,v[0],.8,v[1],0),m=>x.forEach((I,w)=>{I.position.y=.9+.12*Math.sin(2*m+w*1.4),I.rotation.y=m})},tips:(c,_,v)=>{for(let m=0;m<3;m++)l(c,h(.5-m*.06,.12,.36),[n.pink,n.matcha,n.cream][m],_[0],.2+m*.12,_[1],0);let x=l(c,h(.16,.16,.04),n.mint,v[0],.8,v[1],0);return m=>{x.position.y=.8+.15*Math.sin(2*m),x.rotation.z=m}}});function G(c,_){let v=new Nt;_(v);let x=new Qe().setFromObject(v),m=x.getSize(new k),I=x.getCenter(new k),w=new Nt;w.add(v),v.position.set(-I.x,-x.min.y,-I.z),w.scale.setScalar(Math.min(2.8/Math.max(m.x,m.z),3/m.y)),w.position.set(0,.2,0),c.add(w)}let Y=(c,_)=>v=>{let x=new Nt;x.rotation.set(.02,.45,0),v.add(x);let m=n.sage,I=n.matcha,w=10729861,B=3.2,U=new Nt;x.add(U);let tt=new Nt;tt.rotation.x=-.32,U.add(tt),l(tt,h(B,2.1,.06),m,0,1.05,0,.02),l(tt,h(1.1,.26,.06),w,.85,2.23,0,.02);let W=[0,1,2,3,4].map(ft=>l(tt,h(2.9,1.9,.02),ft%2?n.mint:n.cream,-.03*ft+.06,.98+ft*.01,.06+ft*.07,0));l(tt,h(.34,.16,.1),10473927,-.7,1.92,.42,0),l(tt,h(.34,.16,.1),n.pink,.1,1.92,.42,0),l(U,h(B,.12,.16),w,0,.04,0,0);let rt=_.slice(0,4).map((ft,ut,Ft)=>{let z=J(ft,null,!0);return z.scale.multiplyScalar(.42),z.position.set((ut-(Ft.length-1)/2)*.85,.9,.2),x.add(z),{m:z,x:z.position.x,ph:ut*1.7}}),ht=new bn;ht.moveTo(-B/2,0),ht.lineTo(-B/2,1.15),ht.lineTo(-.7,1.15),ht.lineTo(-.55,1.32),ht.lineTo(.2,1.32),ht.lineTo(.35,1.15),ht.lineTo(B/2,1.15),ht.lineTo(B/2,0),ht.closePath();let Z=new Nt;U.add(Z),l(Z,new kn(ht,{depth:.06,bevelEnabled:!1}),I,0,0,0,.02);let st=new Nt;st.position.set(0,-.12,.07),Z.add(st),(C[c]||C.Tools)(st);let bt=[0,1,2,3].map(ft=>({m:l(x,S(.07),ft%2?n.pink:n.cream,0,0,.3),ph:ft*1.6}));v.userData.tick=ft=>{Z.rotation.x=.72+Math.sin(2*ft)*.03;for(let ut of rt){let Ft=.5+.5*Math.sin(ft+ut.ph);ut.m.position.set(ut.x,1.15+Ft*1.9,.2),ut.m.rotation.z=Math.sin(2*ft+ut.ph)*.12,ut.m.rotation.y=Math.sin(ft+ut.ph)*.4}W.forEach((ut,Ft)=>{ut.rotation.z=Math.sin(2*ft+Ft)*.02});for(let ut of bt){let Ft=3*ft+ut.ph;ut.m.position.set(Math.cos(Ft)*1.7,3.9+Math.sin(2*Ft)*.3,.3),ut.m.scale.setScalar(.7+.5*Math.sin(Ft))}}};function J(c,_,v,x=2.5){s=100+c*17;let m=new Nt,I=_||b[c];if(v)I(m);else{let ht=E(m,R[c]);G(m,I);let Z=N[R[c]]?.(ht,[.9*L,.75],[-1*L,.65]);Z&&ht.userData.extra.push(Z),m.userData.tick=ht.userData.tick}let w=m.userData.tick,B=new Qe;for(let ht=0;ht<8;ht++)w?.(ht*.785),m.updateMatrixWorld(!0),B.expandByObject(m);w?.(0);let U=B.getSize(new k),tt=B.getCenter(new k),W=new Nt;W.add(m),m.position.set(-tt.x,-B.min.y,-tt.z);let rt=new Nt;return rt.add(W),rt.userData.tick=m.userData.tick,rt.scale.setScalar(v?2.2/Math.max(U.y,U.x*1.05,U.z*1.05):Math.min(x/Math.max(U.x,U.z),2.4/U.y)),rt}let $=new Fi;$.add(new Gi(15332827,2175783,1.8));let Q=new Wi(16773328,2.4);Q.position.set(-3,6,6),$.add(Q);let ot=new ye(28,1,.1,50);ot.position.set(1.4,2.5,5.2),ot.lookAt(0,1.15,0),e.setClearColor(0,0);let K=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function yt(c,_,v,x=v){let m=c.getImageData(_,0,v,x),I=m.data;for(let w=0;w<I.length;w+=4){let B=(w>>2)%v,U=(w>>2)/v|0,tt=K[(U&3)*4+(B&3)]/16-.5;I[w+3]=I[w+3]>100?255:0;for(let W=0;W<3;W++)I[w+W]=Math.max(0,Math.min(255,Math.round(I[w+W]/8+tt*.5)*8))}c.putImageData(m,_,0)}let vt=128,St=16,Dt=128,Ht=100,Kt=[],Yt=[],et=[],ct='"M PLUS Rounded 1c", Nunito, sans-serif',wt={work:"WORK",hacks:"HACKATHON",tools:"TOOLS",featured:"PROJECT",me:"ABOUT"},Lt=(c,_)=>{let v=parseInt(c.slice(1),16);return`rgba(${v>>16},${v>>8&255},${v&255},${_})`},Tt=(c,_,v,x,m)=>{let I=c.createLinearGradient(0,0,0,v);I.addColorStop(0,x),I.addColorStop(1,m),c.fillStyle=I,c.fillRect(0,0,_,v)},Bt=(c,_,v,x,m)=>{c.fillStyle=x,c.fillRect(0,v*.82,_,v),c.fillStyle=m,c.fillRect(0,v*.93,_,v),c.fillStyle="rgba(11,18,14,.28)",c.beginPath(),c.ellipse(_/2,v*.87,_*.22,v*.045,0,0,7),c.fill()},te=(c,_,v,x,m,I="#fff")=>{c.fillStyle=I;for(let w=0;w<5;w++){let B=1.5+1.5*Math.abs(Math.sin(m+w*1.3)),U=(w*29+x.i*11)%(_-16)+8,tt=v*(.3+w*37%40/100);c.fillRect(U-B,tt-.5,B*2+1,1.5),c.fillRect(U-.5,tt-B,1.5,B*2+1)}},D=(c,_,v,x,m,I,w)=>{c.fillStyle=x,c.beginPath(),c.moveTo(0,v);for(let B=0;B<=_;B+=4)c.lineTo(B,v*m+I*Math.sin(B/14+w));c.lineTo(_,v),c.fill()},lt=(c,_,v,x,m="#fff")=>{c.fillStyle=m,c.beginPath(),c.arc(_,v,5*x,0,7),c.arc(_+6*x,v+1,4*x,0,7),c.arc(_-6*x,v+1,4*x,0,7),c.fill()},j={sun:(c,_,v,x,m,I)=>{let w=_*.5,B=v*.66;Tt(c,_,v,Lt(x.color,1),"#f4f1dc"),c.fillStyle="rgba(255,255,255,.35)";for(let U=0;U<14;U+=2){let tt=I/7+U*Math.PI/7,W=tt+Math.PI/14;c.beginPath(),c.moveTo(w,B),c.lineTo(w+Math.cos(tt)*_,B+Math.sin(tt)*_),c.lineTo(w+Math.cos(W)*_,B+Math.sin(W)*_),c.fill()}D(c,_,v,"#6f9a5c",.78,3,x.i),Bt(c,_,v,"#6f9a5c","#355241"),te(c,_,v,x,I)},city:(c,_,v,x,m,I)=>{let w=x.model==="successor";Tt(c,_,v,w?"#213327":"#cfe1a8",w?"#e6afc2":"#f4f1dc"),c.fillStyle=w?"#f4f1dc":"#fff",c.beginPath(),c.arc(_*.78,v*.3,9,0,7),c.fill(),w||lt(c,(m/St*(_+40)+20)%(_+40)-20,v*.22,1.2);for(let B=0;B<9;B++){let U=14+B*7%9,tt=B*15-4,W=v*(.3+B*37%30/100);c.fillStyle=w?"#142018":"#7da38a",c.fillRect(tt,v*.85-W,U,W),c.fillStyle=w?"#e8e7d3":"#e9f5db";for(let rt=v*.85-W+4;rt<v*.8;rt+=7)for(let ht=tt+3;ht<tt+U-3;ht+=5)(ht*7+rt*3)%3&&!(w&&(ht+rt)%5===0&&Math.sin(I+ht)>.4)&&c.fillRect(ht,rt,2,3)}Bt(c,_,v,w?"#213327":"#5d8a63","#142018")},crt:(c,_,v,x,m,I)=>{Tt(c,_,v,"#0b120e","#213327"),c.fillStyle="#cfe1a8",c.beginPath(),c.arc(_/2,v*.55,22,Math.PI,0),c.fill(),c.fillStyle="#0b120e";for(let w=v*.36;w<v*.55;w+=4)c.fillRect(_/2-24,w+m/St*4,48,1.6+(w-v*.36)/14);c.fillStyle="#142018",c.fillRect(0,v*.55,_,v),c.strokeStyle="rgba(207,225,168,.7)",c.lineWidth=1;for(let w=-6;w<=6;w++)c.beginPath(),c.moveTo(_/2,v*.55),c.lineTo(_/2+w*_*.22,v),c.stroke();for(let w=0;w<6;w++){let B=(w+m/St)%6/6,U=v*.55+B*B*v*.45;c.beginPath(),c.moveTo(0,U),c.lineTo(_,U),c.stroke()}c.fillStyle="rgba(11,18,14,.25)";for(let w=0;w<v;w+=3)c.fillRect(0,w,_,1)},night:(c,_,v,x,m,I)=>{Tt(c,_,v,"#142018","#355241"),c.fillStyle="#f4f1dc",c.beginPath(),c.arc(_*.74,v*.3,13,0,7),c.fill(),c.fillStyle="#d9d6b8",c.beginPath(),c.arc(_*.7,v*.27,3,0,7),c.arc(_*.78,v*.36,2,0,7),c.fill(),te(c,_,v,x,I,"#e9f5db"),D(c,_,v,"#213327",.74,4,x.i),D(c,_,v,"#142018",.84,3,x.i+2),Bt(c,_,v,"#142018","#0b120e")},mood:(c,_,v,x,m,I)=>{let w=["#e6afc2","#cfe1a8","#9fd1c7","#e0b64a"],B=_/2,U=v*.6;for(let tt=0;tt<8;tt++){let W=tt*Math.PI/4+m/St*Math.PI/2,rt=W+Math.PI/4;c.fillStyle=w[tt%4],c.beginPath(),c.moveTo(B,U),c.lineTo(B+Math.cos(W)*_,U+Math.sin(W)*_),c.lineTo(B+Math.cos(rt)*_,U+Math.sin(rt)*_),c.fill()}c.fillStyle="rgba(255,255,255,.25)",c.beginPath(),c.arc(B,U,30+3*Math.sin(I),0,7),c.fill(),Bt(c,_,v,"#a8c97f","#355241"),te(c,_,v,x,I)},track:(c,_,v,x,m,I)=>{Tt(c,_,v,"#e9f5db","#cfe1a8"),c.fillStyle="rgba(255,255,255,.85)";for(let w of[.15,.4,.65,.88])c.beginPath(),c.arc(_*w,v*.13,4+Math.sin(I+w*9)*.8,0,7),c.fill();D(c,_,v,"#6f9a5c",.5,2,1),c.fillStyle="#e6afc2",c.beginPath(),c.moveTo(_*.42,v*.52),c.lineTo(_*.58,v*.52),c.lineTo(_*1.1,v),c.lineTo(-_*.1,v),c.fill(),c.strokeStyle="#fff",c.lineWidth=1.2;for(let w=-2;w<=2;w++)c.beginPath(),c.moveTo(_/2+w*_*.035,v*.52),c.lineTo(_/2+w*_*.3,v),c.stroke();Bt(c,_,v,"rgba(0,0,0,0)","rgba(0,0,0,0)")},meadow:(c,_,v,x,m,I)=>{Tt(c,_,v,"#f2c9d7","#fdf3e0");for(let w=0;w<3;w++)lt(c,(w*50+m/St*(_+60))%(_+60)-30,v*(.18+w*.09),1.1);D(c,_,v,"#b8d48a",.66,4,1),D(c,_,v,"#8fb872",.78,3,3);for(let w=0;w<16;w++)c.fillStyle=w%2?"#fff":"#e6afc2",c.fillRect(w*37%_,v*(.84+w*13%10/100),2,2);Bt(c,_,v,"#6f9a5c","#355241"),te(c,_,v,x,I)},sky:(c,_,v,x,m,I)=>{Tt(c,_,v,"#cfe1a8","#fdf3e0");for(let w=0;w<3;w++)lt(c,(w*55+m/St*(_+70))%(_+70)-35,v*(.2+w*.15),1.6);for(let w=0;w<3;w++){let B=18+w*42,U=v*(.3+w*.08)+3*Math.sin(I+w*2);c.fillStyle="#fff",c.fillRect(B,U,14,9),c.fillStyle="#e6afc2",c.beginPath(),c.moveTo(B,U),c.lineTo(B+7,U+5),c.lineTo(B+14,U),c.fill()}D(c,_,v,"#8fb872",.8,3,2),Bt(c,_,v,"#6f9a5c","#355241")},tiles:(c,_,v,x,m,I)=>{c.fillStyle="#213327",c.fillRect(0,0,_,v);let w=m/St*16;for(let U=-1;U<9;U++)for(let tt=-1;tt<10;tt++){c.fillStyle=U+tt&1?"#355241":"#2c4636";let W=tt*16+w+(U&1)*8-8,rt=U*12;c.beginPath(),c.moveTo(W,rt),c.lineTo(W+8,rt+6),c.lineTo(W,rt+12),c.lineTo(W-8,rt+6),c.fill()}let B=c.createRadialGradient(_/2,v*.5,5,_/2,v*.5,_*.6);B.addColorStop(0,"rgba(233,245,219,.35)"),B.addColorStop(1,"rgba(233,245,219,0)"),c.fillStyle=B,c.fillRect(0,0,_,v),Bt(c,_,v,"#142018","#0b120e")},stage:(c,_,v,x,m,I)=>{Tt(c,_,v,"#0b120e","#355241");for(let w=0;w<3;w++){let B=_*(.2+w*.3),U=B+Math.sin(I+w*2.1)*34;c.fillStyle="rgba(233,245,219,.17)",c.beginPath(),c.moveTo(B-2,0),c.lineTo(B+2,0),c.lineTo(U+16,v*.85),c.lineTo(U-16,v*.85),c.fill(),c.fillStyle="#e6afc2",c.fillRect(B-3,0,6,3)}c.fillStyle="#e8e7d3";for(let w=0;w<6;w++)c.fillRect((w*23+9)%_,v*(.5+w%3*.06),2,2);Bt(c,_,v,"#213327","#0b120e")},sea:(c,_,v,x,m,I)=>{Tt(c,_,v,"#f2c9d7","#f4f1dc"),c.fillStyle="#fff3c4",c.beginPath(),c.arc(_*.7,v*.42,11,0,7),c.fill(),["#7fb0b8","#5d8f9c","#3d6f7c"].forEach((w,B)=>{c.fillStyle=w,c.beginPath(),c.moveTo(0,v);for(let U=0;U<=_;U+=4)c.lineTo(U,v*(.62+B*.1)+3*Math.sin(U/10-I+B));c.lineTo(_,v),c.fill()})},bamboo:(c,_,v,x,m,I)=>{Tt(c,_,v,"#f4f1dc","#cfe1a8"),c.fillStyle="rgba(255,255,255,.7)",c.beginPath(),c.arc(_/2,v*.55,24,0,7),c.fill();for(let w=0;w<9;w++){let B=w*16+4+w%2*3;c.fillStyle=w%2?"#7da66a":"#9cc47a",c.fillRect(B,0,5,v),c.fillStyle="#4b7a4f";for(let U=6+w*11%18;U<v;U+=22)c.fillRect(B-1,U,7,2)}c.fillStyle="rgba(255,255,255,.35)",c.fillRect(0,v*.5+3*Math.sin(I),_,10),Bt(c,_,v,"#6f9a5c","#355241")},shelves:(c,_,v,x,m,I)=>{let w=x.model==="tips";c.fillStyle=w?"#213327":"#355241",c.fillRect(0,0,_,v);let B=w?["#cfe1a8","#9fd1c7","#e9f5db","#b5c99a"]:["#e6afc2","#cfe1a8","#d9c9a0","#e0b64a"];for(let tt=0;tt<3;tt++){let W=v*(.3+tt*.24);c.fillStyle="#8a6a43",c.fillRect(0,W,_,3);for(let rt=2,ht=0;rt<_;ht++){let Z=5+(ht*7+tt*3)%4,st=12+(ht*5+tt*7)%9;c.fillStyle=B[(ht+tt)%4],c.fillRect(rt,W-st,Z,st),rt+=Z+1}}let U=c.createRadialGradient(_*.85,v*.1,2,_*.85,v*.1,50);U.addColorStop(0,`rgba(255,240,200,${.45+.08*Math.sin(I)})`),U.addColorStop(1,"rgba(255,240,200,0)"),c.fillStyle=U,c.fillRect(0,0,_,v),Bt(c,_,v,"#213327","#142018")},lab:(c,_,v,x,m,I)=>{Tt(c,_,v,"#142018","#213327"),c.strokeStyle="#355241",c.lineWidth=1;for(let w=0;w<_;w+=16)c.beginPath(),c.moveTo(w,0),c.lineTo(w,v),c.stroke();for(let w=0;w<v;w+=16)c.beginPath(),c.moveTo(0,w),c.lineTo(_,w),c.stroke();[["#cfe1a8",.3,0],["#e6afc2",.45,2]].forEach(([w,B,U])=>{c.strokeStyle=w,c.lineWidth=1.6,c.beginPath();for(let tt=0;tt<=_;tt+=2){let W=Math.sin(tt/7-I+U)*6*Math.sin(tt/31+U);tt?c.lineTo(tt,v*B+W):c.moveTo(tt,v*B+W)}c.stroke()}),c.strokeStyle="rgba(233,245,219,.3)";for(let w=1;w<4;w++)c.beginPath(),c.arc(_*.85,v*.75,w*9+2*Math.sin(I),0,7),c.stroke();Bt(c,_,v,"#213327","#0b120e")}};Object.assign(j,{successor:j.city,intern:j.city,teraton:j.crt,face:j.night,emotion:j.mood,gym:j.track,paws:j.meadow,mail:j.sky,shield:j.tiles,vinyl:j.stage,chase:j.stage,ship:j.sea,cup:j.bamboo,profcheck:j.shelves,tips:j.shelves,clip:j.shelves,lab:j.lab});let it=(c,_,v,x,m)=>{c.save(),c.beginPath(),c.rect(0,0,_,v),c.clip(),(j[x.model]||j.sun)(c,_,v,x,m,m/St*Math.PI*2),c.restore()};function nt(c,_,v,x){let m=x.title.toLowerCase()===x.short.toLowerCase(),I=(m?wt[x.cat]||"CB":x.title).split(" "),w=[];for(let U=10;U<=18;U+=2){w.length=0;for(let tt of I){let W=w[w.length-1];W&&(W+" "+tt).length<=U?w[w.length-1]=W+" "+tt:w.push(tt)}if(w.length<=2)break}let B=19;for(c.font=`900 ${B}px ${ct}`;B>9&&Math.max(...w.map(U=>c.measureText(U).width))>_*.86;)c.font=`900 ${--B}px ${ct}`;c.save(),c.translate(_/2,v*(.1+w.length*.075)),c.rotate(-.05),c.textAlign="center",c.textBaseline="middle",c.lineJoin="round",w.forEach((U,tt)=>{let W=(tt-(w.length-1)/2)*B*1;c.lineWidth=B*.3,c.strokeStyle="#0b120e",c.strokeText(U,1,W+2),c.strokeText(U,0,W);let rt=c.createLinearGradient(0,W-B/2,0,W+B/2);rt.addColorStop(0,"#fff"),rt.addColorStop(1,x.color),c.fillStyle=rt,c.fillText(U,0,W)}),c.restore()}for(let c of i){let _=J(c.i,null,!0);_.scale.multiplyScalar(.9),$.add(_),e.setSize(Dt,Ht,!1),ot.aspect=Dt/Ht,ot.updateProjectionMatrix(),ot.position.set(1,1.6,4.8),ot.lookAt(0,1.05,0);let v=document.createElement("canvas");v.width=Dt*St,v.height=Ht;let x=v.getContext("2d",{willReadFrequently:!0});for(let w=0;w<St;w++){let B=w/St*Math.PI*2;_.rotation.y=-.5+Math.sin(B)*.45,_.position.y=Math.sin(2*B)*.04,x.save(),x.translate(w*Dt,0),it(x,Dt,Ht,c,w),x.restore();let U=document.createElement("canvas");U.width=Dt,U.height=Ht;let tt=U.getContext("2d",{willReadFrequently:!0});e.render($,ot),tt.drawImage(e.domElement,0,0),yt(tt,0,Dt,Ht),x.drawImage(U,w*Dt,0),x.save(),x.translate(w*Dt,0),nt(x,Dt,Ht,c),x.restore()}et.push(v.toDataURL("image/png")),$.remove(_);let m=document.createElement("canvas");m.width=Dt,m.height=Ht,m.getContext("2d").drawImage(v,0,0);let I=m.toDataURL("image/png");Yt.push(I),Kt.push(I)}ot.aspect=1,ot.updateProjectionMatrix(),ot.position.set(1.4,2.5,5.2),ot.lookAt(0,1.15,0);let xt={};for(let c of t){let _=J(0,Y(c.title,c.kids.map(m=>m.i)),!0);$.add(_),e.setSize(vt,vt,!1);let v=document.createElement("canvas");v.width=vt*St,v.height=vt;let x=v.getContext("2d",{willReadFrequently:!0});for(let m=0;m<St;m++)_.userData.tick?.(m/St*Math.PI*2),e.render($,ot),x.drawImage(e.domElement,m*vt,0),yt(x,m*vt,vt,vt);xt[c.title]=v.toDataURL("image/png"),$.remove(_)}e.dispose();function dt(c){let _;try{_=new Zs({canvas:c,antialias:!1,alpha:!0})}catch{return null}let v=new Fi;v.add(new Gi(15332827,2175783,1.8));let x=new Wi(16773328,2.4);x.position.set(-3,6,6),v.add(x);let m=new ye(28,1,.1,50);m.position.set(1.4,2.5,5.2),m.lookAt(0,1.15,0);let I=matchMedia("(prefers-reduced-motion: reduce)").matches,w=null,B=0,U=0,tt=0,W=0,rt=[];function ht(){let bt=c.clientWidth||300,ft=c.clientHeight||300;_.setSize(Math.max(1,Math.round(bt/2)),Math.max(1,Math.round(ft/2)),!1),m.aspect=bt/ft,m.updateProjectionMatrix()}function Z(bt){if(!w)return;let ft=(bt-B)/1e3;for(let ut of rt)ut(I?.7:ft*1.05);w.rotation.y=-.25+(I?0:Math.sin(ft*.6)*.22)+U*.3,w.rotation.x=tt*.12,w.position.y=I?0:Math.sin(ft*2.2)*.05,w.scale.setScalar(I?1:1-Math.exp(-ft*7)*Math.cos(ft*13)),_.render(v,m)}function st(bt){W=document.hidden?0:requestAnimationFrame(st),Z(bt)}return document.addEventListener("visibilitychange",()=>{!document.hidden&&!I&&!W&&(W=requestAnimationFrame(st))}),{size:ht,show(bt,ft){w&&v.remove(w),w=new Nt,rt=[];let ut=ft?J(0,Y(ft,bt),!0):J(bt[0],null,!1,2.35*m.aspect);w.add(ut),ut.userData.tick&&rt.push(ut.userData.tick),w.position.x=.1,v.add(w),B=performance.now(),ht(),I?Z(B):W||(W=requestAnimationFrame(st))},point(bt,ft){U=bt,tt=ft}}}return{icon:Kt,art:Yt,strip:et,fstrip:xt,makeStage:dt}}var Jt=(i,t=document)=>t.querySelector(i),jt=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},H0=[...document.querySelectorAll("#s-works .proj"),Jt("#s-about"),Jt("#s-contact")],pi=H0.map((i,t)=>({i:t,el:i,model:i.dataset.model,title:i.dataset.name||i.querySelector("h3").textContent,short:i.dataset.short,color:i.dataset.color||"#cfe1a8",cat:i.dataset.cat||"me",meta:i.dataset.meta||i.querySelector(".meta")?.textContent||"",blurb:i.dataset.blurb||"",link:i.querySelector(".links a.btn")?.href||""})),Cl=i=>pi.find(t=>t.el.id===i),V0=100,G0={Experience:'<path d="M3 8h18v12H3zM9 8V5h6v3M3 13h18"/>',Hackathons:'<path d="M13 2 5 14h6l-1 8 9-13h-6z"/>',Tools:'<path d="M14.5 3.5a5 5 0 0 0-4.7 6.6L3 17l4 4 6.9-6.8a5 5 0 0 0 6.6-4.7l-3.4 3.4-3-1-1-3z"/>'},W0='<svg class="fshape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q0 0 8 0H36Q41 0 43 5L46 13H92Q100 13 100 21V92Q100 100 92 100H8Q0 100 0 92Z" fill="#8fb07a" stroke="#6f8f66" stroke-width="1.4"/><rect x="0" y="21" width="100" height="79" rx="8" fill="#cfe1a8" stroke="#6f8f66" stroke-width="1.4"/><rect x="10" y="28" width="30" height="5" rx="2.5" fill="#6f8f66" fill-opacity=".55"/></svg>',Rl=(i,t,e,n="projects")=>({folder:!0,icon:G0[i],i:V0++,title:i,short:i,color:e,kids:t,meta:`${t.length} ${n}`,blurb:t.map(s=>s.short).join(" \xB7 ")}),$s=[Cl("s-about"),Rl("Experience",pi.filter(i=>i.cat==="work"),"#E6AFC2","roles"),...pi.filter(i=>i.cat==="featured"),Rl("Hackathons",pi.filter(i=>i.cat==="hacks"),"#E6AFC2"),Rl("Tools",pi.filter(i=>i.cat==="tools"),"#CFE1A8"),Cl("s-contact")],ts=null,mi=localStorage.getItem("mute")==="1";function Dl(){return ts||(ts=new(window.AudioContext||window.webkitAudioContext)),ts.state==="suspended"&&ts.resume(),ts}function fi(i,t,e,n,s,r="triangle"){let a=Dl(),o=a.createOscillator(),u=a.createGain(),d=a.currentTime+e;o.type=r,o.frequency.setValueAtTime(i,d),o.frequency.exponentialRampToValueAtTime(t,d+n*.8),u.gain.setValueAtTime(1e-4,d),u.gain.exponentialRampToValueAtTime(s,d+.006),u.gain.exponentialRampToValueAtTime(1e-4,d+n),o.connect(u).connect(a.destination),o.start(d),o.stop(d+n+.03)}function Hh(i,t,e=.6,n=.09){fi(i,i*.998,t,e,n,"sine"),fi(i*4,i*4,t,e*.12,n*.4,"sine")}var Ul={boot(){[659,784,988,1319].forEach((i,t)=>Hh(i,t*.12,.7))},tick(){fi(1e3,1e3,0,.03,.05,"square")},snap(){fi(1250,950,0,.06,.07)},select(){fi(700,1050,0,.09,.09),fi(1050,1400,.08,.12,.08),Hh(1568,.17,.5,.05)},back(){fi(900,560,0,.12,.08)}},wn=i=>{!mi&&ts&&Ul[i]()},Vh=!1;function Yh(){Vh||(Vh=!0,mi||(Dl(),Ul.boot()))}addEventListener("pointerdown",Yh,{once:!0});addEventListener("keydown",Yh,{once:!0});var Qa=Jt("#dash"),is=Jt("#topscr"),Ye=Jt("#banner"),nn=Jt("#manual"),es=Jt("#list"),ja=Jt("#body"),Ka=Jt("#toc"),Ja=Jt("#bubble"),$a=(i,t="currentColor")=>`<svg viewBox="0 0 24 24" fill="${t}" aria-hidden="true">${i}</svg>`,Nl=[],Fl=[],Il=[],Pl={},Ks=null,dn="grid",gi=null,Ne=0,qn="home",Ue=$s,Qs=()=>5,Ll=(i,t)=>{let e=new Image;return e.alt="",e.src=i,t&&(e.className=t),e},X0=i=>Fl[i.i],Gh=i=>Nl[i.i],Js=jt("div","toast");Js.setAttribute("role","status");Jt("#applets").closest(".screen").append(Js);var Wh,Xh=(i,t)=>{Js.textContent=i,Js.classList.add("on"),clearTimeout(Wh),Wh=setTimeout(()=>{Js.classList.remove("on"),t()},450)},q0=[["Settings and help","#cfe1a8",$a('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),()=>Kh()],["Chase Beeler","#e6afc2",$a('<circle cx="12" cy="12" r="10"/><circle cx="8.6" cy="10" r="1.5" fill="#142018"/><circle cx="15.4" cy="10" r="1.5" fill="#142018"/><path d="M7.5 14.5c1.2 2.4 7.8 2.4 9 0" stroke="#142018" stroke-width="1.8" fill="none" stroke-linecap="round"/>'),()=>J0(0)],["Email","#9fd7e6",$a('<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.5 2.2 7.5 5.6 7.5-5.6" fill-rule="evenodd"/>'),()=>Xh("Opening your mail app\u2026",()=>{location.href=Cl("s-contact").link})],["GitHub","#b5c99a",$a('<path d="M8 6 2.5 12 8 18M16 6l5.5 6L16 18M14 4l-4 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),()=>Xh("Opening GitHub\u2026",()=>window.open("https://github.com/chaseum","_blank","noopener"))]];q0.forEach(([i,t,e,n])=>{let s=jt("button","applet");s.type="button",s.title=s.ariaLabel=i,s.style.setProperty("--c",t),s.innerHTML=e,(i==="Email"||i==="GitHub")&&(s.classList.add("wide"),s.append(jt("span","lbl",i))),s.addEventListener("click",()=>{wn("select"),n()}),Jt("#applets").append(s)});Jt("#vRow").addEventListener("click",()=>Ol("row"));Jt("#vGrid").addEventListener("click",()=>Ol("grid"));function ss(){es.replaceChildren(),es.className="list "+dn;let i=Qs(),t=dn==="grid"?Math.max(i*3,Math.ceil(Ue.length/i)*i):Ue.length;for(let e=0;e<t;e++){let n=jt("li");if(e<Ue.length){let s=Ue[e],r=jt("button","tile"+(s.folder?" folder":""));if(r.type="button",r.style.setProperty("--c",s.color),r.style.setProperty("--i",e),r.setAttribute("aria-label",s.title),s.folder&&Pl[s.title]){let a=jt("span","spr");a.style.backgroundImage=`url(${Pl[s.title]})`,r.append(a)}else if(s.folder){r.insertAdjacentHTML("beforeend",W0);let a=jt("span","ficon");a.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${s.icon}</svg>`,r.append(a)}else if(Il.length){let a=jt("span","spr");a.style.backgroundImage=`url(${Il[s.i]})`,r.append(a),r.append(jt("span","rib",s.short),jt("span","badge",(s.cat||"me")[0].toUpperCase()),jt("span","seal"),jt("span","code",`CB-${s.short.replace(/[^A-Za-z0-9]/g,"").toUpperCase()}-USA`))}else r.append(Fl.length?Ll(X0(s)):jt("span","ph",s.short[0]));r.addEventListener("click",()=>e===Ne?Bl(s):ns(e)),r.addEventListener("pointerenter",a=>{a.pointerType==="mouse"&&e!==Ne&&ns(e,!1)}),n.append(r)}else n.className="ghost";es.append(n)}es.style.setProperty("--cols",i),Jt("#back").hidden=!gi,Jt("#vRow").classList.toggle("on",dn==="row"),Jt("#vGrid").classList.toggle("on",dn==="grid"),ns(Math.min(Ne,Ue.length-1),!1,!0)}var to=()=>[...es.querySelectorAll(".tile")];function ns(i,t=!0,e=!1){if(i<0||i>=Ue.length)return;!e&&i!==Ne&&wn("snap"),Ne=i,to().forEach((s,r)=>{s.classList.toggle("on",r===i),s.tabIndex=r===i?0:-1}),ja.style.setProperty("--sel",i),es.style.setProperty("--sel",i),e||(Ja.classList.remove("swing"),Ja.offsetWidth,Ja.classList.add("swing"));let n=Ue[i];Jt("#bt").textContent=n.title,Jt("#bs").textContent=n.meta,Ja.hidden=!1,ja.classList.toggle("gridv",dn==="grid"),Jt("#edgeL").classList.toggle("off",i===0),Jt("#edgeR").classList.toggle("off",i===Ue.length-1),Y0(n),t&&to()[i]?.focus({preventScroll:!0})}var Zh=jt("canvas","stage");function Y0(i){Ye.replaceChildren(),Ye.style.setProperty("--c",i.color),Ye.classList.add("isfolder");let t=jt("div","logo"),e=jt("h2");i.title.split(" ").reduce((s,r)=>{let a=s[s.length-1];return a&&(a+" "+r).length<=11?s[s.length-1]=a+" "+r:s.push(r),s},[]).forEach((s,r)=>{r&&e.append(document.createElement("br")),e.append(s)});let n=jt("p","",i.blurb);n.prepend(jt("b","tag",i.short));for(let s of["d1","d2","d3","d4"]){let r=jt("i",s);r.setAttribute("aria-hidden","true"),n.append(r)}if(t.append(e,n),Ye.append(jt("div","glow"),t),Ks)Ye.append(Zh),Ks.show(i.folder?i.kids.slice(0,4).map(s=>s.i):[i.i],i.folder?i.title:null);else if(i.folder){let s=jt("div","collage");i.kids.forEach(r=>s.append(Ll(Gh(r)))),Ye.append(s)}else Nl.length&&Ye.append(Ll(Gh(i),"art"));Ye.classList.remove("pop"),Ye.offsetWidth,Ye.classList.add("pop")}function Ol(i){i!==dn&&(dn=i,wn("tick"),ss())}function Z0(i){gi=i,Ue=i.kids,Ne=0,wn("select"),ss()}function Jh(){if(qn==="manual")return kl();if(!gi)return;let i=gi;gi=null,Ue=$s,Ne=$s.indexOf(i),wn("back"),ss()}function J0(i){qn==="manual"&&kl(),gi=null,Ue=$s,Ne=i,ss()}function Bl(i=Ue[Ne]){if(qn==="home"){if(i.folder)return Z0(i);if(!i.link)return zl(i);$0(i)}}function $0(i){let t=to()[Ue.indexOf(i)];wn("select"),t?.classList.add("launch"),is.classList.add("flash"),setTimeout(()=>{is.classList.remove("flash"),t?.classList.remove("launch"),i.link.startsWith("mailto")?location.href=i.link:window.open(i.link,"_blank","noopener")},420)}function K0(i){let t=i.el,e=[];if(t.classList.contains("proj")){e.push({t:"Overview",n:[...t.querySelectorAll(":scope > p:not(.meta):not(.links)")]}),t.querySelectorAll(".case dl > div").forEach(s=>e.push({t:s.querySelector("dt").textContent,n:[s.querySelector("dd")]}));let n=t.querySelector(".links");n&&e.push({t:"Links",n:[n]})}else{let n={t:"Overview",n:[]};e.push(n),[...t.children].forEach(s=>{s.tagName!=="H2"&&(s.tagName==="H3"?(n={t:s.textContent,n:[]},e.push(n)):n.n.push(s))})}return e.filter(n=>n.n.length)}function $h(i,t,e){qn="manual",is.classList.add("reading"),Qa.classList.add("reading"),nn.replaceChildren(),nn.hidden=!1,Ye.hidden=!0;let n=jt("h2","",i);nn.append(n),t&&nn.append(jt("p","meta",t)),Ka.replaceChildren(jt("p","tochead","Table of contents")),e.forEach((s,r)=>{let a=jt("section");a.id="sec"+r,(s.t!=="Overview"||e.length>1)&&a.append(jt("h3","",s.t)),s.n.forEach(u=>a.append(u.cloneNode?u.cloneNode(!0):u)),nn.append(a);let o=jt("button","tocrow",s.t);o.type="button",o.addEventListener("click",()=>{wn("tick"),nn.scrollTo({top:a.offsetTop-nn.offsetTop-6,behavior:"smooth"})}),Ka.append(o)}),nn.scrollTop=0,ja.hidden=!0,Ka.hidden=!1,Jt("#open").hidden=!0,Jt("#back").hidden=!1,wn("select")}function zl(i=Ue[Ne]){i.folder||qn!=="home"||$h(i.title,i.meta,K0(i))}function kl(){qn="home",is.classList.remove("reading"),Qa.classList.remove("reading"),nn.hidden=!0,Ye.hidden=!1,ja.hidden=!1,Ka.hidden=!0,Jt("#open").hidden=!1,Jt("#back").hidden=!gi,wn("back"),to()[Ne]?.focus({preventScroll:!0})}function Kh(){if(qn!=="home")return;let i=jt("ul","keys");[["\u2190 \u2192 \u2191 \u2193","Move"],["Enter","Open"],["M","Manual"],["Esc / B","Back"],["V","Row or grid view"],["S","Sound on/off"]].forEach(([s,r])=>{let a=jt("li");a.append(jt("b","",s),r),i.append(a)});let t=jt("button","btn","");t.type="button";let e=()=>{t.textContent=mi?"Sound: off":"Sound: on"};e(),t.addEventListener("click",()=>{Qh(),e()});let n=jt("div");n.append(t),$h("Settings and help","",[{t:"Controls",n:[i]},{t:"Sound",n:[n]}])}function Qh(){mi=!mi,localStorage.setItem("mute",mi?"1":"0"),mi||(Dl(),Ul.select())}Jt("#open").addEventListener("click",()=>Bl());Jt("#more").addEventListener("click",()=>zl());Jt("#back").addEventListener("click",Jh);Jt("#edgeL").addEventListener("click",()=>ns(Ne-1));Jt("#edgeR").addEventListener("click",()=>ns(Ne+1));addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey)return;let t=i.key;if(t==="s"||t==="S"){Qh();return}if(qn==="manual"){t==="Escape"||t==="Backspace"||t==="b"||t==="B"?(i.preventDefault(),kl()):t==="ArrowDown"?(i.preventDefault(),nn.scrollBy({top:60,behavior:"smooth"})):t==="ArrowUp"&&(i.preventDefault(),nn.scrollBy({top:-60,behavior:"smooth"}));return}let e=Qs(),n={ArrowRight:1,ArrowLeft:-1,ArrowDown:dn==="grid"?e:0,ArrowUp:dn==="grid"?-e:0}[t];if(n!==void 0)i.preventDefault(),n&&ns(Ne+n);else if(t==="Enter"||t===" "){if(i.target.closest?.("button")&&!i.target.classList.contains("tile"))return;i.preventDefault(),Bl()}else t==="m"||t==="M"?zl():t==="v"||t==="V"?Ol(dn==="row"?"grid":"row"):t==="Escape"||t==="Backspace"||t==="b"||t==="B"?(i.preventDefault(),Jh()):(t==="?"||t==="h"||t==="H")&&Kh()});addEventListener("pointermove",i=>{is.style.setProperty("--px",((i.clientX/innerWidth-.5)*2).toFixed(3)),is.style.setProperty("--py",((i.clientY/innerHeight-.5)*2).toFixed(3)),Ks?.point((i.clientX/innerWidth-.5)*2,(i.clientY/innerHeight-.5)*2)});var qh=Qs();addEventListener("resize",()=>{Ks?.size(),Qs()!==qh&&(qh=Qs(),ss())});var jh=()=>{let i=new Date;Jt("#time").textContent=`${String(i.getHours()).padStart(2,"0")} ${String(i.getMinutes()).padStart(2,"0")}`,Jt("#date").textContent=`${i.getMonth()+1}/${i.getDate()} (${i.toLocaleDateString("en",{weekday:"short"})})`};jh();setInterval(jh,2e4);Jt("#coins").textContent=pi.length;(async()=>{let[i]=await Promise.all([kh(pi,$s.filter(e=>e.folder)),new Promise(e=>setTimeout(e,3e3))]);i&&(Fl=i.icon,Nl=i.art,Il=i.strip,Pl=i.fstrip,Ks=i.makeStage(Zh)),ss(),Qa.hidden=!1,document.documentElement.classList.add("dash-on"),requestAnimationFrame(()=>Qa.classList.add("in"));let t=Jt("#boot");t&&(t.classList.add("done"),setTimeout(()=>t.remove(),900))})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
