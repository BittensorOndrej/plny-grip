(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e,t,n,r,i,a,o=1e3,s=1001,c=1002,l=1003,u=1004,d=1005,f=1006,p=1007,m=1008,h=1009,g=1010,_=1011,v=1012,y=1013,b=1014,x=1015,S=1016,C=1017,w=1018,T=1020,E=35902,D=35899,O=1021,k=1022,A=1023,j=1026,M=1027,N=1028,P=1029,ee=1030,te=1031,ne=1033,F=33776,re=33777,ie=33778,ae=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,I=36283,st=36284,ct=36285,lt=36286,L=2300,ut=2301,R=2302,dt=2303,ft=2400,pt=2401,mt=2402,ht=3200,gt=`srgb`,_t=`srgb-linear`,vt=`linear`,yt=`srgb`,bt=7680,xt=35044,St=2e3;function Ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Et(){let e=Tt(`canvas`);return e.style.display=`block`,e}var en={};function tn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in en||(en[t]=!0,z(...e))}function an(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var on={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ln=1234567,un=Math.PI/180,dn=180/Math.PI;function fn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+`-`+cn[t&255]+cn[t>>8&255]+`-`+cn[t>>16&15|64]+cn[t>>24&255]+`-`+cn[n&63|128]+cn[n>>8&255]+`-`+cn[n>>16&255]+cn[n>>24&255]+cn[r&255]+cn[r>>8&255]+cn[r>>16&255]+cn[r>>24&255]).toLowerCase()}function pn(e,t,n){return Math.max(t,Math.min(n,e))}function mn(e,t){return(e%t+t)%t}function hn(e,t,n){return(1-n)*e+n*t}function gn(e){return 2**Math.floor(Math.log2(e))}function _n(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var bn={DEG2RAD:un,RAD2DEG:dn,generateUUID:fn,clamp:pn,euclideanModulo:mn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:hn,damp:function(e,t,n,r){return hn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(mn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ln=e);let t=ln+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*un},radToDeg:function(e){return e*dn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:gn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:yn,denormalize:vn},V=(class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}static#e=e=()=>(this.prototype.isVector2=!0,this)},e()),xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=(class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this.z=pn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this.z=pn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sn.copy(this).projectOnVector(e),this.sub(Sn)}reflect(e){return this.sub(Sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}static#e=t=()=>(this.prototype.isVector3=!0,this)},t()),Sn=new H,Cn=new xn,U=(class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}static#e=n=()=>(this.prototype.isMatrix3=!0,this)},n()),wn=new U,Tn=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er=function(){let e={enabled:!0,workingColorSpace:_t,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_t]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rr,ir=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Tt(`canvas`)),rr.width=e.width,rr.height=e.height;let t=rr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tr(t[e]/255)*255):t[e]=tr(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ar=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sr(r[t].image)):e.push(sr(r[t]))}else e=sr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ir.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var cr=0,lr=new H,ur=class e extends sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=s,i=s,a=f,o=m,c=A,l=h,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=fn(),this.name=``,this.source=new or(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lr).x}get height(){return this.source.getSize(lr).y}get depth(){return this.source.getSize(lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case o:e.x-=Math.floor(e.x);break;case s:e.x=e.x<0?0:1;break;case c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case o:e.y-=Math.floor(e.y);break;case s:e.y=e.y<0?0:1;break;case c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null,ur.DEFAULT_MAPPING=300,ur.DEFAULT_ANISOTROPY=1;var dr=(class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this.z=pn(this.z,e.z,t.z),this.w=pn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this.z=pn(this.z,e,t),this.w=pn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}static#e=r=()=>(this.prototype.isVector4=!0,this)},r()),fr=class extends sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:f,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dr(0,0,e,t),this.scissorTest=!1,this.viewport=new dr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ur({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:f,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new or(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hr=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gr=(class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),i=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yr,e,br)}lookAt(e,t,n){let r=this.elements;return Cr.subVectors(e,t),Cr.lengthSq()===0&&(Cr.z=1),Cr.normalize(),xr.crossVectors(n,Cr),xr.lengthSq()===0&&(Math.abs(n.z)===1?Cr.x+=1e-4:Cr.z+=1e-4,Cr.normalize(),xr.crossVectors(n,Cr)),xr.normalize(),Sr.crossVectors(Cr,xr),r[0]=xr.x,r[4]=Sr.x,r[8]=Cr.x,r[1]=xr.y,r[5]=Sr.y,r[9]=Cr.y,r[2]=xr.z,r[6]=Sr.z,r[10]=Cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_r.set(r[0],r[1],r[2]).length(),o=_r.set(r[4],r[5],r[6]).length(),s=_r.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vr.copy(this);let c=1/a,l=1/o,u=1/s;return vr.elements[0]*=c,vr.elements[1]*=c,vr.elements[2]*=c,vr.elements[4]*=l,vr.elements[5]*=l,vr.elements[6]*=l,vr.elements[8]*=u,vr.elements[9]*=u,vr.elements[10]*=u,t.setFromRotationMatrix(vr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}static#e=i=()=>(this.prototype.isMatrix4=!0,this)},i()),_r=new H,vr=new gr,yr=new H(0,0,0),br=new H(1,1,1),xr=new H,Sr=new H,Cr=new H,wr=new gr,Tr=new xn,Er=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-pn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(pn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tr.setFromEuler(this),this.setFromQuaternion(Tr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER=`XYZ`;var ei=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ti=0,ni=new H,ri=new xn,ii=new gr,ai=new H,oi=new H,si=new H,ci=new xn,li=new H(1,0,0),ui=new H(0,1,0),di=new H(0,0,1),fi={type:`added`},pi={type:`removed`},mi={type:`childadded`,child:null},hi={type:`childremoved`,child:null},gi=!0,_i=!0,vi=class e extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=fn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Er,r=new xn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gr},normalMatrix:{value:new U}}),this.matrix=new gr,this.matrixWorld=new gr,this.matrixAutoUpdate=gi,this.matrixWorldAutoUpdate=_i,this.matrixWorldNeedsUpdate=!1,this.layers=new ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(li,e)}rotateY(e){return this.rotateOnAxis(ui,e)}rotateZ(e){return this.rotateOnAxis(di,e)}translateOnAxis(e,t){return ni.copy(e).applyQuaternion(this.quaternion),this.position.add(ni.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(li,e)}translateY(e){return this.translateOnAxis(ui,e)}translateZ(e){return this.translateOnAxis(di,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ai.copy(e):ai.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(oi,ai,this.up):ii.lookAt(ai,oi,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),ri.setFromRotationMatrix(ii),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,e,si),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,ci,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i=e}};vi.DEFAULT_UP=new H(0,1,0);var yi=class extends vi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bi={type:`move`},xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ci={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Ti(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=er.workingColorSpace){return this.r=e,this.g=t,this.b=n,er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=er.workingColorSpace){if(e=mn(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ti(i,r,e+1/3),this.g=Ti(i,r,e),this.b=Ti(i,r,e-1/3)}return er.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Si[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return er.workingToColorSpace(Ei.copy(this),e),Math.round(pn(Ei.r*255,0,255))*65536+Math.round(pn(Ei.g*255,0,255))*256+Math.round(pn(Ei.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=er.workingColorSpace){er.workingToColorSpace(Ei.copy(this),t);let n=Ei.r,r=Ei.g,i=Ei.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=er.workingColorSpace){return er.workingToColorSpace(Ei.copy(this),t),e.r=Ei.r,e.g=Ei.g,e.b=Ei.b,e}getStyle(e=gt){er.workingToColorSpace(Ei.copy(this),e);let t=Ei.r,n=Ei.g,r=Ei.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(wi),Ci.s===0&&(Ci.h=wi.h),wi.s===0&&(wi.h=Ci.h);let n=hn(Ci.h,wi.h,t),r=hn(Ci.s,wi.s,t),i=hn(Ci.l,wi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new W;W.NAMES=Si;var ea=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ta=class extends vi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},na=new H,ra=new H,ia=new H,aa=new H,oa=new H,sa=new H,ca=new H,la=new H,ua=new H,da=new H,fa=new dr,pa=new dr,ma=new dr,ha=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),na.subVectors(e,t),r.cross(na);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){na.subVectors(r,t),ra.subVectors(n,t),ia.subVectors(e,t);let a=na.dot(na),o=na.dot(ra),s=na.dot(ia),c=ra.dot(ra),l=ra.dot(ia),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,aa)!==null&&aa.x>=0&&aa.y>=0&&aa.x+aa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,aa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,aa.x),s.addScaledVector(a,aa.y),s.addScaledVector(o,aa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fa,i.x),a.addScaledVector(pa,i.y),a.addScaledVector(ma,i.z),a}static isFrontFacing(e,t,n,r){return na.subVectors(n,t),ra.subVectors(e,t),na.cross(ra).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return na.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),na.cross(ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;oa.subVectors(r,n),sa.subVectors(i,n),la.subVectors(e,n);let s=oa.dot(la),c=sa.dot(la);if(s<=0&&c<=0)return t.copy(n);ua.subVectors(e,r);let l=oa.dot(ua),u=sa.dot(ua);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(oa,a);da.subVectors(e,i);let f=oa.dot(da),p=sa.dot(da);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ca.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ca,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(oa,a).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ga=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(va.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(va.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=va.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,va):va.fromBufferAttribute(r,t),va.applyMatrix4(e.matrixWorld),this.expandByPoint(va);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,va),va.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ea),eo.subVectors(this.max,Ea),ba.subVectors(e.a,Ea),xa.subVectors(e.b,Ea),Sa.subVectors(e.c,Ea),!io(ro,ba,xa,Sa,eo)))return!1;Ca.subVectors(xa,ba),wa.subVectors(Sa,xa),Ta.subVectors(ba,Sa);let t=[0,-Ca.z,Ca.y,0,-wa.z,wa.y,0,-Ta.z,Ta.y,Ca.z,0,-Ca.x,wa.z,0,-wa.x,Ta.z,0,-Ta.x,-Ca.y,Ca.x,0,-wa.y,wa.x,0,-Ta.y,Ta.x,0];return io(t,ba,xa,Sa,eo)?(to.crossVectors(Ca,wa),t=[to.x,to.y,to.z],io(t,ba,xa,Sa,eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,va).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(va).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_a=[new H,new H,new H,new H,new H,new H,new H,new H],va=new H,ya=new ga,ba=new H,xa=new H,Sa=new H,Ca=new H,wa=new H,Ta=new H,Ea=new H,eo=new H,to=new H,no=new H,ro=[1,0,0,0,1,0,0,0,1];function io(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){no.fromArray(e,a);let o=i.x*Math.abs(no.x)+i.y*Math.abs(no.y)+i.z*Math.abs(no.z),s=t.dot(no),c=n.dot(no),l=r.dot(no);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ao=new H,oo=new V,so=0,co=class extends sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:so++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xt,this.updateRanges=[],this.gpuType=x,this.version=0,this._normalizationScale=e===void 0?void 0:_n(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix4(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyNormalMatrix(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.transformDirection(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.round(e*t)}},lo=class extends co{constructor(e,t,n){super(new Uint16Array(e),t,n)}},uo=class extends co{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends co{constructor(e,t,n){super(new Float32Array(e),t,n)}},fo=new ga,po=new H,mo=new H,ho=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(po,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(mo)),this.expandByPoint(po.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},go=0,_o=new gr,vo=new vi,yo=new H,bo=new ga,xo=new ga,So=new H,Co=new H,wo=new H,To=class e extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=fn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ct(e)?uo:lo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _o.makeRotationFromQuaternion(e),this.applyMatrix4(_o),this}rotateX(e){return _o.makeRotationX(e),this.applyMatrix4(_o),this}rotateY(e){return _o.makeRotationY(e),this.applyMatrix4(_o),this}rotateZ(e){return _o.makeRotationZ(e),this.applyMatrix4(_o),this}translate(e,t,n){return _o.makeTranslation(e,t,n),this.applyMatrix4(_o),this}scale(e,t,n){return _o.makeScale(e,t,n),this.applyMatrix4(_o),this}lookAt(e){return vo.lookAt(e),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ga);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,bo.min),wo.addVectors(this.boundingBox.max,bo.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(bo.min),this.boundingBox.expandByPoint(bo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(bo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(bo.min,xo.min),wo.addVectors(bo.max,xo.max),bo.expandByPoint(Co),bo.expandByPoint(wo)):(bo.expandByPoint(xo.min),bo.expandByPoint(xo.max))}bo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)So.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(So));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)So.fromBufferAttribute(a,t),o&&(yo.fromBufferAttribute(e,t),So.add(yo)),r=Math.max(r,n.distanceToSquared(So))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new co(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new co(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)So.fromBufferAttribute(e,t),So.normalize(),e.setXYZ(t,So.x,So.y,So.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new co(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=xt,this.updateRanges=[],this.version=0,this.uuid=fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function es(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=fn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ts=new H,ns=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:_n(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix4(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyNormalMatrix(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.transformDirection(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new co(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.data.array):Math.round(e*t)}},rs=new H,is=new H,as=new U,os=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rs.subVectors(n,t).cross(is.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||as.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ss=0,cs=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=fn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bt,this.stencilZFail=bt,this.stencilZPass=bt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new os().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=class extends cs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,ds=new H,fs=new H,ps=new H,ms=new V,hs=new V,gs=new gr,_s=new H,vs=new H,ys=new H,bs=new V,xs=new V,Ss=new V,Cs=class extends vi{constructor(e=new ls){if(super(),this.isSprite=!0,this.type=`Sprite`,us===void 0){us=new To;let e=new Eo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);us.setIndex([0,1,2,0,2,3]),us.setAttribute(`position`,new ns(e,3,0,!1)),us.setAttribute(`uv`,new ns(e,2,3,!1))}this.geometry=us,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),fs.setFromMatrixScale(this.matrixWorld),gs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ws(_s.set(-.5,-.5,0),ps,a,fs,r,i),ws(vs.set(.5,-.5,0),ps,a,fs,r,i),ws(ys.set(.5,.5,0),ps,a,fs,r,i),bs.set(0,0),xs.set(1,0),Ss.set(1,1);let o=e.ray.intersectTriangle(_s,vs,ys,!1,ds);if(o===null&&(ws(vs.set(-.5,.5,0),ps,a,fs,r,i),xs.set(0,1),(o=e.ray.intersectTriangle(_s,ys,vs,!1,ds))===null))return;let s=e.ray.origin.distanceTo(ds);s<e.near||s>e.far||t.push({distance:s,point:ds.clone(),uv:ha.getInterpolation(ds,_s,vs,ys,bs,xs,Ss,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ws(e,t,n,r,i,a){ms.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?hs.copy(ms):(hs.x=a*ms.x-i*ms.y,hs.y=i*ms.x+a*ms.y),e.copy(t),e.x+=hs.x,e.y+=hs.y,e.applyMatrix4(gs)}var Ts=new H,Es=new H,ec=new H,tc=new H,nc=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Es.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),tc.copy(this.origin).sub(Es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ec),o=tc.dot(this.direction),s=-tc.dot(ec),c=tc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Es).addScaledVector(ec,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),r=Ts.dot(Ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,F=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,ce=ne*oe-F*ae,le=re*F-ie*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=te*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rc=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ic=new gr,ac=new nc,oc=new ho,sc=new H,cc=new H,lc=new H,uc=new H,dc=new H,fc=new H,pc=new H,mc=new V,hc=new V,gc=new V,_c=new dr,vc=new dr,yc=new H,bc=new H,K=class extends vi{constructor(e=new To,t=new rc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_c.fromBufferAttribute(a[e],t),o?vc.addScaledVector(_c,r):vc.addScaledVector(_c.sub(n),r))}n.add(vc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(i),ac.copy(e.ray).recast(e.near),oc.containsPoint(ac.origin)===!1&&(ac.intersectSphere(oc,sc)===null||ac.origin.distanceToSquared(sc)>(e.far-e.near)**2)||(ic.copy(i).invert(),ac.copy(e.ray).applyMatrix4(ic),(n.boundingBox===null||ac.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ac)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bc.copy(s),bc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bc);return c<n.near||c>n.far?null:{distance:c,point:bc.clone(),object:e}}function Sc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cc),e.getVertexAttribute(`position`,c,lc),e.getVertexAttribute(`position`,l,uc);let u=xc(e,t,n,r,cc,lc,uc,yc);if(u){let t=new H;ha.getBarycoord(yc,cc,lc,uc,t),i&&(e.getVertexAttribute(`uv`,s,mc),e.getVertexAttribute(`uv`,c,hc),e.getVertexAttribute(`uv`,l,gc),u.uv=new V().addScaledVector(mc,t.x).addScaledVector(hc,t.y).addScaledVector(gc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,mc),e.getVertexAttribute(`uv1`,c,hc),e.getVertexAttribute(`uv1`,l,gc),u.uv1=new V().addScaledVector(mc,t.x).addScaledVector(hc,t.y).addScaledVector(gc,t.z)),o&&(e.getVertexAttribute(`normal`,s,dc),e.getVertexAttribute(`normal`,c,fc),e.getVertexAttribute(`normal`,l,pc),u.normal=new H().addScaledVector(dc,t.x).addScaledVector(fc,t.y).addScaledVector(pc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};ha.getNormal(cc,lc,uc,n.normal),u.face=n,u.barycoord=t}return u}var Cc=class extends ur{constructor(e=null,t=1,n=1,r,i,a,o,s,c=l,u=l,d,f){super(null,a,o,s,c,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wc=class extends co{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tc=new gr,Ec=new gr,el=[],tl=new ga,nl=new gr,rl=new K,il=new ho,al=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,nl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ga),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tc),tl.copy(e.boundingBox).applyMatrix4(Tc),this.boundingBox.union(tl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tc),il.copy(e.boundingSphere).applyMatrix4(Tc),this.boundingSphere.union(il)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rl.geometry=this.geometry,rl.material=this.material,rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(n),e.ray.intersectsSphere(il)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Tc),Ec.multiplyMatrices(n,Tc),rl.matrixWorld=Ec,rl.raycast(e,el);for(let e=0,n=el.length;e<n;e++){let n=el[e];n.instanceId=i,n.object=this,t.push(n)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cc(new Float32Array(r*this.count),r,this.count,N,x));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ol=new ho,sl=new V(.5,.5),cl=new H,ll=class{constructor(e=new os,t=new os,n=new os,r=new os,i=new os,a=new os){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ol.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ol.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ol)}intersectsSprite(e){return ol.center.set(0,0,0),ol.radius=.7071067811865476+sl.distanceTo(e.center),ol.applyMatrix4(e.matrixWorld),this.intersectsSphere(ol)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cl.x=r.normal.x>0?e.max.x:e.min.x,cl.y=r.normal.y>0?e.max.y:e.min.y,cl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ul=new gr,dl=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ll),n[e].setFromProjectionMatrix(ul,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ll),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fl=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pl=new gr,ml=new nc,hl=new ho,gl=new H,_l=class extends vi{constructor(e=new To,t=new fl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),hl.radius+=i,e.ray.intersectsSphere(hl)===!1)return;pl.copy(r).invert(),ml.copy(e.ray).applyMatrix4(pl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);gl.fromBufferAttribute(l,n),vl(gl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)gl.fromBufferAttribute(l,a),vl(gl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vl(e,t,n,r,i,a,o){let s=ml.distanceSqToPoint(e);if(s<n){let n=new H;ml.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yl=class extends ur{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends ur{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xl=class extends ur{constructor(e,t,n=b,r,i,a,o=l,s=l,c,u=j,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sl=class extends xl{constructor(e,t=b,n=301,r,i,a=l,o=l,s,c=j){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,s,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cl=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wl=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tl=class e extends To{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},q=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class e extends q{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eu=class e extends To{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},tu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new gr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(pn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(pn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nu=class extends tu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ru=class extends nu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function iu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var au=new H,ou=new H,su=new iu,cu=new iu,lu=new iu,uu=class extends tu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ou.subVectors(r[0],r[1]).add(r[0]),c=ou);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(au.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=au),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),su.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),cu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),lu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(su.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),cu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),lu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(su.calc(s),cu.calc(s),lu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function du(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function fu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function pu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var mu=class extends tu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pu(e,r.x,i.x,a.x,o.x),pu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends tu{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pu(e,r.x,i.x,a.x,o.x),pu(e,r.y,i.y,a.y,o.y),pu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gu=class extends tu{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends tu{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends tu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fu(e,r.x,i.x,a.x),fu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends tu{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fu(e,r.x,i.x,a.x),fu(e,r.y,i.y,a.y),fu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends tu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(du(o,s.x,c.x,l.x,u.x),du(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:ru,CatmullRomCurve3:uu,CubicBezierCurve:mu,CubicBezierCurve3:hu,EllipseCurve:nu,LineCurve:gu,LineCurve3:_u,QuadraticBezierCurve:vu,QuadraticBezierCurve3:yu,SplineCurve:bu}),Su=class extends tu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new xu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new xu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Cu=class extends Su{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gu(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new vu(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new mu(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new bu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new nu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wu=class extends Cu{constructor(e){super(e),this.uuid=fn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Cu().fromJSON(n))}return this}};function Tu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Eu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=od(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return td(a,o,n,s,c,l,0),o}function Eu(e,t,n,r,i){let a;if(i===rf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ef(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ef(i/r|0,e[i],e[i+1],a);return a&&yd(a,a.next)&&(tf(a),a=a.next),a}function ed(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(yd(n,n.next)||vd(n.prev,n,n.next)===0)){if(tf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function td(e,t,n,r,i,a,o){if(!e)return;!o&&a&&dd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?rd(e,r,i,a):nd(e))t.push(c.i,e.i,l.i),tf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=id(ed(e),t),td(e,t,n,r,i,a,2)):o===2&&ad(e,t,n,r,i,a):td(ed(e),t,n,r,i,a,1);break}}}function nd(e){let t=e.prev,n=e,r=e.next;if(vd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&gd(i,s,a,c,o,l,m.x,m.y)&&vd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(vd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=pd(p,m,t,n,r),v=pd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&gd(s,u,c,d,l,f,y.x,y.y)&&vd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&gd(s,u,c,d,l,f,b.x,b.y)&&vd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&gd(s,u,c,d,l,f,y.x,y.y)&&vd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&gd(s,u,c,d,l,f,b.x,b.y)&&vd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function id(e,t){let n=e;do{let r=n.prev,i=n.next.next;!yd(r,i)&&bd(r,n,n.next,i)&&wd(r,i)&&wd(i,r)&&(t.push(r.i,n.i,i.i),tf(n),tf(n.next),n=e=i),n=n.next}while(n!==e);return ed(n)}function ad(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_d(o,e)){let s=Ed(o,e);o=ed(o,o.next),s=ed(s,s.next),td(o,t,n,r,i,a,0),td(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function od(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Eu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(md(o))}i.sort(sd);for(let e=0;e<i.length;e++)n=cd(i[e],n);return n}function sd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function cd(e,t){let n=ld(e,t);if(!n)return t;let r=Ed(n,e);return ed(r,r.next),ed(n,n.next)}function ld(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(yd(e,n))return n;do{if(yd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&hd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ud(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ud(e,t){return vd(e.prev,e,t.prev)<0&&vd(t.next,e,e.next)<0}function dd(e,t,n,r){let i=e;do i.z===0&&(i.z=pd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,fd(i)}function fd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function pd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function md(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function hd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function gd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&hd(e,t,n,r,i,a,o,s)}function _d(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Cd(e,t)&&(wd(e,t)&&wd(t,e)&&Td(e,t)&&(vd(e.prev,e,t.prev)||vd(e,t.prev,t))||yd(e,t)&&vd(e.prev,e,e.next)>0&&vd(t.prev,t,t.next)>0)}function vd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function yd(e,t){return e.x===t.x&&e.y===t.y}function bd(e,t,n,r){let i=Sd(vd(e,t,n)),a=Sd(vd(e,t,r)),o=Sd(vd(n,r,e)),s=Sd(vd(n,r,t));return!!(i!==a&&o!==s||i===0&&xd(e,n,t)||a===0&&xd(e,r,t)||o===0&&xd(n,e,r)||s===0&&xd(n,t,r))}function xd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Sd(e){return e>0?1:e<0?-1:0}function Cd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&bd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function wd(e,t){return vd(e.prev,e,e.next)<0?vd(e,t,e.next)>=0&&vd(e,e.prev,t)>=0:vd(e,t,e.prev)<0||vd(e,e.next,t)<0}function Td(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ed(e,t){let n=nf(e.i,e.x,e.y),r=nf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ef(e,t,n,r){let i=nf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function tf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function nf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var af=class{static triangulate(e,t,n=2){return Tu(e,t,n)}},of=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];sf(e),cf(n,e);let a=e.length;t.forEach(sf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,cf(n,t[e]);let o=af.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function sf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lf=class e extends To{constructor(e=new wu([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?uf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;of.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];of.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=of.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=of.triangulateShape(e,t)}let te=ee.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=ee[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=ee[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=ee[e];ie(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=ee[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return df(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xu[i.type]().fromJSON(i)),new e(r,t.options)}},uf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function df(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ff=class e extends eu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pf=class e extends To{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=pn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},mf=class e extends eu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hf=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},gf=class e extends To{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_f=class e extends To{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vf=class e extends To{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},yf=class e extends To{constructor(e=new yu(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new xu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function bf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sf(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function xf(e){let t={};for(let n=0;n<e.length;n++){let r=bf(e[n]);for(let e in r)t[e]=r[e]}return t}function Sf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:er.workingColorSpace}var Tf={clone:bf,merge:xf},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tp=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bf(e.uniforms),this.uniformsGroups=Cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},np=class extends tp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},J=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rp=class extends J{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return rn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){rn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ip=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ap=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function op(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lp=class extends cp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ft,endingEnd:ft}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},up=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fp=class extends cp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hp(n,t,g,y,r);i[p]=pp(x,o,_,b,m)}return i}};function pp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=op(t,this.TimeBufferType),this.values=op(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:op(e.times,Array),values:op(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sp(e.settings)&&(n.settings={inTangents:op(e.settings.inTangents,Array),outTangents:op(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case L:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case R:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return L;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return R;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sp(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sp(this.settings)&&(vp(this.settings.inTangents,e),vp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===R,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _p(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gp.prototype.ValueTypeName=``,gp.prototype.TimeBufferType=Float32Array,gp.prototype.ValueBufferType=Float32Array,gp.prototype.DefaultInterpolation=ut;var yp=class extends gp{constructor(e,t,n){super(e,t,n)}};yp.prototype.ValueTypeName=`bool`,yp.prototype.ValueBufferType=Array,yp.prototype.DefaultInterpolation=L,yp.prototype.InterpolantFactoryMethodLinear=void 0,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}};bp.prototype.ValueTypeName=`color`;var xp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`number`;var Sp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sp(this.times,this.values,this.getValueSize(),e)}};Cp.prototype.ValueTypeName=`quaternion`,Cp.prototype.InterpolantFactoryMethodSmooth=void 0;var wp=class extends gp{constructor(e,t,n){super(e,t,n)}};wp.prototype.ValueTypeName=`string`,wp.prototype.ValueBufferType=Array,wp.prototype.DefaultInterpolation=L,wp.prototype.InterpolantFactoryMethodLinear=void 0,wp.prototype.InterpolantFactoryMethodSmooth=void 0;var Tp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}};Tp.prototype.ValueTypeName=`vector`;var Ep={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(em(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!em(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function em(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var tm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},nm=class{constructor(e){this.manager=e===void 0?tm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var rm={},im=class extends Error{constructor(e,t){super(e),this.response=t}},am=class extends nm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Ep.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(rm[e]!==void 0){rm[e].push({onLoad:t,onProgress:n,onError:r});return}rm[e]=[],rm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=rm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new im(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Ep.add(`file:${e}`,t);let n=rm[e];delete rm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=rm[e];if(n===void 0)throw this.manager.itemError(e),t;delete rm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},om=new WeakMap,sm=class extends nm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ep.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=om.get(a);e===void 0&&(e=[],om.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Tt(`img`);function s(){l(),t&&t(this);let n=om.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}om.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ep.remove(`image:${e}`);let n=om.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}om.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ep.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},cm=class extends nm{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new Cc,o=new am(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?B(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new Cc;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?s:t.wrapS,e.wrapT=t.wrapT===void 0?s:t.wrapT,e.magFilter=t.magFilter===void 0?f:t.magFilter,e.minFilter=t.minFilter===void 0?f:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=m),t.mipmapCount===1&&(e.minFilter=f),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},lm=class extends nm{constructor(e){super(e)}load(e,t,n,r){let i=new ur,a=new sm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},um=class extends vi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},dm=class extends um{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fm=new gr,pm=new H,mm=new H,hm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=h,this.map=null,this.mapPass=null,this.matrix=new gr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new dr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pm.setFromMatrixPosition(e.matrixWorld),t.position.copy(pm),mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gm=new H,_m=new xn,vm=new H,ym=class extends vi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gr,this.projectionMatrix=new gr,this.projectionMatrixInverse=new gr,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gm,_m,vm),vm.x===1&&vm.y===1&&vm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gm,_m,vm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(gm,_m,vm),vm.x===1&&vm.y===1&&vm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gm,_m,vm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},bm=new H,xm=new V,Sm=new V,Cm=class extends ym{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(un*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dn*2*Math.atan(Math.tan(un*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bm.x,bm.y).multiplyScalar(-e/bm.z),bm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bm.x,bm.y).multiplyScalar(-e/bm.z)}getViewSize(e,t){return this.getViewBounds(e,xm,Sm),t.subVectors(Sm,xm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(un*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wm=class extends hm{constructor(){super(new Cm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=dn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Tm=class extends um{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new wm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Em=class extends hm{constructor(){super(new Cm(90,1,.5,500)),this.isPointLightShadow=!0}},eh=class extends um{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Em}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},th=class extends ym{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=class extends hm{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rh=class extends um{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ih=-90,ah=1,oh=class extends vi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cm(ih,ah,e,t);r.layers=this.layers,this.add(r);let i=new Cm(ih,ah,e,t);i.layers=this.layers,this.add(i);let a=new Cm(ih,ah,e,t);a.layers=this.layers,this.add(a);let o=new Cm(ih,ah,e,t);o.layers=this.layers,this.add(o);let s=new Cm(ih,ah,e,t);s.layers=this.layers,this.add(s);let c=new Cm(ih,ah,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sh=class extends Cm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ch=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=lh.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function lh(){this._document.hidden===!1&&this.reset()}var uh=RegExp(`[\\[\\]\\.:\\/]`,`g`),dh=`[^\\[\\]\\.:\\/]`,fh=`((?:WC+[\\/:])*)`.replace(`WC`,dh),ph=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dh),mh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dh),hh=RegExp(`^`+fh+`([^\\[\\]:\\/]+)?`+ph+mh+`$`),gh=[`material`,`materials`,`bones`,`map`],_h=[`__proto__`,`constructor`,`prototype`],vh=class{constructor(e,t,n){let r=n||yh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(uh,``)}static parseTrackName(e){let t=hh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_h.includes(r)||_h.includes(n.objectIndex)||_h.includes(i)||_h.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yh.Composite=vh,yh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yh.prototype.GetterByBindingType=[yh.prototype._getValue_direct,yh.prototype._getValue_array,yh.prototype._getValue_arrayElement,yh.prototype._getValue_toArray],yh.prototype.SetterByBindingTypeAndVersioning=[[yh.prototype._setValue_direct,yh.prototype._setValue_direct_setNeedsUpdate,yh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yh.prototype._setValue_array,yh.prototype._setValue_array_setNeedsUpdate,yh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yh.prototype._setValue_arrayElement,yh.prototype._setValue_arrayElement_setNeedsUpdate,yh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yh.prototype._setValue_fromArray,yh.prototype._setValue_fromArray_setNeedsUpdate,yh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}static#e=a=()=>(this.prototype.isMatrix2=!0,this)},a();var bh=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function xh(e){Math.abs(e)>65504&&z(`DataUtils.toHalfFloat(): Value out of range.`),e=pn(e,-65504,65504),bh.floatView[0]=e;let t=bh.uint32View[0],n=t>>23&511;return bh.baseTable[n]+((t&8388607)>>bh.shiftTable[n])}function Sh(e){let t=e>>10;return bh.uint32View[0]=bh.mantissaTable[bh.offsetTable[t]+(e&1023)]+bh.exponentTable[t],bh.floatView[0]}var Ch=class{static toHalfFloat(e){return xh(e)}static fromHalfFloat(e){return Sh(e)}};function wh(e,t,n,r){let i=Th(r);switch(n){case O:return e*t;case N:case P:return e*t/i.components*i.byteLength;case ee:case te:return e*t*2/i.components*i.byteLength;case k:return e*t*3/i.components*i.byteLength;case A:case ne:return e*t*4/i.components*i.byteLength;case F:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case I:case st:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Th(e){switch(e){case h:case g:return{byteLength:1,components:1};case v:case _:case S:return{byteLength:2,components:1};case C:case w:return{byteLength:2,components:4};case b:case y:case x:return{byteLength:4,components:1};case E:case D:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Eh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function eg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var tg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ng=class extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wl(5,5,5),i=new tp({name:`CubemapFromEquirect`,uniforms:bf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=f),new oh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new oh(1,10,null),this._boxMesh=new K(new wl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=og(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=og(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ig(e,t,n){return new ng(e,{minFilter:m,generateMipmaps:t,type:S,colorSpace:_t,depthBuffer:n})}function ag(e,t,n){return new tp({name:e,uniforms:t,vertexShader:tg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function og(e){return ag(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sg(e){return ag(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cg=256,lg=256,ug=512,dg=class{constructor(e){this._cubeMapGenerator=new rg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gn(6/i),16),cg),o=Math.min(2*a,lg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ig(a,!1,!1),n.texture.minFilter=f);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gn(n),lg),ug);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ig(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function fg(){return ag(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Y={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},pg={basic:{uniforms:xf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:tg.meshbasic_vert,fragmentShader:tg.meshbasic_frag},lambert:{uniforms:xf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:tg.meshlambert_vert,fragmentShader:tg.meshlambert_frag},phong:{uniforms:xf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tg.meshphong_vert,fragmentShader:tg.meshphong_frag},standard:{uniforms:xf([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tg.meshphysical_vert,fragmentShader:tg.meshphysical_frag},toon:{uniforms:xf([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new W(0)}}]),vertexShader:tg.meshtoon_vert,fragmentShader:tg.meshtoon_frag},matcap:{uniforms:xf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:tg.meshmatcap_vert,fragmentShader:tg.meshmatcap_frag},points:{uniforms:xf([Y.points,Y.fog]),vertexShader:tg.points_vert,fragmentShader:tg.points_frag},dashed:{uniforms:xf([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tg.linedashed_vert,fragmentShader:tg.linedashed_frag},depth:{uniforms:xf([Y.common,Y.displacementmap]),vertexShader:tg.depth_vert,fragmentShader:tg.depth_frag},normal:{uniforms:xf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:tg.meshnormal_vert,fragmentShader:tg.meshnormal_frag},sprite:{uniforms:xf([Y.sprite,Y.fog]),vertexShader:tg.sprite_vert,fragmentShader:tg.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tg.background_vert,fragmentShader:tg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:tg.backgroundCube_vert,fragmentShader:tg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tg.cube_vert,fragmentShader:tg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tg.equirect_vert,fragmentShader:tg.equirect_frag},distance:{uniforms:xf([Y.common,Y.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tg.distance_vert,fragmentShader:tg.distance_frag},shadow:{uniforms:xf([Y.lights,Y.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:tg.shadow_vert,fragmentShader:tg.shadow_frag}};pg.physical={uniforms:xf([pg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:tg.meshphysical_vert,fragmentShader:tg.meshphysical_frag};var mg={r:0,b:0,g:0},hg=new gr,gg=new U;gg.set(-1,0,0,0,1,0,0,0,1);function _g(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new dg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(mg,wf(e)),n.buffers.color.setClear(mg.r,mg.g,mg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new wl(1,1,1),new tp({name:`BackgroundCubeMaterial`,uniforms:bf(pg.backgroundCube.uniforms),vertexShader:pg.backgroundCube.vertexShader,fragmentShader:pg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gg),l.material.toneMapped=er.getTransfer(i.colorSpace)!==yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new hf(2,2),new tp({name:`BackgroundMaterial`,uniforms:bf(pg.background.uniforms),vertexShader:pg.background.vertexShader,fragmentShader:pg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=er.getTransfer(i.colorSpace)!==yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function vg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function yg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function xg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new os,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sg=256,Cg=3,wg=20,Tg=256,Eg=16,e_=3,t_=new H,n_=new W,r_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=t_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(n_));let h=new oh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sg,gn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Sg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ig(e,!1,!1),n=Math.log2(e)-Cg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ig(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i_(),this._integrationMaterial=a_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Eg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-e_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Tg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=o_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function i_(){return ag(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function a_(){return ag(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function o_(){return ag(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function s_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ng(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new r_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new r_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function c_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function l_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?uo:lo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function u_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function d_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function f_(e,t,n){let r=new WeakMap,i=new dr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mr(h,p,m,u);g.type=x,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function p_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var m_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function h_(e,t,n,r,i,a){let o=new pr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new To;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new np({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new th(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new pr(t,n,{type:S,depthBuffer:!1,stencilBuffer:!1}),c=new pr(t,n,{type:S,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xl(t,n),a===!0&&(l.format=M,l.type=T)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},er.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=m_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var g_=new ur,__=new xl(1,1),v_=new Sl(1),y_=new mr,b_=new hr,x_=new yl,S_=[],C_=[],w_=new Float32Array(16),T_=new Float32Array(9),E_=new Float32Array(4);function e1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=S_[i];if(a===void 0&&(a=new Float32Array(i),S_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function t1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function n1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function r1(e,t){let n=C_[t];n===void 0&&(n=new Int32Array(t),C_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function i1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t1(n,t))return;e.uniform2fv(this.addr,t),n1(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(t1(n,t))return;e.uniform3fv(this.addr,t),n1(n,t)}}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t1(n,t))return;e.uniform4fv(this.addr,t),n1(n,t)}}function c1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),n1(n,t)}else{if(t1(n,r))return;E_.set(r),e.uniformMatrix2fv(this.addr,!1,E_),n1(n,r)}}function l1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),n1(n,t)}else{if(t1(n,r))return;T_.set(r),e.uniformMatrix3fv(this.addr,!1,T_),n1(n,r)}}function u1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),n1(n,t)}else{if(t1(n,r))return;w_.set(r),e.uniformMatrix4fv(this.addr,!1,w_),n1(n,r)}}function d1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t1(n,t))return;e.uniform2iv(this.addr,t),n1(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t1(n,t))return;e.uniform3iv(this.addr,t),n1(n,t)}}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t1(n,t))return;e.uniform4iv(this.addr,t),n1(n,t)}}function h1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t1(n,t))return;e.uniform2uiv(this.addr,t),n1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t1(n,t))return;e.uniform3uiv(this.addr,t),n1(n,t)}}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t1(n,t))return;e.uniform4uiv(this.addr,t),n1(n,t)}}function y1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function b1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?y1(__):g_,n.setTexture2D(t||a,i)}function x1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||b_,i)}function S1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?y1(v_):x_,n.setTextureCube(t||a,i)}function C1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||y_,i)}function w1(e){switch(e){case 5126:return i1;case 35664:return a1;case 35665:return o1;case 35666:return s1;case 35674:return c1;case 35675:return l1;case 35676:return u1;case 5124:case 35670:return d1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return h1;case 36294:return g1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return C1}}function T1(e,t){e.uniform1fv(this.addr,t)}function E1(e,t){let n=e1(t,this.size,2);e.uniform2fv(this.addr,n)}function e0(e,t){let n=e1(t,this.size,3);e.uniform3fv(this.addr,n)}function t0(e,t){let n=e1(t,this.size,4);e.uniform4fv(this.addr,n)}function n0(e,t){let n=e1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function r0(e,t){let n=e1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function i0(e,t){let n=e1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function a0(e,t){e.uniform1iv(this.addr,t)}function o0(e,t){e.uniform2iv(this.addr,t)}function s0(e,t){e.uniform3iv(this.addr,t)}function c0(e,t){e.uniform4iv(this.addr,t)}function l0(e,t){e.uniform1uiv(this.addr,t)}function u0(e,t){e.uniform2uiv(this.addr,t)}function d0(e,t){e.uniform3uiv(this.addr,t)}function f0(e,t){e.uniform4uiv(this.addr,t)}function p0(e,t,n){let r=this.cache,i=t.length,a=r1(n,i),o;t1(r,a)||(e.uniform1iv(this.addr,a),n1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?y1(__):g_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function m0(e,t,n){let r=this.cache,i=t.length,a=r1(n,i);t1(r,a)||(e.uniform1iv(this.addr,a),n1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||b_,a[e])}function h0(e,t,n){let r=this.cache,i=t.length,a=r1(n,i),o;t1(r,a)||(e.uniform1iv(this.addr,a),n1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?y1(v_):x_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function g0(e,t,n){let r=this.cache,i=t.length,a=r1(n,i);t1(r,a)||(e.uniform1iv(this.addr,a),n1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||y_,a[e])}function _0(e){switch(e){case 5126:return T1;case 35664:return E1;case 35665:return e0;case 35666:return t0;case 35674:return n0;case 35675:return r0;case 35676:return i0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return s0;case 35669:case 35673:return c0;case 5125:return l0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return g0}}var v0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w1(t.type)}},y0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_0(t.type)}},b0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x0=/(\w+)(\])?(\[|\.)?/g;function S0(e,t){e.seq.push(t),e.map[t.id]=t}function C0(e,t,n){let r=e.name,i=r.length;for(x0.lastIndex=0;;){let a=x0.exec(r),o=x0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S0(n,l===void 0?new v0(s,e,t):new y0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b0(s),S0(n,e)),n=e}}}var w0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E0=37297,ev=0;function tv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var nv=new U;function rv(e){er._getMatrix(nv,er.workingColorSpace,e);let t=`mat3( ${nv.elements.map(e=>e.toFixed(4))} )`;switch(er.getTransfer(e)){case vt:return[t,`LinearTransferOETF`];case yt:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function iv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+tv(e.getShaderSource(t),r)}return i}var av={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ov=new H;function sv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function cv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function lv(e){return e!==``}function uv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pv(e){return e.replace(fv,mv)}function mv(e,t){let n=tg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return pv(n)}var hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gv(e){return e.replace(hv,_v)}function _v(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function vv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var yv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},bv={302:`ENVMAP_MODE_REFRACTION`},xv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Sv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return yv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:bv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:xv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(lv).join(`
`),p=sv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lv).join(`
`)).length>0&&(g+=`
`)):(h=[vv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(lv).join(`
`),g=[vv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:tg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=av[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,tg.colorspace_pars_fragment,function(e,t){let n=rv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(er.getLuminanceCoefficients(ov),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ov.x.toFixed(4)}, ${ov.y.toFixed(4)}, ${ov.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(lv).join(`
`)),o=pv(o),o=uv(o,n),o=dv(o,n),s=pv(s),s=uv(s,n),s=dv(s,n),o=gv(o),s=gv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=T0(i,i.VERTEX_SHADER,v),x=T0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=iv(i,b,`vertex`),n=iv(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new w0(i,m),w=cv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,E0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ev++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Cv=0,wv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tv(e),t.set(e,n)),n}},Tv=class{constructor(e){this.id=Cv++,this.code=e,this.usedTimes=0}};function Ev(e,t,n,r,i,a){let o=new ei,s=new wv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=pg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,L=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(L=e.toneMapping);let ut=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,R={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?ut.length-1:null,envMapSize:F?ut[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return R.vertexUv1s=c.has(1),R.vertexUv2s=c.has(2),R.vertexUv3s=c.has(3),c.clear(),R},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=pg[t];n=Tf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Sv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ey(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ty(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ny(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ry(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ty),r.length>1&&r.sort(t||ny),i.length>1&&i.sort(t||ny)}}}function iy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ry,e.set(t,[i])):n>=r.length?(i=new ry,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ay(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function oy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var sy=0;function cy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ly(e){let t=new ay,n=oy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new gr,o=new gr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(cy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=sy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function uy(e){let t=new ly(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function dy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new uy(e),t.set(n,[a])):r>=i.length?(a=new uy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,py=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,my=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],hy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],gy=new gr,_y=new H,vy=new H;function yy(e,t,n){let r=new ll,i=new V,a=new V,o=new dr,s=new ip,c=new ap,u={},d=n.maxTextureSize,p={0:1,1:0,2:2},m=new tp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:fy,fragmentShader:py}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new To;g.setAttribute(`position`,new co(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new K(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,u=t.length;c<u;c++){let u=t[c],p=u.shadow;if(p===void 0){z(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(u.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new pr(i.x,i.y,{format:ee,type:S,minFilter:f,magFilter:f,generateMipmaps:!1}),p.map.texture.name=u.name+`.shadowMap`,p.map.depthTexture=new xl(i.x,i.y,x),p.map.depthTexture.name=u.name+`.shadowMapDepth`,p.map.depthTexture.format=j,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l}else u.isPointLight?(p.map=new ng(i.x),p.map.depthTexture=new Sl(i.x,b)):(p.map=new pr(i.x,i.y),p.map.depthTexture=new xl(i.x,i.y,b)),p.map.depthTexture.name=u.name+`.shadowMap`,p.map.depthTexture.format=j,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=f,p.map.depthTexture.magFilter=f):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();u.isPointLight!==!0&&p.updateMatrices(u,s);let y=p.camera.layers.mask&0xfffffffe?p.camera.layers:s.layers;for(let t=0;t<v;t++){let i=p.getCamera(t);if(u.isPointLight){let e=p.camera,n=p.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_y.setFromMatrixPosition(u.matrixWorld),e.position.copy(_y),vy.copy(e.position),vy.add(my[t]),e.up.copy(hy[t]),e.lookAt(vy),e.updateMatrixWorld(),n.makeTranslation(-_y.x,-_y.y,-_y.z),gy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(gy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,s,i,u,y,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,s),p.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,u,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new pr(i.x,i.y,{format:ee,type:S}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function by(e,t){let n=new function(){let t=!1,n=new dr,r=null,i=new dr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=on[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new dr().fromArray(ee),F=new dr().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function xy(e,t,n,r,i,a,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Tt(`canvas`)}function D(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?vt:er.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){re(e.target)}function F(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ne),te(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,F),te(e),se(e)}function ae(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}function se(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[o]:e.REPEAT,[s]:e.CLAMP_TO_EDGE,[c]:e.MIRRORED_REPEAT},pe={[l]:e.NEAREST,[u]:e.NEAREST_MIPMAP_NEAREST,[d]:e.NEAREST_MIPMAP_LINEAR,[f]:e.LINEAR,[p]:e.LINEAR_MIPMAP_NEAREST,[m]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=l,s=s!==1003&&s!==1006&&a.mipmaps.length>0?u:l),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=er.getPrimaries(er.workingColorSpace),r=o.colorSpace===``?null:er.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=tt(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=P(o,r);if(o.isDepthTexture)m=N(o.format===M,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&ve(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=wh(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=wh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=nt(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=nt(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=er.getPrimaries(er.workingColorSpace),r=o.colorSpace===``?null:er.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=tt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=P(o,h),C;if(he(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=N(o.format===M,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=nt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=j(o.internalFormat,u,d,o.normalized,o.colorSpace),p=r.get(i),m=r.get(o);if(m.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),et(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,m.__webglTexture,0,Ee(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,m.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=j(o.internalFormat,s,c,o.normalized,o.colorSpace);et(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ue(i.depthTexture,0);let l=s.__webglTexture,u=Ee(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)et(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)et(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(i.__webglFramebuffer[0],t,0):Ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(i.maxSamples,e.samples)}function et(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ce;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=de,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&xe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&we(t)},this.setupRenderTarget=function(t){let i=t.texture,o=r.get(t),s=r.get(i);t.addEventListener(`dispose`,F),ee(t);let c=t.textures,l=t.isWebGLCubeRenderTarget===!0,u=c.length>1;if(u||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,h.memory.textures++),l){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(u)for(let t=0,n=c.length;t<n;t++){let n=r.get(c[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&et(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){let r=c[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),l=j(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(l){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)xe(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else xe(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(u){for(let i=0,a=c.length;i<a;i++){let a=c[i],s=r.get(a),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,s.__webglTexture),he(l,a),xe(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,l,0),O(a)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)xe(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else xe(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(et(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=et,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function Sy(e,t){return{convert:function(n,r=``){let i,a=er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Cy=`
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

}`,Ty=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tp({vertexShader:Cy,fragmentShader:wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new hf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ey=class extends sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,g=new Ty,_={},v=t.getContextAttributes(),y=null,x=null,S=[],C=[],w=new V,E=null,D=null,O=new Cm;O.viewport=new dr;let k=new Cm;k.viewport=new dr;let N=[O,k],P=new sh,ee=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new xi,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new xi,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new xi,S[e]=t),t.getHandSpace()};function ne(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}ee=null,te=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?M:j,a=v.stencil?T:b);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new pr(d.textureWidth,d.textureHeight,{format:A,type:h,depthTexture:new xl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new pr(f.framebufferWidth,f.framebufferHeight,{format:A,type:h,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),P.near=k.near=O.near=t,P.far=k.far=O.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,O.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);P.projectionMatrix.copy(O.projectionMatrix),P.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,P,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(e){return _[e]};let oe=null,se=new Eh;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=N[n];o===void 0&&(o=new Cm,o.layers.enable(n),o.viewport=new dr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new Cl,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},e2=new gr,t2=new U;t2.set(-1,0,0,0,1,0,0,0,1);function n2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(e2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(t2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,wf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function r2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var i2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),a2=null;function o2(){return a2===null&&(a2=new Cc(i2,16,16,ee,S),a2.name=`DFG_LUT`,a2.minFilter=f,a2.magFilter=f,a2.wrapS=s,a2.wrapT=s,a2.generateMipmaps=!1,a2.needsUpdate=!0),a2}var s2=class{constructor(e={}){let{canvas:t=Et(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=h}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let g=f,_=new Set([ne,te,P]),y=new Set([h,b,v,T,C,w]),x=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ee=!1,F=null,re=null,ie=null,ae=null;this._outputColorSpace=gt;let oe=0,se=0,ce=null,le=-1,ue=null,de=new dr,fe=new dr,pe=null,me=new W(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new dr(0,0,ge,_e),Se=new dr(0,0,ge,_e),Ce=!1,we=new ll,Te=new dl,Ee=!1,et=!1,tt=new gr,nt=new H,rt=new dr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let I=n;function st(e,n){return t.getContext(e,n)}let ct,lt,L,ut,R,dt,ft,pt,mt,ht,_t,vt,yt,bt,xt,Ct,wt,Tt,en,nn,rn,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),B(`WebGLRenderer: `+e.message),e}function cn(){ct=new c_(I),ct.init(),rn=new Sy(I,ct),lt=new bg(I,ct,e,rn),L=new by(I,ct),lt.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),re=I.createFramebuffer(),ie=I.createFramebuffer(),ae=I.createFramebuffer(),ut=new d_(I),R=new ey,dt=new xy(I,ct,L,R,lt,rn,ut),ft=new s_(N),pt=new eg(I),on=new vg(I,pt),mt=new l_(I,pt,ut,on),ht=new p_(I,mt,pt,on,ut),Tt=new f_(I,lt,dt),xt=new xg(R),_t=new Ev(N,ft,ct,lt,on,xt),vt=new n2(N,R),yt=new iy,bt=new dy(ct),wt=new _g(N,ft,L,ht,p,s),Ct=new yy(N,ht,lt),sn=new r2(I,ut,lt,L),en=new yg(I,ct,ut),nn=new u_(I,ct,ut),ut.programs=_t.programs,N.capabilities=lt,N.extensions=ct,N.properties=R,N.renderLists=yt,N.shadowMap=Ct,N.state=L,N.info=ut}g!==1009&&(M=new h_(g,t.width,t.height,o,r,i));let ln=new Ey(N,I);this.xr=ln,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){ln.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=_.has(t)}if(e){let e=ce.texture.type,t=y.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,I.clearBufferuiv(I.COLOR,0,x)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),M!==null&&M.dispose(),wt.dispose(),yt.dispose(),bt.dispose(),dt.dispose(),R.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),on.dispose(),sn.dispose(),_t.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,gn),ln.removeEventListener(`sessionend`,_n),vn.stop()};function un(e){e.preventDefault(),tn(`WebGLRenderer: Context Lost.`),ee=!0}function dn(){tn(`WebGLRenderer: Context Restored.`),ee=!1;let e=ut.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;cn(),ut.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function fn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=tr(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=pt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),Ee===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,U(e,t,r),e.side=0,e.needsUpdate=!0,U(e,t,r),e.side=2):U(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=bt.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),et=this.localClippingEnabled,(Ee=xt.init(this.clippingPlanes,et))===!0&&xt.setGlobalState(this.clippingPlanes,t),F!==null&&Ct.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),k=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new Eh;vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,ln.setAnimationLoop(e),e===null?vn.stop():vn.start()},ln.addEventListener(`sessionstart`,gn),ln.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;F!==null&&F.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=M!==null&&(ce===null||n)&&M.begin(N,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ce),k=bt.get(e,j.length),k.init(t),k.state.textureUnits=dt.getTextureUnits(),j.push(k),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,St,t.reversedDepth),et=this.localClippingEnabled,Ee=xt.init(this.clippingPlanes,et),O=yt.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,N.sortObjects)}yn(e,t,0,N.sortObjects),O.finish(),F!==null&&F.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(ye,be),(at=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&wt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&xt.beginShadows();let i=k.state.shadowsArray;if(Ct.render(i,e,t),Ee===!0&&xt.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)V(n,r,e,i[t]);at&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(O,e,n,n.viewport)}}else r.length>0&&V(n,r,e,t),at&&wt.render(e),bn(O,e,t)}ce!==null&&se===0&&(dt.updateMultisampleRenderTarget(ce),dt.updateRenderTargetMipmap(ce)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),on.resetDefaultState(),le=-1,ue=null,j.pop(),j.length>0?(k=j[j.length-1],dt.setTextureUnits(k.state.textureUnits),Ee===!0&&xt.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=ht.update(e),a=e.material;a.visible&&O.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,rt.z,s,t)}}else a.visible&&O.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ee===!0&&xt.setGlobalState(N.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function V(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new pr(1,1,{generateMipmaps:!0,type:e?S:h,minFilter:m,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:er.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(me),(he=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),at&&wt.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ee===!0&&xt.setGlobalState(N.clippingPlanes,r),xn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(me,he),d!==void 0&&(r.viewport=d),N.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function U(e,t,n){t.isScene!==!0&&(t=it);let r=R.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=_t.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=U(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e,t,n,r,i){t.isScene!==!0&&(t=it),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?N.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:er.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=k.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;xt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==xt.numPlanes||v.numIntersection!==xt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wn(r,t,i,s,h):U(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,dt),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,dt),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,dt),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,dt)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,dt),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,dt),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,dt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=o2()),w){if(E.setValue(I,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&nr(O,T),a&&r.fog===!0&&vt.refreshFogUniforms(O,a),vt.refreshMaterialUniforms(O,r,ve,_e,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}w0.upload(I,Tn(v),O,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w0.upload(I,Tn(v),O,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,S),sn.bind(n,S)}}return S}function nr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function rr(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await an(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ie),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,L.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=er._getDrawingBufferColorSpace(e),t.unpackColorSpace=er._getUnpackColorSpace()}},c2={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},l2=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},u2=new th(-1,1,1,-1,0,1),d2=new class extends To{constructor(){super(),this.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new G([0,2,0,0,2,0],2))}},f2=class{constructor(e){this._mesh=new K(d2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,u2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},p2=class extends l2{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tp?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tf.clone(e.uniforms),this.material=new tp({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new f2(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},m2=class extends l2{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},h2=class extends l2{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},g2=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new pr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:S}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new p2(c2),this.copyPass.material.blending=0,this.timer=new ch}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}m2!==void 0&&(r instanceof m2?n=!0:r instanceof h2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},_2={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},v2=class extends l2{constructor(){super(),this.isOutputPass=!0,this.uniforms=Tf.clone(_2.uniforms),this.material=new np({name:_2.name,uniforms:this.uniforms,vertexShader:_2.vertexShader,fragmentShader:_2.fragmentShader}),this._fsQuad=new f2(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},er.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},y2={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},b2=class e extends l2{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pr(i,a,{type:S,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new pr(i,a,{type:S,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new pr(i,a,{type:S,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=y2;this.highPassUniforms=Tf.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tp({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Tf.clone(c2.uniforms),this.blendMaterial=new tp({uniforms:this.copyUniforms,vertexShader:c2.vertexShader,fragmentShader:c2.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new rc,this._fsQuad=new f2(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new tp({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new tp({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};b2.BlurDirectionX=new V(1,0),b2.BlurDirectionY=new V(0,1);var x2=[`ArrowLeft`,`KeyA`],S2=[`ArrowRight`,`KeyD`],C2=[`ArrowUp`,`KeyW`],w2=[`ArrowDown`,`KeyS`,`Space`],T2=class{keys=new Set;touch={left:!1,right:!1,brake:!1,gas:!1};wheel=null;steering=`buttons`;autoGas=!0;sensitivity=1;tilt=0;tiltWorks=!1;value=0;press=()=>{};ontilt=()=>{};constructor(){addEventListener(`keydown`,e=>{e.target instanceof HTMLInputElement&&e.target.type===`text`||((e.code.startsWith(`Arrow`)||e.code===`Space`)&&e.preventDefault(),e.repeat||this.press(e.code),this.keys.add(e.code))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.release())}release(){this.keys.clear(),this.touch.left=this.touch.right=this.touch.brake=this.touch.gas=!1,this.wheel=null}async enableTilt(){let e=window.DeviceMotionEvent;if(!e)return!1;try{if(e.requestPermission&&await e.requestPermission()!==`granted`)return!1}catch{return!1}return this.listening||(this.listening=!0,addEventListener(`devicemotion`,e=>this.motion(e))),!0}listening=!1;motion(e){let t=e.accelerationIncludingGravity;if(!t||t.x===null||t.y===null||t.z===null)return;let n=(screen.orientation?.angle??window.orientation??0)*Math.PI/180,r=Math.cos(n),i=Math.sin(n),a=t.x*r+t.y*i,o=-t.x*i+t.y*r,s=Math.hypot(a,o,t.z);if(s<1)return;o>0&&(a=-a,o=-o);let c=!this.tiltWorks;this.tiltWorks=!0,c&&this.ontilt();let l=Math.asin(Math.max(-1,Math.min(1,a/s)));this.tilt+=(l-this.tilt)*.35}read(e,t){let n=e=>e.some(e=>this.keys.has(e)),r=this.touch,i=n(x2)||r.left,a=n(S2)||r.right,o=n(w2)||r.brake,s=!!a-+!!i;if(this.wheel!==null)this.value=Math.max(-1,Math.min(1,this.wheel/1.7*this.sensitivity));else if(this.steering===`tilt`&&this.tiltWorks&&!s){let e=this.tilt/.44*this.sensitivity,t=Math.max(0,Math.abs(e)-.03);this.value=Math.sign(e)*Math.min(1,t**1.15)}else{let n=(s===0||s*this.value<0?6.5:3.6-Math.min(1.5,t/55))*this.sensitivity,r=s-this.value;this.value+=Math.sign(r)*Math.min(Math.abs(r),n*e)}return{steer:this.value,throttle:o?0:this.autoGas||n(C2)||r.gas?1:0,brake:+!!o}}},E2={power:820,drag:.0011,traction:11.8,tractionAero:.002,grip:22,gripAero:.0044,gripMax:48,brake:13,brakeAero:.0022,maxCurvature:.085,nose:2.72,tail:2.48,wide:.98,axle:1.62,inertia:2.5,peakSlip:.085,corner:.7,stop:.6,lanes:.03,swerve:2.6,gears:[0,27,38,49,59,68,77,85,96],parts:[{x0:0,x1:.96,z0:2.14,z1:2.68},{x0:0,x1:.34,z0:.9,z1:2.72},{x0:.66,x1:.97,z0:1.42,z1:2.14},{x0:0,x1:.8,z0:-1.2,z1:.95},{x0:0,x1:.42,z0:-2.1,z1:-1.2},{x0:.585,x1:.985,z0:-2.08,z1:-1.36},{x0:0,x1:.51,z0:-2.48,z1:-2}],outline:[[.1,2.73],[.8,2.64],[.965,2.42],[.97,1.42],[.985,-1.36],[.985,-2.08],[.51,-2.48]]},e4={power:380,drag:7e-4,traction:9.4,tractionAero:6e-4,grip:19,gripAero:.0014,gripMax:28,brake:10.5,brakeAero:8e-4,maxCurvature:.085,nose:2.42,tail:2.38,wide:1.02,axle:1.36,inertia:1.7,peakSlip:.095,corner:.62,stop:.5,lanes:.034,swerve:2,gears:[0,24,35,46,57,69,84],parts:[{x0:0,x1:1,z0:-2.05,z1:2.05},{x0:0,x1:.78,z0:2.05,z1:2.42},{x0:0,x1:.9,z0:-2.38,z1:-2.05}],outline:[[.3,2.43],[.7,2.38],[.97,2.1],[1,1.3],[1,-1.5],[.97,-2.05],[.88,-2.38]]},t4=(e,t)=>Math.min(t.gripMax,t.grip+t.gripAero*e*e),n4=(e,t)=>t.brake+t.brakeAero*e*e,r4=(e,t)=>Math.min(t.traction+t.tractionAero*e*e,t.power/Math.max(e,1)),i4={road:{grip:1,drag:0,power:1},kerb:{grip:.94,drag:.3,power:1},tar:{grip:.86,drag:1.5,power:.8},grass:{grip:.5,drag:4,power:.55},gravel:{grip:.48,drag:11,power:.45}},a4=e=>Math.sin(1.45*Math.atan(1.86*e)),o4=(e,t,n)=>Math.min(n,Math.max(t,e)),s4=class{x=0;z=0;y=0;yaw=0;vx=0;vz=0;yawRate=0;speed=0;slip=0;index=0;lateral=0;laps=-1;travelled=0;gear=1;rpm=0;steer=0;throttle=0;brake=0;slide=0;spin=0;tow=1;surface=`road`;hit=0;accel=0;stability=!0;traction=!0;rub=0;rubX=0;rubZ=0;blows=[];track;constructor(e){this.track=e}place(e,t){let n=this.track,r=n.wrap(e);this.index=r,this.lateral=t,this.travelled=r*n.ds,this.x=n.x[r]-n.tz[r]*t,this.z=n.z[r]+n.tx[r]*t,this.y=n.y[r],this.yaw=Math.atan2(n.tx[r],n.tz[r]),this.vx=this.vz=this.yawRate=this.speed=this.slip=this.slide=this.accel=this.spin=this.throttle=this.brake=0,this.gear=1}touched(e,t,n){this.rub=1,this.rubX=e,this.rubZ=t,n>.2&&this.blows.length<12&&this.blows.push({x:e,z:t,hard:n})}get progress(){return this.laps*this.track.length+this.travelled}step(e,t){let n=this.track,r=n.spec,i=(e,n,r,i)=>e+o4(n-e,-i*t,r*t);this.steer=o4(e.steer,-1,1),this.throttle=i(this.throttle,o4(e.throttle,0,1),5,12),this.brake=i(this.brake,o4(e.brake,0,1),3.2,9);let a=Math.sin(this.yaw),o=Math.cos(this.yaw),s=this.vx*a+this.vz*o,c=-this.vx*o+this.vz*a,l=Math.hypot(s,c),u=l>3?Math.abs(c)/l:0,d=i4[this.surface=n.surfaceAt(this.index,this.lateral)],f=t4(l,r)*d.grip,p=this.throttle*r4(Math.max(s,0),r)*d.power,m=(r.traction+r.tractionAero*l*l)*d.grip,h=Math.min(1,Math.abs(this.yawRate*s)/Math.max(f,1)),g=m*Math.sqrt(1-.75*h*h);this.spin+=((this.traction?0:o4((p-g*.8)/7,0,1))-this.spin)*Math.min(1,t*9);let _=Math.min(p,this.traction?g:m)-r.drag*this.tow*s*Math.abs(s)-Math.sign(s)*d.drag*Math.min(1,l/20)-h*h*2.2;this.throttle<.05&&s>1&&(_-=3.5),this.brake>0&&(s>.5?_-=this.brake*n4(l,r)*d.grip:this.throttle<.05&&(_=s>-9?-5*this.brake:0));let v=o4(this.accel/60,-.09,.05),y=o4(Math.abs(_)/n4(l,r),0,1),b=Math.sqrt(1-.35*y*y),x=1-.55*o4((u-.16)/.45,0,1),S=f*b*x*(1-v),C=f*b*x*(1.05+v)*(1-this.spin*.42),w=Math.min(r.maxCurvature,f*b*(this.stability?.86:1.05)/Math.max(l*l,1)),T=this.steer*w,E=-this.yawRate;if(l<7){let e=Math.min(1,t*12);E+=(T*s-E)*e,c-=c*e,this.slide=Math.max(0,this.spin)}else{if(this.stability){let e=Math.atan2(c-r.axle*E,s),n=Math.max(0,Math.abs(e)-r.peakSlip*.55)/r.peakSlip,i=Math.min(1,t*(1.5+14*Math.min(1.5,n))*(n>0)),a=f*.8*t;c-=o4(c*i,-a,a),E+=(T*s+o4(Math.atan2(c,s)*4,-2.4,2.4)*Math.min(1,u*5)-E)*i}let e=Math.abs(s),n=Math.atan2(c+r.axle*E,e),i=Math.atan2(c-r.axle*E,e),a=o4(2*r.axle*T+(T*s-E)*(this.stability?.09:.035)-(this.stability?.75:.3)*i*Math.min(1,Math.abs(i)/r.peakSlip),n-r.peakSlip*1.35,n+r.peakSlip*1.35),o=.5*S*a4((a-n)/r.peakSlip),l=.5*C*a4(-i/r.peakSlip);c+=(o+l)*t,E+=(r.axle*(o-l)/r.inertia-E*(this.stability?1.2:.5))*t;let d=Math.max(Math.abs(a-n),Math.abs(i))/r.peakSlip;this.slide+=(o4((d-1.15)/1.6+this.spin*.5,0,1)-this.slide)*Math.min(1,t*14)}let D=Math.hypot(s,c);if(l>7&&D<l&&D>1){let e=1+(l-D)*(.72-.34*u)/D;s*=e,c*=e}let O=s;s+=_*t,this.throttle<.05&&this.brake>.05&&O>0&&s<0&&(s=0),this.vx=a*s-o*c,this.vz=o*s+a*c,this.yawRate=-E,this.yaw+=this.yawRate*t,this.x+=this.vx*t,this.z+=this.vz*t,this.speed=s,this.slip=c,this.accel+=(_-this.accel)*Math.min(1,t*7),this.hit=Math.max(0,this.hit-t*3),this.rub=Math.max(0,this.rub-t*9),this.follow(),this.walls(),this.shift(t)}get offroad(){return this.surface===`grass`||this.surface===`gravel`}get onKerb(){return this.surface===`kerb`}follow(){let e=this.track,t=this.index,n=t,r=1/0;for(let i=-8;i<=8;i++){let a=e.wrap(t+i),o=(e.x[a]-this.x)**2+(e.z[a]-this.z)**2;o<r&&(r=o,n=a)}n<t-e.n/2?this.laps++:n>t+e.n/2&&this.laps--,this.index=n;let i=this.x-e.x[n],a=this.z-e.z[n],o=i*e.tx[n]+a*e.tz[n];this.lateral=-i*e.tz[n]+a*e.tx[n],this.travelled=n*e.ds+o;let s=e.wrap(n+Math.sign(o));this.y=e.y[n]+(e.y[s]-e.y[n])*Math.min(1,Math.abs(o)/e.ds)}walls(){let e=this.track,t=e.spec,n=this.index,r=this.lateral>0?1:-1,i=r>0?e.faceR:e.faceL;if(Math.abs(this.lateral)+t.nose+1<i[n])return;let a=Math.sin(this.yaw),o=Math.cos(this.yaw),s=0,c=0,l=0,u=0,d=0;for(let[f,p]of t.outline)for(let t of[f,-f]){let f=this.x+a*p-o*t,m=this.z+o*p+a*t,h=n,g=0;for(let t=0;t<6;t++){g=((f-e.x[h])*e.tx[h]+(m-e.z[h])*e.tz[h])/Math.max(.35,1-e.k[h]*(-(f-e.x[h])*e.tz[h]+(m-e.z[h])*e.tx[h]));let t=Math.round(g/e.ds);if(!t)break;h=e.wrap(h+t)}let _=e.wrap(h+Math.sign(g)),v=Math.min(1,Math.abs(g)/e.ds),y=r*(-(f-e.x[h])*e.tz[h]+(m-e.z[h])*e.tx[h])-(i[h]+(i[_]-i[h])*v);y>s&&(s=y,c=-e.tz[h]*r,l=e.tx[h]*r,u=t,d=p)}if(s<=0)return;this.x-=c*s,this.z-=l*s,this.lateral=-(this.x-e.x[n])*e.tz[n]+(this.z-e.z[n])*e.tx[n];let f=this.vx*c+this.vz*l;if(f<=0)return;this.touched(u,d,f>1.5?Math.min(1,f/14):0),this.vx-=c*f*1.25,this.vz-=l*f*1.25;let p=1-Math.min(.5,.01+f*.022);this.vx*=p,this.vz*=p,f>1.5&&(this.hit=Math.max(this.hit,Math.min(1,f/14)));let m=Math.atan2(e.tx[n],e.tz[n])-this.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),Math.abs(m)<1.8&&(this.yaw+=m*Math.min(.5,.05+f*.03))}shift(e){let t=Math.abs(this.speed),n=this.track.spec.gears;this.gear<n.length-1&&t>n[this.gear]*.985?this.gear++:this.gear>1&&t<n[this.gear-1]*.86&&this.gear--;let r=o4(t/n[this.gear],.18+this.throttle*.1,1);this.rpm+=(r-this.rpm)*Math.min(1,e*18)}},c4=new Map,l4=e=>{let t=c4.get(e);return t||c4.set(e,t=e.parts.flatMap(({x0:e,x1:t,z0:n,z1:r})=>{let i=(n+r)/2,a=(r-n)/2;return e>0?[1,-1].map(n=>({x:n*(e+t)/2,z:i,w:(t-e)/2,l:a})):[{x:0,z:i,w:t,l:a}]})),t};function u4(e,t){let n=e.track.spec,r=n.nose+n.tail+.6;if((e.x-t.x)**2+(e.z-t.z)**2>r*r)return 0;let i=l4(n),a=Math.sin(e.yaw),o=Math.cos(e.yaw),s=Math.sin(t.yaw),c=Math.cos(t.yaw),l=0;for(let r=0;r<3;r++){let r=0,u=0,d=0,f=0,p=0;for(let n of i)for(let l of i){let i=e.x+a*n.z-o*n.x,m=e.z+o*n.z+a*n.x,h=t.x+s*l.z-c*l.x,g=t.z+c*l.z+s*l.x,_=h-i,v=g-m;if(_*_+v*v>(n.w+n.l+l.w+l.l)**2)continue;let y=1/0,b=0,x=0;for(let e=0;e<4;e++){let t=e===0?a:e===1?o:e===2?s:c,r=e===0?o:e===1?-a:e===2?c:-s,i=_*t+v*r,u=n.l*Math.abs(a*t+o*r)+n.w*Math.abs(o*t-a*r)+l.l*Math.abs(s*t+c*r)+l.w*Math.abs(c*t-s*r)-Math.abs(i);if(u<=0){y=0;break}u<y&&(y=u,b=i<0?-t:t,x=i<0?-r:r)}if(y>r){r=y,u=b,d=x;let e=(n.w+n.l)/(n.w+n.l+l.w+l.l);f=i+_*e,p=m+v*e}}if(!r)break;l=Math.max(l,.001),e.x-=u*r/2,e.z-=d*r/2,t.x+=u*r/2,t.z+=d*r/2;let m=(e.vx-t.vx)*u+(e.vz-t.vz)*d;if(m<=0)continue;let h=m*.55,g=Math.min(1,m/12);l=Math.max(l,g),e.vx-=u*h,e.vz-=d*h,t.vx+=u*h,t.vz+=d*h;for(let r of[e,t]){let e=f-r.x,t=p-r.z,i=Math.sin(r.yaw),a=Math.cos(r.yaw);r.touched(o4(-e*a+t*i,-n.wide,n.wide),o4(e*i+t*a,-n.tail,n.nose),g)}}return l>.1&&(e.hit=Math.max(e.hit,l),t.hit=Math.max(t.hit,l)),l}var d4=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},f4=e=>{let t=Math.floor(e),n=e-t,r=e=>{let t=Math.sin(e*127.1)*43758.5;return t-Math.floor(t)};return r(t)+(r(t+1)-r(t))*n*n*(3-2*n)},p4=4,m4=class{max;next=0;life;vel;grow;fade;pos;col;size;quads;quad=0;marks;ink;from=-1;to=-1;last=new Map;sparks=360;spark=0;glow=new Float32Array(this.sparks);at=new Float32Array(this.sparks*3);fly=new Float32Array(this.sparks*3);floor=new Float32Array(this.sparks);head=new co(new Float32Array(this.sparks*p4*3),3);tail=new co(new Float32Array(this.sparks*p4*3),3);heat=new co(new Float32Array(this.sparks*p4),1);pieces;piece=0;bits=[];time=0;fires=24;fire=0;burn=new Float32Array(this.fires);flame=new co(new Float32Array(this.fires*3),3);power=new co(new Float32Array(this.fires),1);from_=new Map;constructor(e,t){let n=this.max=t?900:380,r=this.quads=t?9e3:4e3;this.life=new Float32Array(n),this.vel=new Float32Array(n*3),this.grow=new Float32Array(n),this.fade=new Float32Array(n),this.pos=new co(new Float32Array(n*3),3),this.col=new co(new Float32Array(n*4),4),this.size=new co(new Float32Array(n),1),this.marks=new co(new Float32Array(r*18),3),this.ink=new co(new Float32Array(r*6),1);let i=new To;i.setAttribute(`position`,this.pos),i.setAttribute(`color`,this.col),i.setAttribute(`size`,this.size),i.setAttribute(`seed`,new co(new Float32Array(n).map(()=>Math.random()),1));let a=new _l(i,new tp({transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 color; attribute float size, seed; varying vec4 c; varying float s; void main(){ c=color; s=seed; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=c.a<.002?0.:min(520.,size*projectionMatrix[1][1]*450./max(.5,-m.z)); c.a*=smoothstep(.6,3.,-m.z); }`,fragmentShader:`varying vec4 c; varying float s; float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f*=f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x), mix(h(i+vec2(0.,1.)),h(i+1.),f.x), f.y); }
        void main(){ vec2 q=gl_PointCoord-.5; float a=s*6.28; vec2 p=mat2(cos(a),-sin(a),sin(a),cos(a))*q*3.2+s*37.; float f=n(p*1.3)*.5+n(p*2.9)*.32+n(p*6.1)*.18, d=length(q)*2.; float k=smoothstep(1.,.15,d+(.5-f)*1.1)*c.a; if(k<.004) discard; gl_FragColor=vec4(c.rgb*(.78+.5*f-.34*q.y), k);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`}));a.frustumCulled=!1,a.renderOrder=3;let o=new To;o.setAttribute(`position`,this.marks),o.setAttribute(`ink`,this.ink);let s=new K(o,new tp({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,vertexShader:`attribute float ink; varying float a; varying vec3 w; void main(){ a=ink; w=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying float a; varying vec3 w; void main(){ vec2 q=w.xz*7.; float g=fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5); vec3 c=a<0.?vec3(.05,.035,.018):vec3(.006); gl_FragColor=vec4(c, abs(a)*(.8+.2*g));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));s.frustumCulled=!1,s.renderOrder=1;let c=new To,l=new Float32Array(this.sparks*p4*2),u=[];for(let e=0;e<this.sparks;e++){l.set([0,-1,0,1,1,-1,1,1],e*8);let t=e*4;u.push(t,t+1,t+2,t+1,t+3,t+2)}c.setAttribute(`position`,this.head),c.setAttribute(`tail`,this.tail),c.setAttribute(`heat`,this.heat),c.setAttribute(`side`,new co(l,2)),c.setIndex(u);let d=new K(c,new tp({transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`attribute vec3 tail; attribute vec2 side; attribute float heat; varying float h, e; void main(){ h=heat*(1.-side.x*.85); e=side.y; vec4 a=modelViewMatrix*vec4(position,1.), b=modelViewMatrix*vec4(tail,1.); vec3 along=normalize(b.xyz-a.xyz+vec3(1e-4)), out_=normalize(cross(along, normalize(a.xyz))); vec4 p=side.x<.5?a:b; p.xyz+=out_*side.y*(.006+.0011*-p.z)*step(.01,heat); gl_Position=projectionMatrix*p; }`,fragmentShader:`varying float h, e; void main(){ gl_FragColor=vec4(mix(vec3(3.2,.55,.06), vec3(9.,5.5,2.4), h)*h*(1.-e*e), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));d.frustumCulled=!1,d.renderOrder=4,this.pieces=new al(new wl(1,1,1),new J({roughness:.5}),60),this.pieces.castShadow=!0,this.pieces.frustumCulled=!1,this.pieces.setColorAt(0,new W(0)),this.pieces.count=0;let f=new To;f.setAttribute(`position`,this.flame),f.setAttribute(`power`,this.power);let p=new _l(f,new tp({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float power; varying float p; void main(){ p=power; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=p<=0.?0.:(.2+.24*p)*projectionMatrix[1][1]*450./max(.5,-m.z); }`,fragmentShader:`varying float p; void main(){ if(p<=0.) discard; float d=length(gl_PointCoord-.5)*2., a=smoothstep(1.,0.,d); gl_FragColor=vec4(mix(vec3(2.4,.5,.08), vec3(5.,3.6,2.6), a*a)*a*a*p, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));p.frustumCulled=!1,p.renderOrder=5,e.add(s,a,d,p,this.pieces)}clear(){this.life.fill(0),this.col.array.fill(0),this.col.needsUpdate=!0,this.marks.array.fill(0),this.marks.clearUpdateRanges(),this.marks.needsUpdate=!0,this.quad=0,this.from=this.to=-1,this.last.clear(),this.glow.fill(0),this.heat.array.fill(0),this.heat.needsUpdate=!0,this.burn.fill(0),this.from_.clear(),this.bits.length=0,this.piece=0,this.pieces.count=0}puff(e,t,n,r,{c:i,size:a=.7,grow:o=3.4,fade:s=2.4,up:c=.6,wild:l=2}){let u=this.next=(this.next+1)%this.max;this.life[u]=3,this.grow[u]=o,this.fade[u]=s,this.pos.setXYZ(u,e,t,n),this.col.setXYZW(u,i[0],i[1],i[2],i[3]),this.size.setX(u,a),this.vel.set([r.vx*.25+(Math.random()-.5)*l,c+Math.random(),r.vz*.25+(Math.random()-.5)*l],u*3)}shower(e,t,n,r,i){let a=Math.sin(e.yaw),o=Math.cos(e.yaw),s=e.x+a*n-o*t,c=e.z+o*n+a*t;for(let t=0;t<r;t++){let t=this.spark=(this.spark+1)%this.sparks,n=.45+Math.random()*.5;this.glow[t]=.5+Math.random()*.5,this.floor[t]=e.y+.03,this.at.set([s,e.y+.08+Math.random()*.12,c],t*3),this.fly.set([e.vx*n+(Math.random()-.5)*i,.6+Math.random()*i*.55,e.vz*n+(Math.random()-.5)*i],t*3)}}debris(e,t,n,r,i,a=!1){let o=Math.sin(e.yaw),s=Math.cos(e.yaw),c=new W;for(let l=0;l<r;l++){let r=this.piece++%60,u=a&&!l,d=u?new H(.75,.03,.32):new H(.05+Math.random()*.2,.012,.04+Math.random()*.14),f=t+(Math.random()-.5)*.5;this.bits[r]={p:new H(e.x+o*n-s*f,e.y+.25+Math.random()*.3,e.z+s*n+o*f),v:new H(e.vx*(.35+Math.random()*.5)+(Math.random()-.5)*6,1.5+Math.random()*4,e.vz*(.35+Math.random()*.5)+(Math.random()-.5)*6),r:new Er(Math.random()*6,Math.random()*6,0),w:new H(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(24),s:d,y:e.y,on:!0},this.pieces.setColorAt(r,c.set(u?1513756:i[l%i.length])),this.pieces.count=Math.max(this.pieces.count,r+1)}this.pieces.instanceColor&&(this.pieces.instanceColor.needsUpdate=!0)}car(e,t,n,r,i=0){let a=Math.abs(e.speed),o=[Math.sin(e.yaw),Math.cos(e.yaw)],s=e.offroad&&a>5,c=e.track.spec.axle,l=t4(a,e.track.spec),u=Math.abs(e.yawRate*a)/l,d=e=>{let t=e*n*60;return Math.floor(t)+ +(Math.random()<t%1)},f=+(e.brake>.8&&a>9),p=f?d4(.62,.8,f4(e.index/26+t*17.3+e.laps*5.1)):0,m=e.gear===1&&e.throttle>.8&&a>.6&&a<17?.8*(1-a/17)+.2:0,h=d4(.08,.5,e.slide),g=d4(.72,.95,u)*+(a>14);for(let r of[0,1])for(let i of[-1,1]){let l=e.yawRate*i<0?1:.25,u=r?c+.06:-c-.06,_=e.x+o[0]*u+o[1]*i*.785,v=e.z+o[1]*u-o[0]*i*.785,y=`${t}${r}${i}`,b=Math.max(h*(r?.6:1),m*+!r,p*(r?i===(t%2?1:-1)?1:.25:0)),x=Math.max(b*.75,f*.16,g*l*.2);if(s){let t=e.surface===`gravel`;for(let n=d(.5*Math.min(1,a/25));n>0;n--)this.puff(_,e.y+.2,v,e,{c:t?[.66,.56,.42,.5]:[.4,.38,.25,.3],size:.8,grow:t?5:3.6,fade:1.5,up:1});Math.random()<n*a*.12&&this.debris(e,-i*.78,u,1,t?[0x9b8763,8285520]:[3951132,3811864])}else if(b>.12)for(let t=d(.8*b);t>0;t--)this.puff(_,e.y+.16,v,e,{c:[.8,.81,.84,.27*Math.min(1,b+.25)],size:.55,grow:4.4,fade:1.25,up:.7,wild:1.6});let S=s?-.55:x,C=this.last.get(y);if(Math.abs(S)<.05||a<.5){this.last.delete(y);continue}let w=r?.135:.17,T=[_+o[1]*w,v-o[0]*w,_-o[1]*w,v+o[0]*w,e.y+.03,S];if(!C){this.last.set(y,T);continue}let E=Math.hypot(T[0]-C[0],T[1]-C[1]);if(E<.8)continue;if(E>12){this.last.set(y,T);continue}let D=this.quad++%this.quads,[O,k,A,j,M]=C,[N,P,ee,te,ne]=T,F=Math.sign(S)===Math.sign(C[5])?C[5]:S;this.marks.array.set([O,M,k,A,M,j,N,ne,P,A,M,j,ee,ne,te,N,ne,P],D*18),this.ink.array.set([F,F,S,F,S,S],D*6),(this.from<0||D<this.from)&&(this.from=D),this.to=Math.max(this.to,D),this.last.set(y,T)}let _=this.from_.get(t);if(_&&a>14&&(e.gear<_.gear&&Math.random()<.75||_.gas>.7&&e.throttle<.2&&e.rpm>.7&&Math.random()<.6))for(let t of r?[0]:[-.16,.16]){let n=this.fire++%this.fires,i=r?-2.36:-2.4;this.burn[n]=.6+Math.random()*.4,this.owner[n]={c:e,s:t,back:i,y:r?.47:.44}}if(this.from_.set(t,{gear:e.gear,gas:e.throttle}),e.rub>.4&&a>5){for(let t=d(Math.min(5,a/11));t>0;t--)this.shower(e,e.rubX,e.rubZ,1,3.5);Math.random()<n*14&&this.puff(e.x-o[1]*e.rubX+o[0]*e.rubZ,e.y+.35,e.z+o[0]*e.rubX+o[1]*e.rubZ,e,{c:[.5,.5,.5,.25]})}if(r&&a>48&&(e.onKerb||f4(e.index/9+3.7)>.8))for(let t=d(e.onKerb?1.6:.9*Math.min(1,(a-48)/25));t>0;t--)this.shower(e,(Math.random()-.5)*.5,-1.4,2,1.5);i>1.6&&Math.random()<n*Math.min(22,8*i)&&this.puff(e.x+o[0]*.9,e.y+.7,e.z+o[1]*.9,e,{c:i>3.5?[.09,.09,.1,.3]:[.75,.76,.78,.16],size:.4,grow:2.6,fade:1.6,up:1.2,wild:.6})}strike(e,t,n,r){this.shower(e,t.x,t.z,Math.round(6+t.hard*40),5+t.hard*5),t.hard>.22&&this.debris(e,t.x,t.z,Math.round(2+t.hard*8),[n[0],1447963,n[1],1447963]);for(let t of r)this.debris(e,t===`rear`?0:t===`left`?-.6:.6,t===`rear`?-2.2:2.3,3,[1447963,n[1]],!0)}owner=[];update(e){this.time+=e;for(let t=0;t<this.fires;t++){if(this.burn[t]<=0){this.power.setX(t,0);continue}let n=this.owner[t];this.burn[t]-=e*8,this.power.setX(t,Math.max(0,this.burn[t]));let r=Math.sin(n.c.yaw),i=Math.cos(n.c.yaw);this.flame.setXYZ(t,n.c.x+r*n.back-i*n.s,n.c.y+n.y,n.c.z+i*n.back+r*n.s)}this.flame.needsUpdate=this.power.needsUpdate=!0;for(let t=0;t<this.max;t++){if(this.life[t]<=0)continue;if(this.life[t]-=e,this.life[t]<=0){this.col.setW(t,0);continue}let n=t*3,r=Math.exp(-e*2);this.vel[n]=this.vel[n]*r+e*.5,this.vel[n+1]*=Math.exp(-e*.8),this.vel[n+2]*=r,this.pos.setXYZ(t,this.pos.getX(t)+this.vel[n]*e,this.pos.getY(t)+this.vel[n+1]*e,this.pos.getZ(t)+this.vel[n+2]*e),this.size.setX(t,this.size.getX(t)+e*this.grow[t]*Math.min(1,this.life[t]/3+.25)),this.col.setW(t,this.col.getW(t)*Math.exp(-e*this.fade[t]))}this.pos.needsUpdate=this.col.needsUpdate=this.size.needsUpdate=!0,this.from>=0&&(this.marks.clearUpdateRanges(),this.ink.clearUpdateRanges(),this.marks.addUpdateRange(this.from*18,(this.to-this.from+1)*18),this.ink.addUpdateRange(this.from*6,(this.to-this.from+1)*6),this.marks.needsUpdate=this.ink.needsUpdate=!0,this.from=this.to=-1);for(let t=0;t<this.sparks;t++){if(this.glow[t]<=0)continue;this.glow[t]-=e*1.35;let n=t*3,r=this.at,i=this.fly,a=this.glow[t]>0?this.glow[t]:0;i[n+1]-=e*9.8;let o=Math.exp(-e*.9);i[n]*=o,i[n+2]*=o;for(let t=0;t<3;t++)r[n+t]+=i[n+t]*e;r[n+1]<this.floor[t]&&(r[n+1]=this.floor[t],i[n+1]=Math.abs(i[n+1])*.45);for(let e=0;e<p4;e++){let o=t*p4+e,s=.024;this.head.setXYZ(o,r[n],r[n+1],r[n+2]),this.tail.setXYZ(o,r[n]-i[n]*s,r[n+1]-i[n+1]*s,r[n+2]-i[n+2]*s),this.heat.setX(o,a)}}this.head.needsUpdate=this.tail.needsUpdate=this.heat.needsUpdate=!0;let t=new gr,n=new xn,r=!1;this.bits.forEach((i,a)=>{i.on&&(r=!0,i.v.y-=e*9.8,i.p.addScaledVector(i.v,e),i.r.x+=i.w.x*e,i.r.y+=i.w.y*e,i.r.z+=i.w.z*e,i.p.y<i.y+.03&&(i.p.y=i.y+.03,i.v.multiplyScalar(.55),i.v.y=Math.abs(i.v.y)*.5,i.w.multiplyScalar(.5),i.v.length()<.6&&(i.on=!1,i.r.x=i.r.z=0)),this.pieces.setMatrixAt(a,t.compose(i.p,n.setFromEuler(i.r),i.s)))}),r&&(this.pieces.instanceMatrix.needsUpdate=!0)}},h4={uniforms:{tDiffuse:{value:null},amount:{value:0}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float amount; varying vec2 v;
    void main(){ vec2 d=v-vec2(.5,.52); float r=dot(d,d); vec3 c=vec3(0.); float k=amount*smoothstep(.05,.4,r);
      for(int i=0;i<8;i++) c+=texture2D(tDiffuse, v-d*k*float(i)/8.).rgb; c/=8.; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.06); c=mix(c,c*c*(3.-2.*c),.22); c*=mix(vec3(.985,1.,1.025),vec3(1.03,1.,.955),smoothstep(.08,.75,l)); c*=1.-r*.34; gl_FragColor=vec4(c,1.); }`};function g4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new To;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=_4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=_4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function _4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?x:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new co(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var v4=8,y4=class{blow={value:Array.from({length:v4},()=>new dr(0,0,0,0))};part={value:new dr(0,0,0,0)};total=0;next=0;add(e){let t=-e.x,n=this.part.value,r=[],i=this.blow.value;this.total+=e.hard;let a=new dr(t,.42,e.z,Math.min(1,.12+e.hard*.95)),o=i.find(e=>e.w>0&&Math.hypot(e.x-a.x,e.z-a.z)<.45);o?o.w=Math.min(1.1,o.w+e.hard*.4):(i[this.next].copy(a),this.next=(this.next+1)%v4);let s=(e,t,i)=>{let a=n[e];n[e]+=t,a<=1&&n[e]>1&&r.push(i)};if(e.z>.9){let n=t/.98,r=e.hard**1.4*(e.z>2?1.3:.4);s(`x`,r*Math.min(1,Math.max(0,.6+n)),`left`),s(`y`,r*Math.min(1,Math.max(0,.6-n)),`right`)}return e.z<-1.5&&s(`z`,e.hard**1.4,`rear`),r}reset(){for(let e of this.blow.value)e.set(0,0,0,0);this.part.value.set(0,0,0,0),this.total=0,this.next=0}};function b4(e,t,n,r){e.uniforms.blow=t.blow,e.uniforms.part=t.part;let i=n===`formula`?`
      float a = abs(p.x); if (p.z > 2.03) { float s = min(1., p.x > 0. ? part.x : part.y); o.y += s*(.17*a*a + .02*sin(a*21.)); o.z -= s*.2*a*a; }
      if (p.z < -1.94 && p.y > .62) { float s = min(1., part.z); o.y += p.x*s*.2; o.z -= (p.y-.62)*s*.3; }`:`
      if (p.z < -1.8 && p.y > .87) { float s = min(1.3, part.z); o.y += p.x*s*.13; o.z -= (p.y-.87)*s*.35; }
      if (p.z > 2.05 && p.y < .35) { float s = min(1., p.x > 0. ? part.x : part.y); o.y -= s*.035*abs(p.x); }`;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
    uniform vec4 blow[${v4}], part; varying float vHurt;
    vec3 crumple(vec3 p){ vec3 o = p; vHurt = 0.; for (int i = 0; i < ${v4}; i++) { vec4 b = blow[i]; if (b.w <= 0.) continue; float k = smoothstep(1., .12, length((p-b.xyz)*vec3(.95, .8, .8)))*b.w*smoothstep(1.02, .82, p.y); vHurt += k;
        float n = sin(p.z*19.+p.y*11.)*sin(p.y*23.-p.x*17.+2.); o += normalize(vec3(-b.x, 0., -b.z*.45))*k*(.075+.035*n); o.y += k*.018*n; } ${i} return o; }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = crumple(position);`);let a=n===`formula`?`
      float a = abs(vAt.x), jag = .05*sin(vAt.z*41.)+.03*sin(vAt.z*97.+vAt.y*60.); if (vAt.z > 2.03 && a > .17+jag+.05 && (vAt.x > 0. ? part.x : part.y) > 1.) discard; if (vAt.z < -1.94 && vAt.y > .66+jag*.5 && part.z > 1.) discard;`:`
      float a = abs(vAt.x); if (a > .9 && vAt.y > .86 && vAt.z > .5 && vAt.z < .72 && (vAt.x > 0. ? part.x : part.y) > .8) discard; if (vAt.z < -1.7 && vAt.y > 1.04 && part.z > 1.) discard;`;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
    uniform vec4 part; varying float vHurt; float worn; float rough2(vec2 p){ vec2 i = floor(p), f = fract(p); f *= f*(3.-2.*f); vec4 h = fract(sin(vec4(dot(i, vec2(127.1,311.7)), dot(i+vec2(1.,0.), vec2(127.1,311.7)), dot(i+vec2(0.,1.), vec2(127.1,311.7)), dot(i+1., vec2(127.1,311.7))))*43758.5); return mix(mix(h.x,h.y,f.x), mix(h.z,h.w,f.x), f.y); }`).replace(`#include <roughnessmap_fragment>`,`{ ${a}
      // Long scratches down to the primer, rubber of tyres and walls, chipped edges
      float hurt = clamp(vHurt, 0., 1.4); worn = 0.; if (hurt > .02) { vec2 q = vec2(vAt.z*3.+vAt.x*2., (vAt.y+vAt.x*.3)*70.); float line = rough2(q)*.6+rough2(q*vec2(2.3,2.7)+7.)*.4, chip = rough2(vec2(vAt.z*16.+vAt.x*11., vAt.y*19.))*.65+rough2(vec2(vAt.z*47., vAt.y*53.+vAt.x*31.))*.35;
        float cut = smoothstep(.82-hurt*.22, .87-hurt*.22, line), bare = smoothstep(.94-hurt*.3, .97-hurt*.3, chip); worn = max(cut*.8, bare);
        diffuseColor.rgb *= 1.-.45*min(1., hurt)*rough2(vec2(vAt.z*4., vAt.y*7.)); ${r?`diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.3,.29,.275), vec3(.075), step(.6, chip)), worn*.85);`:`diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.075), worn*.7);`} } }
      #include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, .85, worn);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      if (vHurt > .02) { vec2 q = vec2(vAt.z*9.+vAt.x*4., vAt.y*12.); float n = rough2(q); normal = normalize(normal + min(1., vHurt)*.55*vec3(rough2(q+vec2(.35,0.))-n, rough2(q+vec2(0.,.35))-n, 0.)); }`).replace(`#include <clearcoat_normal_fragment_maps>`,`#include <clearcoat_normal_fragment_maps>
#ifdef USE_CLEARCOAT
if (vHurt > .02) clearcoatNormal = normal;
#endif`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
totalEmissiveRadiance *= 1.-smoothstep(.35, .6, vHurt);
#ifdef USE_CLEARCOAT
material.clearcoat *= 1.-worn;
#endif`)}var x4=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25};function S4(e,t,n,r,i,a,o){let s=i[0]-r[0],c=i[1]-r[1],l=i[2]-r[2],u=Math.min(1,Math.max(0,((e-r[0])*s+(t-r[1])*c+(n-r[2])*l)/(s*s+c*c+l*l)));return Math.hypot(e-r[0]-s*u,t-r[1]-c*u,n-r[2]-l*u)-a-(o-a)*u}function C4(e,t,n,r,i){let[a,o,s]=t.map((e,t)=>Math.ceil((n[t]-e)/r)+1),c=new Float32Array(a*o*s),l=(e,t,n)=>e+a*(t+o*n);for(let n=0;n<s;n++)for(let i=0;i<o;i++)for(let o=0;o<a;o++)c[l(o,i,n)]=e(t[0]+o*r,t[1]+i*r,t[2]+n*r);let u=new Int32Array(c.length).fill(-1),d=[],f=[];for(let e=0;e<s-1;e++)for(let n=0;n<o-1;n++)for(let i=0;i<a-1;i++){let a=0,o=0,s=0,f=0;for(let t=0;t<8;t++)for(let r=0;r<3;r++){if(t&1<<r)continue;let u=t|1<<r,d=c[l(i+(t&1),n+(t>>1&1),e+(t>>2))],p=c[l(i+(u&1),n+(u>>1&1),e+(u>>2))];if(d<0==p<0)continue;let m=d/(d-p);a+=(t&1)+(r===0?m:0),o+=(t>>1&1)+(r===1?m:0),s+=(t>>2)+(r===2?m:0),f++}f&&(u[l(i,n,e)]=d.length/3,d.push(t[0]+(i+a/f)*r,t[1]+(n+o/f)*r,t[2]+(e+s/f)*r))}let p=[1,a,a*o];for(let e=1;e<s-1;e++)for(let t=1;t<o-1;t++)for(let n=1;n<a-1;n++)for(let r=0;r<3;r++){let i=l(n,t,e),a=c[i]<0;if(a===c[i+p[r]]<0)continue;let o=p[(r+1)%3],s=p[(r+2)%3],d=[u[i],u[i-o],u[i-o-s],u[i-s]];a?f.push(d[0],d[1],d[2],d[0],d[2],d[3]):f.push(d[0],d[2],d[1],d[0],d[3],d[2])}let m=new Float32Array(d.length),h=new Float32Array(d.length),g=new H,_=new H,v=r*.4;for(let t=0;t<d.length;t+=3)g.fromArray(d,t),_.set(e(g.x+v,g.y,g.z)-e(g.x-v,g.y,g.z),e(g.x,g.y+v,g.z)-e(g.x,g.y-v,g.z),e(g.x,g.y,g.z+v)-e(g.x,g.y,g.z-v)).normalize(),_.toArray(m,t),i(g,_).toArray(h,t);let y=new To;return y.setAttribute(`position`,new G(d,3)),y.setAttribute(`normal`,new co(m,3)),y.setAttribute(`color`,new co(h,3)),y.setIndex(f),y}function w4(e,t){let n=[0,1,2,3].map(e=>{let t=.031-e*.0205,n=[.98,1.06,1,.86][e];return{y:t,thick:[1,1.02,.98,.88][e],wrist:[.158-e*.001,-.058-e*.005,-.056+e*.004],bones:[[.1655,t-.002,-.007],[.1625+.002*n,t,.0165],[.147,t+.001,.0338*n],[.1255,t,.031],[.1135,t-.001,.0175]]}}),r=[[.153,-.046,-.049],[.1465,-.016,-.0435],[.1345,.012,-.0355],[.1195,.0295,-.029],[.112,.0365,-.0265]],i=[.0165,.0155,.0118,.0104,.0082],a=[.0112,.0103,.0104,.0092,.008],o=(e,t,r)=>{let i=1;for(let o of n){let n=1;for(let i=0;i<4;i++)n=Math.min(n,S4(e,t,r,o.bones[i],o.bones[i+1],a[i]*o.thick,a[i+1]*o.thick));n=x4(n,Math.hypot(e-o.bones[0][0]-.0012,t-o.bones[0][1],r-o.bones[0][2])-.0122*o.thick,.004),i=x4(i,n,.0028)}return i},s=(e,t,r)=>{let i=S4(e,t,r,[.153,-.06,-.053],[.152,-.092,-.086],.0245,.0265);for(let a of n)i=x4(i,S4(e,t,r,a.wrist,a.bones[0],.0135,.0112),.009);return x4(i,S4(e,t,r,[.157,-.048,-.046],[.158,-.004,-.02],.017,.0115),.012)},c=(e,t,n)=>{let a=1;for(let o=0;o<4;o++)a=Math.min(a,S4(e,t,n,r[o],r[o+1],i[o],i[o+1]));return a},l=(e,t,n)=>x4(x4(s(e,t,n),o(e,t,n),.007),x4(c(e,t,n),S4(e,t,n,[.15,-.012,-.034],[.16,.016,-.014],.0065,.006),.012),.009),u=new W(e),d=new W(t),f=new W(e).multiplyScalar(.55),p=new W;return C4(l,[.09,-.115,-.12],[.195,.055,.052],.0021,(e,t)=>{let n=s(e.x,e.y,e.z)-o(e.x,e.y,e.z),r=t.x*.8-t.z*.25+t.y*.2,i=Math.min((-.008-e.y)/.012,(e.y+.05)/.012,(r-.42)/.3,-n/.003),a=bn.smoothstep;p.copy(u).lerp(f,Math.max(a(t.z,.15,.6),a(-t.x,.15,.6),a(i,-.35,0)*.8)).lerp(d,a(i,0,.35));let c=1;for(let n of[.003,.008])c*=.45+.55*Math.min(1,Math.max(0,l(e.x+t.x*n,e.y+t.y*n,e.z+t.z*n)/n));return p.multiplyScalar(c)})}function T4(e){let t=e.clone().scale(-1,1,1),n=t.index;for(let e=0;e<n.count;e+=3){let t=n.getX(e);n.setX(e,n.getX(e+1)),n.setX(e+1,t)}let r=e.attributes.normal,i=t.attributes.normal;for(let e=0;e<r.count;e++)i.setXYZ(e,-r.getX(e),r.getY(e),r.getZ(e));return t}function E4(e,t,n,r=84){let i=({rings:e},t)=>{let n=0;for(;n<e.length-2&&t<e[n+1][0];)n++;let r=e[Math.max(0,n-1)],i=e[n],a=e[n+1],o=e[Math.min(e.length-1,n+2)],s=Math.min(1,Math.max(0,(t-i[0])/(a[0]-i[0])));return[1,2,3,4].map(e=>{let t=r[e]??0,n=i[e]??0,c=a[e]??0,l=o[e]??0,u=(c-t)/(a[0]-r[0]||1)*(a[0]-i[0]),d=(l-n)/(o[0]-i[0]||1)*(a[0]-i[0]),f=s*s,p=f*s;return(2*p-3*f+1)*n+(p-2*f+s)*u+(3*f-2*p)*c+(p-f)*d})},a=(t,n)=>{let r=t.map(t=>({s:e[t],q:i(e[t],n)}));return(e,t)=>{let n=1;for(let{s:i,q:[a,o,s,c]}of r){let r=t-s,l=Math.max(.008,a*(i.cut&&r<0?1-i.cut*Math.min(1,-r/o)**.8:1)),u=Math.max(.008,o),d=((Math.abs((c?Math.abs(e):e)-c)/l)**i.power+(Math.abs(r)/u)**i.power)**(1/i.power)-1;n=x4(n,d*Math.min(l,u),i.flow)}return n}},o=[],s=[],c=[],l=(e,t)=>{let i=a(e,t),o=n(t),s=[];for(let e=0;e<=r/2;e++){let t=-Math.PI/2+e/(r/2)*Math.PI,n=Math.cos(t),a=Math.sin(t),c=1;for(;c>.02&&i(n*c,o+a*c)>0;)c-=.02;let l=c,u=c+.02;for(let e=0;e<11;e++){let e=(l+u)/2;i(n*e,o+a*e)>0?u=e:l=e}s.push(n*l,o+a*l)}for(let e=r/2-1;e>0;e--)s.push(-s[e*2],s[e*2+1]);return s},u=(e,t)=>{for(let n=0;n<r;n++){let i=(n+1)%r;c.push(e+n,t+n,e+i,e+i,t+n,t+i)}},d=null;for(let{from:e,to:n,use:i}of t){let t=Math.ceil((e-n)/.042),c=-1;for(let f=0;f<=t;f++){let p=e+(n-e)*f/t,m=l(i,p),h=a(i,p),g=Math.min(e,p+.004),_=Math.max(n,p-.004),v=a(i,g),y=a(i,_);if(!f&&d){let e=o.length/3;for(let e of[d.o,m])for(let t=0;t<r;t++)o.push(e[t*2],e[t*2+1],p),s.push(0,0,1);u(e,e+r)}let b=o.length/3;for(let e=0;e<r;e++){let t=m[e*2],n=m[e*2+1],r=.002,i=new H((h(t+r,n)-h(t-r,n))/(2*r),(h(t,n+r)-h(t,n-r))/(2*r),(v(t,n)-y(t,n))/(g-_)).normalize();o.push(t,n,p),s.push(i.x,i.y,i.z)}c>=0&&u(c,b),c=b,d={o:m,z:p}}}for(let[e,i,a]of[[0,t[0].from,1],[o.length/3-r,d.z,-1]]){let t=o.length/3;o.push(0,n(i),i+a*.012),s.push(0,0,a);for(let n=0;n<r;n++){let i=(n+1)%r;c.push(t,e+(a>0?n:i),e+(a>0?i:n))}}let f=new To;return f.setAttribute(`position`,new G(o,3)),f.setAttribute(`normal`,new G(s,3)),f.setIndex(c),f}function e3(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function t3(e,t,n,r){if(e.save(),`filter`in e)e.filter=`blur(${t}px)`;else{let r=e;r.shadowBlur=t*2,r.shadowColor=n,r.shadowOffsetX=5e3,r.translate(-5e3,0)}r(),e.restore()}function n3(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new bl(i);return a.wrapS=a.wrapT=o,a.anisotropy=16,r&&(a.colorSpace=gt),a}function r3(e,t,n,r,i,a,o=!0){let s=e3(a);return n3(e,e,a=>{a.fillStyle=`rgb(${t},${t},${t})`,a.fillRect(0,0,e,e);for(let o=0;o<r;o++){let r=Math.round(t+(s()-.5)*2*n),o=s()*e,c=s()*e,l=i*(.4+s());a.fillStyle=`rgba(${r},${r},${r},.55)`;for(let t of[0,-e])for(let n of[0,-e])o+t>-l*2-e&&c+n>-l*2-e&&(a.beginPath(),a.arc(o+t+(o<l?e:0),c+n+(c<l?e:0),l,0,7),a.fill());a.beginPath(),a.arc(o,c,l,0,7),a.fill()}},o)}function i3(){let e=e3(21),t=n3(256,64,t=>{for(let n=0;n<150;n++){let n=e()*256,r=18+e()*44,i=(e()-.5)*22,a=.55+e()*.6;t.strokeStyle=`rgb(${82*a|0},${97*a|0},${48*a|0})`,t.lineWidth=1.2+e()*1.6,t.beginPath(),t.moveTo(n,64),t.quadraticCurveTo(n,64-r*.6,n+i,64-r),t.stroke()}});return t.wrapS=t.wrapT=s,t}var a3=e=>n3(2048,64,(t,n,r)=>{let i=[[`VOLTERA`,`#0d3b66`,`#faf0ca`],[e.toUpperCase(),`#f4f4f0`,`#c1121f`],[`ORBITEL`,`#111417`,`#5ef2c2`],[`NORDLÝS`,`#e8edf2`,`#1d3557`],[`PLNÝ GRIP`,`#c1121f`,`#ffffff`],[`MOKA 81`,`#3a2317`,`#f0c987`],[`HELIX OIL`,`#ffcf33`,`#151515`],[`FENWAY TEA`,`#1b6b52`,`#ffffff`]];i.forEach(([e,a,o],s)=>{let c=n/i.length;t.fillStyle=a,t.fillRect(s*c,0,c,r),t.fillStyle=o,t.font=`900 italic 36px Arial`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,(s+.5)*c,r/2+2,c-34)})});function o3(e,t=2.8,n=0){if(e.length>3){let t=[],n=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i**3);for(let r=0;r<e.length-1;r++){let i=e[Math.max(0,r-1)],a=e[r],o=e[r+1],s=e[Math.min(e.length-1,r+2)],c=Math.max(2,Math.ceil(Math.abs(o[0]-a[0])/.05));for(let e=0;e<c;e++){let r=e/c;t.push([a[0]+(o[0]-a[0])*r,Math.max(.01,n(i[1],a[1],o[1],s[1],r)),Math.max(.01,n(i[2],a[2],o[2],s[2],r)),n(i[3],a[3],o[3],s[3],r),n(i[4]??0,a[4]??0,o[4]??0,s[4]??0,r)])}}t.push(e[e.length-1]),e=t}let r=[],i=[];for(let[i,a,o,s,c=0]of e)for(let e=0;e<40;e++){let l=e/40*Math.PI*2,u=Math.cos(l),d=Math.sin(l);r.push(c+Math.sign(u)*Math.abs(u)**(2/t)*a*(d<0?1-n*(-d)**.8:1),s+Math.sign(d)*Math.abs(d)**(2/t)*o,i)}for(let t=0;t<e.length-1;t++)for(let e=0;e<40;e++){let n=t*40+e,r=t*40+(e+1)%40;i.push(n,n+40,r,r,n+40,r+40)}for(let[t,n]of[[0,!1],[e.length-1,!0]]){let[a,,,o,s=0]=e[t],c=r.length/3;r.push(s,o,a);for(let e=0;e<40;e++){let r=t*40+e,a=t*40+(e+1)%40;i.push(c,...n?[a,r]:[r,a])}}let a=new To;return a.setAttribute(`position`,new G(r,3)),a.setIndex(i),a.computeVertexNormals(),a}var s3=(e,t,n)=>{let r=new H(...e),i=new H(...t);return new q(n,n,r.distanceTo(i),8).applyQuaternion(new xn().setFromUnitVectors(new H(0,1,0),i.clone().sub(r).normalize())).translate((r.x+i.x)/2,(r.y+i.y)/2,(r.z+i.z)/2)};function c3(e,t,n=14){let r=new uu(e.map(([e,t,n])=>new H(e,t,n))),i=(e.length-1)*7,a=r.computeFrenetFrames(i),o=[],s=[],c=new H;for(let e=0;e<=i;e++){let s=e/i*(t.length-1),l=Math.min(t.length-2,Math.floor(s)),u=s-l,d=t[l]+(t[l+1]-t[l])*u*u*(3-2*u),f=r.getPoint(e/i);for(let t=0;t<n;t++){let r=t/n*Math.PI*2;c.copy(f).addScaledVector(a.normals[e],Math.cos(r)*d).addScaledVector(a.binormals[e],Math.sin(r)*d),o.push(c.x,c.y,c.z)}}for(let e=0;e<i;e++)for(let t=0;t<n;t++){let r=e*n+t,i=e*n+(t+1)%n;s.push(r,i,r+n,i,i+n,r+n)}for(let[e,c]of[[0,!1],[i,!0]]){let l=r.getPoint(e/i).addScaledVector(a.tangents[e],(c?.6:-.6)*t[c?t.length-1:0]),u=o.length/3;o.push(l.x,l.y,l.z);for(let t=0;t<n;t++){let r=e*n+t,i=e*n+(t+1)%n;s.push(u,...c?[r,i]:[i,r])}}let l=new To;return l.setAttribute(`position`,new G(o,3)),l.setIndex(s),l.computeVertexNormals(),l}var l3=(e,t,n,r,i,a,o=0)=>new wl(e,t,n).rotateX(o).translate(r,i,a);function u3(e,t,n=.09,r=.09,i=44){let a=[],o=[];for(let o=0;o<=i;o++){let s=-1+2*o/i,{y:c,z:l,chord:u,tilt:d,x:f}=t(s),p=Math.cos(d),m=Math.sin(d);for(let t=0;t<18;t++){let i=t/18*Math.PI*2,o=(1-Math.cos(i))/2,d=(Math.sin(i)>0?1:-1)*n*2.6*(.2969*Math.sqrt(o)-.126*o-.3516*o*o+.2843*o**3-.1015*o**4)-r*4*o*(1-o);a.push(f??s*e/2,c+(d*p+o*m)*u,l-(o*p-d*m)*u)}}for(let e=0;e<i;e++)for(let t=0;t<18;t++){let n=e*18+t,r=e*18+(t+1)%18;o.push(n,r,n+18,r,r+18,n+18)}for(let e of[0,i])for(let t=1;t<17;t++)o.push(e*18,e*18+(e?t+1:t),e*18+(e?t:t+1));let s=new To;return s.setAttribute(`position`,new G(a,3)),s.setIndex(o),s.computeVertexNormals(),s}function d3(e,t,n=.014,r=0){let i=new wu;i.moveTo(...e[0]),i.splineThru(e.slice(1).map(e=>new V(...e))),i.closePath();let a=new lf(i,{depth:n,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:10}).translate(0,0,-n/2).rotateY(-Math.PI/2),o=a.attributes.position;for(let e=0;e<o.count;e++)o.setX(e,o.getX(e)+t+r*Math.sin(o.getZ(e)*5));return a.computeVertexNormals(),a}function f3(e){return g4(e.map(([e,t])=>{let n=e.index?e.toNonIndexed():e,r=new W(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)r.toArray(a,e*3);return n.deleteAttribute(`uv`),n.setAttribute(`color`,new co(a,3)),n}))}var p3={x:.815,z:1.78,r:.36,w:.31},m3={x:.785,z:-1.72,r:.362,w:.4},h3=null,g3=()=>h3??=new J({transparent:!0,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-2,map:n3(512,512,e=>{e.clearRect(0,0,512,512),e.translate(256,256),e.strokeStyle=`#e0b92e`,e.lineWidth=7,e.textAlign=`center`,e.textBaseline=`middle`;for(let t of[0,Math.PI])e.beginPath(),e.arc(0,0,214,t+.42,t+1.5),e.stroke(),e.beginPath(),e.arc(0,0,214,t+1.64,t+2.72),e.stroke(),e.fillStyle=`#efece3`,e.font=`900 38px Arial`,[...`KORVANA`].forEach((n,r)=>{e.save(),e.rotate(t+(r-3)*.155),e.fillText(n,0,-214),e.restore()})})});function _3(e,t,n=.64){let r=new yi,i=t/2,a=e=>1-(1-e)*(1-n)/.36,o=[[.64,-.8],[.7,-.93],[.79,-1],[.88,-.985],[.945,-.92],[.98,-.8],[.996,-.6],[1,-.3],[1,.3],[.996,.6],[.98,.8],[.945,.92],[.88,.985],[.79,1],[.7,.93],[.64,.8]].map(([t,n])=>new V(e*a(t),i*n)),s=new J({color:1776412,roughness:.86,envMapIntensity:.6});s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <color_fragment>`,`{ float q = length(vAt.yz)/${e.toFixed(3)}, run = smoothstep(.985, .998, q), n = fract(sin(dot(floor(vec2(vAt.x*160., atan(vAt.y, vAt.z)*26.)), vec2(12.98,78.23)))*43758.5), rib = .5+.5*sin(q*420.); diffuseColor.rgb *= mix(.75+.3*rib*step(q,.93), 1.25+n*.5, run); }`)};let c=new K(new pf(o,56).rotateZ(Math.PI/2),s);c.castShadow=c.receiveShadow=!0,r.add(c);for(let t of[-1,1]){let n=new K(new gf(e*a(.72),e*a(.95),48),g3()),o=n.geometry.attributes.uv,s=n.geometry.attributes.position,c=e*a(.835);for(let t=0;t<o.count;t++){let n=Math.hypot(s.getX(t),s.getY(t)),r=(214+(n-c)/(e*a(.95)-e*a(.72))*60)/512/n;o.setXY(t,.5+s.getX(t)*r,.5+s.getY(t)*r),s.setZ(t,-Math.max(0,n-e*a(.87))*.5)}n.rotation.y=t*Math.PI/2,n.position.x=t*(i+.002),r.add(n)}return r}var v3=(e,t,n,r=.014)=>{let i=new H(...e),a=new H(...t);return new q(1,1,i.distanceTo(a),16).scale(r/2,1,n/2).applyQuaternion(new xn().setFromUnitVectors(new H(0,1,0),a.clone().sub(i).normalize())).translate((i.x+a.x)/2,(i.y+a.y)/2,(i.z+a.z)/2)};function y3(e,t,n){let r=_3(e,t,.72),i=t/2,a=(t,n)=>new pf(t.map(([t,n])=>new V(e*t,i*n)),64).rotateZ(-n*Math.PI/2),o=[[new q(e*.72,e*.72,t*.84,48,1,!0).rotateZ(Math.PI/2),1052947]];for(let r of[-1,1]){o.push([a([[0,.8],[.09,.8],[.15,.83],[.3,.9],[.5,.93],[.62,.9],[.655,.86]],r),3356219],[a([[.655,.86],[.66,.885],[.69,.885],[.695,.86]],r),n],[a([[.695,.86],[.725,.83],[.735,.76]],r),9278103],[new q(e*.07,e*.085,t*.1,6).rotateZ(Math.PI/2).translate(r*i*.84,0,0),r>0?0xb8341f:2381480],[new vf(e*.12,e*.014,8,28).rotateY(Math.PI/2).translate(r*i*.835,0,0),0xb9bec3]);for(let t=0;t<14;t++)o.push([new wl(.004,e*.13,.013).rotateX(.45).translate(r*i*.935,e*.535,0).rotateX(t*Math.PI*2/14),197380]);for(let t=0;t<7;t++)o.push([new wl(.003,e*.24,.003).translate(r*i*.892,e*.3,0).rotateX(t*Math.PI*2/7),723981])}return r.add(new K(f3(o),new rp({vertexColors:!0,metalness:.45,roughness:.4,clearcoat:.7,clearcoatRoughness:.15,side:2}))),r}function b3(e,t){let n=[],r=[];for(let r=0;r<=26;r++){let i=r/26,a=.1+i*1.9,o=t+.035+.02*i,s=.055*Math.sin(Math.PI*Math.min(1,.12+i*.95))+.012,c=-e*.1;for(let[e,t]of[[-s,-.006],[s,.004],[s,.01],[-s,0]])n.push(c+e,Math.sin(a)*(o+t),Math.cos(a)*(o+t))}for(let e=0;e<26;e++)for(let t=0;t<4;t++){let n=e*4+t,i=e*4+(t+1)%4;r.push(n,i,n+4,i,i+4,n+4)}let i=new To;return i.setAttribute(`position`,new G(n,3)),i.setIndex(r),i.computeVertexNormals(),i}var x3=null,S3=()=>x3??=E4([{power:3.1,cut:.22,flow:.05,rings:[[2.74,.055,.018,.2],[2.7,.1,.034,.206],[2.5,.128,.05,.236],[2.15,.152,.08,.308],[1.7,.188,.122,.398],[1.2,.236,.165,.462],[.8,.285,.195,.478],[.52,.32,.2,.468],[.42,.335,.17,.43],[-.42,.35,.17,.42],[-.6,.33,.24,.47],[-1.1,.25,.23,.45],[-1.7,.15,.17,.41],[-2.15,.085,.1,.39]]},{power:3,cut:.42,flow:.12,rings:[[.32,.165,.1,.505,.51],[.24,.215,.135,.495,.52],[.05,.24,.16,.478,.525],[-.4,.248,.168,.445,.505],[-.85,.232,.15,.39,.45],[-1.2,.19,.118,.335,.365],[-1.55,.13,.085,.29,.27],[-2.15,.05,.05,.28,.1]]},{power:2.2,flow:.07,rings:[[-.5,.128,.118,.915],[-.62,.155,.175,.865],[-.95,.135,.235,.75],[-1.45,.088,.21,.63],[-1.95,.045,.14,.51],[-2.15,.03,.09,.44]]}],[{from:2.74,to:.32,use:[0]},{from:.32,to:-.5,use:[0,1]},{from:-.5,to:-2.15,use:[0,1,2]}],e=>e>0?bn.lerp(.45,.2,bn.smoothstep(e,.9,2.74)):bn.lerp(.45,.33,bn.smoothstep(-e,.4,1.7))),C3=new rp({vertexColors:!0,roughness:.5,metalness:.3,clearcoat:.8,clearcoatRoughness:.12,side:2}),w3=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt; varying vec3 vUp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = position; vUp = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt; varying vec3 vUp;`).replace(`#include <color_fragment>`,`#include <color_fragment>
    { vec3 n = abs(vUp); vec2 q = (n.y > n.x && n.y > n.z ? vAt.xz : n.x > n.z ? vAt.zy : vAt.xy)*210.; float f = max(fwidth(q.x), fwidth(q.y)), warp = step(mod(floor(q.x)+floor(q.y), 4.), 1.5), dark = 1.-smoothstep(.05, .12, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)));
      diffuseColor.rgb *= 1. + (warp*1.9-.7)*(1.-smoothstep(.25, .9, f))*dark; }`)};C3.onBeforeCompile=w3;function T3(e,t){let n=C3.clone();return n.customProgramCacheKey=()=>`carbon-${t}`,n.onBeforeCompile=(n,r)=>{w3(n,r),b4(n,e,t,!1)},n}function E3(e,t,n){let r=new rp({vertexColors:!0,roughness:.42,metalness:.05,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.8,side:2});return r.userData.decal=t,r.onBeforeCompile=r=>{r.uniforms.accent={value:new W(e)},r.uniforms.decal={value:t},r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = position;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt; uniform vec3 accent; uniform sampler2D decal; float gap(float d, float w){ float e = fwidth(d); return (1. - smoothstep(w, w+e, abs(d))) * min(1., w*2./max(e, 1e-5)); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { float e = fwidth(vAt.z) + fwidth(vAt.y) + .0004, side = smoothstep(.05, .07, abs(vAt.x));
        // One sweep rises from the nose to the engine cover, a pale pinstripe follows it
        float sweep = .30 + .20*smoothstep(1.9, -.2, vAt.z) + .30*smoothstep(-.7, -2.1, vAt.z), lower = 1. - smoothstep(-e, e, vAt.y - sweep), pin = smoothstep(-e, e, vAt.y - sweep) * (1. - smoothstep(-e, e, vAt.y - sweep - .014));
        float tip = smoothstep(2.42-e, 2.42+e, vAt.z), zone = step(vAt.y, .9);
        // Slashes across the shoulders break the two colours
        float slope = vAt.z + vAt.y*.85, slash = 0.; for (int i = 0; i < 3; i++) { float at = -.42 - float(i)*.115; slash = max(slash, smoothstep(-e, e, slope-at+.03-float(i)*.008) * (1.-smoothstep(-e, e, slope-at-.03+float(i)*.008))); }
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*.42, smoothstep(-.9, -2.2, vAt.z)*.75); diffuseColor.rgb = mix(diffuseColor.rgb, accent, max(max(lower*zone, tip), slash*step(.12, abs(vAt.x))*step(vAt.y, .72))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8,.79,.74), pin*zone*side);
        float bare = 1. - smoothstep(.215-e, .215+e, vAt.y); float a = abs(vAt.x); if (a > .5 && a < .82 && vAt.y > .3 && vAt.y < .46 && vAt.z < .16 && vAt.z > -.84) { vec4 t = texture2D(decal, vec2((vAt.x > 0. ? .14-vAt.z : vAt.z+.82)/.96, (vAt.y-.31)/.28+.5)); diffuseColor.rgb = mix(diffuseColor.rgb, t.rgb/max(t.a,.01), t.a); }
        if (a > .06 && a < .24 && vAt.y > .7 && vAt.y < .8 && vAt.z < -.74 && vAt.z > -1.36) { vec4 t = texture2D(decal, vec2((vAt.x > 0. ? -.74-vAt.z : vAt.z+1.36)/.62, (vAt.y-.7)/.2)); diffuseColor.rgb = mix(diffuseColor.rgb, t.rgb/max(t.a,.01), t.a); }
        // Joints of the nose, the cockpit side and the engine cover
        float joint = step(a,.4)*max(gap(vAt.z-1.86,.0025), gap(vAt.z+.66,.0025)); joint = max(joint, step(.42,a)*step(a,.86)*max(gap(vAt.z+.02-vAt.y*.2,.0022), gap(vAt.z+1.06,.0022))*step(vAt.z,.3)); joint = max(joint, step(vAt.z,-.66)*step(a,.4)*gap(vAt.y-.605+(vAt.z+.66)*.02,.0022)*step(-1.9,vAt.z));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.004), joint*.9); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012,.013,.015), bare); diffuseColor.rgb *= .97 + .06*fract(sin(dot(floor(vAt.xz*900.), vec2(12.98,78.23)))*43758.5); }`),r.fragmentShader=r.fragmentShader.replace(`#include <roughnessmap_fragment>`,`{ vec2 q = abs(vec2(vAt.x/.238, (vAt.z+.02)/.455)); if (vAt.y > .5 && vAt.y < .72 && pow(q.x, 4.)+pow(q.y, 4.) < 1.) discard; }
#include <roughnessmap_fragment>`),b4(r,n,`formula`,!0)},r}function e6(e,t){let n=new K(new hf(e,t).rotateX(-Math.PI/2),new rc({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,map:n3(64,128,e=>{t3(e,7,`#000`,()=>{e.fillStyle=`rgba(0,0,0,.85)`,e.fillRect(13,14,38,100)})})}));return n.position.y=.03,n}var t6=class{group=new yi;arms=[];screen;size;round;constructor(e,t,n,r,i,a=null){this.round=a!==null,this.size=r;let o=new J({vertexColors:!0,roughness:.55});if(a){let{suede:e,metal:n}=o6(t);this.group.add(new K(f3(e),new J({vertexColors:!0,roughness:.92,envMapIntensity:.7})),new K(f3(n),new J({vertexColors:!0,metalness:.85,roughness:.36})))}else this.group.add(new K(f3(a6()),o));this.group.scale.setScalar(r),this.group.position.copy(n),this.group.rotation.x=i,e.add(this.group);let s=n3(256,128,()=>{}),c=new K(new hf(a?.16:.13,a?.08:.065),new rc({map:s,toneMapped:!1}));c.rotation.y=Math.PI,a?(c.position.copy(a),e.add(c)):(c.position.set(0,.0235,-.0172),this.group.add(c)),this.screen={g:s.image.getContext(`2d`),map:s,shown:``};let l=new K(new hf(a?.056:.2,a?.056:.13).rotateY(Math.PI),new J({transparent:!0,roughness:.6,map:a?n3(256,256,e=>{e.clearRect(0,0,256,256),e.strokeStyle=`#d8d5cc`,e.lineWidth=9,e.beginPath(),e.arc(128,128,110,0,7),e.stroke(),e.fillStyle=`#d8232a`,e.beginPath(),e.moveTo(96,50),e.lineTo(200,128),e.lineTo(96,206),e.lineTo(122,128),e.closePath(),e.fill()}):n3(800,520,e=>{e.clearRect(0,0,800,520),e.fillStyle=`#e9e7e0`,e.font=`700 21px Bahnschrift, Arial`,e.textAlign=`center`;for(let[t,n,r]of[[`BOX`,50,47],[`PIT`,750,47],[`MIX`,36,148],[`RÁD`,764,148],[`TC`,200,494],[`ABS`,400,494],[`MAPA`,600,494]])e.fillText(t,n,r)})}));l.position.set(0,0,a?-.0305:-.0142),this.group.add(l),this.group.add(new K(g4([-1,1].map(e=>o3([[.03,.03,.035,.012,e*.085],[.036,.03,.035,.012,e*.085]],3.5))),C3));let u=(e,t)=>{let n=new J({color:e,vertexColors:!0,roughness:.96,envMapIntensity:.7});return n.customProgramCacheKey=()=>`cloth${t}`,n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{ vec3 q = vAt*${t.toFixed(1)}; float f = max(fwidth(q.x), max(fwidth(q.y), fwidth(q.z))), knit = sin(q.x+q.z)*sin(q.y+q.z*.5); diffuseColor.rgb *= 1.+.13*knit*(1.-smoothstep(.6, 2.2, f)); }`)},n},d=u(0xffffff,2400),f=u(0xffffff,1100),p=4869976,m=new W(t).lerp(new W(0x9a958a),.25).getHex(),h=w4(p,m);for(let t of[-1,1]){let n=f3([[c3([[t*.1545,-.074,-.068],[t*.153,-.083,-.078],[t*.1515,-.094,-.09]],[.0305,.0295,.0345],28),m],[c3([[t*.1538,-.0795,-.0745],[t*.153,-.084,-.0795]],[.0312,.0312],28),p]]);this.group.add(new K(t>0?h:T4(h),d),new K(n,d));let r=new q(.034,.05,1,30,46),i=r.attributes.position,a=new Float32Array(i.count*3);for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getY(e),r=i.getZ(e),o=Math.atan2(r,t),s=Math.sin(n*34+Math.sin(o*2+n*7)*2.1)*.5+Math.sin(n*19-o*1.5)*.5,c=1+.095*s;i.setXYZ(e,t*c,n,r*c),a.fill(.74+.26*s,e*3,e*3+3)}r.computeVertexNormals();let o=new W(3422274);for(let e=0;e<a.length;e+=3)a[e]*=o.r,a[e+1]*=o.g,a[e+2]*=o.b;r.setAttribute(`color`,new co(a,3));let s=new K(r,f);e.add(s),this.arms.push(s)}this.group.traverse(e=>{e.receiveShadow=!0});for(let e of this.arms)e.receiveShadow=!0}update(e,t){let n=this.group;n.rotation.z=e.steer*(this.round?1.75:1.1),this.arms.forEach((e,t)=>{let r=t?1:-1,i=new H(r*.152,-.09,-.086).applyEuler(n.rotation).multiplyScalar(this.size).add(n.position),a=new H(r*(this.round?.29:.2),this.round?-.27:-.17,this.round?-.5:-.42).add(n.position),o=i.clone().sub(a);e.position.copy(i).add(a).multiplyScalar(.5),e.scale.y=o.length(),e.quaternion.setFromUnitVectors(vi.DEFAULT_UP,o.normalize())}),t&&this.display(e)}display(e){let{g:t,map:n,shown:r}=this.screen,i=Math.round(Math.abs(e.speed)*3.6),a=Math.round(Math.max(0,(e.rpm-.55)/.43)*12),o=`${i}|${e.gear}|${a}|${Math.round(e.throttle*10)}|${Math.round(e.brake*10)}`;if(o!==r){this.screen.shown=o,t.fillStyle=`#07090c`,t.fillRect(0,0,256,128);for(let e=0;e<12;e++)t.fillStyle=e<a?e<5?`#38d274`:e<9?`#ff4636`:`#6f8cff`:`#20252c`,t.beginPath(),t.arc(18+e*20,13,7,0,7),t.fill();t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#ffd84a`,t.font=`700 82px Bahnschrift, Arial`,t.fillText(e.speed<-.5?`R`:String(e.gear),128,78),t.fillStyle=`#f4f1ea`,t.font=`700 38px Bahnschrift, Arial`,t.fillText(String(i),48,68),t.font=`16px Arial`,t.fillText(`km/h`,48,98),t.fillStyle=`#20252c`,t.fillRect(196,32,18,84),t.fillRect(224,32,18,84),t.fillStyle=`#38d274`,t.fillRect(196,116-84*e.throttle,18,84*e.throttle),t.fillStyle=`#ff4636`,t.fillRect(224,116-84*e.brake,18,84*e.brake),n.needsUpdate=!0}}},n6=class{root=new yi;body=new yi;front=[];wheels=[];spin=0;helmet;hands=null;light;eye=new vi;mirrors=[];top=new H(0,1.12,-.35);damage=new y4;rear=[];pitch=0;roll=0;shake=0;constructor(e,t,n,r=!1){let i=1316119,a=[[S3(),e],[d3([[-1.05,.86],[-1.3,.94],[-1.72,.93],[-1.86,.84],[-1.8,.62],[-1.2,.72]],0,.012),e]],o=[[u3(1.92,e=>{let t=Math.abs(e),n=Math.max(0,(t-.16)/.84);return{y:.105+.055*Math.max(0,1-t/.22)**.7+.03*n**3,z:2.7-.27*n**1.6,chord:.25-.03*n,tilt:.07+.05*n}},.06),i]];for(let e of[-1,1])for(let n=0;n<3;n++)o.push([u3(1,t=>{let r=(t+1)/2;return{x:e*(.12+r*.83),y:.137+n*.034+.03*r**2,z:2.5-n*.088-.26*r**1.6,chord:.125-n*.012*(1+r),tilt:.24+n*.17-.1*r}},.05,.1,22),n===2?t:i]);for(let n of[-1,1]){a.push([d3([[2.62,.07],[2.58,.17],[2.4,.29],[2.16,.325],[2.08,.3],[2.07,.16],[2.12,.07]],n*.96,.007,-.01),e],[d3([[-1.99,.9],[-2.05,.985],[-2.3,1.03],[-2.46,1.02],[-2.485,.9],[-2.4,.7],[-2.3,.55],[-2.26,.4],[-2.1,.38],[-2.06,.55],[-2,.72]],n*.5,.009),e],[o3([[.69,.04,.014,.74,n*.6],[.67,.078,.03,.74,n*.6],[.62,.103,.043,.74,n*.6],[.55,.108,.046,.74,n*.6]],3),e]),o.push([o3([[.553,.107,.045,.74,n*.6],[.544,.104,.043,.74,n*.6]],3),789775],[u3(.21,()=>({x:0,y:.8,z:.66,chord:.1,tilt:.05}),.05,.04,2),i],[o3([[.326,.142,.08,.508,n*.512],[.318,.142,.08,.508,n*.512]],3.2,.5),131586],[l3(.006,.15,.03,n*.5,.508,.322),i],...[.4,.5,.6,.7].map((e,t)=>[d3([[.98-t*.07,.11],[.96-t*.07,.2],[.72,.25],[.4,.2],[.38,.11]],n*e,.005,.015),i]),[d3([[.25,.1],[.18,.165],[-.5,.15],[-1.2,.165],[-1.28,.1]],n*.785,.006),i],[v3([n*.815,.17,.05],[n*.8,.165,-1.1],.012,.05),t],...[0,1,2,3].map(e=>[l3(.05,.05,.006,n*.795,.145,-.05-e*.32),i]),[s3([n*.3,.62,.55],[n*.56,.72,.6],.009),i],[s3([n*.33,.55,.6],[n*.58,.715,.6],.007),i]);for(let[e,t,r]of[[[.2,.46,2.02],[.69,.47,1.8],.03],[[.25,.5,1.4],[.69,.47,1.76],.03],[[.17,.29,2],[.69,.22,1.8],.03],[[.23,.3,1.36],[.69,.22,1.76],.03],[[.23,.55,1.62],[.68,.25,1.78],.02],[[.18,.47,-1.32],[.62,.49,-1.7],.03],[[.1,.46,-2.05],[.62,.49,-1.74],.03],[[.18,.25,-1.36],[.62,.22,-1.7],.03],[[.09,.27,-2.05],[.62,.22,-1.74],.03],[[.09,.36,-1.72],[.62,.36,-1.72],.034]]){let a=[e[0]*n,e[1],e[2]],s=[t[0]*n,t[1],t[2]];o.push([v3(a,s,r*1.9),i])}o.push([new q(.235,.235,.09,28).rotateZ(Math.PI/2).translate(n*.665,.36,1.78),i],[new q(.235,.235,.09,28).rotateZ(Math.PI/2).translate(n*.585,.362,-1.72),i],[d3([[1.96,.24],[1.98,.46],[1.86,.5],[1.84,.22]],n*.62,.02),i]);for(let e=0;e<7;e++)o.push([l3(.16-e*.008,.005,.034,n*(.47-e*.014),.606-e*.0155,-.42-e*.07,.5),394759]);for(let e=0;e<4;e++)o.push([l3(.1,.005,.16,n*.52,.24+e*.09,-1.95,.35),i]);o.push([s3([n*.08,.37,-1.72],[n*.6,.365,-1.72],.022),2763824]),o.push([d3([[-1.5,.085],[-1.75,.175],[-2.1,.285],[-2.4,.365],[-2.43,.33],[-2.38,.13],[-2.2,.085]],n*.525,.012,.008),i]);for(let[e,t]of[[.38,.12],[.24,.15]])o.push([d3([[-1.75,.1],[-1.95,.2],[-2.36,.325],[-2.37,t+.03],[-2.1,.1]],n*e,.007),i]);o.push([c3([[n*.06,.22,-2.4],[n*.09,.335,-2.415],[n*.2,.372,-2.42],[n*.42,.374,-2.42],[n*.52,.35,-2.41]],[.007,.009,.01,.009,.007],8),t])}let s=new wu;s.moveTo(-.24,1.15),s.lineTo(.24,1.15),s.bezierCurveTo(.4,.95,.55,.85,.72,.7),s.lineTo(.79,.2),s.lineTo(.79,-1.05),s.bezierCurveTo(.78,-1.3,.56,-1.3,.53,-1.5),s.lineTo(.5,-2.05),s.lineTo(-.5,-2.05),s.lineTo(-.53,-1.5),s.bezierCurveTo(-.56,-1.3,-.78,-1.3,-.79,-1.05),s.lineTo(-.79,.2),s.lineTo(-.72,.7),s.bezierCurveTo(-.55,.85,-.4,.95,-.24,1.15),o.push([new lf(s,{depth:.03,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:10}).rotateX(Math.PI/2).translate(0,.115,0),i],[l3(1.04,.012,.98,0,.235,-1.935,.272),i],[o3([[-1.9,.1,.12,.36],[-2.2,.07,.085,.34],[-2.38,.05,.075,.33]],3),i],[u3(.99,e=>({y:.83+.035*e*e+.045*Math.max(0,(Math.abs(e)-.8)/.2)**2,z:-2.06,chord:.27,tilt:.24}),.09,.1,24),i],[u3(.99,e=>({y:.885+.02*e*e+.03*Math.max(0,(Math.abs(e)-.8)/.2)**2,z:-2.3,chord:.165,tilt:.93}),.06,.08,24),t],[u3(.94,()=>({y:.56,z:-2.2,chord:.12,tilt:.6}),.07,.1,8),i],[o3([[-2.12,.018,.02,.93],[-2.2,.026,.03,.94],[-2.32,.02,.022,.95]],2.4),i],[u3(.94,()=>({y:.5,z:-2.12,chord:.16,tilt:.35}),.08,.1,8),i],[d3([[-1.98,.42],[-2.02,.7],[-2.14,.82],[-2.26,.82],[-2.2,.6],[-2.16,.42]],.06,.012),i],[d3([[-1.98,.42],[-2.02,.7],[-2.14,.82],[-2.26,.82],[-2.2,.6],[-2.16,.42]],-.06,.012),i],[new q(.055,.05,.3,20,1,!0).rotateX(Math.PI/2).translate(0,.47,-2.2),3814705],[new Tl(.052,20).rotateY(Math.PI).translate(0,.47,-2.2),131586],[o3([[-.488,.095,.085,.918],[-.505,.095,.085,.918]],2.2),65793],[new yf(new uu([[-.25,.605,.28],[-.27,.64,-.1],[-.22,.7,-.4],[0,.72,-.47],[.22,.7,-.4],[.27,.64,-.1],[.25,.605,.28]].map(([e,t,n])=>new H(e,t,n))),40,.045,10),1908515]);let c=new uu([[-.27,.66,-.62],[-.33,.8,-.4],[-.32,.875,-.05],[-.2,.9,.32],[0,.905,.46],[.2,.9,.32],[.32,.875,-.05],[.33,.8,-.4],[.27,.66,-.62]].map(e=>new H(...e)));o.push([new yf(c,72,.029,12),i],[v3([0,.9,.455],[0,.6,.75],.075,.026),i],...[-1,1].map(e=>[c3([[0,.79,.555],[e*.012,.85,.5],[e*.05,.888,.452],[e*.12,.902,.41]],[.013,.016,.022,.026]),i]),[u3(.36,e=>({y:.938-.012*e*e,z:.49-.06*e*e,chord:.05,tilt:.1}),.1,.05,14),i]);let l=[`VOLTERA`,`ORBITEL`,`HELIX`,`NORDLÝS`],u=e=>new W(e).getHSL({h:0,s:0,l:0}).l>.55?`#111418`:`#ffffff`,d=new K(f3(a),E3(t,n3(1024,300,r=>{r.clearRect(0,0,1024,300),r.fillStyle=u(t),r.font=`900 italic 128px Arial`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(l[n%4],512,82,800),r.fillStyle=u(e),r.fillText(l[(n+2)%4],512,232,900)}),this.damage));this.helmet=new K(f3([[new _f(.145,24,18).scale(.9,1,1.08).translate(0,.745,-.2),t],[new _f(.146,24,18,0,Math.PI*2,0,.62).scale(.9,1,1.08).translate(0,.7455,-.2),e],[new _f(.1,20,14).scale(.95,.62,.9).translate(0,.668,-.105),t],[l3(.1,.012,.05,0,.885,-.29,-.25),1513499],[l3(.05,.012,.004,0,.664,-.013),328965],...[[.95,.1,e],[1.12,.045,1382170],[1.72,.07,e]].map(([e,t,n])=>[new _f(.1468,40,5,Math.PI*.86,Math.PI*1.28,e,t).scale(.9,1,1.08).translate(0,.745,-.2),n]),[new _f(.149,24,8,Math.PI*.12,Math.PI*.76,1.15,.6).scale(.9,1,1.08).translate(0,.745,-.2),724242]]),new rp({vertexColors:!0,roughness:.2,clearcoat:1})),this.helmet.castShadow=!0;let f=new J({map:n3(128,128,e=>{e.clearRect(0,0,128,128),e.fillStyle=`#fff`,e.strokeStyle=`#111`,e.lineWidth=10,e.font=`900 italic 92px Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.strokeText(String(n),60,68),e.fillText(String(n),60,68)}),transparent:!0,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2});for(let e of[-1,1]){let t=new K(new hf(.2,.2),f);t.position.set(e*.0125,.835,-1.55),t.rotation.y=e*Math.PI/2,this.body.add(t)}let p=(e,t)=>new J({transparent:!0,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2,map:n3(512,96,n=>{n.clearRect(0,0,512,96),n.fillStyle=t,n.font=`900 italic 82px Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,256,52,490)})});for(let t of[-1,1]){let r=new K(new hf(.3,.058),p(l[(n+1)%4],u(e)));r.position.set(t*.513,.82,-2.26),r.rotation.y=t*Math.PI/2,this.body.add(r),this.rear.push(r)}{let e=new K(new hf(.8,.13),p(l[n%4],u(t)));e.position.set(0,.944,-2.362),e.rotation.set(.62,Math.PI,0,`YXZ`),this.body.add(e),this.rear.push(e)}this.root.add(e6(2.7,6.3)),o.push([l3(.16,.035,.09,0,1.055,-.6),2105894],[l3(.022,.05,.05,0,1.03,-.6),i],[s3([0,.66,1],[0,.78,.97],.004),i]);let m=new K(new hf(.2,.2),f);m.position.set(0,.632,1.32),m.rotation.set(-Math.PI/2+.13,Math.PI,0,`YXZ`),this.body.add(m),this.light=new J({color:3802373,emissive:0xff0602,emissiveIntensity:.4});let h=new K(g4([...Array.from({length:15},(e,t)=>new wl(.02,.02,.012).translate((t%3-1)*.026,.25+Math.floor(t/3)*.026,-2.405))]),this.light),g=new K(g4([-1,1].map(e=>new wl(.012,.2,.012).translate(e*.5,.86,-2.484))),this.light);this.body.add(g),this.rear.push(g),o.push([l3(.1,.16,.03,0,.302,-2.385),657931],[l3(.07,.08,.3,0,.32,-2.25),i]);let _=new K(f3(o),T3(this.damage,`formula`));d.castShadow=_.castShadow=d.receiveShadow=_.receiveShadow=!0;let v=new K(f3(l6(3817290,t,!r)),new J({vertexColors:!0,roughness:.94,envMapIntensity:.6,side:2}));if(v.receiveShadow=!0,this.body.add(v),r){this.hands=new t6(this.body,t,new H(0,.672,.34),.95,.3);let e=new J({color:1382170,roughness:.8});for(let e of[-1,1]){let t=c6(.096,.0365,3,e,[e*.6,.74,.5435]);this.body.add(t),this.mirrors.push(t)}let n=new K(new vf(.25,.022,10,30,Math.PI).scale(1,.32,1).translate(0,.605,.47),e);this.body.add(n);for(let[e,t]of[[-.2,0xc33a2c],[-.17,0xd9dcdf],[.17,0xd8ae35],[.2,3837786]]){let n=new K(new q(.008,.01,.02,10).rotateX(Math.PI/2),new J({color:t,roughness:.4}));n.position.set(e,.622,.445),this.body.add(n)}}this.eye.position.set(0,.812,-.17),this.body.add(d,_,this.helmet,h,this.eye);for(let[e,n]of[[p3,!0],[m3,!1]])for(let r of[-1,1]){let a=new yi,o=y3(e.r,e.w,t);if(n){let t=new K(f3([[b3(r,e.r),i]]),C3);t.castShadow=!0,a.add(t)}a.position.set(r*e.x,e.r,e.z),a.add(o),this.root.add(a),this.wheels.push(o),n&&this.front.push(a)}this.root.add(this.body)}update(e,t,n){let r=e.track,i=e.index,a=r.wrap(i+2),o=r.wrap(i-2),s=Math.atan2(r.y[a]-r.y[o],4*r.ds);this.root.position.set(e.x,e.y+.02+(e.onKerb?.05:0),e.z),this.root.rotation.set(-s*Math.cos(Math.atan2(r.tx[i],r.tz[i])-e.yaw),e.yaw,0,`YXZ`),this.pitch+=(Math.max(-.02,Math.min(.036,-e.accel*.0015))-this.pitch)*Math.min(1,t*10),this.roll+=(Math.max(-.045,Math.min(.045,e.yawRate*e.speed*.0016))-this.roll)*Math.min(1,t*8),this.shake=(e.offroad?1.25:e.onKerb?.95:.1+Math.min(.6,e.rub+e.hit))*Math.min(1,Math.abs(e.speed)/30),this.body.rotation.set(this.pitch+(Math.random()-.5)*.008*this.shake,0,this.roll+(Math.random()-.5)*.012*this.shake),this.body.position.y=(Math.random()-.5)*.03*this.shake,this.spin+=e.speed/.35*t;for(let e of this.wheels)e.rotation.x=this.spin;let c=-e.steer*(.06+.3*Math.max(0,1-Math.abs(e.speed)/70)),l=this.damage.part.value;this.front.forEach((e,t)=>{let n=Math.min(1,t?l.x:l.y);e.rotation.set(0,c+(t?-1:1)*n*.07,(t?1:-1)*n*.09,`YXZ`)});for(let e of this.rear)e.visible=l.z<.25;this.hands?.update(e,n),this.helmet.visible=!n,this.light.emissiveIntensity=e.brake>.05?1.7:.25}},r6=(e,t,n,r,i,a=20)=>new q(n*.88,n,r,a).rotateX(Math.PI/2).translate(e,t,i-r/2),i6=(e,t,n,r,i)=>new vf(n,r,8,28).translate(e,t,i);function a6(){let e=1776929,t=789775,n=[[o3([[-.0135,.1,.058,.002],[-.008,.106,.064,.002],[.01,.106,.064,.002],[.016,.095,.054,.002]],3.6),e],[o3([[-.0165,.066,.036,.0235],[-.012,.07,.04,.0235]],5),t],[o3([[-.012,.03,.018,.068],[.012,.03,.018,.068]],3),e],[o3([[.016,.03,.03,-.005],[.075,.026,.026,-.005]],2),2764081]];for(let r of[-1,1])n.push([o3([[-.022,.018,.074,-.008,r*.127],[-.012,.023,.08,-.008,r*.127],[.012,.023,.08,-.008,r*.127],[.022,.018,.074,-.008,r*.127]],2.8),t],[o3([[-.01,.024,.014,.052,r*.108],[.01,.024,.014,.052,r*.108]],3),e],[o3([[-.01,.024,.014,-.062,r*.106],[.01,.024,.014,-.062,r*.106]],3),e]),[[.0875,.044],[.091,.02],[.091,-.004]].forEach(([e,t],i)=>{let a=(r>0?[0xe33b2e,0xf2c21a,3133552]:[3902719,0xe8e6df,0xf07a13])[i];n.push([r6(r*e,t,.0072,.008,-.013),a],[i6(r*e,t,.0092,.0013,-.0135),8225416])}),n.push([new q(.0095,.0095,.007,18).rotateZ(Math.PI/2).translate(r*.076,-.0255,-.0135),3817028]);return[[-.05,0xe33b2e],[0,0xf2c21a],[.05,3902719]].forEach(([e,t])=>{n.push([i6(e,-.038,.0145,.0016,-.0135),t],[r6(e,-.038,.0118,.012,-.012,9),2369324],[l3(.0022,.0105,.0015,e,-.0335,-.0245),0xf4f1ea])}),n}function o6(e){let t=.131,n=[[new vf(t,.0168,18,90).scale(1,1,.92),2303016],[new vf(t,.0172,18,8,.17).rotateZ(Math.PI/2-.085).scale(1,1,.92),e],[o3([[-.03,.031,.031,0],[-.024,.036,.036,0],[0,.037,.037,0]],2),1052948]],r=[];for(let e=0;e<84;e++){let t=e/84*Math.PI*2;n.push([new wl(.0012,.0075,.0016).rotateZ(.5).translate(0,-.131+.0163,-.003).rotateZ(t),0x9a9ca0])}for(let[e,t]of[[.12,.034],[Math.PI-.12,.034],[-Math.PI/2,.03]]){let n=new wu;n.moveTo(.03,-t*.62),n.lineTo(.11900000000000001,-t/2),n.lineTo(.11900000000000001,t/2),n.lineTo(.03,t*.62),n.closePath();for(let[e,t]of[[.058,.0085],[.08,.007],[.099,.0058]]){let r=new Cu;r.absarc(e,0,t,0,Math.PI*2,!0),n.holes.push(r)}r.push([new lf(n,{depth:.004,bevelEnabled:!0,bevelSize:.001,bevelThickness:.001,bevelSegments:2,curveSegments:16}).translate(0,0,-.004).rotateZ(e),0x9da2a8])}r.push([new q(.05,.05,.007,40).rotateX(Math.PI/2).translate(0,0,.004),9278104]);for(let e=0;e<6;e++){let t=e*Math.PI/3+.5;r.push([new q(.0035,.0035,.004,6).rotateX(Math.PI/2).translate(Math.cos(t)*.043,Math.sin(t)*.043,-.002),3948614])}r.push([s3([0,0,.005],[0,0,.17],.021),2829874]);for(let e of[-1,1])n.push([r6(e*.062,.0325,.0068,.01,-.001),e>0?0xd8321f:3124834]);return{suede:n,metal:r}}function s6(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=(n,c,l)=>{let u=.78+.22*l*l,d=l>.93?.4:1;a.push(n*e,c*t,-.007*(1-l*l)),o.push(r[0]+(r[1]-r[0])*(.5-n*u*.5),i[0]+(i[1]-i[0])*(.5+c*u*.5)),s.push(d*.9,d*.95,d)};l(0,0,0);for(let e=1;e<=9;e++){let t=e===9?1:e/8*.94;for(let e=0;e<56;e++){let r=e/56*Math.PI*2,i=Math.cos(r),a=Math.sin(r);l(Math.sign(i)*Math.abs(i)**(2/n)*t,Math.sign(a)*Math.abs(a)**(2/n)*t,t)}}for(let e=0;e<56;e++){let t=(e+1)%56;c.push(0,1+t,1+e);for(let n=0;n<8;n++){let r=1+n*56+e,i=1+n*56+t;c.push(r,i,r+56,i,i+56,r+56)}}let u=new To;return u.setAttribute(`position`,new G(a,3)),u.setAttribute(`uv`,new G(o,2)),u.setAttribute(`color`,new G(s,3)),u.setIndex(c),u}function c6(e,t,n,r,i){let a=new K(s6(e,t,n,r>0?[0,.56]:r<0?[.44,1]:[0,1],r?[.12,.86]:[.04,.96]),new rc({color:0xffffff,vertexColors:!0,side:2}));return a.position.set(...i),a}function l6(e,t,n){let r=855568,i=[];for(let n of[-1,1])i.push([l3(.012,.3,1,n*.243,.46,0),r],[c3([[n*.1,.4,-.1],[n*.115,.5,.16],[n*.1,.47,.42],[n*.08,.42,.6]],[.075,.07,.058,.05],16),e],[c3([[n*.07,.6,-.33],[n*.15,.585,-.3],[n*.195,.535,-.25]],[.05,.062,.056],16),e],[l3(.045,.012,.13,n*.062,.624,-.225,.62),1513499],[l3(.03,.006,.12,n*.056,.553,-.1,.5),t]);if(i.push([l3(.5,.01,1.05,0,.32,.02),r],[l3(.5,.3,.01,0,.46,.5),r],[l3(.5,.42,.01,0,.5,-.47),r],[o3([[.06,.13,.06,.42],[-.06,.155,.09,.45],[-.2,.17,.115,.49],[-.32,.165,.11,.52],[-.38,.13,.08,.55]],2.6),e],[o3([[-.12,.05,.02,.628],[-.2,.082,.035,.625],[-.27,.095,.035,.63]],2.4),1513499]),n)for(let t of[-1,1])i.push([c3([[t*.19,.55,-.25],[t*.2,.5,-.08],[t*.19,.54,.06],[t*.13,.62,.22]],[.052,.045,.04,.032],14),e],[new _f(.04,12,10).scale(.85,1.2,1).translate(t*.12,.645,.26),2369067]);return n&&i.push([o3([[.25,.115,.05,.645],[.275,.115,.05,.65]],3.4),1382170]),i}function u6(e,t){let n=new J({vertexColors:!0,roughness:e,envMapIntensity:.9,side:2});return n.customProgramCacheKey=()=>`stuff${t}`,n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt; float dust(vec3 p){ return fract(sin(dot(floor(p), vec3(12.98,78.23,37.72)))*43758.5); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { float near = 1.-smoothstep(.0006, .0025, fwidth(vAt.x)+fwidth(vAt.y)+fwidth(vAt.z)); diffuseColor.rgb *= 1.+${t.toFixed(2)}*near*(dust(vAt*900.)+dust(vAt*410.)-1.); }`)},n}var d6=[`ZAPAL.`,`STARTÉR`,`PALIVO`,`VODA`,`SVĚTLA`,`STĚRAČ`,`VENTIL.`,`VÝHŘEV`,`RÁDIO`,`BOXY`,`DÉŠŤ`,`ALARM`];function f6(e,t,n,r){let i=new yi,a=[],o=[],s=[],c=[],l=1908514,u=3487548;a.push([o3([[1,.72,.02,.79],[.86,.74,.04,.808],[.68,.74,.05,.815],[.6,.73,.045,.808],[.565,.72,.025,.795]],4.5),u],[o3([[.86,.12,.02,.84,e],[.72,.19,.045,.852,e],[.6,.205,.05,.855,e],[.535,.2,.035,.862,e]],3.2),u]),o.push([l3(1.42,.008,.01,0,.772,.566),t],[o3([[.55,.095,.052,.872,e],[.53,.092,.049,.872,e]],5),592395]),s.push([o3([[.6,.7,.07,.71],[.56,.71,.062,.712],[.545,.7,.055,.712]],5),l]);for(let e of[-.62,-.42,.67]){c.push([new vf(.036,.006,10,28).translate(e,.715,.54),8159622],[new Tl(.035,24).rotateY(Math.PI).translate(e,.715,.543),263173]);for(let t=-2;t<=2;t++)o.push([l3(Math.sqrt(.034**2-(t*.012)**2)*2,.003,.012,e,.715+t*.012,.538,.35),2763824])}let d=new yi;d.position.set(-.06,.665,.47),d.rotation.set(.42,-.3,0,`YXZ`);let f=new K(new hf(.34,.24).rotateY(Math.PI),new J({roughness:.55,map:n3(1020,720,e=>{e.fillStyle=`#1d1f23`,e.fillRect(0,0,1020,720);for(let t=0;t<5e3;t++)e.fillStyle=`rgba(255,255,255,${Math.random()*.03})`,e.fillRect(Math.random()*1020,Math.random()*720,3,3);e.strokeStyle=`#6d7278`,e.lineWidth=5,e.beginPath(),e.roundRect(16,16,988,688,30),e.stroke(),e.lineWidth=3;for(let t of[250,470])e.beginPath(),e.moveTo(40,t),e.lineTo(980,t),e.stroke();e.fillStyle=`#eceae4`,e.font=`700 38px Bahnschrift, Arial`,e.textAlign=`center`,d6.forEach((t,n)=>e.fillText(t,142+n%4*245,222+Math.floor(n/4)*222))})})),p=[],m=e=>[.17-(142+e%4*245)/3e3,.12-(118+Math.floor(e/4)*222)/3e3],h=[0xc8321f,2071893,0xd8a21a,2846672];for(let e=0;e<12;e++){let[t,n]=m(e),r=Math.floor(e/4),i=e%3!=1;r===0?p.push([new q(.012,.013,.008,20).rotateX(Math.PI/2).translate(t,n,-.004),9146518],[c3([[t,n,-.006],[t,n+(i?.007:-.007),-.022],[t,n+(i?.012:-.012),-.034]],[.0035,.0045,.0058]),0xc9cdd1]):r===1?p.push([new q(.0135,.0155,.018,24).rotateX(Math.PI/2).translate(t,n,-.01),1052947],[l3(.0035,.013,.002,t,n+.004,-.0195),0xf0eee8]):p.push([new q(.016,.016,.006,24).rotateX(Math.PI/2).translate(t,n,-.003),5593438],[new q(.0115,.0125,.012,24).rotateX(Math.PI/2).translate(t,n,-.009),h[e%4]])}d.add(f,new K(f3([[l3(.352,.252,.03,0,0,.016),1513499],...p]),u6(.42,.1))),i.add(d),s.push([o3([[.5,.13,.15,.4],[.2,.125,.12,.36],[-.3,.12,.1,.34],[-.95,.12,.1,.33]],4),l]),c.push([c3([[-.02,.44,.24],[-.02,.56,.22],[-.01,.67,.2]],[.012,.0095,.009]),0xaeb3b8],[new _f(.026,20,16).scale(1,1.25,1).translate(-.01,.695,.196),1447706],[c3([[-.09,.44,.08],[-.09,.58,.14]],[.01,.01]),0xaeb3b8],[c3([[-.09,.56,.131],[-.09,.67,.178]],[.017,.015]),0xb3261b]);for(let e of[-1,1]){s.push([d3([[.62,.3],[.64,.7],[.5,.765],[-.42,.79],[-.46,.3],[.1,.26]],e*.845,.012),l]),a.push([c3([[e*.825,.745,.5],[e*.82,.76,.1],[e*.822,.765,-.36]],[.02,.026,.02]),u]),o.push([c3([[e*.825,.62,.3],[e*.79,.6,.2],[e*.825,.6,.08]],[.009,.011,.009]),t],[l3(.012,.05,.11,e*.832,.68,.4),855568]),c.push([c3([[e*.82,.69,.43],[e*.805,.685,.39],[e*.805,.68,.35]],[.006,.007,.006]),0xb9bec3]);for(let[t,n]of[[.34,.55],[.7,.58],[.74,-.38],[.34,-.38],[.34,.1]])c.push([new q(.008,.008,.006,14).rotateZ(Math.PI/2).translate(e*.834,t,n),0x9a9fa4])}let g=0x9ea2a5,_=(e,t,n=.019)=>{for(let r of[-1,1])o.push([s3([e[0]*r,e[1],e[2]],[t[0]*r,t[1],t[2]],n),g])};_([.63,.2,-.48],[.63,.86,-.48]),_([.63,.86,-.48],[.53,1.19,-.47]),_([.53,1.19,-.47],[0,1.2,-.47]),_([.53,1.19,-.47],[.57,1.165,.12]),_([.57,1.165,.12],[.715,.83,.76]),_([.57,1.165,.12],[0,1.185,.14]),_([.7,.35,-.44],[.74,.72,.62],.017),_([.7,.7,-.44],[.74,.36,.62],.017),_([.53,1.17,-.48],[.45,.86,-1.2]);for(let e of[-1,1])o.push([new _f(.025,14,10).translate(e*.57,1.165,.12),g],[d3([[.11,1.155],[.15,1.125],[.07,1.14],[.07,1.162]],e*.572,.005),g]),a.push([c3([[e*.532,1.186,-.4],[e*.55,1.178,-.14],[e*.568,1.166,.08]],[.023,.025,.023]),3816513]);o.push([l3(1.5,.02,2,0,.205,-.2),8356742],[l3(1.44,.5,.03,0,.55,-1.02),8356742],[l3(1.4,.42,.02,0,.42,.84,-.5),5593179]);for(let e=0;e<7;e++)o.push([c3([[-.68,.217,.6-e*.16],[-.2,.217,.6-e*.16]],[.01,.01]),9080465]);o.push([c3([[-.64,.3,.02],[-.625,.3,.02],[-.6,.3,.02],[-.3,.3,.02],[-.27,.3,.02],[-.25,.3,.02]],[.012,.045,.062,.062,.045,.02],28),0xb01d14],[l3(.26,.12,.2,-.45,.28,.33),1710878],[l3(.24,.006,.18,-.45,.343,.33),3027254]),c.push([l3(.022,.13,.135,-.54,.295,.02),0xa9adb1],[l3(.022,.13,.135,-.36,.295,.02),0xa9adb1],[new q(.018,.018,.03,16).rotateZ(Math.PI/2).translate(-.235,.3,.02),0xc0a14a]);for(let e=0;e<4;e++)c.push([new q(.014,.014,.02,16).rotateX(Math.PI/2).translate(-.54+e*.06,.29,.225),9409689]),o.push([c3([[-.54+e*.06,.29,.22],[-.5+e*.05,.25,.14],[-.24+e*.012,.235,.12+e*.02],[-.17,.3+e*.012,.3],[-.15,.55,.52]],[.006,.006,.006,.006,.006]),[1513498,1513498,0xb06a12,1513498][e]]);for(let t=0;t<3;t++)c.push([l3(.055,.1,.01,e+.1-t*.1,.36,.72,-.4),0xb3b7bb],[c3([[e+.1-t*.1,.36,.73],[e+.1-t*.1,.5,.8]],[.008,.008]),7172469]);for(let t of[-1,1])a.push([c3([[e+t*.09,.47,-.2],[e+t*.12,.56,.1],[e+t*.12,.6,.27],[e+t*.11,.48,.46],[e+t*.1,.36,.64]],[.085,.08,.066,.055,.045],20),3159101]);s.push([d3([[.02,.36],[0,.62],[-.22,.78],[-.4,.8],[-.4,.34]],e+.27,.02),l],[d3([[.02,.36],[0,.62],[-.22,.78],[-.4,.8],[-.4,.34]],e-.27,.02),l]),o.push([o3([[.235,.12,.028,1.12],[.225,.135,.041,1.12],[.203,.137,.043,1.12]],4),1513499],[s3([0,1.15,.22],[0,1.2,.16],.008),1513499]);let v=new K(new hf(.22,.055).rotateY(Math.PI),new J({roughness:.5,map:n3(512,128,e=>{e.fillStyle=`#${n.toString(16).padStart(6,`0`)}`,e.fillRect(0,0,512,128),e.fillStyle=`#17181b`,e.font=`900 italic 68px Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`PLNÝ GRIP ${r}`,256,68,480)})}));v.position.set(-.52,.645,.535),i.add(v);for(let[e,t]of[[a,u6(.97,.55)],[o,u6(.5,.08)],[s,C3],[c,new J({vertexColors:!0,metalness:.75,roughness:.32})]]){let n=new K(f3(e),t);n.castShadow=n.receiveShadow=!0,i.add(n)}return i}function p6(e,t=9,n=7){let r=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i**3),i=e[0].p.length,a=[],o=[],s=[],c=(i-1)*n,l=2*c+1,u=t=>e[Math.max(0,Math.min(e.length-1,t))],d=(e,t,n)=>t<0?e.p[0][n]:t<i?e.p[t][n]:e.p[2*i-2-t][n]*(n?1:-1),f=(e.length-1)*t;for(let s=0;s<=f;s++){let f=Math.min(e.length-2,Math.floor(s/t)),p=s/t-f,m=[u(f-1),u(f),u(f+1),u(f+2)],h=r(m[0].z,m[1].z,m[2].z,m[3].z,p),g=[];for(let e=0;e<=c;e++){let t=Math.min(i-2,Math.floor(e/n)),a=e/n-t,o=e=>{let n=m.map(n=>r(d(n,t-1,e),d(n,t,e),d(n,t+1,e),d(n,t+2,e),a));return r(n[0],n[1],n[2],n[3],p)};g.push([e===c?0:o(0),o(1),e/n])}for(let e=0;e<l;e++){let t=g[e<=c?e:2*c-e];a.push(e<=c?t[0]:-t[0],t[1],h),o.push(t[2])}}for(let e=0;e<f;e++)for(let t=0;t<l-1;t++){let n=e*l+t;s.push(n,n+l,n+1,n+1,n+l,n+l+1)}for(let[e,t]of[[0,!1],[f,!0]]){let n=a.length/3,r=0;for(let t=0;t<l;t++){let n=(e*l+t)*3;a.push(a[n],a[n+1],a[n+2]),o.push(-1),r+=a[n+1]/l}a.push(0,r,a[e*l*3+2]),o.push(-1);for(let e=0;e<l;e++){let r=n+e,i=n+(e+1)%l;s.push(n+l,...t?[i,r]:[r,i])}}let p=new To;return p.setAttribute(`position`,new G(a,3)),p.setAttribute(`net`,new G(o,1)),p.setIndex(s),p.computeVertexNormals(),p}var m6=1.36,h6=.345,g6=[[2.3,.6,.25,.46,.5],[2.27,.75,.2,.53,.555],[2.17,.87,.16,.615,.615],[1.98,.935,.14,.7,.665],[1.7,.967,.14,.775,.705],[1.36,.978,.14,.812,.742],[1,.955,.14,.805,.785],[.7,.928,.14,.8,.83],[.2,.92,.14,.82,.86],[-.4,.93,.14,.845,.87],[-.85,.96,.14,.885,.875],[-1.3,.99,.15,.93,.89],[-1.65,.988,.18,.935,.905],[-1.95,.96,.24,.92,.925],[-2.12,.93,.3,.9,.935],[-2.21,.88,.34,.865,.9],[-2.25,.82,.38,.83,.86]].map(([e,t,n,r,i])=>({z:e,p:[[t-.09,n],[t-.018,n+.09],[t,(n+r)*.52],[t-.018,r-.075],[t-.095,r],[t*.68,(i+r)/2-.004],[t*.42,i],[0,i+.012]]})),_6=[[1.04,.74,.79,0],[.9,.765,.805,.055],[.6,.785,.83,.2],[.28,.79,.845,.335],[0,.79,.85,.388],[-.4,.785,.86,.396],[-.8,.765,.868,.348],[-1.2,.72,.878,.225],[-1.55,.66,.89,.09],[-1.82,.6,.895,-.012]].map(([e,t,n,r])=>{let i=r/.39;return{z:e,p:[[t,n-.05],[t-.05*i,n+r*.4],[t-.135*i,n+r*.82],[t-.2*i-.02,n+r*.975],[t*.4,n+r+.004],[0,n+r+.012]]}}),v6=`float pane(vec3 p, float n){ float side = max(max(.5-n, n-2.3), max(p.z-.70, -1.06-p.z))*.4; side = max(side, .028-abs(p.z+.46));
  float a = abs(p.x), front = max(max(.18-p.z, p.z-.95)*.9, a-(.60+.14*smoothstep(.2,.95,p.z))), back = max(max(-1.52-p.z, p.z+.80)*.9, a-(.55-.02*smoothstep(-.8,-1.5,p.z)));
  front = max(front, 2.75-n); back = max(back, 2.75-n); return min(side, min(front, back)); }`;function y6(e,t,n,r,i){let a=new rp({roughness:.42,metalness:.05,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.8,side:2});return a.customProgramCacheKey=()=>`coupe${n}`,a.onBeforeCompile=a=>{Object.assign(a.uniforms,{accent:{value:new W(e)},decal:{value:t},braking:r}),a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
attribute float net; varying float vNet; varying vec3 vAt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = position; vNet = net;`),a.fragmentShader=a.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vAt; varying float vNet; uniform vec3 accent; uniform sampler2D decal; uniform float braking; vec3 lit; float matt;
      ${v6} float gap(float d, float w){ float e = fwidth(d); return (1. - smoothstep(w, w+e, abs(d))) * min(1., w*2./max(e, 1e-5)); }`).replace(`#include <color_fragment>`,`{ vec3 p = vAt, c = diffuseColor.rgb; float a = abs(p.x), e = fwidth(p.z)+fwidth(p.y)+.0004; lit = vec3(0.); matt = 0.;
        // Two colours meet in a slash behind the door, one stripe runs off centre over the car
        float slash = p.z + p.y*.85 + .28, back = 1. - smoothstep(-e, e, slash), stripe = step(.83, 1.-smoothstep(.09, .09+fwidth(p.x), abs(p.x+.30))) * step(.6, p.y);
        c = mix(c, accent, max(back, stripe)); c = mix(c, vec3(.8,.78,.72), gap(slash-.035, .011)*step(p.y,.95));
        ${n?`float d = pane(p, vNet); if (d < 0.) discard; float w = 1. - smoothstep(.022, .022+fwidth(d), d); c = mix(c, vec3(.01), w); matt = w;`:`
        for (int i = 0; i < 2; i++) { vec2 q = vec2(p.z - (i == 0 ? ${m6} : -${m6}), p.y - ${h6}); if (a > .5 && length(q) < .395 && vNet > -.5) discard; }
        if (vNet > 4.75 && p.z < .74 && p.z > -1.02 && a < .69) discard;
        float low = 1. - smoothstep(.205-e, .205+e, p.y); c = mix(c, vec3(.013), low); matt = low;
        // Side number and sponsors
        if (a > .8 && p.y < .84 && vNet > 0.) { vec2 uv = vec2((p.x > 0. ? .95-p.z : p.z+.95)/1.9, (p.y-.2)/.62); if (uv.x > 0. && uv.x < 1.) { vec4 t = texture2D(decal, uv); c = mix(c, t.rgb/max(t.a,.01), t.a); } }
        // Gaps between panels
        float sideOn = step(.84, a), top = step(.55, p.y);
        float lines = sideOn*step(p.y,.86)*step(.2,p.y)*max(gap(p.z-.70+p.y*.05,.0035), gap(p.z+.52-(p.y-.5)*.12,.0035)); lines = max(lines, sideOn*gap(p.y-.235,.003)*step(abs(p.z),.8));
        lines = max(lines, top*gap(a-.735-(p.z-1.)*.03,.0035)*step(1.02,p.z)*step(p.z,1.93)); lines = max(lines, top*gap(p.z-1.93+a*a*.16,.0035)*step(a,.93)); lines = max(lines, top*gap(p.z+1.86,.0035)*step(p.z,-1.)*step(a,.9)); lines = max(lines, step(.7,a)*gap(p.z-1.86+(p.y-.5)*.3,.003)*step(p.y,.66));
        c = mix(c, vec3(.004), lines*.92);
        // Handle, fuel cap and bonnet pins
        float handle = max(abs(p.z+.36)-.085, abs(p.y-.735)-.013); c = mix(c, vec3(.012), sideOn*(1.-smoothstep(0., e, handle)));
        for (int i = 0; i < 2; i++) { float r = length(vec2(a-.52, p.z-(i == 0 ? 1.82 : 1.1))); c = mix(c, vec3(.32), top*(1.-smoothstep(.016, .016+e, r))*step(p.z,2.)); }
        // Hot air leaves through louvres in the bonnet and above the front wheels
        float v = max(abs(a-.33+(p.z-1.4)*.12)-.125, abs(p.z-1.4)-.15); if (p.y > .6 && p.z > 0.) { float k = 1.-smoothstep(0., e, v); c = mix(c, vec3(.004)+.05*step(.62, fract(p.z*20.)), k); matt = max(matt, k); }
        float w2 = max(abs(a-.86)-.045, abs(p.z-1.33)-.13); if (p.y > .74 && p.z > 0.) { float k = 1.-smoothstep(0., e, w2); c = mix(c, vec3(.004)+.05*step(.6, fract(p.z*24.)), k); matt = max(matt, k); }
        // Front: a wide low mouth, two brake ducts and lamps behind dark glass
        if (p.z > 1.6) { float mouth = max(abs(p.y-.315-.02*a)-.082, a-.47+(.36-p.y)*.25), duct = max(abs(a-.66)-.085, abs(p.y-.33)-.10), k = (1.-smoothstep(0., e, min(mouth, duct)))*step(2.1, p.z);
          vec2 h = fract(vec2(p.x*42.+floor(p.y*48.)*.5, p.y*48.)); c = mix(c, vec3(.003)+vec3(.045)*step(.72, max(h.x,h.y)), k); matt = max(matt, k);
          float f = max(max(.575+(2.2-p.z)*.36-a, a-.90), max(1.80+(a-.6)*.35-p.z, .5-p.y)), glass = 1.-smoothstep(0., e, f); c = mix(c, vec3(.012,.014,.018), glass);
          float bar = max(abs(p.z-1.90-(a-.75)*.55)-.011, abs(a-.775)-.1); lit += vec3(1.,.97,.9)*2.6*glass*(1.-smoothstep(0., e, bar));
          for (int i = 0; i < 2; i++) { float r = length(vec2(a-.71-.10*float(i), p.z-2.03+.03*float(i))); c = mix(c, vec3(.5), glass*(gap(r-.036,.004))); lit += vec3(1.,.96,.88)*1.5*glass*(1.-smoothstep(.02, .026, r)); } }
        // Tail: one thin lamp across the whole width above a dark panel
        if (p.z < -2.08) { float dark = max(abs(p.y-.70)-.095, a-.84), k = 1.-smoothstep(0., e, dark); c = mix(c, vec3(.01), k);
          float lamp = max(abs(p.y-.745)-.016, abs(a-.52)-.30); lit += vec3(1.,.012,.006)*(.35+braking*1.5)*(1.-smoothstep(0., e, lamp)); float under = 1.-smoothstep(.5-e, .5+e, p.y); c = mix(c, vec3(.012), under); matt = max(matt, under); }`}
        // Fine flakes in the lacquer
        c *= .97 + .06*fract(sin(dot(floor(p.xz*900.), vec2(12.98,78.23)))*43758.5);
        if (!gl_FrontFacing) { c = vec3(.24,.245,.25)*(1.-.35*gap(fract(p.z*2.2+.5)-.5, .006)); lit = vec3(0.); matt = .7; } diffuseColor.rgb = c; }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .8, matt);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += lit;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.clearcoat *= 1. - matt;`),b4(a,i,`coupe`,!0)},a}function b6(e,t,n){let r=_3(h6,e,.735),i=e/2,a=[[new q(h6*.745,h6*.72,e*.94,48,1,!0).rotateZ(Math.PI/2),2763824]];for(let e of[-1,1]){a.push([new vf(h6*.735,.009,8,48).rotateY(Math.PI/2).translate(e*i*.96,0,0),0xa9adb2],[new q(h6*.17,h6*.2,.03,24).rotateZ(-e*Math.PI/2).translate(e*i*.72,0,0),7304313],[new q(.026,.03,.03,6).rotateZ(-e*Math.PI/2).translate(e*i*.8,0,0),0xc23b2a]);for(let t=0;t<5;t++)for(let n of[-1,1]){let r=new wl(.034,h6*.6,.026,1,6,1),o=r.attributes.position;for(let e=0;e<o.count;e++){let t=o.getY(e)/(h6*.6)+.5;o.setX(e,o.getX(e)*(1.15-.4*t)+.05*t*t*.8),o.setZ(e,o.getZ(e)*(1.1-.25*t)+n*(.012+.03*t))}r.computeVertexNormals(),e<0&&r.rotateY(Math.PI),a.push([r.translate(e*i*.66,h6*.44,0).rotateX(t*Math.PI*2/5),8751760])}}return r.add(new K(f3(a),new J({vertexColors:!0,metalness:.8,roughness:.3,side:2})),new K(new q(h6*.56,h6*.56,.03,40).rotateZ(Math.PI/2),t)),[r,new K(l3(.07,.15,.07,0,0,0),new J({color:n,roughness:.4}))]}var x6=class{root=new yi;eye=new vi;mirrors=[];top=new H(0,.99,.98);body=new yi;wheels=[];front=[];hands=null;outside=[];glow={value:0};heat=new J({color:4934217,metalness:.7,roughness:.45,emissive:0xff3a08,emissiveIntensity:0});damage=new y4;spin=0;pitch=0;roll=0;shake=0;constructor(e,t,n,r=!1){let i=1316119,a=[`VOLTERA`,`ORBITEL`,`HELIX`,`NORDLÝS`],o=new W(e).getHSL({h:0,s:0,l:0}).l>.5,s=n3(1024,334,e=>{e.clearRect(0,0,1024,334),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#f4f1ea`,e.beginPath(),e.roundRect(430,62,164,128,14),e.fill(),e.fillStyle=`#14161a`,e.font=`900 italic 112px Arial`,e.fillText(String(n),508,132,150),e.fillStyle=o?`#14161a`:`#f4f1ea`,e.font=`900 italic 62px Arial`,e.fillText(a[n%4],512,252,420)}),c=new K(p6(g6),y6(t,s,!1,this.glow,this.damage)),l=p6(_6),u=new K(l,y6(t,s,!0,this.glow,this.damage));for(let t of[c,u])t.material.color.set(e),t.castShadow=t.receiveShadow=!0;let d=new rp({color:725011,roughness:.03,metalness:0,clearcoat:1,transparent:!0,opacity:.62,envMapIntensity:1.5,side:0,depthWrite:!1});d.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float net; varying float vNet; varying vec3 vAt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = position; vNet = net;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt; varying float vNet; ${v6}`).replace(`#include <color_fragment>`,`if (pane(vAt, vNet) > .004) discard;`)};let f=new K(l,d);this.outside.push(f);let p=[[l3(1.12,.03,4.1,0,.125,0),i],[l3(1.78,.03,1.86,0,.125,0),i]],m=new wu;m.moveTo(-.97,1.76),m.lineTo(-.98,2.1),m.bezierCurveTo(-.95,2.34,-.6,2.43,0,2.44),m.bezierCurveTo(.6,2.43,.95,2.34,.98,2.1),m.lineTo(.97,1.76),m.closePath(),p.push([new lf(m,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.005,bevelSegments:2,curveSegments:16}).rotateX(Math.PI/2).translate(0,.125,0),i],[u3(1.5,()=>({y:.14,z:-1.75,chord:.62,tilt:.33}),.03,.02,6),i],[u3(1.76,e=>({y:1.2+.02*e*e,z:-1.96,chord:.33,tilt:.16}),.1,.1,30),i],[u3(1.76,()=>({y:1.265,z:-2.27,chord:.055,tilt:1.15}),.08,.05,6),t]);let h=[];for(let n of[-1,1]){p.push([d3([[-1.9,1.1],[-1.9,1.29],[-2.12,1.33],[-2.36,1.31],[-2.37,1.12],[-2.14,1.08]],n*.885,.012),e],[d3([[-1.86,.88],[-1.84,1.1],[-1.93,1.27],[-2.1,1.28],[-2.05,1.2],[-1.97,1.1],[-2.04,.88]],n*.43,.012),i],[l3(.05,.05,1.86,n*.925,.15,0),i],[d3([[2.12,.3],[2.1,.4],[1.86,.52],[1.84,.47],[1.98,.32]],n*.955,.01,.01),i],[new q(.05,.05,.2,24,1,!0).rotateX(Math.PI/2).translate(n*.16,.44,-2.24),7038304],[new Tl(.049,24).rotateY(Math.PI).translate(n*.16,.44,-2.27),131586],[s3([n*.86,.86,.62],[n*.99,.94,.6],.012),i],[o3([[.68,.05,.025,.955,n*1.03],[.65,.09,.05,.955,n*1.03],[.57,.1,.057,.955,n*1.03],[.545,.098,.055,.955,n*1.03]],3.2),t],[o3([[.546,.097,.054,.955,n*1.03],[.539,.095,.052,.955,n*1.03]],3.2),789775]);for(let e=0;e<3;e++)p.push([d3([[-1.8,.1],[-1.95,.24],[-2.3,.33],[-2.32,.13]],n*(.13+e*.22),.01),i]);for(let e of[m6,-1.36])p.push([new vf(.4,.013,8,40,Math.PI*1.12).rotateZ(-Math.PI*.06).rotateY(Math.PI/2).translate(n*(e>0?.968:.978),h6,e),i]),h.push(new q(.425,.425,.42,28,1,!0).rotateZ(Math.PI/2).translate(n*.755,h6,e),new Tl(.425,28).rotateY(n*Math.PI/2).translate(n*.55,h6,e))}p.push([l3(.02,.05,.02,0,.25,2.35),0xc23b2a],[s3([.02,.86,.98],[.3,.99,.62],.006),328966],[s3([-.12,1.25,-.55],[-.12,1.42,-.62],.004),i],[o3([[-.02,.12,.012,1.262],[-.06,.13,.035,1.268],[-.4,.1,.02,1.262],[-.5,.04,.005,1.255]],2.6),i]);let g=new K(f3(p),T3(this.damage,`coupe`));g.castShadow=g.receiveShadow=!0;let _=new K(f3(h.map(e=>[e,394759])),new J({vertexColors:!0,roughness:1,side:2,envMapIntensity:.1})),v=.36,y=[],b=(e,t)=>{for(let n of[-1,1])y.push([s3([e[0]*n,e[1],e[2]],[t[0]*n,t[1],t[2]],.017),4869716])};b([.63,.2,-.48],[.63,.86,-.48]),b([.63,.86,-.48],[.53,1.19,-.47]),b([.53,1.19,-.47],[0,1.2,-.47]),b([.53,1.19,-.47],[.55,1.15,.12]),b([.55,1.15,.12],[.69,.84,.72]),b([.53,1.17,-.48],[.45,.86,-1.2]),b([.63,.35,-.44],[.66,.72,.6]),y.push([s3([.63,.35,-.49],[-.53,1.18,-.48],.017),4869716],[l3(1.3,.03,2,0,.2,-.2),5593179],[l3(1.36,.5,.03,0,.55,-1.02),921361],[o3([[.98,.72,.03,.775],[.8,.72,.055,.8],[.66,.7,.06,.805],[.6,.66,.05,.79]],4),1118740],[l3(.24,.13,.02,0,.72,.58),1776928],[l3(.26,.2,.34,0,.5,.5),1250326]);for(let e=0;e<8;e++)y.push([new q(.009,.009,.016,10).rotateX(Math.PI/2).translate(-.085+e%4*.056,.745-Math.floor(e/4)*.05,.566),[0xc33a2c,0xd9dcdf,0xd8ae35,3837786][e%4]]);let x=r?f6(v,e,t,n):new K(f3(y),new J({vertexColors:!0,roughness:.62,metalness:.1,envMapIntensity:.6}));x.castShadow=!1;let S=new K(f3([[o3([[.1,.2,.08,.45,v],[-.1,.24,.2,.58,v],[-.3,.24,.28,.66,v],[-.42,.2,.34,.74,v]],3),2303534],[new _f(.135,24,18).scale(.9,1,1.08).translate(v,1.035,-.2),t],[new _f(.139,24,8,Math.PI*.12,Math.PI*.76,1.15,.6).scale(.9,1,1.08).translate(v,1.035,-.2),724242]]),new rp({vertexColors:!0,roughness:.3,clearcoat:.8}));if(this.outside.push(S),r){this.hands=new t6(this.body,t,new H(v,.835,.35),1.15,.22,new H(v,.872,.528));for(let e of[c6(.088,.0475,3.2,1,[1.03,.955,.5385]),c6(.088,.0475,3.2,-1,[-1.03,.955,.5385]),c6(.126,.0355,4,0,[0,1.12,.199])])this.body.add(e),this.mirrors.push(e)}this.eye.position.set(v,1.035,-.17),this.body.add(c,u,f,g,_,x,S,this.eye),this.root.add(this.body,e6(2.5,5.2));for(let e of[m6,-1.36])for(let n of[-1,1]){let r=new yi,[i,a]=b6(e>0?.3:.325,this.heat,t);a.position.set(0,.1,e>0?-.13:.13),r.position.set(n*(e>0?.808:.812),h6,e),r.add(i,a),this.root.add(r),this.wheels.push(i),e>0&&this.front.push(r)}}update(e,t,n){let r=e.track,i=e.index,a=r.wrap(i+2),o=r.wrap(i-2),s=Math.atan2(r.y[a]-r.y[o],4*r.ds),c=Math.abs(e.speed);this.root.position.set(e.x,e.y+.02+(e.onKerb?.04:0),e.z),this.root.rotation.set(-s*Math.cos(Math.atan2(r.tx[i],r.tz[i])-e.yaw),e.yaw,0,`YXZ`),this.pitch+=(Math.max(-.03,Math.min(.042,-e.accel*.0027))-this.pitch)*Math.min(1,t*7),this.roll+=(Math.max(-.075,Math.min(.075,e.yawRate*e.speed*.0033))-this.roll)*Math.min(1,t*6),this.shake=(e.offroad?1.25:e.onKerb?.95:.08+Math.min(.6,e.rub+e.hit))*Math.min(1,c/30),this.body.rotation.set(this.pitch+(Math.random()-.5)*.007*this.shake,0,this.roll+(Math.random()-.5)*.01*this.shake),this.body.position.y=(Math.random()-.5)*.025*this.shake,this.spin+=e.speed/h6*t;for(let e of this.wheels)e.rotation.x=this.spin;let l=-e.steer*(.05+.3*Math.max(0,1-c/60)),u=this.damage.part.value;this.front.forEach((e,t)=>{let n=Math.min(1,t?u.x:u.y);e.rotation.set(0,l+(t?-1:1)*n*.06,(t?1:-1)*n*.07,`YXZ`)}),this.mirrors.length&&(this.mirrors[0].visible=u.x<.8,this.mirrors[1].visible=u.y<.8),this.glow.value=+(e.brake>.05),this.heat.emissiveIntensity+=((e.brake>.3&&c>25?1.4:0)-this.heat.emissiveIntensity)*Math.min(1,t*(e.brake>.3?1.6:.8)),this.hands?.update(e,n);for(let e of this.outside)e.visible=!n}},S6=class extends cm{constructor(e){super(e),this.type=S}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=Ch.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=Ch.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=Ch.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=Ch.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),p,m,h;switch(this.type){case x:h=d.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(d,t*4,e,t*4);p=e,m=x;break;case S:h=d.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(d,e*4,t,e*4);p=t,m=S;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:p,header:c.string,gamma:c.gamma,exposure:c.exposure,type:m,colorSpace:_t,minFilter:f,magFilter:f,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},C6=`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }`,w6=8,T6=class extends l2{scene;camera;target=new pr(1,1,{type:S,samples:4,depthTexture:new xl(1,1,x)});shade=new pr(1,1,{type:S,depthBuffer:!1});before=new gr;place=new H;old=[];now=new gr;known=!1;corners=new f2(new tp({depthTest:!1,depthWrite:!1,vertexShader:C6,uniforms:{depth:{value:null},inverse:{value:new gr},focus:{value:1},aspect:{value:1}},fragmentShader:`varying vec2 v; uniform highp sampler2D depth; uniform mat4 inverse; uniform float focus, aspect;
      vec3 at(vec2 p){ vec4 q = inverse*vec4(p*2.-1., textureLod(depth, p, 0.).r*2.-1., 1.); return q.xyz/q.w; }
      void main(){ vec3 p = at(v); if (p.z < -170.) { gl_FragColor = vec4(1., -p.z, 0., 1.); return; }
        vec2 t = 1./vec2(textureSize(depth, 0)); vec3 a = at(v+vec2(t.x,0.))-p, b = p-at(v-vec2(t.x,0.)), c = at(v+vec2(0.,t.y))-p, d = p-at(v-vec2(0.,t.y));
        vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d)); float turn = fract(52.98*fract(dot(gl_FragCoord.xy, vec2(.0671, .00584))))*6.283, sum = 0.;
        // A narrow ring finds contacts, a wide one the shade under cars and roofs
        for (int i = 0; i < 18; i++) { float k = float(i), wide = i < 9 ? .45 : 1.7, r = wide*(.12+.88*fract(k*.618+turn*.159)), g = turn + k*2.4; vec2 o = vec2(cos(g)/aspect, sin(g))*min(.22, r*focus/-p.z*.5);
          vec3 w = at(v+o)-p; float l = dot(w, w); sum += max(0., dot(w, n)/sqrt(l+1e-5) - .06 - .0016*-p.z)*max(0., 1.-l/(wide*wide*1.6)); }
        gl_FragColor = vec4(mix(clamp(1.-sum/18.*2.7, 0., 1.), 1., smoothstep(90., 170., -p.z)), -p.z, 0., 1.); }`}));mix=new f2(new tp({depthTest:!1,depthWrite:!1,vertexShader:C6,uniforms:{color:{value:null},depth:{value:null},shade:{value:null},world:{value:new gr},before:{value:new gr},cars:{value:0},depthOfShade:{value:1},box:{value:Array.from({length:w6},()=>new gr)},moved:{value:Array.from({length:w6},()=>new gr)},shutter:{value:0},eye:{value:new H},sun:{value:new H(0,1,0)},air:{value:1}},fragmentShader:`varying vec2 v; uniform sampler2D color, shade; uniform highp sampler2D depth; uniform mat4 world, before, box[${w6}], moved[${w6}]; uniform int cars; uniform float shutter, depthOfShade, air; uniform vec3 eye, sun;
      float corner(vec2 p, float z){ vec2 t = 1./vec2(textureSize(shade, 0)); float s = 0., w = 0.; for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) { vec4 q = textureLod(shade, p+(vec2(x, y)+.5)*t, 0.); float k = max(.001, 1.-abs(q.y-z)/(.12+z*.03)); s += q.x*k; w += k; } return s/w; }
      void main(){ float raw = texture2D(depth, v).r; vec4 q = world*vec4(v*2.-1., raw*2.-1., 1.); vec3 p = q.xyz/q.w, old = p; float z = texture2D(shade, v).y;
        for (int i = 0; i < ${w6}; i++) { if (i >= cars) break; vec3 l = (box[i]*vec4(p, 1.)).xyz; if (abs(l.x) < 1.16 && abs(l.z) < 2.85 && l.y > .07 && l.y < 1.55) { old = (moved[i]*vec4(p, 1.)).xyz; break; } }
        vec4 was = before*vec4(old, 1.); vec2 path = raw >= 1. ? vec2(0.) : (v-(was.xy/was.w*.5+.5))*shutter; float l = length(path); path *= min(1., .055/max(l, 1e-5));
        vec3 c = texture2D(color, v).rgb; float weight = 1.;
        if (l > .0012) { float start = fract(52.98*fract(dot(gl_FragCoord.xy, vec2(.0671, .00584))))-.5; for (int i = 0; i < 12; i++) { vec2 o = v+path*((float(i)+start)/11.-.5); float d = textureLod(shade, o, 0.).y, k = step(z-max(.6, z*.12), d); c += min(textureLod(color, o, 0.).rgb, vec3(12.))*k; weight += k; } }
        c /= weight; float a = raw >= 1. ? 1. : mix(1., corner(v, z), depthOfShade), light = dot(c, vec3(.3,.59,.11)); c *= mix(mix(vec3(1.), vec3(.93,.96,1.), 1.-a)*a, vec3(1.), .35*smoothstep(.25, 1.1, light)); 
        // Air lit by the sun: distant things on its side fade into warm light, the others into blue
        vec3 ray = p-eye; float far = length(ray), s = max(0., dot(ray/far, sun)), thick = raw >= 1. ? 1. : 1.-exp(-far*.00075); c = mix(c, c*vec3(.95,.985,1.04), thick*air*(1.-s)); c += air*thick*(vec3(1.,.74,.44)*pow(s, 5.)*.34 + vec3(1.,.86,.62)*pow(s, 40.)*.5);
        gl_FragColor = vec4(c, 1.); }`}));constructor(e,t){super(),this.scene=e,this.camera=t}sunlit(e){let t=this.uniforms;t.air.value=+!!e,e&&t.sun.value.copy(e)}setSize(e,t){this.target.setSize(e,t),this.shade.setSize(Math.ceil(e/2),Math.ceil(t/2))}cars(e,t,n){let r=this.uniforms;r.depthOfShade.value=n?.6:1,r.cars.value=Math.min(w6,e.length),r.shutter.value=this.known&&t>0?Math.min(1,.0085/t):0,e.slice(0,w6).forEach((e,t)=>{e.updateMatrixWorld();let n=r.box.value[t].copy(e.matrixWorld).invert(),i=this.old[t]??=e.matrixWorld.clone();r.moved.value[t].multiplyMatrices(i,n),i.copy(e.matrixWorld)})}get uniforms(){return this.mix.material.uniforms}render(e,t){let n=this.camera,r=this.uniforms,i=this.corners.material.uniforms;e.setRenderTarget(this.target),e.clear(),e.render(this.scene,n),this.now.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),(!this.known||this.place.distanceTo(n.position)>8)&&(this.before.copy(this.now),r.shutter.value=0),this.known=!0,this.place.copy(n.position),i.depth.value=this.target.depthTexture,i.inverse.value.copy(n.projectionMatrixInverse),i.focus.value=n.projectionMatrix.elements[5],i.aspect.value=n.aspect,e.setRenderTarget(this.shade),this.corners.render(e),r.color.value=this.target.texture,r.depth.value=this.target.depthTexture,r.shade.value=this.shade.texture,r.world.value.copy(this.now).invert(),r.before.value.copy(this.before),r.eye.value.copy(n.position),e.setRenderTarget(this.renderToScreen?null:t),this.mix.render(e),this.before.copy(this.now)}},E6=class{cube=new ng(256,{type:S});eyes=new oh(.4,5e3,this.cube);pm;soft=null;side=0;renderer;scene;constructor(e,t){this.renderer=e,this.scene=t,this.pm=new r_(e);for(let e of this.eyes.children)e.layers.enable(2)}wear(e){let t=e[0];t.updateMatrixWorld(),this.eyes.position.setFromMatrixPosition(t.matrixWorld).y+=.9,t.visible=!1,this.eyes.update(this.renderer,this.scene),t.visible=!0,this.side=0,this.soft=this.pm.fromCubemap(this.cube.texture,this.soft);let n=this.soft.texture;for(let t of e)t.traverse(e=>{let t=e.material;t?.isMeshStandardMaterial&&t.envMap!==n&&(t.envMap=n,t.needsUpdate=!0)})}update(e){if(this.side===6){this.side=0,this.soft=this.pm.fromCubemap(this.cube.texture,this.soft);return}let t=this.renderer,n=t.shadowMap.autoUpdate;this.side===0&&(this.eyes.position.setFromMatrixPosition(e.matrixWorld).y+=.9,this.eyes.updateMatrixWorld(!0)),t.shadowMap.autoUpdate=!1,e.visible=!1,t.setRenderTarget(this.cube,this.side),t.clear(),t.render(this.scene,this.eyes.children[this.side++]),e.visible=!0,t.setRenderTarget(null),t.shadowMap.autoUpdate=n}},eb=(e,t)=>(e%t+t)%t;function tb(e){let t=[],n=(e,n)=>{let r=Math.ceil(Math.hypot(n[0]-e[0],n[1]-e[1])/.5);for(let i=0;i<r;i++)t.push([e[0]+(n[0]-e[0])*i/r,e[1]+(n[1]-e[1])*i/r])},r=e.start;return e.corners.forEach(([i,a,o],s)=>{let c=s?e.corners[s-1]:e.start,l=e.corners[s+1]??e.start,u=Math.hypot(i-c[0],a-c[1]),d=Math.hypot(l[0]-i,l[1]-a),f=[(i-c[0])/u,(a-c[1])/u],p=[(l[0]-i)/d,(l[1]-a)/d],m=Math.atan2(f[0]*p[1]-f[1]*p[0],f[0]*p[0]+f[1]*p[1]),h=o*Math.tan(Math.abs(m)/2),g=Math.sign(m),_=[i-f[0]*h,a-f[1]*h];if((_[0]-r[0])*f[0]+(_[1]-r[1])*f[1]<-.01)throw Error(`corner ${s} does not fit`);n(r,_);let v=_[0]-f[1]*g*o,y=_[1]+f[0]*g*o,b=Math.ceil(Math.abs(m)*o/.5);for(let e=0;e<b;e++){let n=m*e/b,r=_[0]-v,i=_[1]-y;t.push([v+r*Math.cos(n)-i*Math.sin(n),y+r*Math.sin(n)+i*Math.cos(n)])}r=[i+p[0]*h,a+p[1]*h]}),n(r,e.start),t}function nb(e,t){let n=[0];for(let t=0;t<e.length;t++){let r=e[(t+1)%e.length];n.push(n[t]+Math.hypot(r[0]-e[t][0],r[1]-e[t][1]))}let r=n[e.length],i=[];for(let a=0,o=0;a<t;a++){let s=r*a/t;for(;n[o+1]<s;)o++;let c=(s-n[o])/(n[o+1]-n[o]),l=e[o],u=e[(o+1)%e.length];i.push([l[0]+(u[0]-l[0])*c,l[1]+(u[1]-l[1])*c])}return{points:i,length:r}}function rb(e,t){let n=e.length,r=Math.ceil(t*3),i=new Float64Array(n),a=0,o=[];for(let e=-r;e<=r;e++){let n=Math.exp(-e*e/(2*t*t));o.push(n),a+=n}for(let t=0;t<n;t++){let s=0;for(let i=-r;i<=r;i++)s+=e[eb(t+i,n)]*o[i+r];i[t]=s/a}return i}var ib=class{n;ds;length;half;circuit;x;y;z;tx;tz;k;bend;wallL;wallR;faceL;faceR;line;speed;spec=E2;constructor(e){this.circuit=e,this.half=e.half;let t=tb(e),n=this.n=Math.round(nb(t,8).length/2),{points:r}=nb(t,n),i=rb(Float64Array.from(r,e=>e[0]),4),a=rb(Float64Array.from(r,e=>e[1]),4),o=nb(r.map((e,t)=>[i[t],a[t]]),n);r=o.points,this.length=o.length,this.ds=o.length/n,this.x=Float64Array.from(r,e=>e[0]),this.z=Float64Array.from(r,e=>e[1]),this.tx=new Float64Array(n),this.tz=new Float64Array(n),this.y=new Float64Array(n);for(let t=0;t<n;t++){let i=r[eb(t-1,n)],a=r[eb(t+1,n)],o=Math.hypot(a[0]-i[0],a[1]-i[1]);this.tx[t]=(a[0]-i[0])/o,this.tz[t]=(a[1]-i[1])/o;let s=t/n,c=e.heights,l=c.length-1;for(;l>0&&c[l][0]>s;)l--;let u=c[l],d=c[l+1]??[1,c[0][1]],f=(s-u[0])/(d[0]-u[0]);this.y[t]=u[1]+(d[1]-u[1])*f*f*(3-2*f)}let s=new Float64Array(n);for(let e=0;e<n;e++){let t=eb(e+1,n);s[e]=Math.asin(this.tx[e]*this.tz[t]-this.tz[e]*this.tx[t])/this.ds}this.k=rb(s,3),this.bend=new Float64Array(n);let c=new Float64Array(n),l=new Float64Array(n);for(let e=0;e<n;e++)for(let t=-16;t<=10;t++){let r=this.k[eb(e+t,n)];Math.abs(r)>Math.abs(this.bend[e])&&(this.bend[e]=r)}for(let t=0;t<n;t++){let r=this.bend[t],i=Math.min(1,Math.abs(r)/.012),a=Math.min(t,n-t)*this.ds<e.apron,o=a?12:17+13*i,s=a?12:Math.min(16,.6/Math.max(Math.abs(r),1e-4));c[t]=r>0?o:s,l[t]=r>0?s:o}this.wallL=rb(c,7),this.wallR=rb(l,7);let u=rb(Float64Array.from(this.bend,(e,t)=>{for(let e=-4;e<=4;e++)if(this.stacked(eb(t+e,n)))return 1;return 0}),2);this.faceL=this.wallL.map((e,t)=>e-(this.bend[t]>0?1.01*u[t]:0)),this.faceR=this.wallR.map((e,t)=>e-(this.bend[t]<0?1.01*u[t]:0)),this.line=this.racingLine(),this.speed=this.speeds()}use(e){e!==this.spec&&(this.spec=e,this.speed=this.speeds())}wrap(e){return eb(e,this.n)}stacked(e){return Math.abs(this.bend[e])>.009}outside(e,t){let n=this.bend[e];return Math.abs(n)>.0045&&n*t<0}surfaceAt(e,t){let n=Math.abs(t)-this.half;return n<-.4?`road`:n<1.6&&Math.abs(this.bend[e])>.0035?`kerb`:n<.6?`road`:this.outside(e,t)?n<10?`tar`:`gravel`:`grass`}racingLine(){let e=Math.floor(this.n/4),t=this.half-1.5,n=new Float64Array(e),r=t=>{let r=eb(t,e),i=r*4;return[this.x[i]-this.tz[i]*n[r],this.z[i]+this.tx[i]*n[r]]};for(let i=0;i<6e3;i++)for(let i=0;i<e;i++){let e=r(i-2),a=r(i-1),o=r(i+1),s=r(i+2),c=i*4,l=(4*(a[0]+o[0])-e[0]-s[0])/6-this.x[c],u=(4*(a[1]+o[1])-e[1]-s[1])/6-this.z[c];n[i]=Math.max(-t,Math.min(t,-l*this.tz[c]+u*this.tx[c]))}let i=new Float64Array(this.n);for(let t=0;t<this.n;t++){let r=t/4,a=Math.floor(r);i[t]=n[eb(a,e)]+(n[eb(a+1,e)]-n[eb(a,e)])*(r-a)}return rb(i,3)}speeds(){let e=this.n,t=new Float64Array(e),n=new Float64Array(e),r=t=>this.x[eb(t,e)]-this.tz[eb(t,e)]*this.line[eb(t,e)],i=t=>this.z[eb(t,e)]+this.tx[eb(t,e)]*this.line[eb(t,e)];for(let t=0;t<e;t++){let e=r(t)-r(t-5),a=i(t)-i(t-5),o=r(t+5)-r(t),s=i(t+5)-i(t);n[t]=Math.abs(Math.atan2(e*s-a*o,e*o+a*s))/((Math.hypot(e,a)+Math.hypot(o,s))/2)}let a=rb(n,3);for(let n=0;n<e;n++){let e=95;for(;e>8&&e*e*a[n]>t4(e,this.spec)*this.spec.corner;)e-=.25;t[n]=e}for(let n=2*e;n>0;n--){let r=eb(n,e),i=eb(n-1,e);t[i]=Math.min(t[i],Math.sqrt(t[r]**2+2*n4(t[r],this.spec)*this.spec.stop*this.ds))}for(let n=0;n<2*e;n++){let r=eb(n,e),i=eb(n+1,e);t[i]=Math.min(t[i],Math.sqrt(t[r]**2+2*Math.max(0,r4(t[r],this.spec)-this.spec.drag*t[r]**2)*this.ds)+.02)}return t}},ab=[{id:`harrowmere`,name:`Harrowmere`,about:`Krátký a samé ostré zatáčky`,half:7.5,apron:145,start:[40,0],corners:[[265,0,32],[215,135,20],[352,192,24],[352,358,17],[208,262,30],[140,392,22],[-25,330,40],[16,178,17],[-110,160,34],[-205,240,26],[-280,110,46],[-235,0,30]],heights:[[0,3],[.16,4],[.33,7],[.5,4],[.68,6],[.86,3]]},{id:`stonefield`,name:`Stonefield`,about:`Rychlý, po vzoru Silverstonu`,half:7.5,apron:185,start:[0,0],corners:[[-29.8,-20.2,150],[-29,-46.5,280],[-51,-72.5,30],[-34,-85.5,15],[-57,-90.5,60],[-111,-25.5,52],[-88,-9.5,26],[-91.5,2.5,22],[-125,-9.5,115],[-140,-85.5,120],[-80,-100.5,300],[-65,-105.5,105],[-43,-101.5,85],[-28,-110.5,80],[-12,-97.5,110],[82,-49.5,95],[42,-4.5,30],[52,4.5,24],[28.7,19.4,55]].map(([e,t,n])=>[e*8.2,t*8.2,n]),heights:[[0,3],[.14,4],[.3,8],[.45,6],[.6,10],[.78,7],[.9,3]]}],ob={car:[.4,1.62,7.3,.3,.05],circuit:[0,4.6,6.3,-.22,.13],rules:[.9,1.05,6.4,.62,.2]},sb=class{scene=new ta;env;table=new yi;twin=new yi;car=null;turn=.65;speed=0;dragged=99;zoom=1;rise=0;boards=new Map;board=null;at=[.4,1.62,7.3,.34,-.06];time=0;constructor(e,t){let n=this.scene,r=e3(5),i=(e,t=.7,n=0)=>new J({color:e,roughness:t,metalness:n}),a=(e,t,n,r,i,a)=>new wl(e,t,n).translate(r,i,a),o=(e,t,r=!1)=>{let i=new K(g4(e.map(e=>e.index?e.toNonIndexed():e)),t);return i.receiveShadow=!0,i.castShadow=r,n.add(i),i};n.background=new W(460810);let s=[],c=8.5,l=4.6;for(let e=-8.5;e<c;e+=1.7)s.push(a(1.67,l,.1,e+.85,l/2,-7));for(let e=-7;e<9;e+=1.7)s.push(a(.1,l,1.67,-8.5,l/2,e+.85),a(.1,l,1.67,c,l/2,e+.85));o(s,i(4673110,.62,.15)),o([a(c*2,.16,.02,0,1.18,-6.93),a(.02,.16,16,-8.43,1.18,1),a(.02,.16,16,8.43,1.18,1)],i(0xb3141c,.45)),o([a(c*2,.1,17,0,l,1)],i(1118998,.9));let u=new K(new hf(6.4,1.15),new J({transparent:!0,roughness:.5,emissive:0xffffff,emissiveIntensity:.55,map:n3(1280,230,e=>{e.clearRect(0,0,1280,230),e.font=`700 200px Bahnschrift, Arial`,e.textBaseline=`middle`,e.textAlign=`right`,e.fillStyle=`#f4f1ea`,e.fillText(`PLNÝ`,610,125),e.textAlign=`left`,e.fillStyle=`#e3242c`,e.font=`italic 700 200px Bahnschrift, Arial`,e.fillText(`GRIP`,650,125)})}));u.material.emissiveMap=u.material.map,u.position.set(0,2.6,-6.91),n.add(u);let d=[];for(let e of[-4.4,-1.5,1.5,4.4])for(let t of[-4.2,-.4,3.4])d.push(a(.16,.05,3,e,4.4799999999999995,t));let f=o(d,new rc({color:new W(14,14.5,15.5)})),p=[],m=[],h=[];for(let e=0;e<5;e++){let t=-6.9+e*1.02;p.push(a(1,.95,.62,t,.5,-6.6));for(let e=0;e<4;e++)m.push(a(.94,.19,.02,t,.18+e*.215,-6.28)),h.push(a(.5,.02,.03,t,.25+e*.215,-6.255))}o(p,i(1711135,.5,.3),!0),o(m,i(0xa3151c,.35,.2)),o([...h,a(5.2,.05,.7,-4.86,1,-6.58)],i(0xa9aeb4,.3,.9));let g=[],_=[];for(let[e,t]of[[4.2,-6.2],[5.1,-6.15],[6,-6.2],[6.9,-6.1],[7.7,-4.9],[7.75,-4]])for(let n=0;n<4;n++){let i=(r()-.5)*.04;g.push(new q(.36,.36,.33,36).translate(e+i,.17+n*.345,t)),_.push(new vf(.3,.007,6,40).rotateX(Math.PI/2).translate(e+i,.337+n*.345,t))}o(g,i(1513498,.88),!0),o(_,i(0xd8a921,.6)),o([a(.55,.9,1.3,-7.95,.5,-2.6),a(.5,.42,.06,-7.75,1.35,-2.6),a(.6,1.5,.6,-8,.78,.4)],i(2237738,.45,.4),!0);let v=new K(new hf(2.7,1.5),new rc({map:n3(540,300,e=>{e.fillStyle=`#0b1420`,e.fillRect(0,0,540,300),e.strokeStyle=`#1d3a55`;for(let t=0;t<540;t+=36)e.beginPath(),e.moveTo(t,0),e.lineTo(t,300),e.stroke();for(let t=0;t<300;t+=36)e.beginPath(),e.moveTo(0,t),e.lineTo(540,t),e.stroke();[[`#ffd84a`,90],[`#3ddc84`,170],[`#ff5a4d`,240]].forEach(([t,n],r)=>{e.strokeStyle=t,e.lineWidth=4,e.beginPath();for(let t=0;t<=540;t+=6)e.lineTo(t,n-34*Math.max(-.6,Math.sin(t*.021*(r+1)+r)+Math.sin(t*.05+r*2)*.5));e.stroke()})})}));v.rotation.y=Math.PI/2,v.position.set(-8.42,2.35,-2.6),n.add(v);let y=new K(new hf(40,40).rotateX(-Math.PI/2),new J({color:5001559,roughness:.34,metalness:.05,transparent:!0,opacity:t?.86:1,map:n3(1024,1024,e=>{e.fillStyle=`#b9bcbf`,e.fillRect(0,0,1024,1024);for(let t=0;t<9e3;t++){let t=r()<.5?120:235;e.fillStyle=`rgba(${t},${t},${t},${r()*.06})`;let n=2+r()*26;e.beginPath(),e.ellipse(r()*1024,r()*1024,n,n*.6,r()*3,0,7),e.fill()}e.strokeStyle=`rgba(40,42,45,.55)`,e.lineWidth=3,e.strokeRect(0,0,1024,1024)})}));y.material.map.repeat.set(9,9),y.receiveShadow=!0,y.renderOrder=2,n.add(y);let b=new K(new gf(3.32,3.4,96).rotateX(-Math.PI/2),new J({color:0xb3141c,roughness:.4}));b.position.y=.004,b.renderOrder=3;let x=new K(new gf(3.24,3.3,96).rotateX(-Math.PI/2),i(0x9aa0a6,.35,.8));x.position.y=.004,x.renderOrder=3,n.add(b,x,this.table,this.twin),this.twin.scale.y=-1,this.mirrored=this.twin.visible=t;let S=new r_(e),C=new dm(0xe8eef6,5591114,3.4);n.add(C),this.env=S.fromScene(n,.012,.1,60,{position:new H(0,.9,0)}).texture,n.environment=this.env,n.environmentIntensity=1.5,f.material.color.setRGB(3,3.1,3.3);let w=new Tm(0xfff2e2,330,22,.62,.7,2);w.position.set(3.4,6.4,4.6),w.target.position.set(0,.2,0),w.castShadow=!0,w.shadow.mapSize.setScalar(t?2048:1024),w.shadow.bias=-5e-4,w.shadow.normalBias=.02,w.shadow.camera.near=2;let T=new Tm(0xbfd6ff,150,20,.7,.8,2);T.position.set(-4.6,4.2,-4.8),T.target.position.set(0,.4,0),n.add(w,w.target,T,T.target),C.intensity=1.9;for(let[e,t]of[[-5.5,-4.6],[0,-4.6],[5.5,-4.6]]){let r=new eh(0xf3f6ff,34,9,1.8);r.position.set(e,3.7,t),n.add(r)}}show(e,t){this.car&&(this.table.remove(this.car.root),this.twin.clear()),this.car=e,e.update(t,0,!1),e.root.position.set(0,0,0),e.root.rotation.set(0,0,0),this.table.add(e.root),this.rise=1,e.root.traverse(e=>{let t=e.material;t?.isMeshStandardMaterial&&(t.envMap=null,t.needsUpdate=!0)});let n=e.root.clone(!0);n.traverse(e=>{e.castShadow=e.receiveShadow=!1,e.material?.transparent&&(e.visible=!1)}),this.twin.add(n)}drag(e){this.speed=e*.0075,this.turn+=this.speed,this.dragged=0}scale(e){this.zoom=bn.clamp(this.zoom*e,.72,1.3)}model(e){let t=this.boards.get(e.id);if(!t){let n=tb(e).filter((e,t)=>t%8==0),r=n.map(e=>e[0]),i=n.map(e=>e[1]),a=(Math.min(...r)+Math.max(...r))/2,o=(Math.min(...i)+Math.max(...i))/2,s=2.66/Math.max(...n.map(e=>Math.hypot(e[0]-a,e[1]-o))),c=3.08,l=t=>{let n=e.heights,r=0;for(;r<n.length-1&&n[r+1][0]<=t;)r++;let i=n[r],a=n[r+1]??[1,n[0][1]],o=(t-i[0])/(a[0]-i[0]);return i[1]+(a[1]-i[1])*o*o*(3-2*o)},u=Math.min(...e.heights.map(e=>e[1])),d=n.map((e,t)=>new H((e[0]-a)*s,.2+(l(t/n.length)-u)*.036,(e[1]-o)*s)),f=new yi,p=e3(17),m=(e,t)=>{let n=1/0,r=0;for(let i of d){let a=(i.x-e)**2+(i.z-t)**2;a<n&&(n=a,r=i.y)}return[Math.sqrt(n),r]},h=(e,t)=>{let[n,r]=m(e,t),i=bn.smoothstep(n,.07,.75),a=bn.smoothstep(Math.hypot(e,t),2.73,c);return(r-.012+i*(.07*Math.sin(e*2.3+1)*Math.cos(t*1.9)+.05*Math.sin(e*5.1)*Math.sin(t*4.3+2)))*(1-a)+.13*a},g=new gf(.001,c,128,60).rotateX(-Math.PI/2),_=g.attributes.position,v=new Float32Array(_.count*3),y=new W(2373914),b=new W(4871465),x=new W;for(let e=0;e<_.count;e++){let t=_.getX(e),n=_.getZ(e);_.setY(e,h(t,n)),x.copy(y).lerp(b,.5+.5*Math.sin(t*3.1+Math.sin(n*2.7)*1.4)).toArray(v,e*3)}g.setAttribute(`color`,new co(v,3)),g.computeVertexNormals();let S=(e,t=.8)=>new J({color:e,roughness:t}),C=(e,t)=>{let n=new K(e,t);return n.castShadow=n.receiveShadow=!0,f.add(n),n};C(g,new J({vertexColors:!0,roughness:.95})),C(new q(c,3.11,.13,128,1,!0).translate(0,.065,0),S(2303788,.4)),C(new vf(c,.018,8,160).rotateX(Math.PI/2).translate(0,.13,0),S(0xc1121f,.4));let w=(e,t)=>{let n=[],r=[],i=d.length;for(let a=0;a<i;a++){let o=d[(a+i-1)%i],s=d[(a+1)%i],c=Math.hypot(s.x-o.x,s.z-o.z)||1,l=-(s.z-o.z)/c*e,u=(s.x-o.x)/c*e,f=d[a];n.push(f.x+l,f.y+t,f.z+u,f.x-l,f.y+t,f.z-u);let p=a*2,m=(a+1)%i*2;r.push(p,p+1,m,p+1,m+1,m,p,m,p+1,p+1,m,m+1)}let a=new To;return a.setAttribute(`position`,new G(n,3)),a.setAttribute(`normal`,new G(n.map((e,t)=>+(t%3==1)),3)),a.setIndex(r),a};C(w(.072,.014),S(0xb9b6ad)),C(w(.054,.021),S(2369066));let T=new El(.035,.12,6).translate(0,.06,0),E=new ff(.045,0).translate(0,.045,0),D=[[],[]];for(let e=0;e<1500;e++){let e=Math.sqrt(p())*2.98,t=p()*6.283,n=Math.cos(t)*e,r=Math.sin(t)*e,i=m(n,r)[0],a=.7+p()*.7;i<.15||Math.sin(n*2.1+2)*Math.cos(r*2.4)+p()*.8<.35||D[p()<.3?0:1].push(new gr().makeScale(a,a,a).setPosition(n,h(n,r)-.01,r))}[T,E].forEach((e,t)=>{let n=new al(e,S(t?2310938:1454620,.95),D[t].length);D[t].forEach((e,t)=>n.setMatrixAt(t,e)),n.castShadow=!0,f.add(n)});let O=d[0],k=d[3],A=Math.atan2(k.x-O.x,k.z-O.z),j=new yi;j.position.copy(O),j.rotation.y=A;let M=(e,t,n,r,i,a,o)=>{let s=new K(new wl(e,t,n),o);s.position.set(r,i,a),s.castShadow=!0,j.add(s)},N=Math.min(.9,260*s);M(.11,.07,N,-.17,.045,0,S(0x9a9993,.5)),M(.1,.1,N*.8,.17,.05,0,S(2576495,.6)),M(.13,.012,N*.84,.17,.125,0,S(0xa9a8a2,.5)),M(.012,.42,.012,.1,.21,0,S(0xd8d4c8,.4));let P=new K(new hf(.3,.19).translate(.15,0,0),new J({side:2,roughness:.7,map:n3(96,64,e=>{for(let t=0;t<6;t++)for(let n=0;n<4;n++)e.fillStyle=(t+n)%2?`#14161a`:`#f4f1ea`,e.fillRect(t*16,n*16,16,16)})}));P.position.set(.1,.33,0),P.name=`flag`,j.add(P),f.add(j);let ee=new K(new _f(.052,20,14),new J({color:0xffd84a,emissive:0xffb800,emissiveIntensity:1.6}));f.add(ee),t={o:f,way:d,dot:ee},this.boards.set(e.id,t),this.table.add(f)}this.board!==t&&(this.rise=1),this.board=t;for(let e of this.boards.values())e.o.visible=e===t}look(e,t=null){e===`circuit`&&t&&this.model(t);let n=this.view;this.view=e,n!==e&&n===`circuit`!=(e===`circuit`)&&(this.rise=1),this.model_&&(this.model_.visible=e!==`circuit`),this.twin.visible=this.mirrored&&e!==`circuit`,this.board&&(this.board.o.visible=e===`circuit`)}view=`car`;mirrored=!1;get model_(){return this.car?.root??null}update(e,t){this.time+=e,this.dragged+=e,this.dragged>.05&&(this.turn+=this.speed*e*60,this.speed*=Math.exp(-e*3.2)),this.dragged>5&&(this.turn+=e*.16*Math.min(1,(this.dragged-5)/2)),this.rise=Math.max(0,this.rise-e*1.9);let n=this.rise**3,r=this.view===`rules`?.5:this.turn;if(this.table.rotation.y=r+n*1.6,this.twin.rotation.y=r+n*1.6,this.table.scale.setScalar(1-n*.12),this.board&&this.view===`circuit`){let e=this.board.way,t=this.time*.045%1*e.length,n=Math.floor(t);this.board.dot.position.copy(e[n]).lerp(e[(n+1)%e.length],t-n).y+=.05;let r=this.board.o.getObjectByName(`flag`);r&&(r.rotation.y=.6+Math.sin(this.time*2.4)*.35)}ob[this.view].forEach((t,n)=>{this.at[n]+=(t-this.at[n])*Math.min(1,e*5.5)});let[i,a,o,s,c]=this.at,l=this.zoom*Math.max(1,1.5/t.aspect)+n*.12;t.fov=36,t.position.set(i,a*(.3+.7*l),o*l),t.lookAt(0,s,0),t.translateX(-c*o*l),t.updateProjectionMatrix()}},cb=class{scene;gate=new yi;light;mark=new yi;names=[];time=0;at=-1;constructor(e,t){this.scene=e;let n=t+.5,r=new J({color:1382428,roughness:.5}),i=new rc({color:new W(1.6,1.15,.12)});this.light=new rc({color:0xffc928,transparent:!0,opacity:.13,depthWrite:!1,side:2});let a=(e,t)=>{let n=new K(e,t);n.castShadow=t===r,this.gate.add(n)};for(let e of[-1,1])a(new wl(.5,6.4,.5).translate(e*n,3.2,0),r),a(new wl(.16,5.4,.56).translate(e*(n-.2),2.7,0),i);let o=new J({roughness:.6,emissive:0xffffff,emissiveIntensity:.5,map:n3(1024,96,e=>{e.fillStyle=`#ffd02e`,e.fillRect(0,0,1024,96),e.fillStyle=`#14161a`,e.font=`700 74px Bahnschrift, Arial`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t of[170,512,854])e.fillText(`+ ČAS`,t,52)})});o.emissiveMap=o.map,a(new wl(n*2+.5,1.4,.4).translate(0,6.4,0),r);for(let e of[-1,1]){let t=new hf(n*2,1.2);e<0&&t.rotateY(Math.PI),a(t.translate(0,6.4,e*.22),o)}a(new hf(n*2,5.7).translate(0,2.85,0),this.light),this.gate.visible=!1;let s=new K(new mf(.42).scale(.8,1.25,.8),new J({color:0xffd02e,emissive:0xff9d00,emissiveIntensity:1.7,roughness:.3})),c=new K(new vf(2.7,.05,8,60).rotateX(Math.PI/2),new rc({color:new W(1.8,1.1,.1)}));s.position.y=2.5,c.position.y=.12,this.mark.add(s,c),this.mark.visible=!1,e.add(this.gate,this.mark)}meet(e){for(let{o:e}of this.names.splice(0))this.scene.remove(e),e.material.map?.dispose(),e.material.dispose();this.gate.visible=this.mark.visible=!1,this.at=-1,e.drivers.forEach((e,t)=>{if(!e.human||e.by===`me`)return;let n=new Cs(new ls({map:n3(512,112,t=>{t.clearRect(0,0,512,112),t.font=`700 58px Bahnschrift, Arial`;let n=Math.min(440,t.measureText(e.name).width)+56;t.fillStyle=`#0c1016d8`,t.fillRect(256-n/2,8,n,80),t.fillStyle=`#${e.color.toString(16).padStart(6,`0`)}`,t.fillRect(256-n/2,80,n,10),t.fillStyle=`#f4f1ea`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e.name,256,48,440)}),transparent:!0,depthWrite:!1,toneMapped:!1}));n.renderOrder=8,n.layers.set(1),this.scene.add(n),this.names.push({i:t,o:n})})}update(e,t,n,r,i,a){this.time+=r;let o=e.track,s=i&&e.mode===`timed`&&e.player.over===null;if(this.gate.visible=s,s){let t=e.nextGate(e.player);t!==this.at&&(this.at=t,this.gate.position.set(o.x[t],o.y[t],o.z[t]),this.gate.rotation.y=Math.atan2(o.tx[t],o.tz[t])),this.light.opacity=.1+.06*Math.sin(this.time*5)}let c=e.it?e.drivers.indexOf(e.it):-1,l=t[c];this.mark.visible=i&&e.mode===`tag`&&!!l&&!(c===0&&a),l&&this.mark.visible&&(this.mark.position.set(l.x,l.y+Math.sin(this.time*4)*.06,l.z),this.mark.rotation.y=this.time*2.6);for(let{i:r,o:a}of this.names){let o=e.drivers[r],s=t[r],c=Math.hypot(s.x-n.x,s.z-n.z);if(a.visible=i&&o.out===null&&o.human&&c>4&&c<160,!a.visible)continue;let l=.9+c*.045;a.position.set(s.x,s.y+2+c*.02+(e.it===o?1.4:0),s.z),a.scale.set(l*2.3,l*.5,1)}}},lb=new W;function ub(e){return g4(e.map(([e,t])=>{let n=e.index?e.toNonIndexed():e,r=n.attributes.position.count,i=new Float32Array(r*3);lb.set(t);for(let e=0;e<r;e++)lb.toArray(i,e*3);return n.setAttribute(`color`,new co(i,3)),n.deleteAttribute(`uv`),n}))}var db=(e,t,n,r,i,a)=>new wl(e,t,n).translate(r,i,a),fb=(e,t,n,r,i)=>n3(e,t,a=>{a.fillStyle=n,a.fillRect(0,0,e,t),a.fillStyle=r,a.font=`italic 900 ${t*.66}px Arial`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(i,e/2,t*.54,e*.92)}),pb=class{flying=[];ship=new yi;middle=new H;time=0;constructor(e,t,n,r){let i=e3(63),a=new J({vertexColors:!0,roughness:.55}),o=t.circuit.apron,s=e=>Math.round(e/t.ds),c=(n,r,i,a=0,o=0)=>{let s=t.wrap(r);n.position.set(t.x[s]-t.tz[s]*i,t.y[s]+a,t.z[s]+t.tx[s]*i),n.rotation.y=Math.atan2(t.tx[s],t.tz[s])+o,e.add(n)},l=(e,n,r)=>{for(let i=0;i<t.n;i+=3)if(Math.hypot(t.x[i]-e,t.z[i]-n)<r)return!1;return!0},u=(e,t)=>{let n=new K(e,t);return n.castShadow=n.receiveShadow=!0,n},d=e=>{for(let n=-50;n<=50;n+=5)if(Math.abs(t.bend[t.wrap(e+n)])>.002)return!1;return!0},f=[[`#c1121f`,`#ffffff`,`PLNÝ GRIP`],[`#0d3b66`,`#faf0ca`,`VOLTERA`],[`#ffcf33`,`#151515`,`HELIX OIL`],[`#1b6b52`,`#ffffff`,`FENWAY TEA`]],p=-99999,m=0;for(let e=s(o+90);e<t.n-s(o+90)&&m<4;e+=4){if(e-p<t.n/5||!d(e))continue;let n=t.wallL[e]+2.6,r=-(t.wallR[e]+2.6),i=n-r,o=(n+r)/2,s=7.2,h=[[db(i+3,.35,3,o,s,0),0xb9bbb8],[db(i+3,.5,.3,o,6.8500000000000005,-1.2),4015180],[db(i+3,.5,.3,o,6.8500000000000005,1.2),4015180]];if(!l(t.x[e]-t.tz[e]*-(n+3),t.z[e]+t.tx[e]*-(n+3),n)||!l(t.x[e]-t.tz[e]*-(r-3),t.z[e]+t.tx[e]*-(r-3),-r))continue;p=e;let g=f[m++%4],_=new yi;for(let e of[n,r]){let t=e===n?1:-1;h.push([db(.6,s,2.6,e,s/2,0),0xc9cac6]);for(let n=0;n<14;n++)h.push([db(1.6,.18,.6,e+t*1.4,6.9-n*.5,1.5+n*.55),9146518]);h.push([db(.08,.08,10.6,e+t*.6,4.300000000000001,5.2).rotateX(0),4015180])}for(let e=r-1;e<=n+1;e+=1.6)for(let t of[-1.4,1.4])h.push([db(.06,2.4,.06,e,8.55,t),5857899]);for(let e of[-1.4,1.4])h.push([db(i+3,.08,.08,o,9.7,e),5857899]);let v=new J({map:fb(1024,96,...g),roughness:.6});_.add(u(ub(h),a));for(let e of[-1.52,1.52]){let t=u(new hf(i-1,1.75),v);t.position.set(o,8.05,e),e<0&&(t.rotation.y=Math.PI),_.add(t)}c(_,e,0)}let h=new J({color:1118481,roughness:.4,emissive:0xffffff,emissiveMap:n3(960,540,e=>{let n=e.createLinearGradient(0,0,960,540);n.addColorStop(0,`#1c2c48`),n.addColorStop(1,`#0b0f18`),e.fillStyle=n,e.fillRect(0,0,960,540),e.fillStyle=`#c1121f`,e.fillRect(0,0,960,78),e.fillStyle=`#fff`,e.font=`italic 900 50px Arial`,e.textBaseline=`middle`,e.fillText(t.circuit.name.toUpperCase(),28,42);let r=Math.min(...t.x),i=Math.min(...t.z),a=Math.min(440/(Math.max(...t.x)-r),390/(Math.max(...t.z)-i));e.beginPath();for(let n=0;n<=t.n;n+=6)e.lineTo(490+(t.x[n%t.n]-r)*a,112+(t.z[n%t.n]-i)*a);e.lineWidth=11,e.lineJoin=`round`,e.strokeStyle=`#ffd84a`,e.stroke(),e.font=`700 38px Arial`,[`MIZUNO`,`HARTL`,`LINDQVIST`,`OKAFOR`,`FERRANTE`,`DVOŘÁK`,`SALAZAR`].forEach((t,n)=>{e.fillStyle=n%2?`#ffffff10`:`#ffffff20`,e.fillRect(20,96+n*60,410,54),e.fillStyle=`#ffd84a`,e.fillText(String(n+1),38,125+n*60),e.fillStyle=`#fff`,e.fillText(t,92,125+n*60)})}),emissiveIntensity:1.15});p=-99999;for(let e=s(o+130),r=0;e<t.n-s(o+60)&&r<4;e+=6){if(e-p<t.n/5||Math.abs(t.bend[e])<.008)continue;let i=-Math.sign(t.bend[e]),o=i*((i>0?t.wallR[e]:t.wallL[e])+13),s=t.x[e]-t.tz[e]*o,d=t.z[e]+t.tx[e]*o;if(!l(s,d,30))continue;p=e,r++;let f=new yi;f.add(u(ub([[db(12.6,7.3,.7,0,8.6,0),1382428],[db(.5,9,.5,-4.6,3.5,.5),4015180],[db(.5,9,.5,4.6,3.5,.5),4015180],[db(4,1.1,2.6,0,.5,.9),4015180]]),a));let m=new K(new hf(12,6.75),h);m.position.set(0,8.6,-.37),m.rotation.y=Math.PI,f.add(m),c(f,e,o,n(s,d)-t.y[e],-i*.3)}let g=[ub([[db(1.95,1.75,4.9,0,1.35,-.3),0xffffff],[db(1.9,.75,1.1,0,.8,2.6),0xffffff],[db(1.97,.5,3.4,0,1.68,-.4),2106924],[db(1.7,.6,.1,0,1.6,2.18),2106924],[db(2,.22,5.7,0,.5,.1),2764081],...[-1.6,2.1].flatMap(e=>[-.85,.85].map(t=>[new q(.34,.34,.26,12).rotateZ(Math.PI/2).translate(t,.34,e),1052947]))]),ub([[db(1.75,.62,4.1,0,.66,0),0xffffff],[new q(.95,1.32,.58,4,1).rotateY(Math.PI/4).scale(.9,1,1.35).translate(0,1.24,-.2),1712166],[db(1.2,.06,1.5,0,1.54,-.2),0xffffff],...[-1.3,1.3].flatMap(e=>[-.78,.78].map(t=>[new q(.32,.32,.24,12).rotateZ(Math.PI/2).translate(t,.32,e),1052947]))]),ub([[new El(1.9,1.7,4).rotateY(Math.PI/4).translate(0,.85,0),0xffffff],[new El(.6,1.1,3).translate(0,.52,1),2764081]])],_=[[],[],[]],v=[[0xf1f1ec,0xd9d2bf,0xb7c7d2,0xe3e3e0],[0xa3202a,2051206,0xc4c8cc,2764081,0xe9e9e4,5468250],[0xe8622a,2785216,0xf2c21a,4165464,0xd8d3c4]],y=new H(0,1,0);for(let e=s(o+100),a=0;e<t.n-s(o+60);e+=s(r?150:300),a++)for(let r of[-1,1]){if(!l(t.x[e]-t.tz[e]*r*58,t.z[e]+t.tx[e]*r*58,50)||i()<.25)continue;let a=Math.atan2(t.tx[e],t.tz[e]);for(let o=-3;o<=3;o++)for(let s=0;s<3;s++){if(i()<.22)continue;let c=o*5.4+(i()-.5),u=-14+s*7.2+(i()-.5)*1.2,d=t.x[e]+t.tx[e]*c-t.tz[e]*r*(58+u),f=t.z[e]+t.tz[e]*c+t.tx[e]*r*(58+u);if(!l(d,f,38))continue;let p=s===0?1:i()<.45?0:i()<.5?2:1;_[p].push({m:new gr().compose(new H(d,n(d,f)-.05,f),new xn().setFromAxisAngle(y,a+Math.PI/2+(i()-.5)*.25),new H(1,1,1)),c:v[p][Math.floor(i()*v[p].length)]})}}g.forEach((t,n)=>{if(!_[n].length)return;let r=new al(t,a,_[n].length);_[n].forEach(({m:e,c:t},n)=>{r.setMatrixAt(n,e),r.setColorAt(n,lb.set(t))}),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,e.add(r)});let b=e=>(Math.min(...e)+Math.max(...e))/2;this.middle.set(b(t.x),0,b(t.z));let x=(Math.max(...t.x)-Math.min(...t.x))/2,S=Array.from({length:22},(e,t)=>{let n=t/21,r=n<.25?1.3+n*26:Math.sin(Math.PI*(.27+(n-.25)*.973))*10.4;return new V(Math.max(.02,Math.min(r,10.4)),n*23)}),C=[[`#d8232a`,`#f4f1ea`],[`#f2b500`,`#1d3557`],[`#0f8f6a`,`#f4f1ea`],[`#e8622a`,`#2a2d5a`],[`#2a7fc0`,`#ffd84a`]],w=new pf(S,32),T=ub([[db(1.6,1.2,1.6,0,-4.6,0),8016432],...[-.7,.7].flatMap(e=>[-.7,.7].map(t=>[db(.05,4.4,.05,e,-2,t),2764081]))]);C.forEach(([t,n],r)=>{let i=new yi,o=r*1.31+.4,s=x+170+r%3*210,c=new J({roughness:.75,side:2,map:n3(512,256,e=>{for(let r=0;r<16;r++)e.fillStyle=r%2?t:n,e.fillRect(r*32,0,32,256);e.fillStyle=t,e.fillRect(0,96,512,46),e.fillStyle=n,e.fillRect(0,104,512,5),e.fillRect(0,129,512,5)})});c.emissive.set(0xffffff),c.emissiveMap=c.map,c.emissiveIntensity=.12,i.add(new K(w,c),new K(T,a));let l={o:i,x:this.middle.x+Math.cos(o)*s,y:74+r*37%70,z:this.middle.z+Math.sin(o)*s,way:r};i.scale.setScalar(1.25),this.flying.push(l),e.add(i)});let E=new _f(1,40,24).scale(7,7,27),D=new J({color:0xe9ebec,roughness:.35,metalness:.25});this.ship.add(new K(E,D),new K(ub([[db(2.4,2.2,7,0,-7.6,3),2764856],[db(.5,9,7,0,6,-23),0xc1121f],[db(.5,9,7,0,-6,-23),0xc1121f],[db(9,.5,7,6,0,-23),0xc1121f],[db(9,.5,7,-6,0,-23),0xc1121f]]),a));for(let e of[-1,1]){let t=new K(new _f(1.004,24,8,e>0?Math.PI*.62:Math.PI*1.62,Math.PI*.76,Math.PI*.36,Math.PI*.28).scale(7,7,27),new J({map:fb(1024,128,`#c1121f`,`#ffffff`,`PLNÝ GRIP`),roughness:.4}));this.ship.add(t)}e.add(this.ship),this.update(0)}update(e){this.time+=e;let t=this.time;for(let e of this.flying)e.o.position.set(e.x+Math.sin(t*.013+e.way)*40,e.y+Math.sin(t*.11+e.way*2)*5,e.z+Math.cos(t*.011+e.way)*40),e.o.rotation.y=t*.02+e.way;let n=t*.021+2.4;this.ship.position.set(this.middle.x+Math.cos(n)*300,135,this.middle.z+Math.sin(n)*300),this.ship.rotation.y=-n}},mb=0,hb=1,gb=2,_b=3,vb=4,yb=5,bb={value:0},xb={value:0},Sb=(e,t,n=0)=>{e.index&&(e=e.toNonIndexed());for(let t of[`uv`,`normal`])t===`uv`&&e.deleteAttribute(t);let r=e.attributes.position.count;return e.setAttribute(`role`,new co(new Float32Array(r).fill(t),1)),e.setAttribute(`arm`,new co(new Float32Array(r).fill(n),1)),e},Cb=(e,t,n,r,i)=>{let a=new H(...e),o=new H(...t);return new q(r,n,a.distanceTo(o),i,1).applyQuaternion(new xn().setFromUnitVectors(new H(0,1,0),o.clone().sub(a).normalize())).translate((a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2)};function wb(){let e=[Sb(new q(.2,.15,.54,6).scale(1,1,.62).translate(0,.3,0),mb),Sb(new _f(.105,6,5).scale(.9,1.15,1).translate(0,.73,.02),gb),Sb(new _f(.115,6,3,0,Math.PI*2,0,1.45).scale(.95,1.05,1.05).translate(0,.75,-.012),_b)];for(let t of[-1,1])e.push(Sb(Cb([t*.09,.06,0],[t*.11,.08,.42],.085,.065,4),hb),Sb(Cb([t*.21,.52,0],[t*.2,.2,.1],.055,.045,4),mb,t),Sb(Cb([t*.2,.2,.1],[t*.12,.12,.34],.04,.032,4),gb,t));return g4(e)}function Tb(e,t=!1){let n=t?14:7,r=[Sb(new pf([[.001,.86],[.15,.87],[.155,.98],[.15,1.1],[.185,1.32],[.18,1.42],[.1,1.5],[.06,1.53]].map(([e,t])=>new V(e,t)),n).scale(1.05,1,.68),mb),Sb(Cb([0,1.48,0],[0,1.6,.01],.055,.052,n),gb),Sb(new _f(.105,n,n-1).scale(.88,1.16,1).translate(0,1.67,.012),gb)];e===`helmet`?r.push(Sb(new _f(.145,n,n-1).scale(.92,1,1.06).translate(0,1.68,0),mb),Sb(new _f(.149,n,3,Math.PI*.12,Math.PI*.76,1.15,.6).scale(.92,1,1.06).translate(0,1.68,0),vb)):(r.push(Sb(new _f(.117,n,4,0,Math.PI*2,0,1.5).scale(.92,1.08,1.05).translate(0,1.69,-.008),e===`cap`?mb:_b)),e===`cap`&&r.push(Sb(new q(.085,.085,.012,n).scale(1,1,1.1).translate(0,1.695,.115),mb))),t&&r.push(Sb(new q(.163,.163,.05,n,1,!0).scale(1.05,1,.68).translate(0,.97,0),yb),Sb(new wl(.13,.05,.01).translate(.075,1.32,.128),yb));for(let t of[-1,1])r.push(Sb(Cb([t*.085,.9,0],[t*.1,.48,.02],.085,.062,n),e===`hair`?hb:mb),Sb(Cb([t*.1,.48,.02],[t*.11,.09,-.01],.062,.048,n),e===`hair`?hb:mb),Sb(new wl(.09,.09,.25).translate(t*.115,.045,.045),vb),Sb(new _f(.066,n,5).translate(t*.195,1.4,0),mb,t),Sb(Cb([t*.2,1.41,0],[t*.255,1.12,0],.057,.046,n),mb,t),Sb(Cb([t*.255,1.12,0],[t*.25,.86,.08],.045,.036,n),e===`hair`?gb:mb,t),Sb(new _f(.046,n,5).scale(.8,1.35,1).translate(t*.25,.8,.1),e===`hair`?gb:vb,t));return g4(r)}function Eb(e,t){let n=new J({roughness:.9,envMapIntensity:.7});return n.customProgramCacheKey=()=>`people${e}${t}`,n.onBeforeCompile=n=>{n.uniforms.clock=bb,n.uniforms.cheer=xb,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
      attribute float role, arm; uniform float clock, cheer; varying vec3 vTone; float luck(float n){ return fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233)) + n*7.31)*43758.5453); }
      float lift(){ float busy = ${t.toFixed(2)}; return arm == 0. || busy <= 0. ? 0. : luck(1.) < busy*(1.+cheer*1.6) ? 1. : 0.; }
      vec3 swing(vec3 p){ float a = 2.5 + .32*sin(clock*(3.5+4.*luck(2.)) + arm*1.1 + luck(3.)*6.), c = cos(a), s = sin(a); return vec3(p.x + arm*.06, p.y*c + p.z*s, -p.y*s + p.z*c); }`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
float up = lift(); if (up > 0.) { objectNormal = swing(objectNormal) - vec3(arm*.06, 0., 0.); }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        if (up > 0.) transformed = swing(position - vec3(0., ${e.toFixed(2)}, 0.)) + vec3(0., ${e.toFixed(2)}, 0.);
        { float busy = ${t.toFixed(2)}; if (busy > 0. && luck(1.) < busy*(1.+cheer*1.6)) transformed.y += abs(sin(clock*(3.+luck(4.)*2.) + luck(5.)*6.))*.07*(1.+cheer); transformed.x += sin(clock*.7 + luck(6.)*6.)*.02*position.y; }
        float t = luck(7.); float knit = sin(position.x*31.+position.y*17.)*sin(position.y*23.-position.z*29.); vTone = role < .5 ? instanceColor.rgb*(.82+.3*knit)*(arm == 0. && position.y < .92 && position.y > .02 ? .62 : 1.)*(.85+.3*luck(11.)) : role < 1.5 ? (t < .5 ? vec3(.03,.045,.08) : t < .8 ? vec3(.025) : vec3(.27,.22,.15)) : role < 2.5 ? mix(vec3(.62,.37,.25), vec3(.2,.1,.06), t*t) : role < 3.5 ? (luck(8.) < .3 ? instanceColor.rgb*.8+.03 : mix(vec3(.018,.012,.01), vec3(.3,.19,.08), luck(9.)*luck(9.))) : role < 4.5 ? vec3(.012) : vec3(.75);`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTone;`).replace(`#include <color_fragment>`,`diffuseColor.rgb = vTone;`)},n}var e8=new Map,t8=new Map;function n8(e,t,n){let r=`${e===`seated`}${n}`,i=e8.get(r),a=t8.get(e);i||e8.set(r,i=Eb(e===`seated`?.52:1.41,n)),a||t8.set(e,a=e===`seated`?wb():Tb(e===`fan`?`hair`:e===`crew`?`helmet`:`cap`,e===`driver`));let o=new al(a,i,t.length),s=new gr,c=new xn,l=new H(0,1,0),u=new W;return t.forEach((e,t)=>{o.setMatrixAt(t,s.compose(e.at,c.setFromAxisAngle(l,e.turn),new H(1,1,1).multiplyScalar(e.size??1))),o.setColorAt(t,u.set(e.color))}),o.receiveShadow=!0,o.castShadow=e!==`seated`,o.computeBoundingSphere(),o}function r8(e,t=1){let n=new J({roughness:.8,side:2});return n.customProgramCacheKey=()=>`flag${e}${t}`,n.onBeforeCompile=n=>{n.uniforms.clock=bb,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform float clock; varying vec2 vPart;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      { vPart = uv; float seed = 0.;
      #ifdef USE_INSTANCING
        seed = dot(instanceMatrix[3].xz, vec2(.37, .71));
      #endif
        float w = position.x*7. - clock*${(9*t).toFixed(1)} + seed; transformed.z += (sin(w)*.13 + sin(w*1.9+position.y*3.)*.05)*min(1., uv.x*1.6)*${(1+t*.4).toFixed(2)}; transformed.y -= uv.x*uv.x*.12; transformed.x *= .94; }`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vPart;`).replace(`#include <color_fragment>`,`#include <color_fragment>
${e===`chequered`?`diffuseColor.rgb = vec3(mod(floor(vPart.x*7.)+floor(vPart.y*5.), 2.) < .5 ? .015 : .85);`:e===`halves`?`diffuseColor.rgb = vPart.y > .5 ? diffuseColor.rgb : vPart.y > .44 ? vec3(.8) : diffuseColor.rgb*.25;`:``}`)},n}var i8=(e,t)=>new hf(e,t,10,4).translate(e/2,0,0),a8=e=>(e.wrapS=e.wrapT=s,e),o8=(e,t)=>a8(n3(512,512,n=>{let r=e3(e),i=[];n.lineCap=`round`;for(let e=0;e<15;e++){let t=e*2.4+r(),a=95+r()*120,o=256+Math.cos(t)*a,s=256+Math.sin(t)*a;n.strokeStyle=`#3d3222`,n.lineWidth=4,n.beginPath(),n.moveTo(256,256),n.quadraticCurveTo(256+Math.cos(t+.4)*a*.5,256+Math.sin(t+.4)*a*.5,o,s),n.stroke();for(let e=.25;e<=1;e+=.15)i.push([256+(o-256)*e,256+(s-256)*e,t])}for(let e=0;e<760;e++){let a=i[Math.floor(r()*i.length)],o=.42+e/760*.62+(r()-.5)*.28,s=a[0]+(r()-.5)*62,c=a[1]+(r()-.5)*62,l=13+r()*9,u=l*(.42+r()*.16),d=r()*14;Math.hypot(s-256,c-256)>240||(n.save(),n.translate(s,c),n.rotate(a[2]+(r()-.5)*2.6),n.fillStyle=`rgb(${(t[0]+d)*o|0},${t[1]*o|0},${t[2]*o|0})`,n.beginPath(),n.moveTo(-l,0),n.quadraticCurveTo(-l*.2,-u,l,0),n.quadraticCurveTo(-l*.2,u,-l,0),n.fill(),n.fillStyle=`rgba(255,255,210,${.05+r()*.09})`,n.beginPath(),n.moveTo(-l,0),n.quadraticCurveTo(-l*.2,-u,l,0),n.fill(),n.restore())}})),s8=e=>a8(n3(512,256,t=>{let n=e3(e);t.lineCap=`round`;let r=(e,r,i,a,o,s)=>{let c=Math.atan2(a-r,i-e);t.strokeStyle=`#3a2c1e`,t.lineWidth=3,t.beginPath(),t.moveTo(e,r),t.lineTo(i,a),t.stroke();for(let l=0;l<o;l++){let o=n(),l=n()<.5?-1:1,u=.5+n()*.75,d=c+l*(.5+n()*.5),f=e+(i-e)*o,p=r+(a-r)*o,m=s*(1-o*.35);t.strokeStyle=`rgb(${40*u|0},${66*u|0},${38*u|0})`,t.lineWidth=2.3,t.beginPath(),t.moveTo(f,p),t.lineTo(f+Math.cos(d)*m,p+Math.sin(d)*m),t.stroke()}};r(0,128,500,128,420,24);for(let e=0;e<15;e++){let t=25+e*30,n=116*(1-(e/15)**1.6)+14;for(let e of[-1,1])r(t,128,Math.min(500,t+n*.75),128+e*n*.85,130,20)}}));function c8(e,t,n,r){let i=e3(e),a=(1+n)/2,o=(1-n)/2,s=new vi,c=[],l=[],u=new H,d=new H(0,1,0),f=new H(0,a-o*.3,0),p=(e,t,n,r,i)=>{let a=t.clone().sub(e),o=a.length();l.push(new q(r,n,o,i,1,!0).applyQuaternion(new xn().setFromUnitVectors(d,a.normalize())).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2))},m=new H((i()-.5)*.05,n+.12,(i()-.5)*.05),h=new H(0,-.03,0);p(h,new H(0,.05,0),.034,.02,9),p(new H(0,.05,0),m,.02,.014,9);let g=Array.from({length:8},()=>new H(i()-.5,(i()-.35)*.9,i()-.5).normalize()),_=[m];for(let e=0;e<9;e++){let n=e*2.4+i()*.5,r=(e+.5)/9,s=h.clone().lerp(m,.72+i()*.28),c=new H(Math.cos(n)*t*(.62-r*.35),a-o*.45+r*o*1.05,Math.sin(n)*t*(.62-r*.35)),l=s.clone().lerp(c,.5).add(new H(0,-.03,0));p(s,l,.009,.0065,6),p(l,c,.0065,.004,5),_.push(l,c)}for(let e=0;e<118;e++){let n=1-2*(e+.5)/118,r=e*2.39996,l=Math.sqrt(1-n*n),d=new H(Math.cos(r)*l,n,Math.sin(r)*l),m=0;for(let e of g)m=Math.max(m,e.dot(d));let h=(.62+.38*bn.smoothstep(m,.55,.98))*(e%4?.86+i()*.14:.5+i()*.2),v=new H(d.x*t,d.y*o*(d.y<0?.82:1),d.z*t).multiplyScalar(h).add(new H(0,a,0)),y=_[0];for(let e of _)e.distanceTo(v)<y.distanceTo(v)&&(y=e);e%2&&p(y,v,.0032,.0014,3);for(let e=0;e<3;e++){let e=.17+i()*.07,n=new hf(e,e);s.position.copy(v).add(u.set(i()-.5,i()-.5,i()-.5).multiplyScalar(.05)),s.rotation.set(i()*6.28,i()*6.28,i()*6.28),s.updateMatrix(),n.applyMatrix4(s.matrix);let r=n.attributes.normal,l=n.attributes.position,d=new Float32Array(12);for(let e=0;e<4;e++){u.fromBufferAttribute(l,e);let n=u.clone().sub(f),i=Math.hypot(n.x/t,(u.y-a)/o,n.z/t),s=u.clone().sub(v).multiplyScalar(5).add(n.normalize()).normalize();r.setXYZ(e,s.x,s.y,s.z);let c=(.3+.7*bn.smoothstep(i,.35,.95))*(.68+.32*bn.smoothstep(s.y,-.7,.5));d.fill(c,e*3,e*3+3)}n.setAttribute(`color`,new co(d,3)),c.push(n)}}return{crown:g4(c),wood:g4(l),map:o8(e,r),half:.5,pine:!1}}function l8(e){let t=e3(e),n=[],r=new H;for(let e=0;e<17;e++){let i=.1+e/17*.88,a=.2*Math.max(0,1-i)**.82*(.85+t()*.25)+.018,o=e>13?5:8;for(let s=0;s<o;s++)for(let c of[0,1.1]){let l=(s+e%2/2)/o*6.283+(t()-.5)*.3,u=new hf(a,a*.55,2,1).translate(a/2,0,0).rotateX(-Math.PI/2+c),d=u.attributes.position;for(let e=0;e<d.count;e++)d.setY(e,d.getY(e)-Math.max(0,d.getX(e)/a)**1.5*a*.42);u.rotateY(l).translate(0,i+(t()-.5)*.02,0);let f=u.attributes.normal,p=new Float32Array(d.count*3);for(let e=0;e<d.count;e++){r.fromBufferAttribute(d,e);let t=Math.hypot(r.x,r.z)/a,n=new H(r.x,.35*a,r.z).normalize();f.setXYZ(e,n.x,n.y,n.z),p.fill(.32+.75*Math.min(1,t),e*3,e*3+3)}u.setAttribute(`color`,new co(p,3)),n.push(u)}}return{crown:g4(n),wood:new q(.003,.016,.98,7).translate(0,.47,0),map:s8(e),half:.23,pine:!0}}var u8=()=>[l8(5),c8(11,.42,.2,[72,104,42]),c8(23,.33,.15,[62,97,42]),c8(37,.46,.26,[80,104,44]),c8(52,.38,.18,[68,101,38])];function d8(e,t){let n=1024,r=new pr(t.pine?n/2:n,n,{type:S,samples:4,generateMipmaps:!0,minFilter:m,anisotropy:8}),i=new ta,a=new th(-t.half,t.half,1.02,0,.1,10);a.position.z=5;let o=new K(t.crown,new rc({map:t.map,vertexColors:!0,alphaTest:.4,side:2})),s=new K(t.wood,new rc({color:3944742}));i.add(o,s);let c=e.getClearColor(new W),l=e.getClearAlpha(),u=e.getRenderTarget();return e.setClearColor(3359516,0),e.setRenderTarget(r),e.clear(),e.render(i,a),e.setRenderTarget(u),e.setClearColor(c,l),r.texture.userData.target=r,r.texture}var f8=new H(-.555,.742,.376).normalize(),p8=new W(.66,.705,.775);function m8(e){return new K(new _f(4e3,48,24),new tp({side:1,depthWrite:!1,fog:!1,uniforms:{map:{value:e},haze:{value:p8},turn:{value:.5947-Math.atan2(f8.z,f8.x)/(2*Math.PI)}},vertexShader:`varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec3 d; uniform sampler2D map; uniform vec3 haze; uniform float turn;
      void main(){ vec3 v = normalize(d); vec3 c = min(texture2D(map, vec2(atan(v.z, v.x)/6.28318531 + turn, asin(clamp(max(v.y,.004), -1., 1.))/3.14159265 + .5)).rgb*1.45, vec3(11.));
        gl_FragColor = vec4(mix(haze, c, smoothstep(-.005, .09, v.y)), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}))}var h8=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,tg.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`))},g8=e=>t=>{t.uniforms.old={value:e},t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D old;`).replace(`#include <map_fragment>`,`{ vec3 near = texture2D(map, vMapUv*2.).rgb, far = texture2D(map, vMapUv.yx*.43+.3).rgb; float b = texture2D(old, vMapUv*.171+.3).g, c = texture2D(old, vMapUv*.0231).g;
    const vec3 L = vec3(.3,.59,.11); float a = dot(near, L)/.24, e = dot(far, L)/.24, green = smoothstep(1.02, 1.25, vColor.g/max(vColor.r, .01)); vec3 hue = mix(vec3(1.), near/(dot(near, L)+.02)*vec3(.62,.86,1.1), .45*green);
    diffuseColor.rgb *= (.12 + a*.6) * (.55 + e*.45) * hue * (.55 + b) * (.5 + c*1.1); }`)};function _8(e,t){e.asphaltNormal.repeat.setScalar(4/3),e.asphaltRough.repeat.setScalar(4/3);let n=new J({map:e.asphalt,normalMap:e.asphaltNormal,normalScale:new V(.9,.9),roughnessMap:e.asphaltRough,vertexColors:!0,roughness:.86,envMapIntensity:1});return n.onBeforeCompile=e=>{e.uniforms.old={value:t},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D old;`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
    { vec3 stone = texture2D(map, vMapUv*1.3333).rgb/.102; float a = 1., b = texture2D(old, vMapUv*.137).g, streak = texture2D(old, vec2(vMapUv.x*.33, vMapUv.y*.0046)).g, big = texture2D(old, vMapUv*vec2(.031,.009)).g;
      float d = vMapUv.x*4., s = vMapUv.y*4., soft = fwidth(d) + .012, wave = (b-.4)*.05;
      float seam = 1. - smoothstep(.0, soft+.012, abs(abs(d+wave)-2.5)) * smoothstep(.0, soft+.012, abs(d+wave-7.));
      vec2 cell = vec2(floor((d+7.5)/5.), floor(s/23.)); float lot = fract(sin(dot(cell, vec2(12.9898,78.233)))*43758.5453);
      float tone = (.72*a) * (.7 + b*.46) * (.66 + streak*.52) * (.78 + big*.34) * (lot > .9 ? .86 : lot < .06 ? 1.1 : 1.);
      // Black marks left by braking and sliding cars, thin and long
      float q = texture2D(old, vec2(d*.21+3.1, s*.0031)).g, r = texture2D(old, vec2(d*.53+.7, s*.0052)).g, marks = smoothstep(.62, .74, q)*.4 + smoothstep(.66, .78, r)*.3;
      diffuseColor.rgb *= (.08 + .92*stone) * tone * .84 * (1. - marks*smoothstep(6.8, 4., abs(d))) * (1. - seam*.38*clamp(.03/soft+.25, 0., 1.)); }`)},n}var v8=[[.2,.29,.09],[.42,.38,.16],[.16,.25,.08],[.33,.27,.17],[.25,.33,.1],[.5,.46,.2]].map(([e,t,n])=>new W(e,t,n));function y8(e,t,n,r=1){let i=[],a=[],o=[],s=[],c=-1,l=Math.floor(e.n/r);for(let u=0;u<=l;u++){let d=u===l?e.n:u*r,f=e.wrap(d),p=t(f);if(!p){c=-1;continue}let m=i.length/3;for(let t of p)i.push(e.x[f]-e.tz[f]*t.d,e.y[f]+(t.h??0),e.z[f]+e.tx[f]*t.d),a.push(t.u??t.d/n,d*e.ds/n),o.push(t.c?.r??1,t.c?.g??1,t.c?.b??1);if(c>=0)for(let e=0;e<p.length-1;e++)s.push(c+e,c+e+1,m+e,c+e+1,m+e+1,m+e);c=m}let u=new To;return u.setAttribute(`position`,new G(i,3)),u.setAttribute(`uv`,new G(a,2)),u.setAttribute(`color`,new G(o,3)),u.setIndex(s),u.computeVertexNormals(),u}function b8(e,t){let n=e=>{t.includes(e)||(e.userData.target?.dispose(),e.dispose())};e.environment&&n(e.environment),e.traverse(e=>{let t=e;t.geometry?.dispose();for(let e of t.material?[t.material].flat():[]){for(let t of Object.values(e))t instanceof ur&&n(t);e.dispose()}(e instanceof al||e instanceof rh)&&e.dispose()}),e.clear()}var x8=class{scene=new ta;sky;sun=new rh(0xfff0da,6.2);festival;guide=new K;lamps=[];heightAt;constructor(e,t,n,r){let i=this.scene;this.sky=m8(r.sky),i.fog=new ea(p8,42e-5),i.add(this.sky);let a=new r_(t),o=new ta;o.add(m8(r.sky));let s=new K(new Tl(3e3,24).rotateX(-Math.PI/2),new rc({color:5591884}));s.position.y=-60,o.add(s);let c=new K(new q(900,900,90,48,1,!0),new rc({color:1909783,side:1}));c.position.y=-5,o.add(c);let l=a.fromScene(o,.02,1,5e3);i.environment=l.texture,i.environment.userData.target=l,a.dispose(),i.environmentIntensity=.62,this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(n?4096:2048),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06;let u=this.sun.shadow.camera;u.left=u.bottom=-75,u.right=u.top=75,u.near=10,u.far=520,i.add(this.sun,this.sun.target);let d=e.half,f=this.noise(),p=(t,n)=>{let r=n?e.wallR[t]:e.wallL[t];return{wall:r,end:e.bend[t]*(n?1:-1)>0?Math.max(r+1,Math.min(34,.8/Math.max(Math.abs(e.bend[t]),1e-4))):34}},m=r3(1024,168,62,9e4,.95,1);i.add(this.mesh(y8(e,t=>Array.from({length:21},(n,r)=>{let i=-d+2*d*r/20,a=Math.exp(-(((i-e.line[t])/1.7)**2)),o=f(t*.045,i*.15),s=Math.max(0,Math.min(1,(e.speed[t]-e.speed[e.wrap(t+8)])/6)),c=.235+o*.04-a*(.06+s*.05);return{d:i,h:.02,c:new W(c*.9,c*.875,c*.855)}}),4),_8(r,m)));let h=new J({color:0xe9e9e4,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(let t of[-1,1])i.add(this.mesh(y8(e,()=>[{d:t*(d-.12)-.1,h:.035},{d:t*(d-.12)+.1,h:.035}],5),h));let g=n3(256,32,e=>{for(let t=0;t<32;t++)for(let n=0;n<4;n++)e.fillStyle=(t+n)%2?`#f2f2ee`:`#15161a`,e.fillRect(t*8,n*8,8,8)}),_=new K(new hf(d*2,1.6).rotateX(-Math.PI/2),new J({map:g,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3}));this.put(_,e,0,0,.04),_.receiveShadow=!0,i.add(_);for(let t=0;t<8;t++){let n=new K(g4([new hf(2.6,.18).translate(0,.8,0),new hf(.14,1.6).translate(-1.3,0,0),new hf(.14,1.6).translate(1.3,0,0)]).rotateX(-Math.PI/2),h);this.put(n,e,-Math.round((6+t*9)/e.ds),t%2?2.6:-2.6,.036),i.add(n)}let v=e3(8),y=new J({map:n3(512,1024,e=>{e.fillStyle=`#d2cfc6`,e.fillRect(0,0,512,1024),e.fillStyle=`#9c241d`,e.fillRect(0,0,512,512);for(let t=0;t<26e3;t++){let t=v()<.5?20:235;e.fillStyle=`rgba(${t},${t},${t-8},${v()*.09})`;let n=1+v()*3;e.fillRect(v()*512,v()*1024,n,n)}for(let t=0;t<260;t++)e.fillStyle=`rgba(128,122,112,${.25+v()*.45})`,e.beginPath(),e.ellipse(v()**1.5*512,v()*1024,1+v()*5,1+v()*9,v()*3,0,7),e.fill();t3(e,7,`rgb(22,21,20)`,()=>{for(let t=0;t<34;t++){e.fillStyle=`rgba(22,21,20,${.05+v()*.13})`;let n=v()**1.4*480,r=8+v()*34;for(let i of[-1024,0,1024])e.fillRect(n,i+t*211%1024,r,420+t%5*120)}});for(let t=0;t<1024;t+=128){let n=e.createLinearGradient(0,t,0,t+128);n.addColorStop(0,`rgba(0,0,0,.2)`),n.addColorStop(.12,`rgba(0,0,0,0)`),n.addColorStop(.85,`rgba(255,255,255,.05)`),n.addColorStop(1,`rgba(0,0,0,.12)`),e.fillStyle=n,e.fillRect(0,t,512,128)}}),roughness:.7});for(let t of[-1,1]){let n={d:t*(d-.02),h:.03,u:0},r={d:t*(d+.75),h:.09,u:.6},a={d:t*(d+1.35),h:.02,u:1};i.add(this.mesh(y8(e,i=>Math.abs(e.bend[i])>.0035?t>0?[n,r,a]:[a,r,n]:null,3),y))}let b=new W(.13,.19,.06),x=new W(.25,.25,.115),S=new W(.62,.52,.37),C=new W(.3,.295,.285),w=new W(.05,.17,.46),T=[-1,1].map(t=>rb(Float64Array.from(e.k,(n,r)=>+!!e.outside(r,t)),1.5)),E=new J({map:r.grass,normalMap:r.grassNormal,normalScale:new V(.8,.8),vertexColors:!0,roughness:.97,envMapIntensity:.5});E.onBeforeCompile=g8(r3(1024,172,84,7e4,1.25,3)),r.grassNormal.repeat.setScalar(2);let D=(t,n)=>{let r=f(t*.05+9,n*.06);return b.clone().lerp(x,r).multiplyScalar(Math.floor(t*e.ds/12)%2&&Math.abs(n)<16?1.07:.96)};for(let t of[-1,1])i.add(this.mesh(y8(e,n=>{let{wall:r,end:i}=p(n,t>0),a=T[+(t>0)][n],o=t>0&&Math.min(n,e.n-n)*e.ds<e.circuit.apron+10,s=Math.max(i,r+.6),c=D(n,8),l=c.clone().lerp(S,a),u=c.clone().lerp(C,a),f=c.clone().lerp(w,a),m=o?C:D(n,25),h=[{d:d-.05,h:0,c:o?C:u},{d:Math.min(d+1.7,r-1),h:0,c:o?C:u},{d:Math.min(d+1.72,r-.9),h:0,c:o?C:f},{d:Math.min(d+3.2,r-.8),h:0,c:o?C:f},{d:Math.min(d+3.22,r-.7),h:0,c:o?C:u},{d:Math.min(d+10,r-.6),h:0,c:o?C:u},{d:Math.min(d+10+.04,r-.5),h:0,c:o?C:l},{d:r-.3,h:0,c:o?C:l},{d:r+.3,h:0,c:m},{d:s,h:0,c:m},{d:s+3,h:i<30?-.3:-1.4,c:m}].map(e=>({...e,d:e.d*t}));return t>0?h:h.reverse()},4),E));let O=new J({map:a3(e.circuit.name),roughness:.5,side:2}),k=new J({color:0xaab0b5,roughness:.38,metalness:.75,side:2}),A=n3(64,64,e=>{e.clearRect(0,0,64,64),e.strokeStyle=`rgba(190,196,202,.95)`,e.lineWidth=2.5,e.strokeRect(0,0,64,64),e.beginPath(),e.moveTo(32,0),e.lineTo(32,64),e.moveTo(0,32),e.lineTo(64,32),e.stroke()});A.repeat.set(1,1);let j=new J({map:A,transparent:!0,side:2,roughness:.6,depthWrite:!1});for(let t of[-1,1]){let n=n=>(t>0?e.wallR[n]:e.wallL[n])*t,r=y8(e,e=>[{d:n(e),h:0,u:0},{d:n(e),h:1.05,u:1}],64),a=r.attributes.uv;for(let e=0;e<a.count;e++){let n=a.getX(e),r=a.getY(e);a.setXY(e,t>0?-r:r,n)}i.add(this.mesh(r,O,!0),this.mesh(y8(e,e=>[{d:n(e)-.02*t,h:1.05},{d:n(e)+.3*t,h:1.12},{d:n(e)+.34*t,h:0}],5),k,!0));let o=y8(e,r=>Math.abs(e.bend[r])>.007||Math.min(r,e.n-r)*e.ds<e.circuit.apron+70?[{d:n(r)+.25*t,h:1,u:0},{d:n(r)+.25*t,h:3.8,u:5.6}]:null,.5);i.add(this.mesh(o,j))}let M=[];for(let t=0;t<e.n;t+=5)M.push(t);let N=e=>(Math.min(...e)+Math.max(...e))/2,P=N(e.x),ee=N(e.z),te=M.reduce((t,n)=>Math.max(t,Math.hypot(e.x[n]-P,(e.z[n]-ee)*1.25)),0),ne=(t,n)=>{let r=0,i=0,a=1/0;for(let o of M){let s=(e.x[o]-t)**2+(e.z[o]-n)**2;s<a&&(a=s);let c=1/(s*s+1);r+=c*e.y[o],i+=c}let o=Math.sqrt(a),s=Math.hypot(t-P,(n-ee)*1.25),c=bn.smoothstep(s,te+60,te+1160),l=f(t*.0042+40,n*.0042+40)*12-6+c*(6+95*f(t*.0019+7,n*.0019+3))+f(t*.02,n*.02)*2,u=r/i;return[o<40?u-.45:u-.45+(l+6)*bn.smoothstep(o,40,210)-(o<60?.3:0),o]};this.heightAt=(e,t)=>ne(e,t)[0];let F=5200,re=n?330:230,ie=new hf(F,F,re,re).rotateX(-Math.PI/2),ae=ie.attributes.position,oe=new Float32Array(ae.count*3),se=new W,ce=new W(.075,.13,.05);for(let e=0;e<ae.count;e++){let t=ae.getX(e)/(F/2),n=ae.getZ(e)/(F/2),r=P+(t*.42+t**3*.58)*F/2*1.35,i=ee+(n*.36+n**3*.64)*F/2*1.35,[a,o]=ne(r,i);ae.setXYZ(e,r,a,i),se.copy(b).lerp(x,f(r*.012,i*.012));let s=this.field(r,i);se.lerp(v8[s.kind],bn.smoothstep(o,170,210)).lerp(ce,s.edge*bn.smoothstep(o,170,210)*.7),se.toArray(oe,e*3)}ie.setAttribute(`color`,new co(oe,3));let le=ie.attributes.uv;for(let e=0;e<le.count;e++)le.setXY(e,ae.getX(e)/7,ae.getZ(e)/7);ie.computeVertexNormals(),i.add(this.mesh(ie,E)),this.trees(e,n,t,P,ee),n&&this.verge(e),this.buildings(e,n),this.festival=new pb(i,e,this.heightAt,n),this.trace(e)}trace(e){let t=this.guide.visible;this.scene.remove(this.guide),this.guide.geometry.dispose(),this.guide=this.mesh(y8(e,t=>{let n=e.speed[e.wrap(t+6)]-e.speed[e.wrap(t-2)],r=n<-1.2?new W(1,.08,.05):n<.05?new W(1,.6,.05):new W(.55,.8,1);return[{d:e.line[t]-.17,h:.045,c:r,u:0},{d:e.line[t]+.17,h:.045,c:r,u:1}]},3),new rc({vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,map:n3(64,128,e=>{e.clearRect(0,0,64,128),t3(e,3,`#fff`,()=>{e.fillStyle=`#fff`,e.beginPath(),e.roundRect(10,26,44,76,20),e.fill()})})})),this.guide.visible=t,this.scene.add(this.guide)}mesh(e,t,n=!1){let r=new K(e,t);return r.receiveShadow=!0,r.castShadow=n,r}put(e,t,n,r,i=0,a=0){let o=t.wrap(n);e.position.set(t.x[o]-t.tz[o]*r,t.y[o]+i,t.z[o]+t.tx[o]*r),e.rotation.y=Math.atan2(t.tx[o],t.tz[o])+a}field(e,t){let n=(e*.92+t*.38+Math.sin(t*.006)*40)/190,r=(t*.92-e*.38+Math.sin(e*.005)*50)/150,i=Math.floor(n),a=Math.floor(r),o=Math.min(n-i,i+1-n,r-a,a+1-r);return{kind:Math.abs((i*73+a*151+i*a*7)%v8.length),edge:1-bn.smoothstep(o,.015,.07)}}noise(){let e=e3(77),t=Float32Array.from({length:65536},e),n=(e,n)=>t[(e&255)<<8|n&255],r=(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=n(r,i),c=n(r,i+1);return s+(n(r+1,i)-s)*a+(c+(n(r+1,i+1)-c)*a-s-(n(r+1,i)-s)*a)*o};return(e,t)=>r(e,t)*.62+r(e*2.3+5,t*2.3)*.26+r(e*5.1,t*5.1+9)*.12}trees(e,t,n,r,i){let a=e3(11),o=g4([0,1,2].map(e=>new hf(1,1).translate(0,.5,0).rotateY(e*Math.PI/3))),s=o.attributes.normal;for(let e=0;e<s.count;e++){let t=o.attributes.position.getX(e),n=o.attributes.position.getY(e),r=o.attributes.position.getZ(e),i=new H(t,.45+n*.5,r).normalize();s.setXYZ(e,i.x,i.y,i.z)}let c=u8(),l=c.map(e=>({s:e,list:[]})),u=[],d=t?11e3:4200,f=new gr,p=new xn,m=new H(0,1,0);for(let n=0,o=0;o<d&&n<d*6;n++){let n,s,d=!1;if(a()<.32){let t=Math.floor(a()*e.n),r=(46+a()**1.5*110)*(a()<.5?-1:1);n=e.x[t]-e.tz[t]*r,s=e.z[t]+e.tx[t]*r}else{let e=a()*6.28,t=60+Math.sqrt(a())*2340;n=r+Math.cos(e)*t,s=i+Math.sin(e)*t,d=!0}let h=1/0,g=0;for(let t=0;t<e.n;t+=6){let r=(e.x[t]-n)**2+(e.z[t]-s)**2;r<h&&(h=r,g=t)}if(h=Math.sqrt(h),d&&h>170&&this.field(n,s).edge<.45&&a()<.93||h<45||Math.min(g,e.n-g)*e.ds<e.circuit.apron+70&&h<85||a()<.25)continue;let _=a()<.09?0:1+Math.floor(a()*4),v=(_===0?13+a()*10:9+a()*9)*(d&&a()<.5?.55:1);if(t&&h<74){u.push({at:new H(n,this.heightAt(n,s)-.2,s),h:v,turn:a()*6.28,kind:_}),o++;continue}let y=v*c[_].half*2;p.setFromAxisAngle(m,a()*6.28),l[_].list.push(f.clone().compose(new H(n,this.heightAt(n,s)-.3,s),p,new H(y,v,y))),o++}let h=l.map(e=>{let t=new J({map:d8(n,e.s),alphaTest:.42,side:2,roughness:1,envMapIntensity:.6});return t.onBeforeCompile=e=>{h8(e),e.fragmentShader=e.fragmentShader.replace(`#include <alphatest_fragment>`,`diffuseColor.a *= 1. + .28*max(0., log2(max(fwidth(vMapUv.x), fwidth(vMapUv.y))*1024.));
#include <alphatest_fragment>`)},t});u.length&&this.crowns(u,e,c,o,h);for(let[e,t]of l.entries()){let n=new al(o,h[e],t.list.length);t.list.forEach((e,t)=>{n.setMatrixAt(t,e);let r=.72+a()*.36,i=a();n.setColorAt(t,new W(r*(.88+i*.24),r,r*(.98-i*.2)))}),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,this.scene.add(n)}}woods=[];crowns(e,t,n,r,i){let a=e3(47),o=new vi,s=new J({color:5063222,roughness:1}),c=n.map(e=>{let t=new J({map:e.map,alphaTest:.4,side:2,vertexColors:!0,roughness:.85,envMapIntensity:.6});return t.onBeforeCompile=e=>{h8(e),e.fragmentShader=e.fragmentShader.replace(`#include <alphatest_fragment>`,`diffuseColor.a *= 1. + .3*max(0., log2(max(fwidth(vMapUv.x), fwidth(vMapUv.y))*512.));
#include <alphatest_fragment>`).replace(`#include <lights_fragment_begin>`,`normal = normalize(normal + .28*directionalLights[0].direction);
#include <lights_fragment_begin>`)},t}),l=new Map;for(let n of e){let e=0,r=1/0;for(let i=0;i<t.n;i+=12){let a=(t.x[i]-n.at.x)**2+(t.z[i]-n.at.z)**2;a<r&&(r=a,e=i)}let i=`${Math.floor(e*Math.round(t.length/55)/t.n)}|${+(n.at.x*-t.tz[e]+n.at.z*t.tx[e]>t.x[e]*-t.tz[e]+t.z[e]*t.tx[e])}|${n.kind}`;l.set(i,[...l.get(i)??[],n])}for(let[e,t]of l){let l=Number(e.split(`|`)[2]),u=n[l],d=new al(u.crown,c[l],t.length),f=new al(u.wood,s,t.length);t.forEach((e,t)=>{let n=.92+a()*.25,r=.95+a()*.42,i=a();o.position.copy(e.at),o.rotation.set((a()-.5)*.06,e.turn,(a()-.5)*.06),o.scale.set(e.h*n,e.h,e.h*n),o.updateMatrix(),d.setMatrixAt(t,o.matrix),f.setMatrixAt(t,o.matrix),d.setColorAt(t,new W(r*(.85+i*.32),r,r*(.95-i*.2)))});let p=new al(r,i[l],t.length),m=new gr,h=new xn,g=new W;t.forEach((e,t)=>{d.getColorAt(t,g),p.setColorAt(t,g.multiplyScalar(.8));let n=e.h*u.half*2;p.setMatrixAt(t,m.compose(e.at,h.setFromAxisAngle(vi.DEFAULT_UP,e.turn),new H(n,e.h,n)))});for(let e of[d,f,p])e.castShadow=e.receiveShadow=!0,e.computeBoundingSphere(),this.scene.add(e);d.layers.set(1),f.layers.set(1),this.woods.push({near:[d,f],far:p,at:d.boundingSphere.center,room:d.boundingSphere.radius})}}verge(e){let t=e3(31),n=g4([0,1].map(e=>new hf(1.1,.2).translate(0,.09,0).rotateY(e*Math.PI/2))),r=n.attributes.normal;for(let e=0;e<r.count;e++)r.setXYZ(e,0,1,0);let i=new J({map:i3(),alphaTest:.35,side:2,roughness:1,envMapIntensity:.5});i.onBeforeCompile=h8;let a=new H(0,1,0),o=new xn;for(let r=0;r<40;r++){let s=[];for(let n=0;n<2600;n++){let n=e.wrap(Math.floor((r+t())*e.n/40)),i=t()<.5?-1:1,c=i>0?e.wallR[n]:e.wallL[n],l=i*(e.half+.5+t()**1.5*(c-e.half-1));if(e.surfaceAt(n,l)!==`grass`||i>0&&Math.min(n,e.n-n)*e.ds<e.circuit.apron+15||Math.abs(e.bend[n])>.0035&&Math.abs(l)<e.half+1.6)continue;let u=(t()-.5)*e.ds,d=.6+t()*.8;s.push(new gr().compose(new H(e.x[n]-e.tz[n]*l+e.tx[n]*u,e.y[n]-.01,e.z[n]+e.tx[n]*l+e.tz[n]*u),o.setFromAxisAngle(a,t()*6.28),new H(1,d,1)))}if(!s.length)continue;let c=new al(n,i,s.length);s.forEach((e,n)=>{c.setMatrixAt(n,e);let r=.8+t()*.45;c.setColorAt(n,new W(r*(.95+t()*.2),r,r*.9))}),c.receiveShadow=!0,c.layers.set(1),c.computeBoundingSphere(),this.scene.add(c)}}buildings(e,t){let n=this.scene,r=new J({color:0xb9bab6,roughness:.85}),i=new J({color:0xeef0ef,roughness:.45,side:2}),a=new J({color:1843238,roughness:.6}),o=(e,t,n,r,i,a,o,s)=>{let c=new K(new wl(e,t,n),o);return c.position.set(r,i,a),c.castShadow=c.receiveShadow=!0,s.add(c),c},s=new J({color:5857899,roughness:.45,metalness:.6}),c=new J({color:2576495,roughness:.6}),l=new J({color:0xe4e3dd,emissive:0xb9b6ac,emissiveIntensity:.16,roughness:.5,side:2}),u=e3(91),d=[],f=[],p=[0xb9b4aa,8140078,3559535,0x9c8748,2764083,0xc9c5bb,5005133,6234676,6449262,2305856,3881528,8751500],m=[0xc1121f,677826,0xf2b500,0xf8f6a,0xf07a13,0xe8e4da,7089113],h=(a,o,h,g,_)=>{let v=new yi,y=o<0?1:-1,b=[],x=[],S=[],C=[],w=[],T=g+.5,E=1.5+g*.62,D=(e,t,n,r,i,a)=>new wl(e,t,n).translate(r,i,a),O=Array.from({length:Math.floor(h/14)+1},(e,t)=>-h/2+.8+t*(h-1.6)/Math.floor(h/14)),k=(e,t,n)=>new wl(n,e.distanceTo(t),n).applyQuaternion(new xn().setFromUnitVectors(new H(0,1,0),t.clone().sub(e).normalize())).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2);for(let e=0;e<g;e++){let t=1.5+e*.62;b.push(D(1,t,h,y*e,t/2,0));for(let n=0;n<O.length-1;n++){let r=O[n]+.75,i=O[n+1]-.75;x.push(D(.42,.06,i-r,y*(e+.12),t+.4,(r+i)/2),D(.06,.42,i-r,y*(e+.36),t+.62,(r+i)/2));for(let n=r+.25;n<i;n+=.55)u()<(_?.8:.62)&&w.push({at:new H(y*(e+.12),t+.42,n+(u()-.5)*.12),turn:-y*Math.PI/2+(u()-.5)*.7,size:.9+u()*.2,color:u()<.3?m[Math.floor(u()*7)]:p[Math.floor(u()*12)]})}for(let n of O)C.push(D(.5,.31,1.1,y*(e-.25),t+.155-.31,n))}for(let e of[2,2.5])S.push(D(.05,.05,h,y*-.52,e,0));for(let e=-h/2;e<=h/2;e+=2)S.push(D(.05,1.05,.05,y*-.52,2,e));for(let e of[-h/2,h/2])b.push(D(.25,1.1,.25,0,1.5,e));if(b.push(D(.3,E+1.4,h,y*T,(E+1.4)/2,0)),_){let e=E+4.4,t=y*-2.2,n=D(g+5,.12,h+2,y*(g/2-.6),e+.75,0),r=this.mesh(n,l,!0);r.geometry.translate(-y*(g/2-.6),-e-.75,0).rotateZ(-y*.07).translate(y*(g/2-.6),e+.75,0),v.add(r);for(let n=-h/2+1;n<=h/2;n+=(h-2)/8){let r=(e,t)=>new H(e,t,n),i=r(t,e+1.1),a=r(y*T,e-.1);S.push(k(r(y*T,0),r(y*T,e+1.6),.36),k(i,a,.14),k(r(t,e+1.25),r(y*T,e+1.5-1.7),.12),k(r(y*T,e-1.9),r(y*g*.4,e+.35),.14));for(let n=0;n<6;n++){let i=n/6,a=(n+1)/6,o=(n,i)=>r(t+(y*T-t)*n,e+1.1-1.2*n-i);S.push(k(o(i,.7*i),o(a,0),.07))}}S.push(D(.2,.45,h+2,t,e+1.45,0))}v.add(this.mesh(g4(b),r,!0),this.mesh(g4(x),c),this.mesh(g4(C),i),this.mesh(g4(S),s,!0));let A=t?w:w.filter((e,t)=>t%3==0);for(let e=0;e<4;e++){let t=A.filter(t=>Math.floor((t.at.z+h/2)/h*4)===e);t.length&&v.add(n8(`seated`,t,.18))}this.put(v,e,a,o),n.add(v),v.updateMatrixWorld();for(let e=0;e<=(_?6:4);e++){let t=(e/(_?6:4)-.5)*(h-1),n=_?E+6.6:E+1.4,r=y*T;d.push(new q(.035,.045,3.4,6).translate(r,n+1.7,t).applyMatrix4(v.matrixWorld)),f.push({at:new H(r,n+2.8,t).applyMatrix4(v.matrixWorld),turn:.5+u()*.25,color:m[Math.floor(u()*7)]})}},g=t=>Math.round(t/e.ds),_=(t,n,r)=>{let i=e.wrap(t),a=e.x[i]-e.tz[i]*n,o=e.z[i]+e.tx[i]*n;for(let t=0;t<e.n;t+=3)if(Math.hypot(e.x[t]-a,e.z[t]-o)<r)return!1;return!0},v=e.circuit.apron;for(let e of[-95,0,95])h(g(e),-17,84,16,!0);let y=-999;for(let t=g(v+60);t<e.n-g(v+60);t++)if(Math.abs(e.k[t])>.0105&&t-y>170){let n=Math.sign(e.k[t]),r=-n*((n>0?e.wallL[t]:e.wallR[t])+8);if(!_(t-4,r*1.3,38)||!_(t-4,r*1.75,42))continue;y=t,h(t-4,r,46,10,!1)}n.add(this.mesh(g4(d),s));{let e=new al(i8(1.7,1.1),r8(`halves`),f.length),t=new gr,r=new W;f.forEach((n,i)=>{e.setMatrixAt(i,t.makeRotationY(n.turn).setPosition(n.at)),e.setColorAt(i,r.set(n.color))}),e.frustumCulled=!1,n.add(e)}for(let r=g(v+70);r<e.n-g(v+70);r+=g(t?118:236)){let t=u()<.5?1:-1,i=[];if(!e.stacked(r)&&_(r,t*34,33)){for(let n=0;n<26;n++){let n=e.wrap(r+Math.round((u()-.5)*18)),a=t*((t>0?e.wallR[n]:e.wallL[n])+3+u()**2*5),o=e.x[n]-e.tz[n]*a+u(),s=e.z[n]+e.tx[n]*a+u();i.push({at:new H(o,this.heightAt(o,s)-.03,s),turn:Math.atan2(e.x[n]-o,e.z[n]-s)+(u()-.5)*.8,size:.86+u()*.18,color:u()<.4?m[Math.floor(u()*7)]:p[Math.floor(u()*12)]})}n.add(n8(`fan`,i,.3))}}let b=[],x=new gr;for(let t=0;t<e.n;t++)if(e.stacked(t)){let n=-Math.sign(e.bend[t]),r=n*((n>0?e.wallR[t]:e.wallL[t])-.55);for(let n of[0,.5]){let i=e.wrap(t+1);b.push(x.clone().makeTranslation(e.x[t]+(e.x[i]-e.x[t])*n*1-e.tz[t]*r,e.y[t]+.5,e.z[t]+(e.z[i]-e.z[t])*n+e.tx[t]*r))}}let S=new al(new q(.46,.46,1,12),new J({roughness:.9}),b.length);b.forEach((e,t)=>{S.setMatrixAt(t,e),S.setColorAt(t,new W(Math.floor(t/8)%4==0?0xc9ccd0:1513498))}),S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1,n.add(S);for(let t=g(v+60);t<e.n-g(v+40);t+=g(230)){let r=new yi;o(2.2,2.2,2.2,0,2.6,0,i,r),o(2.6,.15,2.6,0,3.8,0,new J({color:0xe07b1a,roughness:.6}),r),o(1.8,1.5,1.8,0,.75,0,a,r);let s=e.bend[t]>0?1:-1;this.put(r,e,t,s*((s>0?e.wallR[t]:e.wallL[t])+2.6)),n.add(r);let c=s*((s>0?e.wallR[t]:e.wallL[t])+1.35),l=(n,r=0)=>{let i=e.wrap(t+Math.round(n/e.ds)),a=e.x[i]-e.tz[i]*c,o=e.z[i]+e.tx[i]*c;return new H(a,this.heightAt(a,o)+r,o)},u=Math.atan2(e.x[t]-l(0).x,e.z[t]-l(0).z);for(let e of[-3.4,4]){let t=o(1.1,.9,1.1,0,0,0,a,n);t.position.copy(l(e,.1)),t.rotation.y=u}n.add(n8(`marshal`,[{at:l(-3.4,.55),turn:u-s*.5,color:0xf25c05},{at:l(4,.55),turn:u+.3,color:0xf25c05}],0)),this.flag(t,l(-3.4,1.7),u,0xffd400)}for(let t=0;t<5;t++){if(!_(g(-360+t*150),88,62))continue;let r=new yi,i=new K(new q(17,17,62,28,1,!1,0,Math.PI).rotateX(Math.PI/2).rotateZ(0),new J({color:[8359046,9277320,7306628][t%3],roughness:.55,metalness:.4,side:2}));i.rotation.z=Math.PI/2,i.rotation.order=`ZYX`,i.castShadow=i.receiveShadow=!0,r.add(i),o(26,11,.4,0,5.5,-30.8,a,r),this.put(r,e,g(-360+t*150),88,-.6),n.add(r)}for(let t=-2;t<=1;t++)for(let r of[-14.6,34]){let s=new yi;o(.35,19,.35,0,9.5,0,a,s),o(.5,1.5,3.4,0,19,0,i,s),this.put(s,e,g(t*95+47),r),n.add(s)}{let t=new yi,s=[],c=[],l=[],u=[],d=[],f=[],p=(e,t,n,r,i,a)=>new wl(e,t,n).translate(r,i,a),m=[[`VOLTERA`,677826],[`HARTL`,0xf8f6a],[`NORDLÝS`,4018019],[`OKAFOR`,5909424],[`FERRANTE`,0xb51649],[`HELIX`,0xc99a16],[`ORBITEL`,1802098],[`MOKA 81`,5978658],[`PLNÝ GRIP`,9312312]];s.push(p(.4,8.2,232,-13.6,4.1,0),p(13.6,.35,232,-6.8,4.55,0),p(.5,.1,232,-.2,.03,0)),c.push(p(13,.1,232,-7,.03,0),p(13,.1,232,-7,4.33,0)),l.push(p(17,.35,236,-6.4,8.55,0),p(17.2,.5,.25,-6.4,8.55,-118),p(.25,.5,236,2.1,8.55,0));for(let e=0;e<=26;e++){let t=-115.5+e*8.885;c.push(p(12.6,4.4,.3,-7.2,2.2,t)),s.push(p(.7,4.4,.9,-.55,2.2,t))}for(let e=0;e<26;e++){let n=-111+e*8.885,[r,i]=m[Math.floor(e/3)%m.length];d.push(p(.18,.06,6.4,-2.6,4.25,n),p(.18,.06,6.4,-6.6,4.25,n)),l.push(p(.35,.5,8.4,-.35,4.15,n)),f.push(p(.7,1.05,1.7,-10.8,.55,n-2.1),p(.7,1.5,1.1,-11.2,.75,n+1.2),p(.5,.9,.8,-4,.45,n+3.3));for(let e=0;e<4;e++)f.push(new q(.36,.36,.36,18).translate(-9.2,.2+e*.38,n+3));if(e%3==1){let e=new K(new hf(26.2,.95),new J({roughness:.5,map:n3(1024,40,e=>{e.fillStyle=`#${i.toString(16).padStart(6,`0`)}`,e.fillRect(0,0,1024,40),e.fillStyle=`#f4f1ea`,e.font=`900 italic 30px Arial`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t of[170,512,854])e.fillText(r,t,22)})}));e.position.set(.16,4.75,n),e.rotation.y=Math.PI/2,t.add(e);let a=new K(new hf(26,4.2),new J({color:new W(i).multiplyScalar(.4),emissive:i,emissiveIntensity:.05,roughness:.7}));a.position.set(-13.3,2.2,n),a.rotation.y=Math.PI/2,t.add(a)}}u.push(p(.08,2.9,230,-3.2,6.7,0));for(let e=-115;e<=115;e+=2.3)l.push(p(.14,2.9,.09,-3.12,6.7,e));for(let e of[5.3,8.1])l.push(p(.2,.18,231,-3.12,e,0));for(let e of[5.35,5.6,5.85])f.push(p(.05,.05,231,.05,e,0));for(let e=-115;e<=115;e+=1.9)f.push(p(.06,1.1,.06,.05,5.3,e));for(let e=-115;e<=115;e+=17.77)l.push(p(.28,3.9,.28,1.2,6.6,e),p(1.3,.25,.28,.6,4.7,e));let h=new J({color:0xffffff,emissive:0xf4f8ff,emissiveIntensity:2.6}),g=new J({color:3885909,roughness:.04,metalness:.9,envMapIntensity:1.5}),_=new J({color:0xc9c8c2,roughness:.8});t.add(this.mesh(g4(c),new J({color:3817028,roughness:.6,envMapIntensity:.35}),!0),this.mesh(g4(s),_,!0),this.mesh(g4(l),i,!0),this.mesh(g4(u),g),this.mesh(g4(d),h),this.mesh(g4(f),a,!0)),o(8,17,8,-9,8.5,124,r,t),o(11,3.4,11,-9,18.7,124,g,t);for(let e of[16.9,20.6])o(12,.35,12,-9,e,124,i,t);for(let[e,n]of[[-3.45,118.45],[-14.55,118.45],[-3.45,129.55],[-14.55,129.55],[-3.45,124],[-9,118.45]])o(.16,3.5,.16,e,18.7,n,i,t);o(.14,6,.14,-9,23.7,124,a,t),this.put(t,e,0,25),n.add(t)}{let t=[],r=[2574976,2845269,4608607,5061240,8794186,0xa0843c,3435364,5718575,7612732],i=(t,n)=>{let r=e.wrap(Math.round(t/e.ds));return new H(e.x[r]-e.tz[r]*n,e.y[r]+.06,e.z[r]+e.tx[r]*n)},a=Math.atan2(e.tx[0],e.tz[0])+Math.PI/2;for(let e=0;e<26;e++){let n=-111+e*8.885,o=r[Math.floor(e/3)%9];for(let r=0;r<(e%3==1?6:3);r++)t.push({at:i(n+(u()-.5)*6.5,24.4-u()*3.2),turn:a+(u()-.5)*1.4,size:.95+u()*.1,color:o})}for(let e=-108;e<110;e+=12)for(let n=0;n<3;n++)t.push({at:i(e+n*.9+u()*.4,13.3),turn:a+(u()-.5)*.9,color:r[Math.floor((e+111)/26.7)%9]});n.add(n8(`crew`,t.filter((e,t)=>t%3==0),.12),n8(`marshal`,t.filter((e,t)=>t%3!=0),.12))}{let t=-(e.wallL[6]+.9),r=e.x[6]-e.tz[6]*t,a=e.z[6]+e.tx[6]*t,s=Math.atan2(e.tx[0],e.tz[0])-Math.PI/2,c=new yi;o(1.6,1.1,1.6,0,.55,0,i,c),this.put(c,e,6,t),n.add(c,n8(`marshal`,[{at:new H(r,e.y[6]+1.1,a),turn:s,color:1780298}],0)),this.flag(-1,new H(r,e.y[6]+2.4,a),s,0xffffff,`chequered`)}let C=new yi;for(let e of[-10.6,10.6])o(.7,8.2,.7,e,4.1,0,a,C);o(22,1.5,1,0,7.6,0,a,C);let w=new K(new hf(13,1.2),new J({map:n3(1024,96,t=>{t.fillStyle=`#c1121f`,t.fillRect(0,0,1024,96),t.fillStyle=`#fff`,t.font=`900 italic 70px Arial`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`${e.circuit.name.toUpperCase()}  •  PLNÝ GRIP`,512,52,960)}),roughness:.5}));w.position.set(0,7.6,-.52),w.rotation.y=Math.PI,C.add(w);for(let e=0;e<5;e++){let t=new J({color:2229509,emissive:0xff1205,emissiveIntensity:0});this.lamps.push(t);let n=new K(new _f(.33,16,12),t);n.position.set(2.2-e*1.1,6.35,-.4),C.add(n)}o(6,.9,.5,0,6.35,0,a,C),this.put(C,e,3,0),n.add(C);for(let t=0;t<e.n;t++){let r=e.wrap(t+1),i=e.speed[r]<e.speed[t]-.05&&e.speed[t]>=e.speed[e.wrap(t-1)]-.05,a=e.speed[t]-Math.min(...Array.from({length:70},(n,r)=>e.speed[e.wrap(t+r)]));if(!(!i||a<22))for(let[r,i]of[[100,`100`],[50,`50`]]){let a=e.wrap(t+g(100-r)),o=e.bend[e.wrap(t+50)]<0,s=new K(new wl(1.5,1.1,.1),new J({map:n3(128,96,e=>{e.fillStyle=`#f4f4f0`,e.fillRect(0,0,128,96),e.fillStyle=`#111`,e.font=`900 62px Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(i,64,52)})}));this.put(s,e,a,(o?e.wallR[a]:-e.wallL[a])*.94,1.7,Math.PI),s.castShadow=!0,n.add(s)}}}signals=[];flag(e,t,n,r,i=`plain`){let a=new yi,o=new K(new q(.014,.014,1.35,6).translate(0,.5,0),new J({color:0xd8d4c8})),s=r8(i,1.6),c=new K(i8(.95,.72),s);s.color.set(r),c.position.y=.8,a.add(o,c),a.position.copy(t),a.rotation.set(0,n,0,`YXZ`),a.translateX(.3),a.translateZ(.25),a.userData.turn=n,a.visible=!1,this.scene.add(a),this.signals.push({index:e,o:a})}live(e,t,n,r,i){bb.value+=e,xb.value+=(r-xb.value)*Math.min(1,e*2),this.festival.update(e);for(let{index:e,o:r}of this.signals)if(r.visible=e<0?n:t.some(t=>{let n=(t-e+i)%i;return n<150||n>i-12}),r.visible){let e=bb.value*5.5;r.rotation.z=Math.sin(e)*.75,r.rotation.x=.35+Math.cos(e*2)*.18}}lights(e){this.lamps.forEach((t,n)=>{t.emissiveIntensity=n<e?7:0})}follow(e,t){let n=150/this.sun.shadow.mapSize.x*8;this.sun.target.position.set(Math.round(e.x/n)*n,Math.round(e.y),Math.round(e.z/n)*n),this.sun.position.copy(this.sun.target.position).addScaledVector(f8,260),this.sky.position.copy(t);for(let e of this.woods){let n=e.at.distanceTo(t)-e.room<125;e.far.layers.set(n?2:0);for(let t of e.near)t.visible=n}}},S8=vi.DEFAULT_UP,C8=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},w8=class{track;camera;a=new H;b=new H;c=new H;station=-1;cut=0;kind=0;zoom=30;aim=new H;podium=new yi;rain;stage=[];time={value:0};place;constructor(e,t,n,r){this.track=e,this.camera=t,this.place=e.wrap(Math.round(34/e.ds));let i=this.podium,a=this.place,o=new J({color:0xe9ebec,roughness:.4}),s=new J({color:1316894,roughness:.5}),c=(e,t)=>{let n=new K(e,t);return n.castShadow=n.receiveShadow=!0,i.add(n),n},l=(e,t)=>new J({roughness:.4,map:n3(256,160,n=>{n.fillStyle=t,n.fillRect(0,0,256,160),n.fillStyle=`#14181e`,n.font=`900 italic 132px Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(String(e),122,88)})});for(let[e,t,n,r]of[[1,0,1.05,`#e8b923`],[2,1.75,.72,`#c9ced4`],[3,-1.75,.48,`#c07a3c`]])c(new wl(1.7,n,1.5).translate(t,n/2,0),o),c(new hf(1.7,n).translate(t,n/2,.752),l(e,r));c(new wl(8.6,.12,4.6).translate(0,.02,.4),s),c(new wl(8,.14,.3).translate(0,4.2,-1.35),s);for(let e of[-3.95,3.95])c(new wl(.16,4.3,.16).translate(e,2.1,-1.35),s);c(new hf(7.8,3.7).translate(0,2.3,-1.3),new J({roughness:.6,side:2,map:n3(1024,486,t=>{t.fillStyle=`#101722`,t.fillRect(0,0,1024,486),t.fillStyle=`#c1121f`,t.beginPath(),t.moveTo(0,0),t.lineTo(330,0),t.lineTo(180,486),t.lineTo(0,486),t.fill(),t.fillStyle=`#f4f1ea`,t.font=`900 italic 74px Arial`,t.textAlign=`center`,t.fillText(e.circuit.name.toUpperCase(),590,82),[`VOLTERA`,`HELIX`,`ORBITEL`,`NORDLÝS`,`MOKA 81`,`HARTL`,`VOLTERA`,`HELIX`,`ORBITEL`].forEach((e,n)=>{t.font=`900 italic 40px Arial`,t.fillStyle=n%2?`#7f8c9c`:`#e8b923`,t.fillText(e,330+n%3*260,190+Math.floor(n/3)*110)})})}));let u=new J({color:0xffc94d,metalness:1,roughness:.18,envMapIntensity:1.6});c(new pf([[.001,0],[.09,0],[.09,.03],[.03,.06],[.022,.16],[.05,.2],[.115,.32],[.125,.46],[.13,.47],[.11,.46],[.001,.24]].map(([e,t])=>new V(e,t)),28).translate(.55,1.05,.45),u);let d=[];for(let e of[-1,1])for(let t=0;t<9;t++)d.push({at:new H(e*(7.4+t%3*.75+t%2*.2),.03,2.6-Math.floor(t/3)*1.1+t%2*.3),turn:-e*(1.1+t%3*.2),size:.95+t%4*.03,color:[0xa50c10,677826,0xf8f6a,4018019][(t+ +(e>0))%4]});i.add(n8(`marshal`,d,.45));let f=r?700:260,p=new J({side:2,roughness:.5,emissive:0xffffff,emissiveIntensity:.05}),m=new gr,h=new W;p.onBeforeCompile=e=>{e.uniforms.time=this.time,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float time;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      { vec3 o = instanceMatrix[3].xyz; float s = fract(o.x*7.31+o.z*3.17), a = time*(3.+s*5.)+s*40., fall = mod(o.y - time*(1.1+s*.7), 7.5) - o.y; transformed = vec3(transformed.x*cos(a), transformed.y*cos(a*.7), transformed.x*sin(a)+transformed.y*sin(a*.7)); transformed += vec3(sin(time*1.7+s*30.)*.35, fall, cos(time*1.3+s*20.)*.3); }`)},this.rain=new al(new hf(.045,.07),p,f);for(let e=0;e<f;e++)this.rain.setMatrixAt(e,m.makeTranslation((Math.random()-.5)*11,Math.random()*7.5,(Math.random()-.35)*8)),this.rain.setColorAt(e,h.set([0xe8b923,0xc1121f,0xf4f1ea,677826,1483627][e%5]));this.rain.frustumCulled=!1,i.add(this.rain),i.position.set(e.x[a],e.y[a]+.02,e.z[a]),i.rotation.y=Math.atan2(e.tx[a],e.tz[a])+Math.PI,i.visible=!1,n.add(i)}spot(e,t,n,r){let i=this.track,a=t/i.ds,o=i.wrap(Math.floor(a)),s=i.wrap(o+1),c=a-Math.floor(a),l=e=>e[o]+(e[s]-e[o])*c;return e.set(l(i.x)-l(i.tz)*n,l(i.y)+r,l(i.z)+l(i.tx)*n)}look(e,t,n){let r=this.camera;r.fov=n,r.position.copy(e),r.lookAt(t),r.updateProjectionMatrix()}intro(e,t){if(e<3.6){let t=C8(e/3.8);this.look(this.spot(this.a,95-60*t,-9+5*t,17-9*t),this.spot(this.b,-40,+t,1),46-6*t)}else if(e<7){let t=(e-3.6)/3.4;this.look(this.spot(this.a,2-52*t,-6.3,.75+.35*t),this.spot(this.b,-14-54*t,.6,.55),40)}else{let n=C8((e-7)/3.5),r=t.yaw+.55+1.9*n,i=5.4-.7*n;this.look(this.a.set(t.x+Math.sin(r)*i,t.y+.65+.9*n,t.z+Math.cos(r)*i),this.b.set(t.x,t.y+.5,t.z),36)}}restart(){this.station=-1}replay(e,t,n){let r=this.track,i=t=>{let n=(t-e.index)*r.ds;return n-=Math.round(n/r.length)*r.length};this.cut+=n;let a=this.station<0||i(this.station)<-75||i(this.station)>260||Math.abs(e.speed)<12&&this.cut>9;if(t<2&&(a||this.kind&&this.cut>5.5)){this.kind=t===0&&this.station>=0&&!this.kind&&Math.random()<.45?1+Math.floor(Math.random()*2):0,this.cut=0;let n=Math.abs(e.speed)<12?22:95+Math.abs(e.speed)*.7;this.station=r.wrap(e.index+Math.round(n/r.ds)),this.aim.set(e.x,e.y+.5,e.z),this.zoom=0}if(t===0&&this.kind===1)return!0;if(t===2||this.kind===2){let t=e.yaw*.35+this.cut*.05+.8;return this.a.set(e.x+Math.sin(t)*26,e.y+19,e.z+Math.cos(t)*26),this.look(this.a,this.b.set(e.x+e.vx*.12,e.y,e.z+e.vz*.12),32),!1}let o=this.station,s=r.bend[o]===0?1:-Math.sign(r.bend[o]),c=(s>0?r.faceR[o]:r.faceL[o])-1.1,l=[1.3,2.6,4.4][o%3];this.a.set(r.x[o]-r.tz[o]*s*c,r.y[o]+l,r.z[o]+r.tx[o]*s*c),this.aim.lerp(this.b.set(e.x,e.y+.45,e.z),1-Math.exp(-n*16));let u=this.a.distanceTo(this.aim),d=bn.clamp(2*Math.atan(5.2/u)*180/Math.PI,7,58);return this.zoom=this.zoom?this.zoom+(d-this.zoom)*Math.min(1,n*5):d,this.c.set(Math.sin(this.cut*7.1),Math.sin(this.cut*8.7+1),Math.sin(this.cut*6.3+2)).multiplyScalar(u*.0011),this.look(this.a,this.c.add(this.aim),this.zoom),!1}crown(e){for(let e of this.stage)this.podium.remove(e);let t=[1.05,.72,.48],n=[0,1.75,-1.75];this.stage=e.slice(0,3).map((e,r)=>n8(`driver`,[{at:new H(n[r],t[r],.05),turn:-n[r]*.08,color:e}],r?.99:1)),this.podium.add(...this.stage),this.podium.visible=!0,this.time.value=0}park(e,t){let n=this.podium,r=this.a.set([0,5.4,-5.4][t],0,[4.9,3.9,3.9][t]).applyAxisAngle(S8,n.rotation.y).add(n.position),i=this.track;Object.assign(e,{x:r.x,y:i.y[this.place],z:r.z,yaw:n.rotation.y+[1.45,.4,-.4][t],vx:0,vz:0,speed:0,yawRate:0,steer:.25,throttle:0,brake:0,slide:0,accel:0,rub:0,hit:0,surface:`road`,index:this.place})}ceremony(e,t){this.time.value+=t;let n=C8(e/9),r=.62-.85*n+Math.sin(e*.13)*.12,i=13.4-1.6*n,a=this.podium;this.a.set(Math.sin(r)*i,2.75+.7*(1-n),Math.cos(r)*i).applyAxisAngle(S8,a.rotation.y).add(a.position),this.look(this.a,this.b.set(-.2,1.4,0).applyAxisAngle(S8,a.rotation.y).add(a.position),36)}},T8=20,E8=7,ex=class{key=``;best=[];now=[];at=[];time=0;get ready(){return this.best.length>140}load(e){this.key=`plny-grip-ghost-${e}`,this.best=[],this.now=[],this.time=0;try{let e=JSON.parse(localStorage.getItem(this.key)??`null`);e&&Array.isArray(e.data)&&(this.best=e.data,this.time=e.time)}catch{}this.index()}index(){this.at=[];for(let e=0;e<this.best.length;e+=E8)this.at.push(this.best[e+6])}record(e,t){let n=Math.round(t*T8)*E8;n!==this.now.length||n>T8*600*E8||this.now.push(Math.round(e.x*100),Math.round(e.y*100),Math.round(e.z*100),Math.round(e.yaw*1e3),Math.round(e.steer*100),Math.round(e.speed*100),Math.round(e.travelled*10))}lap(e,t){if(t&&Math.abs(this.now.length/E8-e*T8)<4){this.best=this.now,this.time=e,this.index();try{localStorage.setItem(this.key,JSON.stringify({time:e,data:this.best}))}catch{}}this.now=[]}restart(){this.now=[]}place(e,t,n){let r=t*T8,i=Math.floor(r),a=r-i,o=this.best,s=i*E8,c=s+E8;if(t<0||c+E8>o.length)return!1;let l=e=>o[s+e]+(o[c+e]-o[s+e])*a,u=(o[c+3]-o[s+3])/1e3;return e.x=l(0)/100,e.y=l(1)/100,e.z=l(2)/100,e.yaw=o[s+3]/1e3+Math.atan2(Math.sin(u),Math.cos(u))*a,e.steer=l(4)/100,e.speed=l(5)/100,e.index=n.wrap(Math.round(o[s+6]/10/n.ds)),!0}reached(e){let t=e*10,n=this.at,r=1,i=n.length-1;if(i<20||t<n[1]||t>n[i])return null;for(;r<i;){let e=r+i>>1;n[e]<t?r=e+1:i=e}return(r-(n[r]-t)/Math.max(1,n[r]-n[r-1]))/T8}},tx=20,nx=21,rx=[`road`,`kerb`,`tar`,`grass`,`gravel`],ix=e=>Object.assign(Object.create(Object.getPrototypeOf(e)),e,{blows:[]}),ax=class{data=new Float32Array;count=0;cars=0;events=[];start=0;last=0;get length(){return Math.max(0,(this.count-1)/tx)}reset(e){this.cars=e.drivers.length,this.count=0,this.events.length=0,this.start=this.last=e.time}at(e){return e.time-this.start}record(e){if(this.count&&e.time-this.last<1/tx-1e-4||this.count>tx*1200)return;this.last=this.count?this.last+1/tx:e.time;let t=(this.count+1)*this.cars*nx;if(t>this.data.length){let e=new Float32Array(Math.max(t*1.6,1200*this.cars*nx));e.set(this.data),this.data=e}e.drivers.forEach(({car:e},t)=>this.data.set([e.x,e.y,e.z,e.yaw,e.vx,e.vz,e.speed,e.yawRate,e.steer,e.throttle,e.brake,e.slide,e.accel,e.rpm,e.gear,rx.indexOf(e.surface),e.index,e.laps,e.rub,e.rubX,e.rubZ],(this.count*this.cars+t)*nx)),this.count++}play(e,t){let n=Math.max(0,Math.min(this.count-1.001,e*tx)),r=Math.floor(n),i=n-r,a=1/tx,o=this.data;t.forEach((e,t)=>{let n=(r*this.cars+t)*nx,s=n+this.cars*nx,c=e=>o[n+e]+(o[s+e]-o[n+e])*i,l=Math.hypot(o[s]-o[n],o[s+2]-o[n+2])>8,u=(e,t)=>{if(l)return o[n+e];let r=i*i,c=r*i;return(2*c-3*r+1)*o[n+e]+(c-2*r+i)*a*o[n+t]+(3*r-2*c)*o[s+e]+(c-r)*a*o[s+t]};e.x=u(0,4),e.y=c(1),e.z=u(2,5);let d=o[s+3]-o[n+3];e.yaw=o[n+3]+(l?0:Math.atan2(Math.sin(d),Math.cos(d))*i),e.vx=c(4),e.vz=c(5),e.speed=c(6),e.yawRate=c(7),e.steer=c(8),e.throttle=c(9),e.brake=c(10),e.slide=c(11),e.accel=c(12),e.rpm=c(13),e.gear=o[n+14],e.surface=rx[o[n+15]],e.index=o[n+16],e.laps=o[n+17],e.rub=o[n+18],e.rubX=o[n+19],e.rubZ=o[n+20],e.hit=0})}},ox=new URL(`coupe-CjDG3eIM.jpg`,import.meta.url).href,sx=new URL(`formula-Bzrf1WPo.jpg`,import.meta.url).href,cx=new URL(`knockout-CoLHjZk3.jpg`,import.meta.url).href,lx=new URL(`practice-BBVFAgc9.jpg`,import.meta.url).href,ux=new URL(`race-DJK1aO-4.jpg`,import.meta.url).href,dx=new URL(`tag-btgRbJ89.jpg`,import.meta.url).href,fx=new URL(`timed-BWCcv3Ai.jpg`,import.meta.url).href,px=new URL(`harrowmere-Ce3UrIOf.jpg`,import.meta.url).href,mx=new URL(`stonefield-DOFeoQOS.jpg`,import.meta.url).href,hx=[[`Ty`,0xa50c10,0xe6dac0],[`Mizuno`,677826,0xffc400],[`Hartl`,0xf8f6a,0xe8f5ef],[`Lindqvist`,0xf07a13,1319740],[`Okafor`,7089113,3530960],[`Ferrante`,0xe9eef2,0xd01050],[`Dvořák`,1382429,0xd7ff2f],[`Salazar`,0xf2c21a,1907997]],gx=(e,t,n)=>Math.min(n,Math.max(t,e));function _x(e,t){let n=e.track,r=Math.max(e.speed,5),i=7+r*.3,a=n.wrap(e.index+Math.round(i/n.ds)),o=gx(n.line[a]+t,-n.half+1.2,n.half-1.2),s=n.x[a]-n.tz[a]*o-e.x,c=n.z[a]+n.tx[a]*o-e.z,l=-s*Math.cos(e.yaw)+c*Math.sin(e.yaw),u=s*s+c*c;return gx(2*l/u/Math.min(n.spec.maxCurvature,t4(r,n.spec)*.97/(r*r)),-1,1)}var vx=class{drivers;track;mode;laps;time=-5.5;assists;touch=0;news=[];it=null;safeUntil=0;seconds;sections;par=[];level;remote=!1;endedAt=null;constructor(e,t,n,r,i=3,a=hx.length-1,o={}){this.track=e,this.mode=t,this.laps=i,this.assists=r;let s=t===`practice`||t===`timed`?1:1+gx(a,1,hx.length-1),c=o.seats??hx.slice(0,s).map(([e],t)=>({id:t,name:e,by:t?`ai`:`me`,human:!t}));this.level=n,this.seconds=(o.minutes??3)*60,this.sections=Math.max(3,Math.round(e.length/490)),t===`knockout`&&(this.laps=c.length-1);for(let t=0;t<this.sections;t++){let n=0;for(let r=Math.round(t*e.n/this.sections);r<Math.round((t+1)*e.n/this.sections);r++)n+=e.ds/e.speed[e.wrap(r)];this.par.push(n)}this.drivers=[...c].sort((e,t)=>Number(t.by===`me`)-Number(e.by===`me`)||e.id-t.id).map(({id:t,name:r,by:i,human:a},o)=>({id:t,by:i,human:a,told:null,out:null,clock:this.given(0)+7,gates:0,over:null,held:0,color:hx[t][1],second:hx[t][2],car:new s4(e),name:r,skill:n-(o?(o-1)*.007:0),lane:0,finish:null,done:0,total:0,lapStart:0,lost:0,off:!1,best:null,last:null}));let l=this.drivers.slice(1);s>1?l.splice(Math.min(5,l.length),0,this.drivers[0]):l.push(this.drivers[0]),o.seats&&l.sort((e,t)=>e.id-t.id),l.forEach((t,n)=>t.car.place(-Math.round((9+n*9)/e.ds),n%2?2.6:-2.6)),t===`practice`&&(this.time=-.01)}get player(){return this.drivers[0]}get started(){return this.time>=0}get alive(){return this.drivers.filter(e=>e.out===null)}given(e){let t=(this.level<.89?1.3:this.level<.95?1.19:1.11)-e*.014;return Math.max(1,this.par[e%this.sections]*t)}get order(){return this.mode===`tag`?[...this.drivers].sort((e,t)=>e.held-t.held||e.id-t.id):this.mode===`timed`?[...this.drivers].sort((e,t)=>t.car.progress-e.car.progress):this.mode===`knockout`?[...this.drivers].sort((e,t)=>e.out!==null||t.out!==null?(t.out??1/0)-(e.out??1/0)||0:t.car.progress-e.car.progress):[...this.drivers].sort((e,t)=>e.finish!==null&&t.finish!==null?t.total-e.total||e.finish-t.finish:e.finish===null?t.finish===null?t.car.progress-e.car.progress:1:-1)}step(e,t){this.time+=t,this.rules(t);for(let n of this.drivers){let r=n.car;if(n.out!==null)continue;if(n.by===`net`){this.follow(n,t);continue}let i=n===this.player&&n.finish===null?this.assist(e):this.drive(n,t);n.over!==null&&(i={steer:i.steer,throttle:0,brake:.3}),r.stability=n!==this.player||this.assists.stability,r.traction=n!==this.player||this.assists.traction;let a=1;for(let e of this.drivers){if(e===n||e.out!==null)continue;let t=e.car.x-r.x,i=e.car.z-r.z,o=t*Math.sin(r.yaw)+i*Math.cos(r.yaw),s=Math.abs(-t*Math.cos(r.yaw)+i*Math.sin(r.yaw));o>3&&o<45&&s<1.8&&(a=Math.min(a,.68+o*.007))}n===this.it&&!this.waits&&(a=Math.min(a,.6)),r.tow+=(a-r.tow)*Math.min(1,t*3),this.started||(i={steer:0,throttle:0,brake:1}),this.started?(r.step(i,t),(r.laps>n.done||r.laps===0&&!n.off)&&this.lapDone(n),this.mode===`timed`&&n.over===null&&this.gate(n,t)):r.throttle=n===this.player?e.throttle:0}this.touch=0;for(let e=0;e<this.drivers.length;e++)for(let t=e+1;t<this.drivers.length;t++){let n=this.drivers[e],r=this.drivers[t];if(n.out!==null||r.out!==null||n.by===`net`&&r.by===`net`)continue;let i=n.car.blows.length,a=r.car.blows.length,o=u4(n.car,r.car);o&&this.mode===`tag`&&this.started&&(n===this.it||r===this.it)&&(this.remote?this.news.push({kind:`touch`,a:n,b:r}):this.contact(n,r)),n.by===`net`&&(n.car.blows.length=i),r.by===`net`&&(r.car.blows.length=a),e===0&&(this.touch=Math.max(this.touch,o))}}rules(e){if(!this.started)return;let t=this.player;if(this.mode===`tag`){if(this.time>=this.seconds){for(let e of this.drivers)e.finish??=this.seconds;this.endedAt??=this.seconds;return}!this.it&&!this.remote&&this.tag(this.drivers[Math.floor(Math.random()*this.drivers.length)]),this.it&&(this.it.held+=e)}else{if(this.mode===`knockout`&&!this.remote){let e=this.alive,t=this.drivers.length-e.length+1;e.length>1&&e.filter(e=>e.done>=t).length>=e.length-1&&this.drop(e.find(e=>e.done<t)??this.order[e.length-1])}this.mode===`race`&&(this.endedAt??=t.finish),this.mode===`timed`&&(this.endedAt??=t.over)}}drop(e,t=this.time){if(e.out!==null)return;e.out=t,this.news.push({kind:`out`,d:e});let n=this.alive;n.length===1&&(n[0].finish??=t,n[0].total=n[0].done),(e===this.player||n.length===1)&&(this.endedAt??=t)}tag(e){let t=this.it;this.it=e,this.safeUntil=this.time+(t?4:0),this.news.push({kind:`tag`,d:e,from:t})}get waits(){return this.time<this.safeUntil}contact(e,t){if(this.mode!==`tag`||this.time>=this.seconds)return;let n=this.it===e?t:this.it===t?e:null;n&&!this.waits&&this.tag(n)}gate(e,t){e.clock-=t;let n=Math.floor(e.car.progress/(this.track.length/this.sections));if(n>e.gates){e.gates=n;let t=this.given(n);e.clock+=t,this.news.push({kind:`gate`,d:e,plus:t})}e.clock<=0&&(e.clock=0,e.over=this.time,this.news.push({kind:`over`,d:e}))}nextGate(e){return this.track.wrap(Math.round((e.gates+1)%this.sections*this.track.n/this.sections))}follow(e,t){let n=e.told,r=e.car,i=this.track;if(!n||!this.started)return;let a=gx(this.time-n.t,0,.6),o=n.yawRate*a*.5,s=Math.cos(o),c=Math.sin(o),l=n.vx*s+n.vz*c,u=n.vz*s-n.vx*c,d=+(this.time-n.t<.6),f=n.x+l*a,p=n.z+u*a,m=Math.hypot(f-r.x,p-r.z)>14?1:1-Math.exp(-t*11);r.x+=r.vx*t*d*+(m<1),r.z+=r.vz*t*d*+(m<1),r.x+=(f-r.x)*m,r.z+=(p-r.z)*m;let h=n.yaw+n.yawRate*a-r.yaw;r.yaw+=Math.atan2(Math.sin(h),Math.cos(h))*(m<1?1-Math.exp(-t*14):1);let g=Math.cos(o*2),_=Math.sin(o*2);r.vx=(n.vx*g+n.vz*_)*d,r.vz=(n.vz*g-n.vx*_)*d,r.speed=r.vx*Math.sin(r.yaw)+r.vz*Math.cos(r.yaw),r.yawRate=n.yawRate*d,r.steer=n.steer,r.throttle=n.throttle,r.brake=n.brake,r.slide=n.slide,r.accel=n.accel,r.gear=n.gear,r.rpm=n.rpm,r.surface=n.surface,r.hit=Math.max(0,r.hit-t*3),r.rub=n.rub;let v=n.progress+r.speed*a;r.index=i.wrap(Math.round((v%i.length+i.length)%i.length/i.ds)),r.follow(),r.laps=Math.round((v-r.travelled)/i.length)}rescue(){let e=this.player.car,t=e.laps;e.place(e.index,this.track.line[e.index]),e.laps=t}lapDone(e){e.off?(e.last=this.time-e.lapStart,e.done=e.car.laps,(e.best===null||e.last<e.best)&&(e.best=e.last),this.mode===`race`&&e.finish===null&&(e.done>=this.laps||this.drivers.some(e=>e.finish!==null))&&(e.finish=this.time,e.total=e.done)):e.off=!0,e.lapStart=this.time,this.news.push({kind:`lap`,d:e})}assist(e){let t=this.player.car,n={...e};if(this.assists.brake&&t.speed>12){let e=t.speed-this.track.speed[t.index]*(this.assists.brake>1?.92:1.05);e>0&&(n.brake=Math.max(n.brake,gx(e/3,0,this.assists.brake>1?1:.65)),n.throttle*=e>1?0:.5)}return this.assists.steer&&!t.offroad&&t.speed>12&&(n.steer=gx(n.steer*.85+(this.assists.steer>1?.55:.36)*_x(t,t.lateral-this.track.line[t.index]),-1,1)),n}flee(e){if(!this.it)return .9;let t=this.track.length,n=e.travelled-this.it.car.travelled;return(n-=Math.round(n/t)*t)>45?.76:n>0?.88:.95}drive(e,t){let n=e.car,r=this.track,i=0,a=1/0,o=this.mode===`tag`&&e===this.it,s=1/0,c=-1/0,l=0;for(let t of this.drivers){if(t===e||t.out!==null)continue;let u=t.car.travelled-n.travelled;u-=Math.round(u/r.length)*r.length;let d=t.car.lateral-n.lateral;o?u>-3&&u<70&&u<s?(s=u,i=t.car.lateral-r.line[n.index]):u<=-3&&u>c&&(c=u,l=t.car.lateral-r.line[n.index]):u>-4.5&&u<10+Math.max(0,n.speed-t.car.speed)*1.2&&Math.abs(d)<3.2&&(i=(t.car.lateral<0?1:-1)*3+t.car.lateral-r.line[n.index],u>0&&u<8&&Math.abs(d)<1.9&&(a=Math.min(a,t.car.speed-.5)))}let u=o&&s===1/0&&c>-130;if(u&&(i=l),e.lane+=gx(i-e.lane,-r.spec.swerve*t,r.spec.swerve*t),e.lost=n.offroad||n.speed<6?e.lost+t:0,e.lost>3&&this.time>6){let t=n.laps;n.place(n.index,r.line[n.index]),n.laps=t,e.lost=0}n.offroad&&(a=Math.min(a,38));let d=this.mode===`race`||this.mode===`knockout`?this.drivers.filter(e=>e.human&&e.finish===null&&e.out===null):[],f=(1+gx((d.length&&e.finish===null?Math.max(...d.map(e=>e.car.progress))-n.progress:0)/5e3,-.03,.015))*(this.mode===`tag`?o?this.waits?.55:u?.5:1.1:this.flee(n):1),p=gx((Math.abs(n.lateral-r.line[n.index]-e.lane)-1.6)*.05,0,.22),m=Math.min(a,Math.min(r.speed[n.index],r.speed[r.wrap(n.index+Math.round(n.speed*.12/r.ds))])*e.skill*f*(1-p)*(e.finish===null?1:.7)*(1-Math.min(.13,Math.abs(e.lane)*r.spec.lanes)))-n.speed;return{steer:_x(n,e.lane),throttle:m>0?gx(m/1.5,0,1):0,brake:m<-.6?gx(-m/4,0,1):0}}},yx=`wss://0.peerjs.com/peerjs?key=peerjs&version=1.5.5`,bx={iceServers:[{urls:[`stun:stun.l.google.com:19302`,`stun:stun.cloudflare.com:3478`]},{urls:[`turn:eu-0.turn.peerjs.com:3478`,`turn:us-0.turn.peerjs.com:3478`],username:`peerjs`,credential:`peerjsp`}]},xx=class{ws=null;beat=0;token=Math.random().toString(36).slice(2,12);closed=!1;tries=0;id;onnote=()=>{};constructor(e){this.id=e}open(){return new Promise((e,t)=>{let n=this.ws=new WebSocket(`${yx}&id=${this.id}&token=${this.token}`),r=setTimeout(()=>{n.close(),t(Error(`offline`))},12e3);n.onmessage=t=>{let n;try{n=JSON.parse(String(t.data))}catch{return}n.type===`OPEN`?(clearTimeout(r),this.tries=0,clearInterval(this.beat),this.beat=window.setInterval(()=>this.put({type:`HEARTBEAT`}),5e3),e(`ok`)):n.type===`ID-TAKEN`?(clearTimeout(r),e(`taken`)):this.onnote(n)},n.onerror=()=>{clearTimeout(r),t(Error(`offline`))},n.onclose=()=>{clearInterval(this.beat),!this.closed&&this.tries++<20&&setTimeout(()=>{this.closed||this.open().catch(()=>{})},3e3)}})}put(e){this.ws?.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}send(e,t,n){this.put({type:e,dst:t,payload:n})}close(){this.closed=!0,clearInterval(this.beat),this.ws?.close()}},Sx=class{pc=new RTCPeerConnection(bx);safe=null;fast=null;waiting=[];lost=0;done=!1;broker;peer;line=`dc_${Math.random().toString(36).slice(2,12)}`;heard=performance.now();onopen=()=>{};onmessage=()=>{};onclose=()=>{};constructor(e,t){this.broker=e,this.peer=t,this.pc.onicecandidate=e=>{e.candidate&&this.tell(`CANDIDATE`,{candidate:e.candidate.toJSON()})},this.pc.ondatachannel=e=>this.take(e.channel),this.pc.onconnectionstatechange=()=>{let e=this.pc.connectionState;clearTimeout(this.lost),e===`failed`||e===`closed`?this.close():e===`disconnected`&&(this.lost=window.setTimeout(()=>this.close(),8e3))}}tell(e,t){this.broker.send(e,this.peer,{...t,type:`data`,connectionId:this.line,label:this.line,reliable:!0,serialization:`json`})}async call(){this.take(this.pc.createDataChannel(`safe`)),this.take(this.pc.createDataChannel(`fast`,{ordered:!1,maxRetransmits:0}));let e=await this.pc.createOffer();await this.pc.setLocalDescription(e),this.tell(`OFFER`,{sdp:{type:e.type,sdp:e.sdp}})}async note(e){let t=e.payload;if(t&&!this.done){e.type===`OFFER`&&t.connectionId&&(this.line=String(t.connectionId).slice(0,40));try{if(t.sdp){if(await this.pc.setRemoteDescription(t.sdp),e.type===`OFFER`){let e=await this.pc.createAnswer();await this.pc.setLocalDescription(e),this.tell(`ANSWER`,{sdp:{type:e.type,sdp:e.sdp}})}for(let e of this.waiting.splice(0))await this.pc.addIceCandidate(e)}t.candidate&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.candidate):this.waiting.push(t.candidate))}catch{}}}take(e){if(e.label===`safe`)this.safe=e;else if(e.label===`fast`)this.fast=e;else{e.close();return}e.onopen=()=>{this.open&&this.onopen()},e.onclose=()=>this.close(),e.onmessage=e=>{if(this.heard=performance.now(),typeof e.data!=`string`||e.data.length>2e4)return;let t;try{t=JSON.parse(e.data)}catch{return}this.onmessage(t)}}get open(){return this.safe?.readyState===`open`&&this.fast?.readyState===`open`}send(e){this.safe?.readyState===`open`&&this.safe.send(JSON.stringify(e))}shout(e){this.fast?.readyState===`open`&&this.fast.bufferedAmount<16e3&&this.fast.send(JSON.stringify(e))}close(){this.done||(this.done=!0,clearTimeout(this.lost),setTimeout(()=>this.pc.close(),200),this.onclose())}},Cx=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`,wx=hx.length,Tx=[`road`,`kerb`,`tar`,`grass`,`gravel`],Ex=[`race`,`knockout`,`timed`,`tag`],e5=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,5),t5=e=>String(e??``).replace(/[^\p{L}\p{N} ._-]/gu,``).trim().slice(0,12)||`Hráč`,n5=e=>`plnygrip-${e}`,r5=(e,t=-1e6,n=1e6)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):0,i5=e=>e==null?null:r5(e,0),a5=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),e=>Cx[e%31]).join(``),o5=e=>({mode:Ex.includes(e.mode)?e.mode:`race`,car:e.car===`coupe`?`coupe`:`formula`,circuit:ab.some(t=>t.id===e.circuit)?String(e.circuit):ab[0].id,laps:Math.round(r5(e.laps,1,20)),minutes:r5(e.minutes,1,10),bots:Math.round(r5(e.bots,0,7)),level:r5(e.level,.8,1)}),s5=e=>(Array.isArray(e)?e:[]).slice(0,wx).map(e=>({id:Math.round(r5(e?.id,0,wx-1)),name:t5(e?.name)})),c5=(e,t)=>{let n=e.car,r=(e,t)=>Math.round(e*t)/t;return[e.id,r(t,1e3),r(n.x,100),r(n.z,100),r(n.yaw,1e3),r(n.vx,100),r(n.vz,100),r(n.yawRate,1e3),r(n.steer,100),r(n.throttle,20),r(n.brake,20),r(n.slide,20),r(n.accel,5),n.gear,r(n.rpm,200),Tx.indexOf(n.surface),r(n.progress,100),r(n.rub,10)]},l5=e=>{let t=e.map(e=>r5(e));return{t:t[1],x:t[2],z:t[3],yaw:t[4],vx:r5(t[5],-120,120),vz:r5(t[6],-120,120),yawRate:r5(t[7],-8,8),steer:r5(t[8],-1,1),throttle:r5(t[9],0,1),brake:r5(t[10],0,1),slide:r5(t[11],0,1),accel:r5(t[12],-90,90),gear:Math.round(r5(t[13],1,8)),rpm:r5(t[14],0,1),surface:Tx[Math.round(r5(t[15],0,4))],progress:t[16],rub:r5(t[17],0,1)}},u5=class e{host;code=``;me=0;people=[];game;running=!1;ears;version;broker=null;guests=new Map;link=null;shift=0;bestTrip=1/0;startAt=0;timer=0;sentAt=0;over=!1;waitFrom=0;selfReady=!1;selfEnded=!1;setOff=!1;constructor(e,t,n,r){this.host=e,this.version=t,this.game=n,this.ears=r,this.timer=window.setInterval(()=>this.tick(),500),addEventListener(`pagehide`,this.bye)}bye=()=>this.leave();static async found(t,n,r,i){let a=new e(!0,n,r,i);a.people=[{id:0,name:t5(t)}];try{for(let e=0;e<5;e++){a.code=a5();let e=a.broker=new xx(n5(a.code));if(await e.open()===`ok`)return e.onnote=e=>a.knock(e),a;e.close()}}catch{}throw a.end(),Error(`offline`)}static async join(t,n,r,i,a){let o=new e(!1,r,i,a),s=o.broker=new xx(`plnygrip-g${a5()}${a5()}`);o.code=t;try{await s.open()}catch{throw o.end(),Error(`offline`)}let c=o.link=new Sx(s,n5(t));return new Promise((e,t)=>{let i=e=>{clearTimeout(l),clearTimeout(u),c.onclose=()=>{},o.end(),t(Error(e))},l=window.setTimeout(()=>i(`failed`),25e3),u=window.setTimeout(()=>i(`nobody`),9e3);c.onclose=()=>i(`failed`),s.onnote=e=>{e.type===`EXPIRE`?i(`nobody`):e.src===c.peer&&(clearTimeout(u),c.note(e))},c.onopen=()=>c.send({k:`hi`,name:t5(n),version:r}),c.onmessage=t=>{let n=t;n?.k===`no`?i(n.why===`full`?`full`:`version`):n?.k===`room`&&(clearTimeout(l),s.close(),c.onclose=()=>{o.over||(o.end(),a.closed(`closed`))},c.onmessage=e=>o.fromHost(e),o.fromHost(n),e(o))},c.call()})}get now(){return performance.now()/1e3+this.shift}get raceTime(){return this.setOff?this.now-this.startAt:null}get awaited(){return this.host?[...this.guests.values()].filter(e=>e.playing&&!e.ready).map(e=>e.name):[]}get total(){return Math.min(wx,this.people.length+(this.game.mode===`timed`?0:this.game.bots))}knock(e){let t=e.src;if(!t||this.over)return;let n=this.guests.get(t);if(!n){if(e.type!==`OFFER`||this.guests.size>12)return;let r=new Sx(this.broker,t),i=n={id:-1,name:``,link:r,ready:!1,playing:!1,ended:!1};this.guests.set(t,i),r.onclose=()=>this.gone(t),r.onmessage=e=>this.fromGuest(i,e),setTimeout(()=>{i.id<0&&r.close()},3e4)}n.link.note(e)}gone(e){let t=this.guests.get(e);t&&(this.guests.delete(e),t.id<0||this.over||(this.list(),t.playing&&(this.ears.left(t.id),this.each(e=>e.link.send({k:`left`,id:t.id})),this.check())))}each(e){for(let t of this.guests.values())t.id>0&&e(t)}list(){this.people=[this.people[0],...[...this.guests.values()].filter(e=>e.id>0).map(({id:e,name:t})=>({id:e,name:t}))].sort((e,t)=>e.id-t.id),this.each(e=>e.link.send({k:`room`,you:e.id,people:this.people,game:this.game,running:this.running})),this.ears.room()}fromGuest(e,t){if(!t||typeof t!=`object`)return;if(t.k===`hi`){if(e.id>0)return;if(t.version!==this.version){e.link.send({k:`no`,why:`version`}),setTimeout(()=>e.link.close(),500);return}let n=new Set([...this.guests.values()].map(e=>e.id)),r=1;for(;n.has(r);)r++;if(r>=wx){e.link.send({k:`no`,why:`full`}),setTimeout(()=>e.link.close(),500);return}e.id=r,e.name=t5(t.name),this.list();return}if(e.id<0)return;if(t.k===`ping`){e.link.shout({k:`pong`,t:t.t,now:this.now});return}if(t.k===`bye`){e.link.close();return}if(t.k===`ready`){e.ready=!0,this.check();return}if(!e.playing)return;let n=t=>this.each(n=>{n!==e&&n.link.send(t)});if(t.k===`s`&&Array.isArray(t.c))for(let n of t.c.slice(0,1))Array.isArray(n)&&n.length===18&&this.ears.told(e.id,l5(n));if(t.k===`b`){let r={x:r5(t.x,-3,3),z:r5(t.z,-4,4),hard:r5(t.hard,0,1)};this.ears.blow(e.id,r),n({k:`b`,id:e.id,...r})}if(t.k===`touch`&&this.ears.touch(e.id,Math.round(r5(t.b,0,wx-1))),t.k===`score`){let r=this.score(t,e.id);this.ears.score(r),n({k:`score`,...r}),r.end!==null&&(e.ended=!0,this.check())}}score(e,t){return{id:t,done:r5(e.done,0,999),total:r5(e.total,0,999),off:e.off===!0,best:i5(e.best),last:i5(e.last),finish:i5(e.finish),over:i5(e.over),gates:r5(e.gates,0,9999),clock:r5(e.clock,0,999),end:i5(e.end)}}choose(e){this.game=e,this.host&&this.list()}start(){if(!this.host)return;let e=new Set(this.people.map(e=>e.id)),t=this.people.map(e=>({...e,human:!0}));if(this.game.mode!==`timed`)for(let n=1;n<wx&&t.length<this.total;n++)e.has(n)||t.push({id:n,name:hx[n][0],human:!1});this.running=!0,this.setOff=this.selfReady=this.selfEnded=!1,this.waitFrom=performance.now(),this.each(e=>{e.ready=e.ended=!1,e.playing=!0,e.link.send({k:`prepare`,game:this.game,seats:t})}),this.list(),this.ears.prepare(this.game,t.map(e=>({...e,by:e.id===0?`me`:e.human?`net`:`ai`})))}check(){if(!this.host||!this.running)return;let e=[...this.guests.values()].filter(e=>e.playing);if(!this.setOff&&this.selfReady&&(e.every(e=>e.ready)||performance.now()-this.waitFrom>45e3)&&(this.startAt=this.now+6.6,this.setOff=!0,this.each(e=>e.link.send({k:`go`,at:this.startAt})),this.ears.go()),this.setOff&&this.selfEnded&&e.every(e=>e.ended)){this.running=!1;for(let t of e)t.playing=!1;this.list()}}out(e,t){this.each(n=>n.link.send({k:`out`,id:e,t}))}tag(e,t){this.each(n=>n.link.send({k:`tag`,id:e,held:t}))}fromHost(e){if(!e||typeof e!=`object`)return;let t=Math.round(r5(e.id,0,wx-1));if(e.k===`room`&&(this.me=Math.round(r5(e.you,1,wx-1)),this.people=s5(e.people),this.game=o5(e.game??{}),this.running=e.running===!0,this.ears.room()),e.k===`pong`){let t=performance.now()/1e3,n=t-r5(e.t,0,1e9);n>=0&&n<this.bestTrip?(this.bestTrip=n,this.shift=r5(e.now,0,1e9)+n/2-t):this.bestTrip+=4e-4}if(e.k===`prepare`){let t=new Set,n=(Array.isArray(e.seats)?e.seats:[]).slice(0,wx).map(e=>({id:Math.round(r5(e?.id,0,wx-1)),name:t5(e?.name),human:e?.human===!0})).filter(e=>!t.has(e.id)&&t.add(e.id));if(!t.has(this.me))return;this.running=!0,this.setOff=!1,this.game=o5(e.game??{}),this.ears.prepare(this.game,n.map(e=>({...e,by:e.id===this.me?`me`:`net`})))}if(e.k===`go`&&(this.startAt=r5(e.at,0,1e9),this.setOff=!0,this.ears.go()),e.k===`s`&&Array.isArray(e.c)){for(let t of e.c.slice(0,wx))if(Array.isArray(t)&&t.length===18){let e=Math.round(r5(t[0],0,wx-1));e!==this.me&&this.ears.told(e,l5(t))}}e.k===`b`&&t!==this.me&&this.ears.blow(t,{x:r5(e.x,-3,3),z:r5(e.z,-4,4),hard:r5(e.hard,0,1)}),e.k===`score`&&t!==this.me&&this.ears.score(this.score(e,t)),e.k===`out`&&this.ears.out(t,r5(e.t,0)),e.k===`left`&&this.ears.left(t),e.k===`tag`&&this.ears.tag(t,(Array.isArray(e.held)?e.held:[]).slice(0,wx).map(e=>Array.isArray(e)?[r5(e[0],0,7),r5(e[1],0,9999)]:[0,0])),e.k===`bye`&&this.link?.close()}ready(){this.host?(this.selfReady=!0,this.check()):this.link?.send({k:`ready`})}cars(e,t,n){let r=performance.now();if(r-this.sentAt<38)return;this.sentAt=r;let i=e.filter(e=>e.by!==`net`&&e.out===null).map(e=>c5(e,n));if(!this.host){this.link?.shout({k:`s`,c:i});return}let a=e.filter(e=>e.by===`net`&&e.out===null).map(e=>t(e.id)).filter(e=>e!==null);this.each(e=>{e.playing&&e.link.shout({k:`s`,c:[...i,...a.filter(t=>t[0]!==e.id)]})})}static repack(e,t){let n=t.told;return n?[e,n.t,n.x,n.z,n.yaw,n.vx,n.vz,n.yawRate,n.steer,n.throttle,n.brake,n.slide,n.accel,n.gear,n.rpm,Tx.indexOf(n.surface),n.progress,n.rub]:null}blow(e,t){let n={k:`b`,id:e,x:t.x,z:t.z,hard:t.hard};this.host?this.each(e=>e.link.send(n)):this.link?.send(n)}scored(e){this.host?(this.each(t=>t.link.send({k:`score`,...e})),e.id===this.me&&e.end!==null&&(this.selfEnded=!0,this.check())):this.link?.send({k:`score`,...e})}touched(e){this.link?.send({k:`touch`,b:e})}tick(){if(this.over)return;this.host?this.check():this.link?.shout({k:`ping`,t:performance.now()/1e3});let e=performance.now()-4e4;if(this.host)for(let t of[...this.guests.values()])t.id>0&&t.link.heard<e&&t.link.close();else this.link?.open&&this.link.heard<e&&this.link.close()}end(){this.over=!0,clearInterval(this.timer),removeEventListener(`pagehide`,this.bye),this.broker?.close(),this.link?.close()}leave(){this.over||(this.over=!0,this.each(e=>{e.link.send({k:`bye`}),e.link.close()}),this.link?.send({k:`bye`}),this.end())}},d5=class{rpm=5e3;load=0;cut=0;rate;phase=0;now=5e3;gas=0;seed;age;power;trim;late;order;n;next=0;shift=0;pipe;at=0;size;damp=[0,0];slow=[0,0];wander=0;wander2=0;hiss=0;bang=0;bank=0;air=[0,0,0,0];gear=0;out=[0,0];constructor(e,t,n=10){let r=this.n=n,i=r===8?1.75:1;this.order=r===8?[0,4,5,1,6,2,3,7]:[0,5,4,9,1,6,2,7,3,8],this.rate=e,this.seed=t*7919+17,this.age=new Float64Array(r).fill(1),this.power=new Float64Array(r),this.trim=new Float64Array(r),this.late=new Float64Array(r);for(let e=0;e<r;e++)this.trim[e]=.86+this.random()*.28,this.late[e]=(this.random()-.5)*.007;this.size=[Math.round(e*.00236*i),Math.round(e*.00259*i)],this.pipe=this.size.map(e=>new Float64Array(e))}random(){return this.seed=(this.seed*1664525+0x3c6ef35f)%4294967296,this.seed/4294967296}step(){let e=this.rate,t=this.random()*2-1;this.gas+=((this.cut>0?0:this.load)-this.gas)*(90/e),this.wander+=(t*26-this.wander)*(9/e),this.wander2+=(t*9-this.wander2)*(140/e),this.now+=(this.rpm-this.now)*(70/e);let n=this.now*(1+this.wander*.02+this.wander2*.006),r=n/120/e;if(this.phase+=r,this.phase>=(this.next+1)/this.n+this.shift){let e=this.order[this.next],t=this.trim[e];this.gas>.25?t*=(.35+this.gas*.65)*(.92+this.random()*.16):(t*=.16+this.random()*.2,this.random()<.035&&this.now>(this.n===8?4200:8500)&&(t=1.7+this.random(),this.bang=1,this.bank=e<this.n/2?0:1)),this.power[e]=t*(this.cut>0&&this.random()<.7?.12:1),this.age[e]=0,++this.next===this.n&&(this.next=0,--this.phase),this.shift=this.late[this.order[this.next]]*(.7+this.random()*.6)}let i=[0,0],a=1/(16e-5+.35/n/6),o=1/(1.9/n);for(let n=0;n<this.n;n++){let r=this.age[n];if(r>.02)continue;let s=r*a,c=r*o,l=this.power[n]*(s*Math.exp(1-s)+.28*c*Math.exp(1-c));i[n<this.n/2?0:1]+=l*(1+t*.22),this.age[n]=r+1/e}this.bang*=1-95/e,this.hiss+=(t-this.hiss)*.35;for(let t=0;t<2;t++){let n=this.pipe[t],r=this.at%this.size[t],a=n[r];this.damp[t]+=(a-this.damp[t])*.62;let o=i[t]-this.damp[t]*.5+(t===this.bank?this.bang*this.hiss*1.3:0);o=Math.tanh(o*(.75+this.gas*.5))+.12*o,n[r]=o;let s=o+this.hiss*Math.abs(o)*(.18+this.gas*.16);this.slow[t]+=(s-this.slow[t])*(170/e)*6.283,this.out[t]=s-this.slow[t]}this.at++;let s=(i[0]+i[1])*this.gas,c=this.air,l=3832.63/e;c[0]+=l*c[1],c[1]+=l*((s-c[3])*.55-c[0]-c[1]*.42),c[3]+=(s-c[3])*(60/e),this.gear=(this.gear+n/60*6.7/e)%1;let u=c[1]*.5+Math.sin(6.283*this.gear)*(1+.5*this.wander2)*.012*(.4+this.now/17e3),d=this.out[0],f=this.out[1],p=.42;this.out[0]=(d*.8+f*.45+u)*p,this.out[1]=(f*.8+d*.45+u)*p}},f5=()=>`const Model = ${d5.toString()};
registerProcessor('engine', class extends AudioWorkletProcessor {
  constructor(o) { super(); this.m = new Model(sampleRate * 2, o.processorOptions.seed); this.f = [0, 0, 0, 0]; this.port.onmessage = (e) => { if (e.data.cylinders) this.m = new Model(sampleRate * 2, o.processorOptions.seed, e.data.cylinders); else Object.assign(this.m, e.data); }; }
  process(_, outs) { const m = this.m, [l, r = l] = outs[0], f = this.f;
    for (let i = 0; i < l.length; i++) { for (let k = 0; k < 2; k++) { m.step(); for (let c = 0; c < 2; c++) { f[c] += (m.out[c] - f[c]) * .55; f[c + 2] += (f[c] - f[c + 2]) * .55; } } l[i] = f[2]; r[i] = f[3]; }
    return true; } });`,p5={10:[4600,12800],8:[1900,6700]},m5=class{ctx=null;master;volume=.7;noise;engineBus;engine=null;rivals=[];wind;squeal;squealTone;rumble;gravel;people;cylinders=10;gear=1;cut=0;load=0;wake(){this.ctx&&this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{})}start(){if(this.ctx){this.wake();return}let e=navigator.audioSession;e&&(e.type=`playback`);let t=this.ctx=new AudioContext;this.master=t.createGain(),this.master.gain.value=0;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,this.master.connect(n).connect(t.destination),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=t.createBuffer(2,t.sampleRate*.9,t.sampleRate);for(let e=0;e<2;e++){let n=i.getChannelData(e);for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*Math.exp(-e/(t.sampleRate*.16))*(e<t.sampleRate*.018?0:1)}let a=t.createConvolver(),o=t.createGain();a.buffer=i,o.gain.value=.22,this.engineBus=t.createGain(),this.engineBus.connect(this.master),this.engineBus.connect(a).connect(o).connect(this.master);let s=URL.createObjectURL(new Blob([f5()],{type:`text/javascript`}));t.audioWorklet.addModule(s).then(()=>{this.engine=this.motor(!0,1),this.rivals=[this.motor(!1,2),this.motor(!1,3)],this.fit(this.cylinders)}).catch(e=>console.error(`engine sound`,e)).finally(()=>URL.revokeObjectURL(s));let c=(e,n,r)=>{let i=t.createBufferSource();i.buffer=this.noise,i.loop=!0;let a=t.createBiquadFilter();a.type=e,a.frequency.value=n,a.Q.value=r;let o=t.createGain();return o.gain.value=0,i.connect(a).connect(o).connect(this.master),i.start(0,Math.random()),{g:o,b:a}};this.wind=c(`bandpass`,520,.35).g;let l=c(`bandpass`,980,14);this.squeal=l.g,this.squealTone=l.b,this.rumble=c(`lowpass`,95,2).g,this.gravel=c(`bandpass`,1900,.5).g,this.people=c(`bandpass`,760,.8).g}fit(e){this.cylinders=e;for(let t of[this.engine,...this.rivals])t?.fit(e)}motor(e,t){let n=this.ctx,r=new AudioWorkletNode(n,`engine`,{numberOfInputs:0,outputChannelCount:[2],processorOptions:{seed:t}}),i=n.createBiquadFilter(),a=n.createBiquadFilter(),o=n.createBiquadFilter(),s=n.createGain();i.type=`lowshelf`,i.frequency.value=260,i.gain.value=5,a.type=`highshelf`,a.frequency.value=2400,a.gain.value=e?3.5:1,o.type=`lowpass`,o.frequency.value=e?8500:3800,s.gain.value=0,r.connect(i).connect(a).connect(o).connect(s).connect(this.engineBus);let c=10;return{fit:t=>{c=t,r.port.postMessage({cylinders:t}),o.frequency.value=(e?8500:3800)*(t===8?.72:1)},set:(e,t,i,a=1,o=0)=>{r.port.postMessage({rpm:(p5[c][0]+e*p5[c][1])*a,load:t,cut:o}),s.gain.setTargetAtTime(i,n.currentTime,.03)}}}update(e,t,n,r,i,a=0,o={level:1,pitch:1}){if(!this.ctx)return;let s=this.ctx.currentTime;if(this.master.gain.setTargetAtTime(n?this.volume:0,s,.08),!n)return;if(this.people.gain.setTargetAtTime(a*.11*(.75+.25*Math.sin(s*1.3)*Math.sin(s*.47+1)),s,.4),!o){this.engine?.set(0,0,0);for(let e of this.rivals)e.set(0,0,0);for(let e of[this.wind,this.squeal,this.rumble,this.gravel])e.gain.setTargetAtTime(0,s,.1);return}e.gear!==this.gear&&(e.gear>this.gear&&(this.cut=.055),this.gear=e.gear),this.cut=Math.max(0,this.cut-i);let c=this.cut>0?0:e.throttle;this.load+=(c-this.load)*Math.min(1,i*28),this.engine?.set(e.rpm+(e.spin>.1?e.spin*.12:0),this.load,(1.35+e.rpm*.45)*(r?1.1:1)*o.level,o.pitch,this.cut),this.rivals.forEach((e,n)=>{let r=t[n];e.set(r?.car.rpm??0,r?.4+r.car.throttle*.6:0,r?.8/(1+(r.distance/9)**1.7)*o.level:0,r?343/(343-Math.max(-80,Math.min(80,r.closing))):1)});let l=Math.abs(e.speed),u=e.surface===`road`||e.surface===`tar`;this.wind.gain.setTargetAtTime((l/95)**2*(r?.22:.12)*o.level,s,.1),this.squeal.gain.setTargetAtTime(u?Math.min(.55,e.slide*.7)*o.level:0,s,.06),this.squealTone.frequency.setTargetAtTime(780+e.slide*420+Math.random()*60,s,.05),this.rumble.gain.setTargetAtTime((u?0:e.surface===`kerb`?1.5:1.1)*Math.min(1,l/25)*o.level,s,.03),this.gravel.gain.setTargetAtTime(e.surface===`gravel`?.5*Math.min(1,l/20):e.surface===`grass`?.12*Math.min(1,l/20):0,s,.04)}burst(e,t,n){let r=this.ctx,i=r.createBufferSource(),a=r.createBiquadFilter(),o=r.createGain(),s=r.currentTime;i.buffer=this.noise,a.type=`lowpass`,a.frequency.value=e,a.Q.value=3,o.gain.setValueAtTime(n,s),o.gain.exponentialRampToValueAtTime(.001,s+t),i.connect(a).connect(o).connect(this.engineBus),i.start(s,Math.random()),i.stop(s+t)}beep(e){if(!this.ctx)return;let t=this.ctx,n=t.createOscillator(),r=t.createGain(),i=t.currentTime;n.frequency.value=e?1040:520,r.gain.setValueAtTime(.2,i),r.gain.exponentialRampToValueAtTime(.001,i+(e?.7:.25)),n.connect(r).connect(this.master),n.start(),n.stop(i+.8)}crash(e){this.ctx&&(this.burst(420,.4,e*1.6),this.burst(3200,.12,e*.6))}};document.title=`Plný grip 0.14.0`;for(let e of document.querySelectorAll(`[data-version]`))e.textContent=`Verze 0.14.0`;var X=e=>document.getElementById(e),h5=navigator.maxTouchPoints>1&&(matchMedia(`(pointer: coarse)`).matches||/iPad|Macintosh/.test(navigator.userAgent)),g5=!navigator.userAgent.includes(`Electron`),_5={steering:`buttons`,sensitivity:1,autoGas:!0,brake:2,steer:1,stability:!0,traction:!0,guide:!0,level:.92,quality:`high`,volume:.7,records:{},circuit:`harrowmere`,laps:3,rivals:7,ghost:!0,car:`formula`,camera:0,intro:!0,last:`race`,minutes:3,bots:3,name:``},Z={..._5};try{Object.assign(Z,JSON.parse(localStorage.getItem(`plny-grip-2`)??`{}`))}catch{}var v5=()=>localStorage.setItem(`plny-grip-2`,JSON.stringify(Z)),y5=`plny-grip-start`,b5=!1,x5=e=>{h5&&(e?localStorage.setItem(y5,`1`):localStorage.removeItem(y5))};h5&&localStorage.getItem(y5)&&Z.quality===`high`&&(Z.quality=`low`,b5=!0,v5()),x5(!0),addEventListener(`pagehide`,()=>x5(!1));var S5=Z.quality===`high`,C5=new s2({canvas:X(`view`),antialias:!S5,powerPreference:`high-performance`});C5.toneMapping=4,C5.toneMappingExposure=S5?.84:.66,C5.shadowMap.enabled=!0,C5.shadowMap.type=1,C5.info.autoReset=!1,await new Promise(e=>setTimeout(e,30));var w5=await async function(){let e=new lm,t=async(t,n)=>{let r=await e.loadAsync(t.href);return r.wrapS=r.wrapT=o,r.anisotropy=16,n&&(r.colorSpace=gt),r},[n,r,i,a,s,c]=await Promise.all([t(new URL(new URL(`asphalt_diff-DFB1BddS.jpg`,import.meta.url).href,``+import.meta.url),!0),t(new URL(new URL(`asphalt_nor_gl-BBCdLpKS.jpg`,import.meta.url).href,``+import.meta.url),!1),t(new URL(new URL(`asphalt_rough-CyaQobE5.jpg`,import.meta.url).href,``+import.meta.url),!1),t(new URL(new URL(`grass_diff-B_2NqRMV.jpg`,import.meta.url).href,``+import.meta.url),!0),t(new URL(new URL(`grass_nor_gl-CgGDt51v.jpg`,import.meta.url).href,``+import.meta.url),!1),new S6().loadAsync(new URL(new URL(`sky-YzxP7-LP.hdr`,import.meta.url).href,``+import.meta.url).href)]);return c.wrapS=o,c.minFilter=c.magFilter=f,c.generateMipmaps=!1,{asphalt:n,asphaltNormal:r,asphaltRough:i,grass:a,grassNormal:s,sky:c}}(),T5=new Cm(62,1,.12,6500),E5=new ax,e7=new sb(C5,S5),t7=new ex,n7,r7,i7,a7,o7;function s7(e){n7=new ib(e),r7=new x8(n7,C5,S5,w5),i7=new m4(r7.scene,S5),a7=new w8(n7,T5,r7.scene,S5),o7=new cb(r7.scene,n7.half)}s7(ab.find(e=>e.id===Z.circuit)??ab[0]);var c7=S5?new g2(C5,new pr(1,1,{type:S})):null,l7=new p2(h4),u7=S5?new T6(r7.scene,T5):null,d7=S5?new E6(C5,r7.scene):null;c7&&u7&&(c7.addPass(u7),c7.addPass(new b2(new V(256,256),.12,.55,1.7)),c7.addPass(new v2),c7.addPass(l7));var f7=h5?S5?1.4:1.7:S5?2:1.5,p7=f7;function m7(){let e=innerWidth,t=innerHeight;C5.setPixelRatio(Math.min(devicePixelRatio,p7)),C5.setSize(e,t,!1),c7?.setPixelRatio(C5.getPixelRatio()),c7?.setSize(e,t),T5.aspect=e/t,T5.updateProjectionMatrix()}addEventListener(`resize`,m7),m7(),T5.layers.enable(1);var h7=new T2,g7=new m5,Q,_7=[],v7=[],y7=0,$=`menu`,b7=0,x7=0,S7=0,C7=0,w7=0,T7=0,E7={},e9=location.hash.includes(`test`),t9={t:0,tempo:1,paused:!1,shot:0,next:0,near:0},n9=[`přenos`,`u trati`,`vrtulník`,`z auta`,`za autem`],r9=[1,2,4,.5,.25],i9=new Cm(30,3.2,1,900),a9=new pr(S5?768:448,S5?240:140,{type:S,samples:S5?2:0});a9.texture.wrapS=o,a9.texture.repeat.x=-1,a9.texture.offset.x=1,i9.layers.enable(2);var o9=0;function s9(){if(++o9%3)return;let e=_7[0].root;i9.position.set(0,1.12,-2.7).applyMatrix4(e.matrixWorld),i9.lookAt(new H(0,.75,-20).applyMatrix4(e.matrixWorld));let t=C5.shadowMap.autoUpdate;C5.shadowMap.autoUpdate=!1,C5.setRenderTarget(a9),C5.clear(),C5.render(r7.scene,i9),C5.setRenderTarget(null),C5.shadowMap.autoUpdate=t}var c9=e=>({mode:e,car:Z.car,circuit:Z.circuit,laps:Z.laps,minutes:Z.minutes,bots:Z.bots,level:Number(Z.level)}),l9=c9(`race`),u9=null,d9=!1,f9=!1,p9=()=>`${n7.circuit.id}-${l9.car}`,m9=()=>`timed-${p9()}-${l9.level}`;async function h9(e){let t=ab.find(t=>t.id===e)??ab[0];if(t!==n7.circuit){X(`loading`).querySelector(`span`).textContent=`Připravuji ${t.name}`,X(`lights`).replaceWith(X(`lights`).cloneNode(!0)),X(`loading`).hidden=!1,await new Promise(e=>setTimeout(e,80));for(let e of _7)r7.scene.remove(e.root),b9(e.root);_7=[],g9&&(r7.scene.remove(g9.root),b9(g9.root)),g9=null,b8(r7.scene,Object.values(w5)),s7(t),d7&&(d7.scene=r7.scene),Cw(),tw(),X(`loading`).hidden=!0}}var g9=null,_9=null,v9=[];function y9(){g9&&(r7.scene.remove(g9.root),b9(g9.root)),g9=_9=null,v9.length=0,t7.load(p9()),Q.mode===`practice`&&(g9=new(l9.car===`coupe`?x6:n6)(0x9fc4e8,0xe8f2fb,81),_9=ix(Q.player.car),g9.root.visible=!1,g9.root.traverse(e=>{let t=e;if(!t.isMesh)return;t.castShadow=t.receiveShadow=!1;let n=t.material;n.transparent?t.visible=!1:v9.includes(n)||(n.transparent=!0,n.opacity=.34,v9.push(n))}),r7.scene.add(g9.root))}function b9(e){e.traverse(e=>{let t=e;if(t.isMesh){t.geometry.dispose();for(let e of[t.material].flat())for(let t of[...Object.values(e),e.userData.decal])t instanceof ur&&!t.isRenderTargetTexture&&t.dispose()}})}function x9(e,t){l9=e,d9=!1;let n=e.mode;for(let e of _7)r7.scene.remove(e.root),b9(e.root);let r=e.car===`coupe`,i=r?e4:E2;n7.spec!==i&&(n7.use(i),r7.trace(n7)),g7.fit(r?8:10),Q=new vx(n7,n,e.level,Z,e.laps,Z.rivals,{seats:t,minutes:e.minutes}),Q.remote=!!t&&!u9?.host,_7=Q.drivers.map((e,t)=>{let n=new(r?x6:n6)(e.color,e.second,[81,7,22,34,45,58,63,90][e.id],t===0);r7.scene.add(n.root);for(let e of n.mirrors)e.material.map=a9.texture;return n}),Q.drivers.forEach((e,t)=>_7[t].update(e.car,0,!1)),v7=Q.drivers.map(e=>e.car),y7=0,i7.clear(),E5.reset(Q),a7.podium.visible=!1,r7.follow(_7[0].root.position,T5.position),d7?.wear(_7.map(e=>e.root)),y9(),o7.meet(Q),S7=T7=x7=0,nw.set(0,0,0),sw=!1}function S9(e,t=null){for(let t of[`home`,`setup`,`stop`,`results`,`options`,`friends`,`lobby`])X(t).hidden=t!==e;X(`menu`).hidden=e===null,X(`menu`).style.pointerEvents=e===`setup`?`none`:``,X(`hud`).hidden=e!==null||t!==null,X(`caption`).hidden=X(`skip`).hidden=t!==`caption`,X(`replay`).hidden=t!==`replay`}function C9(e,t){X(`caption`).children[0].textContent=e,X(`caption`).children[1].textContent=t}var w9=!1;async function T9(e){if(!w9){w9=!0,f9=!1,Z.last=e,v5(),g7.start(),Z.steering===`tilt`&&h7.enableTilt(),x5(!0),EC();try{await h9(Z.circuit)}finally{w9=!1}x9(c9(e)),h7.release(),b7=0,e!==`practice`&&Z.intro&&(!e9||E7.intro)?($=`intro`,C9(n7.circuit.name,{race:`${yS(Q.laps)}, ${Q.drivers.length} aut
Startuješ z ${Q.order.indexOf(Q.player)+1}. místa`,knockout:`${Q.drivers.length} aut
Po každém kole vypadne poslední`,timed:`Každá brána ti přidá čas
Jeď, dokud nedojde`,tag:`${l9.minutes} ${l9.minutes<5?`minuty`:`minut`}, ${Q.drivers.length} aut
Nenech si dát babu`,practice:``}[e]),S9(null,`caption`)):(E9(),e===`practice`&&bC(`JEĎ!`,1.5))}}function E9(){$=`race`,b7=0,sw=!1,S9(null)}function eS(){$===`intro`?E9():$===`podium`&&($=`done`,eT(),S9(`results`))}function tS(e,t,n=!0){let r=_7[e].damage.add(t),i=Q.drivers[e];n&&i7.strike(v7[e],t,[i.color,i.second],r)}function nS(){$=`replay`,y7=0,v7=Q.drivers.map(e=>ix(e.car)),a7.podium.visible=!1;for(let e of _7)e.root.visible=!0;Object.assign(t9,{tempo:1,paused:!1}),rS(0),X(`tempo`).textContent=`1×`,X(`play`).textContent=`Pauza`,S9(null,`replay`)}function rS(e){t9.t=e,t9.next=0,t9.near=0;for(let e of _7)e.damage.reset();for(i7.clear(),a7.restart(),sw=!1,E5.play(e,v7);t9.next<E5.events.length&&E5.events[t9.next].t<=e;){let e=E5.events[t9.next++];tS(e.car,e.blow,!1)}}function iS(){rS(1/0),i7.clear(),aS(),$=`done`,eT(),S9(`results`)}function aS(){y7=0;let e=Q.order.slice(0,3),t=Q.drivers;v7=t.map(e=>ix(e.car)),t.forEach((t,n)=>{let r=e.indexOf(t);_7[n].root.visible=r>=0,r>=0&&a7.park(v7[n],r)}),y7=t.indexOf(e[0]),a7.crown(e.map(e=>e.color))}var oS=e=>e.replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),sS=e=>Q.drivers.find(t=>t.id===e),cS=e=>({id:e.id,done:e.done,total:e.total,off:e.off,best:e.best,last:e.last,finish:e.finish,over:e.over,gates:e.gates,clock:e.clock,end:e===Q.player?Q.endedAt:null}),lS={room:()=>{X(`lobby`).hidden?X(`results`).hidden||gS():hS()},prepare:(e,t)=>{(async()=>{f9=!1,w9=!0,g7.start(),x5(!0),EC();try{await h9(e.circuit)}finally{w9=!1}u9&&(x9(e,t),f9=!0,h7.release(),b7=0,$=`race`,S9(null),Q.time=-6.6,u9.ready())})()},go:()=>{},told:(e,t)=>{let n=f9?sS(e):void 0;n&&n.by===`net`&&t.t<Q.time+2&&(!n.told||t.t>n.told.t)&&(n.told=t)},score:e=>{let t=f9?sS(e.id):void 0;if(!t||t.by!==`net`)return;let n=t.finish===null&&e.finish!==null;Object.assign(t,{done:e.done,total:e.total,off:e.off,best:e.best,last:e.last,finish:e.finish,over:e.over,gates:e.gates,clock:e.clock}),n&&Q.mode===`race`&&$===`race`&&Q.player.finish===null&&bC(`${t.name} je v cíli`,2.5)},blow:(e,t)=>{let n=f9?sS(e):void 0;n&&n.by===`net`&&n.car.blows.length<12&&(n.car.blows.push(t),n.car.hit=t.hard)},out:(e,t)=>{let n=f9?sS(e):void 0;n&&Q.drop(n,t)},tag:(e,t)=>{let n=f9?sS(e):void 0;if(n){for(let[e,n]of t){let t=sS(e);t&&(t.held=n)}Q.tag(n)}},touch:(e,t)=>{let n=sS(e),r=sS(t);f9&&n&&r&&Math.hypot(n.car.x-r.car.x,n.car.z-r.car.z)<9&&Q.contact(n,r)},left:e=>{let t=f9?sS(e):void 0;t&&(t.human=!1,u9?.host&&(t.by=`ai`),$===`race`&&bC(`${t.name} odešel`,2.5))},closed:()=>{u9=null,f9=!1,$!==`menu`&&($=`menu`,CS()),fS(`Spojení se zakladatelem hry skončilo.`)}};function uS(){let e=Q.player,t=$===`race`;for(let n of Q.news.splice(0))if(n.kind===`touch`){let t=n.a===e?n.b:n.b===e?n.a:null;f9&&t&&u9?.touched(t.id)}else f9&&n.d.by!==`net`&&n.kind!==`tag`&&n.kind!==`out`&&u9?.scored(cS(n.d)),n.kind===`out`&&(f9&&u9?.host&&u9.out(n.d.id,n.d.out??Q.time),t&&(bC(n.d===e?`VYPADL JSI`:Q.alive.length===1&&Q.alive[0]===e?`VYHRÁL JSI!`:`Vypadl ${n.d.name}`,2.5),g7.beep(!1))),n.kind===`tag`&&(f9&&u9?.host&&u9.tag(n.d.id,Q.drivers.map(e=>[e.id,e.held])),t&&(bC(n.d===e?`MÁŠ BABU!`:n.from===e?`Babu má ${n.d.name}`:``,2),n.d===e||n.from===e)&&g7.beep(n.d!==e)),n.kind===`gate`&&n.d===e&&t&&(bC(`+${n.plus.toFixed(0)} s`,1.2),g7.beep(!0)),n.kind===`over`&&n.d===e&&t&&bC(`ČAS VYPRŠEL`,3);f9&&!d9&&Q.endedAt!==null&&(d9=!0,u9?.scored(cS(e)))}var dS={nobody:`Hru s tímhle kódem nikdo nemá. Zkontroluj písmena.`,offline:`Nejde se připojit k internetu.`,failed:`Počítače se nedokázaly spojit. Zkuste to znovu, nebo ať hru založí ten druhý.`,full:`Hra už je plná, vejde se do ní osm hráčů.`,version:`Každý máte jinou verzi hry. Stáhněte si oba stejnou.`};function fS(e=``){u9?.leave(),u9=null,f9=!1,e7.look(`car`),X(`myname`).value=Z.name,X(`trouble`).textContent=e;for(let e of[`found`,`join`])X(e).disabled=!1;S9(`friends`)}async function pS(e){g7.start(),Z.steering===`tilt`&&h7.enableTilt();let t=Z.name=t5(X(`myname`).value);v5();for(let e of[`found`,`join`])X(e).disabled=!0;X(`trouble`).textContent=`Spojuji…`;try{let n=await e(t);if(X(`friends`).hidden){n.leave();return}u9=n,hS()}catch(e){fS(dS[e.message]??dS.failed)}}var mS=()=>c9(Z.last===`practice`?`race`:Z.last);function hS(){if(!u9)return;$=`menu`;let e=u9.game,t=u9;X(`code`).textContent=t.code;let n=[...t.people.map(e=>({...e,bot:!1}))];for(let e=1;e<hx.length&&n.length<t.total;e++)n.some(t=>t.id===e)||n.push({id:e,name:`Počítač`,bot:!0});X(`people`).innerHTML=n.map(e=>`<li class="${e.bot?`bot`:``}"><i style="background:#${hx[e.id][1].toString(16).padStart(6,`0`)}"></i>${oS(e.name)}${e.id===t.me?` (ty)`:e.id===0?` (zakladatel)`:``}</li>`).join(``)+(t.people.length<2?`<li class="empty">Čekám na kamarády…</li>`:``),X(`what`).innerHTML=`<b>${nC[e.mode].name}</b><span>${[SS[e.car].name,ab.find(t=>t.id===e.circuit)?.name,e.mode===`race`?yS(e.laps):e.mode===`tag`?`${e.minutes} ${e.minutes<5?`minuty`:`minut`}`:``].filter(Boolean).join(`, `)}</span>`,X(`change`).hidden=X(`launch`).hidden=!t.host,X(`waiting`).textContent=t.running?`Závod ještě běží.`:t.host?t.total<2&&e.mode!==`timed`?`Počkej na kamaráda, nebo přidej auta řízená počítačem.`:``:`Závod spustí zakladatel hry.`,X(`launch`).disabled=t.total<2&&e.mode!==`timed`,S9(`lobby`)}function gS(){X(`again2`).textContent=u9?`Zpět do místnosti`:`Jet znovu`,X(`watch`).hidden=!!u9,X(`leave2`).textContent=X(`leave`).textContent=u9?`Opustit hru`:`Hlavní menu`,X(`again`).hidden=!!u9}function _S(){gS(),$===`race`?($=`pause`,S9(`stop`)):$===`pause`&&($=`race`,S9(null))}function vS(){u9?.leave(),u9=null,f9=!1,$=`menu`,b7=0,CS(),lC()}var yS=e=>`${e} ${e===1?`kolo`:e<5?`kola`:`kol`}`,bS=e=>`${(e/1e3).toFixed(1).replace(`.`,`,`)} km`,xS={formula:sx,coupe:ox,harrowmere:px,stonefield:mx,race:ux,knockout:cx,timed:fx,tag:dx,practice:lx},SS={formula:{name:`Formule`,short:`0 až 100 za 2,4 s`,about:`V zatáčkách drží jako přilepená, ale chce rychlé ruce.`,spec:E2,color:0xa50c10,second:0xe6dac0},coupe:{name:`Závodní kupé`,short:`0 až 100 za 3,1 s`,about:`Těžší auto s pořádným motorem. Brzdi dřív a z výjezdu ho nech jet.`,spec:e4,color:0xa50c10,second:0xe6dac0}};function CS(){let{about:e,spec:t,color:n,second:r}=SS[Z.car],i=Math.cbrt(t.power/t.drag),a=new(Z.car===`coupe`?x6:n6)(n,r,81,!0);for(let e of a.mirrors)e.material.color.set(4871261);e7.show(a,new s4(n7)),X(`carabout`).textContent=e,X(`stats`).innerHTML=[[`Rychlost`,Math.min(1,i/95),`${Math.round(Math.min(i,95)*3.6)} km/h`],[`Zrychlení`,t.traction/12.5,``],[`Přilnavost`,Math.min(1,(t.grip+t.gripAero*3600)/40),``],[`Brzdy`,(t.brake+t.brakeAero*3600)/22,``]].map(([e,t,n])=>`<div><dt>${e}<span>${n}</span></dt><dd><i style="width:${Math.round(t*100)}%"></i></dd></div>`).join(``)}var wS=new Map,TS=()=>ab.find(e=>e.id===Z.circuit)??ab[0],ES=e=>{let t=wS.get(e.id);return t||wS.set(e.id,t=tb(e).length*.5),t},eC=(e,t)=>Z.records[`${e}-${t}`],tC=e=>`${e} ${e===1?`soupeř`:e<5?`soupeři`:`soupeřů`}`,nC={race:{name:`Závod`,short:`Závod`,about:`Kdo první dojede všechna kola, vyhrál.`,ask:`Jaký závod?`},knockout:{name:`Vyřazovací závod`,short:`Vyřazovák`,about:`Po každém kole vypadne poslední. Zbude jen vítěz.`,ask:`Kdo proti tobě?`},timed:{name:`Závod s časem`,short:`S časem`,about:`Každá brána ti přidá pár vteřin. Jak daleko dojedeš?`,ask:`Kolik času dostaneš?`},tag:{name:`Honička`,short:`Honička`,about:`Komu dali babu, musí do někoho ťuknout.`,ask:`Jaká honička?`},practice:{name:`Trénink`,short:`Trénink`,about:`Sám na trati proti duchovi svého nejlepšího kola.`,ask:``}},rC={mode:{name:`Hra`,ask:`Co si zahraješ?`},car:{name:`Auto`,ask:`Čím pojedeš?`},circuit:{name:`Okruh`,ask:`Kde pojedeš?`},rules:{name:`Pravidla`,ask:``}},iC={"0.86":`Brzdí brzy a nechají tě předjet.`,"0.92":`Jedou svižně a každou tvou chybu využijí.`,"0.98":`Jedou na hraně, o vítězství se musíš poprat.`},aC=`race`,oC=`mode`,sC=!1,cC=()=>aC===`practice`?[`mode`,`car`,`circuit`]:[`mode`,`car`,`circuit`,`rules`];function lC(){e7.look(`car`),sC=!1,X(`quick`).querySelector(`b`).textContent=nC[Z.last].name,X(`quick`).querySelector(`span`).textContent=`${SS[Z.car].name}, ${TS().name}${Z.last===`race`?`, ${yS(Z.laps)}`:``}`,S9(`home`)}function uC(e,t=`mode`){aC=e,oC=t,pC(),S9(`setup`),document.activeElement!==document.body&&X(`start`).focus()}function dC(){let e=cC(),t=e.indexOf(oC);t<e.length-1?uC(aC,e[t+1]):sC?(Z.last=aC,v5(),u9?.choose(c9(aC)),hS()):T9(aC)}function fC(){let e=cC(),t=e.indexOf(oC);t?uC(aC,e[t-1]):sC?hS():lC()}function pC(){let e=cC(),t=e.indexOf(oC),n=TS();X(`setup`).dataset.step=oC,X(`setup`).dataset.mode=aC,X(`setup`).dataset.shared=String(sC),X(`ask`).textContent=rC[oC].ask||nC[aC].ask,X(`start`).textContent=t<e.length-1?`Dál`:sC?`Hotovo`:aC===`practice`?`Na trať`:`Na start`,e7.look(oC===`mode`?`car`:oC,n);for(let e of X(`modes`).querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.dataset.mode===aC)),e.hidden=sC&&e.dataset.mode===`practice`;X(`steps`).replaceChildren(...e.map((e,r)=>{let i=document.createElement(`li`),a=document.createElement(`button`);return a.textContent=e===`mode`&&r<t?nC[aC].short:e===`car`&&r<t?SS[Z.car].name:e===`circuit`&&r<t?n.name:rC[e].name,r<t&&(a.className=`done`),r===t&&a.setAttribute(`aria-current`,`step`),a.onclick=()=>uC(aC,e),i.append(a),i}));for(let e of X(`cars`).querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.dataset.car===Z.car));for(let e of X(`circuits`).querySelectorAll(`button`)){let t=eC(e.dataset.circuit,Z.car),r=ab.find(t=>t.id===e.dataset.circuit);e.setAttribute(`aria-pressed`,String(r===n)),e.querySelector(`small`).textContent=t?`${bS(ES(r))}, tvůj rekord ${xC(t)}`:`${bS(ES(r))}, ${r.about[0].toLowerCase()}${r.about.slice(1)}`}let r=e=>`${e} ${e===1?`minutu`:e<5?`minuty`:`minut`}`,i=eC(n.id,Z.car)??ES(n)/(Z.car===`coupe`?n.id===`harrowmere`?29:43:n.id===`harrowmere`?35:54),a=e=>r(Math.max(1,Math.round(i*e/60))),o=sC?Math.max(1,(u9?.people.length??1)+Z.bots-1):Z.rivals,s=Z.records[`timed-${n.id}-${Z.car}-${Z.level}`];X(`long`).textContent=`Zabere to asi ${a(Z.laps)}.`,X(`foesnote`).textContent=aC===`knockout`?`Pojede se nejvýš ${yS(o)}, asi ${a(o)}.`:``,X(`hard`).textContent=aC===`timed`?s?`Tvůj rekord je ${bS(s)}.`:`Rekord ještě nemáš.`:iC[String(Z.level)]??``,X(`levelask`).textContent=aC===`timed`?`Čas navíc`:`Jak dobří jsou`,document.querySelectorAll(`[data-pick=level] button`).forEach((e,t)=>{e.textContent=(aC===`timed`?[`Hodně`,`Středně`,`Málo`]:[`Lehcí`,`Střední`,`Těžcí`])[t]}),_C()}var mC=(e,t,n)=>{let r=document.createElement(`button`);return r.dataset[e]=t,r.innerHTML=`<img src="${xS[t]}" alt=""><span><b>${n}</b><small></small></span>`,r};for(let e of[`race`,`knockout`,`timed`,`tag`,`practice`]){let t=mC(`mode`,e,nC[e].name);t.querySelector(`small`).textContent=nC[e].about,t.onclick=()=>{aC=e,pC()},X(`modes`).append(t)}for(let e of[`formula`,`coupe`]){let t=mC(`car`,e,SS[e].name);t.querySelector(`small`).textContent=SS[e].short,t.onclick=()=>hC(e),X(`cars`).append(t)}for(let e of ab){let t=mC(`circuit`,e.id,e.name);t.onclick=()=>{Z.circuit=e.id,v5(),pC()},X(`circuits`).append(t)}{let e=document.querySelector(`[data-pick=bots]`);for(let t=0;t<hx.length;t++){let n=document.createElement(`button`);n.dataset.value=String(t),n.textContent=String(t),e.append(n)}}function hC(e){Z.car!==e&&(Z.car=e,v5(),CS(),e7.look(oC===`mode`?`car`:oC,TS()),pC())}var gC=()=>hC(Z.car===`coupe`?`formula`:`coupe`);{let e=document.querySelector(`[data-pick=rivals]`);hx.slice(1).forEach(([,t,n],r)=>{let i=document.createElement(`button`),a=e=>`#${e.toString(16).padStart(6,`0`)}`;i.dataset.value=String(r+1),i.setAttribute(`aria-label`,tC(r+1)),i.innerHTML=`<svg viewBox="0 0 40 84"><g fill="#0c1016" stroke="#ffffff59"><rect x="2" y="12" width="9" height="17" rx="2.5"/><rect x="29" y="12" width="9" height="17" rx="2.5"/><rect x="1" y="55" width="11" height="20" rx="2.5"/><rect x="28" y="55" width="11" height="20" rx="2.5"/></g><path d="M18 3h4l3 26 6 6v20l-6 6v18H15V61l-6-6V35l6-6z" fill="${a(t)}"/><path d="M3 4h34v5H3zM6 75h28v6H6z" fill="${a(n)}"/><circle cx="20" cy="42" r="4.5" fill="${a(n)}" stroke="#0c1016" stroke-width="1.5"/></svg><small>${r+1}</small>`,e.append(i)})}function _C(){for(let e of document.querySelectorAll(`[data-pick]`)){let t=String(Z[e.dataset.pick]);for(let n of e.querySelectorAll(`button`))n.setAttribute(`aria-pressed`,String(n.dataset.value===t)),e.dataset.pick===`rivals`&&n.classList.toggle(`in`,Number(n.dataset.value)<=Number(t))}}for(let e of document.querySelectorAll(`[data-pick]`))for(let t of e.querySelectorAll(`button`))t.onclick=()=>{let n=e.dataset.pick;Object.assign(Z,{[n]:typeof _5[n]==`number`?Number(t.dataset.value):t.dataset.value}),v5(),tw(),X(`setup`).hidden?_C():pC(),n===`steering`&&(X(`tiltnote`).textContent=``,Z.steering===`tilt`&&h7.enableTilt().then(e=>{e||(Z.steering=`buttons`,v5(),tw(),_C(),X(`tiltnote`).textContent=`Naklánění iPad nepovolil. Zavři hru, otevři ji znovu a na dotaz odpověz Povolit.`)}))};var vC=()=>{u9?.leave(),u9=null,f9=!1,lC()};function yC(e){let t=e===`ArrowRight`?1:e===`ArrowLeft`?-1:0;if(!X(`home`).hidden)t&&X(t>0&&document.activeElement===X(`solo`)?`together`:`solo`).focus(),e===`Enter`&&document.activeElement===document.body&&X(`quick`).click();else if(!X(`options`).hidden)e===`Escape`&&X(`back`).click();else if(!X(`friends`).hidden||!X(`lobby`).hidden)e===`Escape`&&vC();else if(!X(`setup`).hidden){if(t&&oC===`mode`){let e=Object.keys(nC).filter(e=>!(sC&&e===`practice`));aC=e[(e.indexOf(aC)+t+e.length)%e.length],pC()}else e===`Escape`&&fC(),e===`Enter`&&document.activeElement===document.body&&dC(),t&&oC===`car`&&gC(),t&&oC===`circuit`&&(Z.circuit=ab[(ab.indexOf(TS())+t+ab.length)%ab.length].id,v5(),pC())}}{let e=null,t=0,n=X(`view`);n.addEventListener(`pointerdown`,r=>{$===`menu`&&(e=r.pointerId,t=r.clientX,n.setPointerCapture(e))}),n.addEventListener(`pointermove`,n=>{n.pointerId===e&&(e7.drag(n.clientX-t),t=n.clientX)});for(let t of[`pointerup`,`pointercancel`])n.addEventListener(t,()=>{e=null});n.addEventListener(`wheel`,e=>{$===`menu`&&e7.scale(Math.exp(e.deltaY*8e-4))},{passive:!0})}function bC(e,t){X(`note`).textContent=e,S7=C7+t}var xC=e=>e==null?`–`:`${Math.floor(e/60)}:${(e%60).toFixed(2).padStart(5,`0`)}`;X(`solo`).onclick=()=>{sC=!1,uC(Z.last)},X(`together`).onclick=()=>fS(),X(`quick`).onclick=()=>void T9(Z.last),X(`found`).onclick=()=>void pS(e=>u5.found(e,`0.14.0`,mS(),lS)),X(`join`).onclick=()=>{let e=e5(X(`where`).value);e.length<5?X(`trouble`).textContent=`Kód má 5 znaků.`:pS(t=>u5.join(e,t,`0.14.0`,mS(),lS))},X(`where`).oninput=e=>{let t=e.target;t.value=e5(t.value)},X(`where`).onkeydown=e=>{e.key===`Enter`&&X(`join`).click()},X(`friendsback`).onclick=X(`quitroom`).onclick=vC,X(`change`).onclick=()=>{sC=!0,uC(mS().mode)},X(`launch`).onclick=()=>u9?.start(),X(`copy`).onclick=()=>{navigator.clipboard.writeText(u9?.code??``).then(()=>{X(`copy`).textContent=`Zkopírováno`,setTimeout(()=>{X(`copy`).textContent=`Kopírovat`},1500)},()=>{})},X(`quit`).onclick=()=>window.close(),X(`quit`).hidden=g5,X(`install`).hidden=!g5||!h5||matchMedia(`(display-mode: standalone),(display-mode: fullscreen)`).matches||navigator.standalone===!0,X(`rescue`).hidden=!h5,X(`rescue`).onclick=()=>{_S(),Q.started&&Q.rescue()},X(`ipad`).hidden=!h5,X(`cancel`).onclick=fC,X(`start`).onclick=dC,X(`resume`).onclick=_S,X(`again`).onclick=()=>void T9(Q.mode),X(`again2`).onclick=()=>{u9?(sC=!1,CS(),e7.look(`car`),hS()):T9(Q.mode)},X(`leave`).onclick=X(`leave2`).onclick=vS,X(`pause`).onclick=_S;var SC=`home`;X(`settings`).onclick=()=>{SC=`home`,_C(),S9(`options`)},X(`settings2`).onclick=()=>{SC=`stop`,_C(),S9(`options`)},X(`back`).onclick=()=>{Z.quality===`high`!==S5&&(x5(!1),X(`loading`).hidden=!1,setTimeout(()=>location.reload(),60)),S9(SC)};var CC=()=>{t9.shot=(t9.shot+1)%n9.length,X(`shot`).textContent=`Kamera: ${n9[t9.shot]}`,a7.restart(),sw=!1};X(`skip`).onclick=eS,X(`watch`).onclick=nS,X(`end`).onclick=iS,X(`shot`).onclick=CC,X(`driver`).onclick=()=>{y7=(y7+1)%_7.length,a7.restart(),sw=!1},X(`play`).onclick=()=>{t9.paused=!t9.paused,X(`play`).textContent=t9.paused?`Pustit`:`Pauza`},X(`tempo`).onclick=()=>{t9.tempo=r9[(r9.indexOf(t9.tempo)+1)%r9.length],X(`tempo`).textContent=`${String(t9.tempo).replace(`.`,`,`)}×`},X(`seek`).oninput=e=>rS(Number(e.target.value)/1e3*E5.length);var wC=()=>{Z.camera=(Z.camera+1)%3,sw=!1,v5()};X(`cam`).onclick=wC,h7.press=e=>{$===`menu`?yC(e):$===`intro`||$===`podium`?[`Escape`,`Space`,`Enter`].includes(e)&&eS():$===`replay`?(e===`Escape`&&iS(),e===`KeyC`&&CC()):(e===`Escape`&&_S(),e===`KeyC`&&wC(),e===`KeyR`&&$===`race`&&Q.started&&Q.rescue())};var TC=null;async function EC(){if(!(!h5||TC&&!TC.released))try{TC=await navigator.wakeLock.request(`screen`)}catch{}}for(let e of[`pointerup`,`touchend`])addEventListener(e,()=>g7.wake());for(let e of[`contextmenu`,`gesturestart`])document.addEventListener(e,e=>{h5&&e.preventDefault()});X(`view`).addEventListener(`webglcontextlost`,()=>{h5&&setTimeout(()=>location.reload(),300)}),document.addEventListener(`visibilitychange`,()=>{document.hidden?x5(!1):$===`race`&&EC()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&$===`race`&&!f9&&!location.hash.includes(`test`)&&_S()});for(let e of document.querySelectorAll(`[data-set]`)){let t=e.dataset.set,n=e.type===`checkbox`;n?e.checked=!!Z[t]:e.value=String(Z[t]),e.onchange=()=>{Object.assign(Z,{[t]:n?e.checked:typeof _5[t]==`number`?Number(e.value):e.value}),v5(),tw()}}for(let e of document.querySelectorAll(`[data-pad]`)){let t=e.dataset.pad,n=n=>r=>{r.preventDefault(),h7.touch[t]=n,e.classList.toggle(`on`,n)};e.addEventListener(`pointerdown`,t=>{e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),n(!0)(t)}),e.addEventListener(`pointerenter`,e=>{e.buttons&&n(!0)(e)});for(let t of[`pointerup`,`pointercancel`,`pointerleave`])e.addEventListener(t,n(!1))}{let e=X(`wheel`),t=0,n=t=>{let n=e.getBoundingClientRect();return Math.atan2(t.clientY-n.top-n.height/2,t.clientX-n.left-n.width/2)};e.addEventListener(`pointerdown`,r=>{e.setPointerCapture(r.pointerId),t=n(r),h7.wheel=0}),e.addEventListener(`pointermove`,e=>{if(h7.wheel===null)return;let r=n(e),i=Math.atan2(Math.sin(r-t),Math.cos(r-t));t=r,h7.wheel=Math.max(-1.9,Math.min(1.9,h7.wheel+i))});for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,()=>{h7.wheel=null})}var ew=e=>()=>{h5&&Z.steering===`tilt`&&h7.tiltWorks&&($===`race`||!e)&&(h7.touch.brake=e)};X(`view`).addEventListener(`pointerdown`,()=>{b7>.6&&eS()}),X(`view`).addEventListener(`pointerdown`,ew(!0));for(let e of[`pointerup`,`pointercancel`])X(`view`).addEventListener(e,ew(!1));function tw(){h7.steering=Z.steering,h7.autoGas=Z.autoGas,h7.sensitivity=Z.sensitivity,g7.volume=Z.volume,r7.guide.visible=Z.guide,document.body.classList.toggle(`touch`,h5),document.body.classList.toggle(`tilt`,Z.steering===`tilt`&&h7.tiltWorks),document.body.classList.toggle(`wheel`,Z.steering===`wheel`),document.body.classList.toggle(`manual`,!Z.autoGas)}h7.ontilt=tw,tw();var nw=new H,rw=new H,iw=new H,aw=new H,ow=new H,sw=!1,cw=62,lw=0,uw=0,dw=0,fw=1,pw=0,mw=0;function hw(e){let t=v7[y7],n=_7[y7],r=Math.abs(t.speed),i=n.root.position;if(E7.orbit){let[e,n,r,a=0,o=.5,s=0]=E7.orbit;return T5.fov=45,T5.position.set(e,n,r).applyAxisAngle(vi.DEFAULT_UP,t.yaw).add(i),T5.lookAt(iw.set(a,o,s).applyAxisAngle(vi.DEFAULT_UP,t.yaw).add(i)),T5.updateProjectionMatrix(),-1}if($===`intro`)return a7.intro(b7,t),-1;if($===`podium`||$===`done`)return a7.ceremony(b7,e),-1;let a=Z.camera;if($===`replay`){if(t9.shot<3){if(!a7.replay(t,t9.shot,e*t9.tempo))return sw=!1,-1;a=2}else a=t9.shot===3?2:0}cw+=([59,74,70][a]+r*.19-cw)*Math.min(1,e*4),sw||(cw=[59,74,70][a]+r*.19,dw=0,fw=t.gear),t.gear!==fw&&(r>8&&(dw=Math.max(dw,.09)),fw=t.gear),dw=Math.max(dw*Math.exp(-e*5),t.hit*.9);let o=(t.offroad?1:t.onKerb?.75:0)*Math.min(1,r/28)+dw*1.6+(r/90)**2*.2+t.slide*.25,s=C7,c=(e,t)=>Math.sin(s*e+t)*.6+Math.sin(s*e*1.73+t*2.1)*.4,l=o*(a===0?1:.42);if(a===0){let n=t.yaw-lw;n=Math.atan2(Math.sin(n),Math.cos(n)),lw=sw?lw+n*Math.min(1,e*7):t.yaw,pw+=(t.accel-pw)*Math.min(1,e*5),aw.set(Math.sin(lw),0,Math.cos(lw)),rw.copy(i).addScaledVector(aw,-4.75-r*.008+pw*-.021),rw.y=i.y+(l9.car===`coupe`?1.62:1.42),T5.position.copy(rw),iw.copy(i).addScaledVector(aw,7),iw.y=i.y+.8-pw*.006}else{n.root.updateMatrixWorld(!0),a===1?n.eye.getWorldPosition(T5.position):T5.position.copy(n.top).applyMatrix4(n.root.matrixWorld);let i=t.yaw+t.yawRate*.12;aw.set(Math.sin(i),0,Math.cos(i)),a===1&&(pw+=(t.accel-pw)*Math.min(1,e*7),mw+=(t.yawRate*r-mw)*Math.min(1,e*6),T5.position.addScaledVector(aw,bn.clamp(-pw*.0013,-.018,.04)),T5.position.addScaledVector(ow.set(-aw.z,0,aw.x),bn.clamp(mw*9e-4,-.035,.035))),iw.copy(T5.position).addScaledVector(aw,10),iw.y-=a===1?.55:.75;let o=n.root.rotation.x;iw.y-=Math.sin(o)*10}return T5.position.x+=c(47,1)*.022*l,T5.position.y+=c(61,2)*.03*l,T5.position.z+=c(53,3)*.022*l,iw.y+=c(39,4)*.075*l,iw.x+=c(33,5)*.06*l,sw=!0,T5.fov=cw,T5.lookAt(iw),uw+=(t.yawRate*-.13-uw)*Math.min(1,e*3.5),T5.rotateZ((a===0?uw:uw*.28)+c(29,6)*.007*l),T5.updateProjectionMatrix(),a}var gw=X(`map`).getContext(`2d`),_w=0,vw=0,yw=1,bw=new Path2D,xw=e=>15+(e-_w)*yw,Sw=e=>60+(e-vw)*yw;function Cw(){_w=Math.min(...n7.x),vw=Math.min(...n7.z),yw=270/Math.max(Math.max(...n7.x)-_w,Math.max(...n7.z)-vw),bw=new Path2D;for(let e=0;e<=n7.n;e+=4)bw.lineTo(xw(n7.x[e%n7.n]),Sw(n7.z[e%n7.n]));bw.closePath()}Cw();var ww=0,Tw=(e,t,n=86)=>{let r=e=>{let t=(e*270+135)*(Math.PI/180);return`${(100+Math.cos(t)*n).toFixed(1)} ${(100+Math.sin(t)*n).toFixed(1)}`};return`M${r(e)}A${n} ${n} 0 ${+((t-e)*270>180)} 1 ${r(t)}`};X(`track0`).setAttribute(`d`,Tw(0,.885)),X(`red`).setAttribute(`d`,Tw(.9,1));function Ew(){let e=Q.mode===`practice`&&Z.ghost&&Q.player.off?t7.reached(Q.player.car.travelled):null,t=e===null?0:Q.time-Q.player.lapStart-e;X(`delta`).textContent=e===null?``:`${t>0?`+`:`−`}${Math.abs(t).toFixed(2)}`,X(`delta`).className=t>0?`bad`:`good`;let n=Q.player,r=n.car;X(`speed`).textContent=String(Math.round(Math.abs(r.speed)*3.6)),X(`gear`).textContent=r.speed<-.5?`R`:String(r.gear),X(`needle`).setAttribute(`d`,Tw(0,Math.max(.01,r.rpm))),X(`needle`).setAttribute(`stroke`,r.rpm>.9?`#e3242c`:`#f4f1ea`),X(`now`).textContent=xC(!n.off||!Q.started?0:Q.time-n.lapStart),C7>S7&&(X(`note`).textContent=``),X(`wheel`).firstElementChild.style.transform=`rotate(${h7.wheel??r.steer*1.7}rad)`;let i=Q.alive,a=Q.mode===`knockout`&&Q.started&&i.length>1&&Q.order[i.length-1]===n&&n.out===null,o=Q.mode===`timed`?Math.max(0,n.clock).toFixed(1).replace(`.`,`,`):Q.mode===`tag`&&Q.it?Q.it===n?Q.waits?`Máš babu, chvíli počkej`:`Máš babu, chyť někoho!`:`Babu má ${Q.it.name}`:a?`Jsi poslední!`:f9&&u9&&u9.raceTime===null?`Čekám na ostatní${u9.awaited.length?`: ${u9.awaited.join(`, `)}`:``}`:``;if(X(`big`).textContent=o,X(`big`).className=Q.mode===`timed`?n.clock<8?`clock hot`:`clock`:Q.it===n||a?`hot`:``,C7<ww)return;ww=C7+.1;let s=Math.max(0,Q.seconds-Math.max(0,Q.time)),c=Q.order,l=Math.max(1,n.done+1),u=Q.mode===`practice`||Q.mode===`timed`&&c.length===1;X(`pos`).textContent=Q.mode===`timed`&&u?(Math.max(0,r.progress)/1e3).toFixed(1).replace(`.`,`,`):String(u?l:c.indexOf(n)+1),X(`of`).textContent=Q.mode===`timed`&&u?` km`:u?`. kolo`:`/${c.length}`,X(`lap`).textContent={race:`kolo ${Math.min(l,Q.laps)} z ${Q.laps}`,practice:`trénink`,knockout:i.length<5?i.length===1?`zbývá 1 auto`:`zbývají ${i.length} auta`:`zbývá ${i.length} aut`,timed:`brána ${n.gates}`,tag:`ještě ${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,`0`)}`}[Q.mode],X(`best`).textContent=xC(Z.records[p9()]),X(`order`).innerHTML=u?``:c.map((e,t)=>{let i=e.car.progress-r.progress,a=Math.trunc(i/n7.length),o=Math.abs(i)/Math.max(20,n7.speed[r.index]*.8),s=i>0?`−`:`+`,c=Q.mode===`tag`?`${e.held.toFixed(0)} s`:Q.mode===`timed`?bS(Math.max(0,e.car.progress)):e.out===null?``:`venku`;return`<li class="${e===n?`me`:``}${e.out===null?``:` out`}${Q.it===e?` it`:``}"><i style="background:#${e.color.toString(16).padStart(6,`0`)}"></i><b>${t+1}</b>${oS(e.name)}<span>${c||(e===n?``:e.finish===null?a?`${s}${yS(Math.abs(a))}`:s+o.toFixed(1).replace(`.`,`,`):`v cíli`)}</span></li>`}).join(``),gw.clearRect(0,0,300,300),gw.lineJoin=`round`,gw.lineWidth=13,gw.strokeStyle=`#0c1016c0`,gw.stroke(bw),gw.lineWidth=6,gw.strokeStyle=`#f4f1ea`,gw.stroke(bw);for(let e of[...Q.drivers].reverse())e.out===null&&(Q.it===e&&(gw.fillStyle=`#ffb020`,gw.beginPath(),gw.arc(xw(e.car.x),Sw(e.car.z),13,0,7),gw.fill()),gw.fillStyle=e===n?`#ffd84a`:`#${e.color.toString(16).padStart(6,`0`)}`,gw.strokeStyle=`#0c1016`,gw.lineWidth=2,gw.beginPath(),gw.arc(xw(e.car.x),Sw(e.car.z),e===n?8:6,0,7),gw.fill(),gw.stroke())}function eT(){let e=Q.order,t=Q.player,n=e.indexOf(t)+1,r=Q.mode===`timed`&&e.length===1,i=e=>bS(Math.max(0,e.car.progress));X(`verdict`).textContent=r?`Ujel jsi ${i(t)}`:n===1?`Vítězství!`:`${n}. místo`;let a=e=>Q.mode===`tag`?[`babu měl ${e.held.toFixed(0)} s`,``]:Q.mode===`timed`?[i(e),`${e.gates} bran`]:Q.mode===`knockout`?[e.out===null?Q.alive.length>1?`na trati`:`vítěz`:`vypadl v ${xC(e.out)}`,xC(e.best)]:[e.finish===null?`na trati`:e.total<Q.laps?`${yS(Q.laps-e.total)} zpět`:xC(e.finish),xC(e.best)];X(`table`).innerHTML=e.map((e,n)=>`<tr class="${e===t?`me`:``}"><td>${n+1}</td><td>${oS(e.name)}</td>${a(e).map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``),gS()}function tT(){if(Q.mode===`timed`){let e=Q.player.car.progress,t=m9();if(e>(Z.records[t]??0)&&(Z.records[t]=e,v5()),Q.drivers.length===1){b7=0,i7.clear(),aS(),$=`done`,eT(),S9(`results`);return}}$=`podium`,b7=0;let e=Q.order;i7.clear(),aS(),C9(`Stupně vítězů`,e.slice(0,3).map((e,t)=>`${t+1}. ${e.name}`).join(`
`)),eT(),S9(null,`caption`)}function nT(e){let t=Q.player,n=h7.read(e,t.car.speed);if($===`pause`&&Object.assign(n,{steer:0,throttle:0,brake:.4}),f9&&u9){let t=u9.raceTime;if(t===null){Q.time=-6.6;return}if((e=Math.min(.25,t-Q.time))<=0)return;Q.time=t-e}if(E7.drive){n.steer=_x(t.car,0);let e=n7.speed[t.car.index]*.97-t.car.speed;n.throttle=+(e>0),n.brake=+(e<-.6)}let r=t.done,i=t.off,a=$===`race`,o=Math.max(1,Math.ceil(e*120));for(let t=0;t<o;t++)Q.step(n,e/o);if(uS(),f9&&u9&&Q.started&&u9.cars(Q.drivers,e=>{let t=sS(e);return t?u5.repack(e,t):null},Q.time),!a){for(let e of Q.drivers){if(f9)for(let t of e.car.blows)e.by!==`net`&&u9?.blow(e.id,t);e.car.blows.length=0}return}if(E5.record(Q),Q.drivers.forEach((e,t)=>{for(let n of e.car.blows)E5.events.push({t:E5.at(Q),car:t,blow:n}),tS(t,n),f9&&e.by!==`net`&&u9?.blow(e.id,n);e.car.blows.length=0,e.out!==null&&(_7[t].root.visible=!1)}),Q.mode!==`practice`){let e=Q.time<0?Math.max(0,Math.min(5,Math.floor(Q.time+5.5))):0;e!==x7&&(e>x7?g7.beep(!1):(g7.beep(!0),bC(`START!`,1.2)),x7=e,r7.lights(e))}if(t.off&&!i&&t7.restart(),t.off&&t7.record(t.car,Q.time-t.lapStart),t.done>r&&t.last!==null){let e=p9(),n=Z.records[e],r=n===void 0||t.last<n;r&&(Z.records[e]=t.last,v5()),t7.lap(t.last,r||!t7.ready),t7.record(t.car,0),bC(`${xC(t.last)}${r?` · nejlepší kolo`:``}`,3)}let s=Math.max(t.car.hit,0);s>w7+.08&&g7.crash(s),w7=s;let c=t.car,l=c.index;(T7=Math.sin(c.yaw)*n7.tx[l]+Math.cos(c.yaw)*n7.tz[l]<-.3&&c.speed>3?T7+e:0)>1&&Q.mode!==`tag`&&bC(`OTOČ SE!`,.3),Q.endedAt!==null&&Q.time>Q.endedAt+3&&$===`race`&&tT()}function rT(e){let t=t9.paused?0:e*t9.tempo,n=E5.length;if(t9.t+=t,t9.t>=n)iS();else{for(E5.play(t9.t,v7);t9.next<E5.events.length&&E5.events[t9.next].t<=t9.t;){let e=E5.events[t9.next++];v7[e.car].hit=e.blow.hard,tS(e.car,e.blow)}Q.drivers.forEach((e,t)=>{_7[t].root.visible=e.out===null||E5.at({time:e.out})>t9.t}),X(`who`).textContent=Q.drivers[y7].name,document.activeElement===X(`seek`)&&t9.paused||(X(`seek`).value=String(t9.t/n*1e3))}}var iT=0;function aT(e){f9&&u9?.running&&nT(e),e7.update(e,T5),g7.update(Q.player.car,[],!1,!1,e),l7.uniforms.amount.value=0,C5.info.reset(),u7&&(u7.scene=e7.scene,u7.sunlit(null),u7.cars([],0,!1)),c7?c7.render(e):C5.render(e7.scene,T5)}function oT(e){if(C7+=e,b7+=e,$===`menu`){aT(e);return}if(u7&&(u7.scene=r7.scene,u7.sunlit(f8)),g9&&_9){let t=Z.ghost&&$===`race`&&Q.player.off&&t7.ready&&t7.place(_9,Q.time-Q.player.lapStart,n7);if(g9.root.visible=t,t){g9.update(_9,e,!1);let t=Math.hypot(_9.x-T5.position.x,_9.z-T5.position.z);for(let e of v9)e.opacity=.34*bn.smoothstep(t,3,9)*(.3+.7*bn.smoothstep(Math.hypot(_9.x-Q.player.car.x,_9.z-Q.player.car.z),2.5,6))}}($===`race`||$===`podium`||$===`done`||$===`pause`&&f9)&&nT(e),$===`intro`&&b7>10.5&&E9(),$===`podium`&&b7>9.5&&eS(),$===`done`&&C7>iT&&(iT=C7+1,eT()),$===`replay`&&rT(e);let t=$===`pause`&&!f9||$===`replay`&&t9.paused?0:$===`replay`?e*t9.tempo:e,n=Z.camera===1&&$===`race`&&!E7.orbit,r=$===`podium`||$===`done`;t&&(v7.forEach((e,i)=>{_7[i].root.visible&&(_7[i].update(e,t,i===0&&n),r||i7.car(e,i,t,l9.car===`formula`,_7[i].damage.total))}),i7.update(t));let i=hw(e),a=v7[y7],o=r?a7.podium.position:_7[y7].root.position;r7.follow(o,T5.position),$===`race`&&Ew();let s=Q.started||$===`replay`,c=e=>!_7[v7.indexOf(e)].root.visible,l=Q.mode===`race`&&(Q.drivers.some(e=>e.finish!==null)||v7.some(e=>e.progress>(Q.laps-.1)*n7.length));r7.live(t,s&&!r&&($!==`race`||Q.time>7)?v7.filter(e=>!c(e)&&(Math.abs(e.speed)<11||e.slide>.6||e.offroad&&e.speed<32)).map(e=>e.index):[],l&&!r,r||l?1:$===`race`&&Q.time<6?.7:.1,n7.n);let u=[];o7.update(Q,v7,T5.position,t,$===`race`||$===`pause`,n);for(let e of v7){if(e===a||c(e))continue;let t=e.x-a.x,n=e.z-a.z,r=Math.hypot(t,n);u.push({car:e,distance:r,closing:-((e.vx-a.vx)*t+(e.vz-a.vz)*n)/(r||1)})}u.sort((e,t)=>e.distance-t.distance);let d=r?null:{level:1,pitch:1};if($===`replay`){let n=T5.position.distanceTo(_7[y7].root.position),r=i<0&&t9.near&&t?bn.clamp((t9.near-n)/e,-85,85):0;t9.near=i<0?n:0,d={level:1/(1+(Math.max(0,n-6)/30)**1.3),pitch:343/(343-r)}}let f=Math.min(a.index,n7.n-a.index)*n7.ds,p=r?1:$===`intro`?.8:(.12+.7/(1+(Math.max(0,f-220)/90)**2))*(n?.35:1);g7.update(a,u,$===`race`||$===`intro`||$===`podium`||$===`replay`&&!t9.paused,$===`race`&&Z.camera>0,e,p,d),l7.uniforms.amount.value=($===`race`||$===`replay`)&&i>=0?Math.max(0,Math.abs(a.speed)-35)*35e-5:0,C5.info.reset(),n&&o9%3!=0||d7?.update(_7[y7].root),u7?.cars(_7.map(e=>e.root),t?e:0,n||$===`pause`&&Z.camera===1),n&&s9(),c7?c7.render(e):C5.render(r7.scene,T5)}x9(c9(`race`)),vS(),X(`loading`).hidden=!0,setTimeout(()=>{$===`menu`&&x5(!1)},6e3);{let e=new Worker(URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), 30)`],{type:`text/javascript`})));e.onmessage=()=>{f9&&u9&&!w9&&performance.now()-fT>150&&nT(0)}}var sT=[],cT=0,lT=!h5,uT=0;function dT(e){if($!==`race`||!Q.started){sT.length=0;return}if((uT+=e)>8&&(uT=-1e9,x5(!1)),lT||(sT.push(e),sT.length<170))return;let t=sT.splice(0).sort((e,t)=>e-t)[85];t<.0185?lT=!0:p7<.95?(lT=!0,cT&&t>cT*.9&&(p7=f7),m7()):(cT||=t,p7*=.86,m7())}b5&&(X(`install`).hidden=!1,X(`install`).textContent=`Hra minule spadla, proto teď běží s úspornou grafikou. Změníš ji v Nastavení.`);var fT=performance.now();C5.setAnimationLoop(e=>{let t=Math.min(.05,Math.max(0,(e-fT)/1e3));fT=e,oT(t),dT(t)}),location.hash.includes(`test`)&&(Object.assign(E7,{pace:dT,unsettle:()=>{p7=f7,cT=0,lT=!1,sT.length=0},fineness:()=>p7,frame:oT,scenePass:u7,reflections:d7,composer:c7,play:T9,friends:fS,lobby:hS,build:h9,skip:eS,rival:t7,garage:e7,setup:uC,choose:gC,forward:dC,watch:nS,jump:rS,film:t9,strike:tS,recorder:E5,finish:tT,settings:Z,apply:tw,renderer:C5,controls:h7,simulate:nT,sound:g7}),Object.defineProperties(E7,{race:{get:()=>Q},track:{get:()=>n7},world:{get:()=>r7},effects:{get:()=>i7},room:{get:()=>u9},game:{get:()=>l9},match:{get:()=>f9},cars:{get:()=>_7},state:{get:()=>$},focus:{get:()=>y7,set:e=>{y7=e}},shown:{get:()=>v7}}),Object.assign(window,{test:E7}));