var xi=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)xi(n,r,{get:e[r],enumerable:!0});return t&1||xi(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var K=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),xu=(e,t,n)=>e+(t-e)*n,i=(e,t,n=Math.random)=>xu(e,t,n());function a(e,t,n){let r=K((n-e)/(t-e));return r*r*(3-2*r)}var o=(e,t,n)=>e+K(t-e,-n,n),s=(e,t,n,r)=>xu(t,e,Math.exp(-n*r)),c=e=>Math.atan2(Math.sin(e),Math.cos(e));function l(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n];if(t<=a)return xu(i,o,(t-r)/(a-r))}return e[e.length-1][1]}function u(e,t=0){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function d(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return xu(xu(u(n,r),u(n+1,r),o),xu(u(n,r+1),u(n+1,r+1),o),s)}var f={a:0,b:1,x:2,y:3,lb:4,rb:5,brake:6,gas:7,menu:9,up:12,down:13,left:14,right:15},p=[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`View`,`Menu`,`left stick pressed`,`right stick pressed`,`arrow up`,`arrow down`,`arrow left`,`arrow right`,`Xbox`],m={left:100,right:101,up:102,down:103},h=[f.x,f.y,f.b,f.a],g=()=>[...navigator.getGamepads()].filter(e=>e!==null&&e.connected);function _(e){let t=t=>e.buttons[t]?.value??0,n=e.axes[0]??0,r=K((Math.abs(n)-.09)/.86);return{gas:Math.max(t(f.gas),t(f.a)),brake:t(f.brake),steer:K(Math.sign(n)*r*(.78+.22*r)+t(f.right)-t(f.left),-1,1)}}function v(e){let[,,t=0,n=0]=e.axes;return Math.abs(t)>Math.abs(n)?Math.sign(t)*K((Math.abs(t)-.3)/.65):0}function y(e,t){let[n=0,r=0]=e.axes,i=Math.abs(n)>=Math.abs(r),a=(e,n,r)=>t.includes(e)?n>.35:r&&n>.6,o=[a(m.left,-n,i)&&m.left,a(m.right,n,i)&&m.right,a(m.up,-r,!i)&&m.up,a(m.down,r,!i)&&m.down];return[...e.buttons.flatMap((e,t)=>e.pressed?[t]:[]),...o.filter(e=>e!==!1)]}var b=e({BUTTON:()=>f,CHOICES:()=>h,NAMES:()=>p,STICK:()=>m,connected:()=>g,down:()=>y,pedals:()=>_,slider:()=>v}),x=[{gas:`KeyW`,left:`KeyA`,brake:`KeyS`,right:`KeyD`,less:`KeyQ`,more:`KeyE`,item:`Space`,choices:[`Digit1`,`Digit2`,`Digit3`,`Digit4`]},{gas:`ArrowUp`,left:`ArrowLeft`,brake:`ArrowDown`,right:`ArrowRight`,less:`Comma`,more:`Period`,item:`Enter`,choices:[`Digit7`,`Digit8`,`Digit9`,`Digit0`]}],S=(e,t)=>Number(e[x[t].more]??!1)-Number(e[x[t].less]??!1),C=(e,t)=>Object.values(e.fingers).includes(t),w=e=>Number(C(e,`more`))-Number(C(e,`less`)),T=(e,t)=>e.alone&&t===0?[0,1]:[t],E=(e,t)=>e.seats[t]===null?e.touch&&t===0?`touch`:`keyboard`:`controller`,D=(e,t)=>{e.seats[t]=null};function O(e,t){t&&!e.alone&&(e.seats=[e.seats[0]??e.seats[1],null]),e.alone=t,e.lost=null}function k(e,t){let n=e.seats[t];return n===null?void 0:g().find(e=>e.index===n)}function A(e,t){var n,r;let i=T(e,t).map(t=>function(e,t){let n=x[t],r=t=>+!!e[t];return{gas:r(n.gas),brake:r(n.brake),steer:r(n.right)-r(n.left)}}(e.held,t)),a=k(e,t),o={gas:Math.max(...i.map(({gas:e})=>e)),brake:Math.max(...i.map(({brake:e})=>e)),steer:i.find(({steer:e})=>e)?.steer??0};if(!a&&E(e,t)!==`touch`)return o;let s=a?_(a):(n=e.touch,r=+!!C(n,`brake`),{gas:!r&&(n.ownGas||C(n,`gas`))?1:0,brake:r,steer:C(n,`steer`)?n.steer:0});return!a&&o.brake&&(s.gas=0),{gas:Math.max(o.gas,s.gas),brake:Math.max(o.brake,s.brake),steer:o.steer||s.steer}}function j(e,t,n,r){if(r<n+1)return;let i=k(e,t);i&&function(e,t){let{strong:n,weak:r,duration:i}=function(e){let t=K((e-1)/14);return{strong:.2+.8*t,weak:.4+.6*t,duration:130+570*t}}(t);e.vibrationActuator?.playEffect(`dual-rumble`,{duration:i,strongMagnitude:n,weakMagnitude:r})?.catch(()=>{})}(i,r)}function M(e,t){let n=e.taps.indexOf(t);return n>=0&&e.taps.splice(n,1),n>=0}var N=(e,t,n)=>t===0&&M(e,`touch:`+n),P=(e,t)=>[...T(e,t).map(e=>x[e].item),`controller`+t+`:`+f.rb,`controller`+t+`:`+f.lb].filter(t=>M(e,t)).length>0||N(e,t,`item`),ee=(e,t)=>[...T(e,t).map(e=>x[e].item),`controller`+t+`:`+f.a].filter(t=>M(e,t)).length>0||N(e,t,`ready`),te=(e,...t)=>e.seats.some((n,r)=>t.some(t=>M(e,`controller`+r+`:`+t))),ne=e=>te(e,f.menu)||M(e,`touch:menu`);function re(e){let{BUTTON:t,STICK:n}=b,r=(t,...n)=>Number(M(e,t)||te(e,...n));return{x:r(`ArrowRight`,t.right,n.right)-r(`ArrowLeft`,t.left,n.left),y:r(`ArrowDown`,t.down,n.down)-r(`ArrowUp`,t.up,n.up),press:M(e,`Enter`)||te(e,t.a)||M(e,`touch:press`)}}var ie=e=>{e.taps.length=0},ae={sharpness:2,shadows:4096,nature:1,rain:1},oe={sharpness:1.5,shadows:1024,nature:.5,rain:.5},F=1e3,se=1001,ce=1002,le=1003,ue=1004,de=1005,fe=1006,pe=1007,me=1008,he=1009,ge=1010,_e=1011,ve=1012,ye=1013,be=1014,xe=1015,Se=1016,Ce=1017,we=1018,Te=1020,Ee=35902,et=35899,tt=1021,nt=1022,rt=1023,it=1026,at=1027,I=1028,ot=1029,st=1030,ct=1031,lt=1033,ut=33776,dt=33777,ft=33778,L=33779,pt=35840,R=35841,mt=35842,ht=35843,gt=36196,_t=37492,vt=37496,yt=37488,bt=37489,xt=37490,St=37491,Ct=37808,wt=37809,Tt=37810,Et=37811,en=37812,tn=37813,nn=37814,rn=37815,an=37816,on=37817,sn=37818,cn=37819,ln=37820,un=37821,dn=36492,fn=36494,pn=36495,mn=36283,hn=36284,gn=36285,_n=36286,vn=2300,yn=2301,bn=2302,xn=2303,Sn=2400,Cn=2401,wn=2402,Tn=3200,En=`srgb`,er=`srgb-linear`,tr=`linear`,nr=`srgb`,rr=7680,ir=35044,ar=35048,or=2e3;function sr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var cr={};function lr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ur(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=ur(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=ur(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dr(...e){let t=e.join(` `);t in cr||(cr[t]=!0,z(...e))}var fr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},mr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),hr=1234567,gr=Math.PI/180,_r=180/Math.PI;function vr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(mr[e&255]+mr[e>>8&255]+mr[e>>16&255]+mr[e>>24&255]+`-`+mr[t&255]+mr[t>>8&255]+`-`+mr[t>>16&15|64]+mr[t>>24&255]+`-`+mr[n&63|128]+mr[n>>8&255]+`-`+mr[n>>16&255]+mr[n>>24&255]+mr[r&255]+mr[r>>8&255]+mr[r>>16&255]+mr[r>>24&255]).toLowerCase()}function yr(e,t,n){return Math.max(t,Math.min(n,e))}function br(e,t){return(e%t+t)%t}function xr(e,t,n){return(1-n)*e+n*t}function Sr(e){return 2**Math.floor(Math.log2(e))}function Cr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function wr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Tr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Er={DEG2RAD:gr,RAD2DEG:_r,generateUUID:vr,clamp:yr,euclideanModulo:br,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:xr,damp:function(e,t,n,r){return xr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(br(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(hr=e);let t=hr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*gr},radToDeg:function(e){return e*_r},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Sr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Tr,denormalize:wr},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yr(this.x,e.x,t.x),this.y=yr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yr(this.x,e,t),this.y=yr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ni.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ni.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yr(this.x,e.x,t.x),this.y=yr(this.y,e.y,t.y),this.z=yr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yr(this.x,e,t),this.y=yr(this.y,e,t),this.z=yr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ti.copy(this).projectOnVector(e),this.sub(ti)}reflect(e){return this.sub(ti.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ti=new H,ni=new ei,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ri.makeScale(e,t)),this}rotate(e){return dr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ri.makeRotation(-e)),this}translate(e,t){return dr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ri.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ri=new U,ii=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ai=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),oi=function(){let e={enabled:!0,workingColorSpace:er,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=si(e.r),e.g=si(e.g),e.b=si(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ci(e.r),e.g=ci(e.g),e.b=ci(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[er]:{primaries:t,whitePoint:r,transfer:tr,toXYZ:ii,fromXYZ:ai,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:r,transfer:nr,toXYZ:ii,fromXYZ:ai,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),e}();function si(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ci(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var li,ui=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{li===void 0&&(li=sr(`canvas`)),li.width=e.width,li.height=e.height;let t=li.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=sr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=si(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(si(t[e]/255)*255):t[e]=si(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},di=0,fi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pi(r[t].image)):e.push(pi(r[t]))}else e=pi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ui.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var mi=0,hi=new H,gi=class e extends pr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=se,i=se,a=fe,o=me,s=rt,c=he,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mi++}),this.uuid=vr(),this.name=``,this.source=new fi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hi).x}get height(){return this.source.getSize(hi).y}get depth(){return this.source.getSize(hi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case F:e.x-=Math.floor(e.x);break;case se:e.x=e.x<0?0:1;break;case ce:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case F:e.y-=Math.floor(e.y);break;case se:e.y=e.y<0?0:1;break;case ce:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null,gi.DEFAULT_MAPPING=300,gi.DEFAULT_ANISOTROPY=1;var _i=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yr(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yr(this.x,e.x,t.x),this.y=yr(this.y,e.y,t.y),this.z=yr(this.z,e.z,t.z),this.w=yr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yr(this.x,e,t),this.y=yr(this.y,e,t),this.z=yr(this.z,e,t),this.w=yr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vi=class extends pr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _i(0,0,e,t),this.scissorTest=!1,this.viewport=new _i(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fe,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},yi=class extends vi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bi=class extends gi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=le,this.minFilter=le,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends gi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=le,this.minFilter=le,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Si.setFromMatrixColumn(e,0).length(),i=1/Si.setFromMatrixColumn(e,1).length(),a=1/Si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wi,e,Ti)}lookAt(e,t,n){let r=this.elements;return ta.subVectors(e,t),ta.lengthSq()===0&&(ta.z=1),ta.normalize(),Ei.crossVectors(n,ta),Ei.lengthSq()===0&&(Math.abs(n.z)===1?ta.x+=1e-4:ta.z+=1e-4,ta.normalize(),Ei.crossVectors(n,ta)),Ei.normalize(),ea.crossVectors(ta,Ei),r[0]=Ei.x,r[4]=ea.x,r[8]=ta.x,r[1]=Ei.y,r[5]=ea.y,r[9]=ta.y,r[2]=Ei.z,r[6]=ea.z,r[10]=ta.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Si.set(r[0],r[1],r[2]).length(),o=Si.set(r[4],r[5],r[6]).length(),s=Si.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ci.copy(this);let c=1/a,l=1/o,u=1/s;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=l,Ci.elements[5]*=l,Ci.elements[6]*=l,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,t.setFromRotationMatrix(Ci),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=or,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=or,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Si=new H,Ci=new W,wi=new H(0,0,0),Ti=new H(1,1,1),Ei=new H,ea=new H,ta=new H,na=new W,ra=new ei,ia=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(yr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-yr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(yr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-yr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(yr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-yr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return na.makeRotationFromQuaternion(e),this.setFromRotationMatrix(na,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ra.setFromEuler(this),this.setFromQuaternion(ra,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ia.DEFAULT_ORDER=`XYZ`;var aa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},oa=0,sa=new H,ca=new ei,la=new W,ua=new H,da=new H,fa=new H,pa=new ei,ma=new H(1,0,0),ha=new H(0,1,0),ga=new H(0,0,1),_a={type:`added`},va={type:`removed`},ya={type:`childadded`,child:null},ba={type:`childremoved`,child:null},xa=!0,Sa=!0,Ca=class e extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oa++}),this.uuid=vr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new ia,r=new ei,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=xa,this.matrixWorldAutoUpdate=Sa,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.multiply(ca),this}rotateOnWorldAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.premultiply(ca),this}rotateX(e){return this.rotateOnAxis(ma,e)}rotateY(e){return this.rotateOnAxis(ha,e)}rotateZ(e){return this.rotateOnAxis(ga,e)}translateOnAxis(e,t){return sa.copy(e).applyQuaternion(this.quaternion),this.position.add(sa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ma,e)}translateY(e){return this.translateOnAxis(ha,e)}translateZ(e){return this.translateOnAxis(ga,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(la.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?la.lookAt(da,ua,this.up):la.lookAt(ua,da,this.up),this.quaternion.setFromRotationMatrix(la),r&&(la.extractRotation(r.matrixWorld),ca.setFromRotationMatrix(la),this.quaternion.premultiply(ca.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_a),ya.child=e,this.dispatchEvent(ya),ya.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(va),ba.child=e,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),la.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),la.multiply(e.parent.matrixWorld)),e.applyMatrix4(la),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_a),ya.child=e,this.dispatchEvent(ya),ya.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,fa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,pa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Sa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Sa=e}};Ca.DEFAULT_UP=new H(0,1,0);var wa=class extends Ca{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ta={type:`move`},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ta)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},eo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},to={h:0,s:0,l:0},no={h:0,s:0,l:0};function ro(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,oi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=oi.workingColorSpace){return this.r=e,this.g=t,this.b=n,oi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=oi.workingColorSpace){if(e=br(e,1),t=yr(t,0,1),n=yr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ro(i,r,e+1/3),this.g=ro(i,r,e),this.b=ro(i,r,e-1/3)}return oi.colorSpaceToWorking(this,r),this}setStyle(e,t=En){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=eo[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return oi.workingToColorSpace(io.copy(this),e),Math.round(yr(io.r*255,0,255))*65536+Math.round(yr(io.g*255,0,255))*256+Math.round(yr(io.b*255,0,255))}getHexString(e=En){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=oi.workingColorSpace){oi.workingToColorSpace(io.copy(this),t);let n=io.r,r=io.g,i=io.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=oi.workingColorSpace){return oi.workingToColorSpace(io.copy(this),t),e.r=io.r,e.g=io.g,e.b=io.b,e}getStyle(e=En){oi.workingToColorSpace(io.copy(this),e);let t=io.r,n=io.g,r=io.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(to),this.setHSL(to.h+e,to.s+t,to.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(to),e.getHSL(no),to.s===0&&(to.h=no.h),no.s===0&&(no.h=to.h);let n=xr(to.h,no.h,t),r=xr(to.s,no.s,t),i=xr(to.l,no.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},io=new G;G.NAMES=eo;var ao=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},oo=class extends Ca{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ia,this.environmentIntensity=1,this.environmentRotation=new ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},so=new H,co=new H,lo=new H,uo=new H,fo=new H,po=new H,mo=new H,ho=new H,go=new H,_o=new H,vo=new _i,yo=new _i,bo=new _i,xo=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),so.subVectors(e,t),r.cross(so);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){so.subVectors(r,t),co.subVectors(n,t),lo.subVectors(e,t);let a=so.dot(so),o=so.dot(co),s=so.dot(lo),c=co.dot(co),l=co.dot(lo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,uo)!==null&&uo.x>=0&&uo.y>=0&&uo.x+uo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,uo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,uo.x),s.addScaledVector(a,uo.y),s.addScaledVector(o,uo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return vo.setScalar(0),yo.setScalar(0),bo.setScalar(0),vo.fromBufferAttribute(e,t),yo.fromBufferAttribute(e,n),bo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(vo,i.x),a.addScaledVector(yo,i.y),a.addScaledVector(bo,i.z),a}static isFrontFacing(e,t,n,r){return so.subVectors(n,t),co.subVectors(e,t),so.cross(co).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return so.subVectors(this.c,this.b),co.subVectors(this.a,this.b),so.cross(co).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;fo.subVectors(r,n),po.subVectors(i,n),ho.subVectors(e,n);let s=fo.dot(ho),c=po.dot(ho);if(s<=0&&c<=0)return t.copy(n);go.subVectors(e,r);let l=fo.dot(go),u=po.dot(go);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(fo,a);_o.subVectors(e,i);let f=fo.dot(_o),p=po.dot(_o);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(po,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return mo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(mo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(fo,a).addScaledVector(po,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},So=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,wo):wo.fromBufferAttribute(r,t),wo.applyMatrix4(e.matrixWorld),this.expandByPoint(wo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,wo),wo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(as),os.subVectors(this.max,as),Eo.subVectors(e.a,as),es.subVectors(e.b,as),ts.subVectors(e.c,as),!us(ls,Eo,es,ts,os)))return!1;ns.subVectors(es,Eo),rs.subVectors(ts,es),is.subVectors(Eo,ts);let t=[0,-ns.z,ns.y,0,-rs.z,rs.y,0,-is.z,is.y,ns.z,0,-ns.x,rs.z,0,-rs.x,is.z,0,-is.x,-ns.y,ns.x,0,-rs.y,rs.x,0,-is.y,is.x,0];return us(t,Eo,es,ts,os)?(ss.crossVectors(ns,rs),t=[ss.x,ss.y,ss.z],us(t,Eo,es,ts,os)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Co[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Co[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Co[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Co[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Co[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Co[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Co[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Co[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Co)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Co=[new H,new H,new H,new H,new H,new H,new H,new H],wo=new H,To=new So,Eo=new H,es=new H,ts=new H,ns=new H,rs=new H,is=new H,as=new H,os=new H,ss=new H,cs=new H,ls=[1,0,0,0,1,0,0,0,1];function us(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){cs.fromArray(e,a);let o=i.x*Math.abs(cs.x)+i.y*Math.abs(cs.y)+i.z*Math.abs(cs.z),s=t.dot(cs),c=n.dot(cs),l=r.dot(cs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ds=new H,fs=new V,ps=0,ms=class extends pr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ps++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ir,this.updateRanges=[],this.gpuType=xe,this.version=0,this._normalizationScale=e===void 0?void 0:Cr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyMatrix3(e),this.setXY(t,fs.x,fs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ds.fromBufferAttribute(this,t),ds.applyMatrix3(e),this.setXYZ(t,ds.x,ds.y,ds.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ds.fromBufferAttribute(this,t),ds.applyMatrix4(e),this.setXYZ(t,ds.x,ds.y,ds.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ds.fromBufferAttribute(this,t),ds.applyNormalMatrix(e),this.setXYZ(t,ds.x,ds.y,ds.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ds.fromBufferAttribute(this,t),ds.transformDirection(e),this.setXYZ(t,ds.x,ds.y,ds.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tr(e,this.array):Math.round(e*t)}},hs=class extends ms{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gs=class extends ms{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_s=class extends ms{constructor(e,t,n){super(new Float32Array(e),t,n)}},vs=new So,ys=new H,bs=new H,xs=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);let t=ys.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ys,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(bs)),this.expandByPoint(ys.copy(e.center).sub(bs)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ss=0,Cs=new W,ws=new Ca,Ts=new H,Es=new So,ec=new So,tc=new H,nc=new H,rc=new H,ic=class e extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ss++}),this.uuid=vr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?gs:hs)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cs.makeRotationFromQuaternion(e),this.applyMatrix4(Cs),this}rotateX(e){return Cs.makeRotationX(e),this.applyMatrix4(Cs),this}rotateY(e){return Cs.makeRotationY(e),this.applyMatrix4(Cs),this}rotateZ(e){return Cs.makeRotationZ(e),this.applyMatrix4(Cs),this}translate(e,t,n){return Cs.makeTranslation(e,t,n),this.applyMatrix4(Cs),this}scale(e,t,n){return Cs.makeScale(e,t,n),this.applyMatrix4(Cs),this}lookAt(e){return ws.lookAt(e),ws.updateMatrix(),this.applyMatrix4(ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _s(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new So);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Es.setFromBufferAttribute(n),this.morphTargetsRelative?(nc.addVectors(this.boundingBox.min,Es.min),rc.addVectors(this.boundingBox.max,Es.max),this.boundingBox.expandByPoint(nc),this.boundingBox.expandByPoint(rc)):(this.boundingBox.expandByPoint(Es.min),this.boundingBox.expandByPoint(Es.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(Es.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ec.setFromBufferAttribute(n),this.morphTargetsRelative?(nc.addVectors(Es.min,ec.min),rc.addVectors(Es.max,ec.max),Es.expandByPoint(nc),Es.expandByPoint(rc)):(Es.expandByPoint(ec.min),Es.expandByPoint(ec.max))}Es.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)tc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(tc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)tc.fromBufferAttribute(a,t),o&&(Ts.fromBufferAttribute(e,t),tc.add(Ts)),r=Math.max(r,n.distanceToSquared(tc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ms(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ms(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tc.fromBufferAttribute(e,t),tc.normalize(),e.setXYZ(t,tc.x,tc.y,tc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ms(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ac=new H,oc=new H,sc=new U,cc=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ac.subVectors(n,t).cross(oc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ac),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sc.getNormalMatrix(e),r=this.coplanarPoint(ac).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lc=0,uc=class extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lc++}),this.uuid=vr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},dc=new H,fc=new H,pc=new H,mc=new H,n=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dc.copy(this.origin).addScaledVector(this.direction,t),dc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fc.copy(e).add(t).multiplyScalar(.5),pc.copy(t).sub(e).normalize(),mc.copy(this.origin).sub(fc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(pc),o=mc.dot(this.direction),s=-mc.dot(pc),c=mc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fc).addScaledVector(pc,d),f}intersectSphere(e,t){if(e.radius<0)return null;dc.subVectors(e.center,this.origin);let n=dc.dot(this.direction),r=dc.dot(dc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,dc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,ae=k-ee*A,oe=j-P*N,F=M-ee*N,se=oe*ae-F*ie,ce=ne*F-re*oe,le=ie*re-ae*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=te*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hc=class extends uc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gc=new W,_c=new n,vc=new xs,yc=new H,bc=new H,xc=new H,Sc=new H,Cc=new H,wc=new H,Tc=new H,Ec=new V,el=new V,tl=new V,nl=new _i,rl=new _i,il=new H,al=new H,q=class extends Ca{constructor(e=new ic,t=new hc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){rl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(nl.fromBufferAttribute(a[e],t),o?rl.addScaledVector(nl,r):rl.addScaledVector(nl.sub(n),r))}n.add(rl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(i),_c.copy(e.ray).recast(e.near),vc.containsPoint(_c.origin)===!1&&(_c.intersectSphere(vc,yc)===null||_c.origin.distanceToSquared(yc)>(e.far-e.near)**2)||(gc.copy(i).invert(),_c.copy(e.ray).applyMatrix4(gc),(n.boundingBox===null||_c.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,_c)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ol(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ol(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ol(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ol(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ol(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,bc),e.getVertexAttribute(`position`,c,xc),e.getVertexAttribute(`position`,l,Sc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;al.copy(s),al.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(al);return c<n.near||c>n.far?null:{distance:c,point:al.clone(),object:e}}(e,t,n,r,bc,xc,Sc,il);if(u){let t=new H;xo.getBarycoord(il,bc,xc,Sc,t),i&&(e.getVertexAttribute(`uv`,s,Ec),e.getVertexAttribute(`uv`,c,el),e.getVertexAttribute(`uv`,l,tl),u.uv=new V().addScaledVector(Ec,t.x).addScaledVector(el,t.y).addScaledVector(tl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ec),e.getVertexAttribute(`uv1`,c,el),e.getVertexAttribute(`uv1`,l,tl),u.uv1=new V().addScaledVector(Ec,t.x).addScaledVector(el,t.y).addScaledVector(tl,t.z)),o&&(e.getVertexAttribute(`normal`,s,Cc),e.getVertexAttribute(`normal`,c,wc),e.getVertexAttribute(`normal`,l,Tc),u.normal=new H().addScaledVector(Cc,t.x).addScaledVector(wc,t.y).addScaledVector(Tc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};xo.getNormal(bc,xc,Sc,n.normal),u.face=n,u.barycoord=t}return u}var sl=class extends gi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=le,l=le,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cl=class extends ms{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ll=new W,ul=new W,dl=[],fl=new So,pl=new W,ml=new q,hl=new xs,gl=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new So),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ll),fl.copy(e.boundingBox).applyMatrix4(ll),this.boundingBox.union(fl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ll),hl.copy(e.boundingSphere).applyMatrix4(ll),this.boundingSphere.union(hl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ml.geometry=this.geometry,ml.material=this.material,ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(n),e.ray.intersectsSphere(hl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ll),ul.multiplyMatrices(n,ll),ml.matrixWorld=ul,ml.raycast(e,dl);for(let e=0,n=dl.length;e<n;e++){let n=dl[e];n.instanceId=i,n.object=this,t.push(n)}dl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sl(new Float32Array(r*this.count),r,this.count,I,xe));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_l=new xs,vl=new V(.5,.5),yl=new H,bl=class{constructor(e=new cc,t=new cc,n=new cc,r=new cc,i=new cc,a=new cc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=or,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_l.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_l.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_l)}intersectsSprite(e){return _l.center.set(0,0,0),_l.radius=.7071067811865476+vl.distanceTo(e.center),_l.applyMatrix4(e.matrixWorld),this.intersectsSphere(_l)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yl.x=r.normal.x>0?e.max.x:e.min.x,yl.y=r.normal.y>0?e.max.y:e.min.y,yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xl=new W,Sl=class e{constructor(){this.coordinateSystem=or,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bl),n[e].setFromProjectionMatrix(xl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cl=class extends uc{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wl=new H,Tl=new H,El=new W,eu=new n,tu=new xs,nu=new H,ru=new H,iu=class extends Ca{constructor(e=new ic,t=new Cl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wl.fromBufferAttribute(t,e-1),Tl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wl.distanceTo(Tl);e.setAttribute(`lineDistance`,new _s(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(r),tu.radius+=i,e.ray.intersectsSphere(tu)===!1)return;El.copy(r).invert(),eu.copy(e.ray).applyMatrix4(El);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=au(this,e,eu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=au(this,e,eu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=au(this,e,eu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=au(this,e,eu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function au(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wl.fromBufferAttribute(s,i),Tl.fromBufferAttribute(s,a),n.distanceSqToSegment(wl,Tl,nu,ru)>r)return;nu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(nu);if(!(c<t.near||c>t.far))return{distance:c,point:ru.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ou=new H,su=new H,cu=class extends iu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ou.fromBufferAttribute(t,e),su.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ou.distanceTo(su);e.setAttribute(`lineDistance`,new _s(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},lu=class extends gi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uu=class extends gi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},du=class extends gi{constructor(e,t,n=be,r,i,a,o=le,s=le,c,l=it,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fu=class extends du{constructor(e,t=be,n=301,r,i,a=le,o=le,s,c=it){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pu=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mu=class e extends ic{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _s(c,3)),this.setAttribute(`normal`,new _s(l,3)),this.setAttribute(`uv`,new _s(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hu=class e extends ic{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new _s(o,3)),this.setAttribute(`normal`,new _s(s,3)),this.setAttribute(`uv`,new _s(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},gu=class e extends ic{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new _s(u,3)),this.setAttribute(`normal`,new _s(d,3)),this.setAttribute(`uv`,new _s(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_u=class e extends gu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vu=class e extends ic{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new _s(i,3)),this.setAttribute(`normal`,new _s(i.slice(),3)),this.setAttribute(`uv`,new _s(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},yu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(yr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(yr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},bu=class extends yu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},r=class extends bu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Su(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Cu=new H,wu=new H,Tu=new Su,Eu=new Su,ed=new Su,td=class extends yu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(wu.subVectors(n[0],n[1]).add(n[0]),s=wu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Cu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Cu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Tu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Eu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ed.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(Tu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Eu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ed.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(Tu.calc(o),Eu.calc(o),ed.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function rd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function id(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ad=class extends yu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(id(e,n.x,r.x,i.x,a.x),id(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},od=class extends yu{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(id(e,n.x,r.x,i.x,a.x),id(e,n.y,r.y,i.y,a.y),id(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sd=class extends yu{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends yu{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends yu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(rd(e,n.x,r.x,i.x),rd(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ud=class extends yu{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(rd(e,n.x,r.x,i.x),rd(e,n.y,r.y,i.y),rd(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dd=class extends yu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(nd(a,o.x,s.x,c.x,l.x),nd(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},fd=Object.freeze({__proto__:null,ArcCurve:r,CatmullRomCurve3:td,CubicBezierCurve:ad,CubicBezierCurve3:od,EllipseCurve:bu,LineCurve:sd,LineCurve3:cd,QuadraticBezierCurve:ld,QuadraticBezierCurve3:ud,SplineCurve:dd}),pd=class extends yu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new fd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new fd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},md=class extends pd{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sd(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ld(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ad(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new dd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new bu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hd=class extends md{constructor(e){super(e),this.uuid=vr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new md().fromJSON(n))}return this}};function gd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=_d(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=_d(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(tf(o))}i.sort(wd);for(let e=0;e<i.length;e++)n=Td(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return yd(a,o,n,s,c,l,0),o}function _d(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=pf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=pf(i/r|0,e[i],e[i+1],a);return a&&sf(a,a.next)&&(mf(a),a=a.next),a}function vd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(sf(n,n.next)||of(n.prev,n,n.next)===0)){if(mf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function yd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ef(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?xd(e,r,i,a):bd(e))t.push(c.i,e.i,l.i),mf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Sd(vd(e),t),yd(e,t,n,r,i,a,2)):o===2&&Cd(e,t,n,r,i,a):yd(vd(e),t,n,r,i,a,1);break}}}function bd(e){let t=e.prev,n=e.next;if(of(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&rf(r,o,i,s,a,c,p.x,p.y)&&of(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xd(e,t,n,r){let i=e.prev,a=e.next;if(of(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ef(f,p,t,n,r),_=ef(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&rf(o,l,s,u,c,d,v.x,v.y)&&of(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&rf(o,l,s,u,c,d,y.x,y.y)&&of(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&rf(o,l,s,u,c,d,v.x,v.y)&&of(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&rf(o,l,s,u,c,d,y.x,y.y)&&of(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!sf(r,i)&&cf(r,n,n.next,i)&&df(r,i)&&df(i,r)&&(t.push(r.i,n.i,i.i),mf(n),mf(n.next),n=e=i),n=n.next}while(n!==e);return vd(n)}function Cd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&af(o,e)){let s=ff(o,e);o=vd(o,o.next),s=vd(s,s.next),yd(o,t,n,r,i,a,0),yd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function wd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Td(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(sf(e,n))return n;do{if(sf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&nf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);df(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ed(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ff(n,e);return vd(r,r.next),vd(n,n.next)}function Ed(e,t){return of(e.prev,e,t.prev)<0&&of(t.next,e,e.next)<0}function ef(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function tf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function nf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function rf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&nf(e,t,n,r,i,a,o,s)}function af(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&cf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(df(e,t)&&df(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(of(e.prev,e,t.prev)||of(e,t.prev,t))||sf(e,t)&&of(e.prev,e,e.next)>0&&of(t.prev,t,t.next)>0)}function of(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function sf(e,t){return e.x===t.x&&e.y===t.y}function cf(e,t,n,r){let i=uf(of(e,t,n)),a=uf(of(e,t,r)),o=uf(of(n,r,e)),s=uf(of(n,r,t));return!!(i!==a&&o!==s||i===0&&lf(e,n,t)||a===0&&lf(e,r,t)||o===0&&lf(n,e,r)||s===0&&lf(n,t,r))}function lf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function uf(e){return e>0?1:e<0?-1:0}function df(e,t){return of(e.prev,e,e.next)<0?of(e,t,e.next)>=0&&of(e,e.prev,t)>=0:of(e,t,e.prev)<0||of(e,e.next,t)<0}function ff(e,t){let n=hf(e.i,e.x,e.y),r=hf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function pf(e,t,n,r){let i=hf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function mf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var gf=class{static triangulate(e,t,n=2){return gd(e,t,n)}},_f=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vf(e),yf(n,e);let a=e.length;t.forEach(vf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,yf(n,t[e]);let o=gf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function yf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bf=class e extends ic{constructor(e=new hd([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new _s(r,3)),this.setAttribute(`uv`,new _s(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?xf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;_f.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];_f.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=_f.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=_f.triangulateShape(e,t)}let te=ee.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=ee[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=ee[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=ee[e];ae(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=ee[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function oe(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new fd[i.type]().fromJSON(i)),new e(r,t.options)}},xf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}},Sf=class e extends vu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cf=class e extends ic{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=yr(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new _s(a,3)),this.setAttribute(`uv`,new _s(o,2)),this.setAttribute(`normal`,new _s(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},wf=class e extends ic{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _s(p,3)),this.setAttribute(`normal`,new _s(m,3)),this.setAttribute(`uv`,new _s(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Tf=class e extends ic{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new _s(p,3)),this.setAttribute(`normal`,new _s(m,3)),this.setAttribute(`uv`,new _s(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ef=class e extends ic{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new _s(c,3)),this.setAttribute(`normal`,new _s(l,3)),this.setAttribute(`uv`,new _s(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ep=class e extends ic{constructor(e=new ud(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new _s(u,3)),this.setAttribute(`normal`,new _s(d,3)),this.setAttribute(`uv`,new _s(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new fd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function tp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(rp(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(rp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function np(e){let t={};for(let n=0;n<e.length;n++){let r=tp(e[n]);for(let e in r)t[e]=r[e]}return t}function rp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ip(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oi.workingColorSpace}var ap={clone:tp,merge:np},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cp=class extends uc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _i().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lp=class extends cp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},up=class extends uc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dp=class extends uc{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new G(0xffffff),this.specular=new G(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fp=class extends uc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pp=class extends uc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_p=class extends gp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sn,endingEnd:Sn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cn:i=e,o=2*t-n;break;case wn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Cn:a=e,s=2*n-t;break;case wn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bp=class extends gp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cp(n,t,g,y,r);i[p]=xp(x,o,_,b,m)}return i}};function xp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mp(t,this.TimeBufferType),this.values=mp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mp(e.times,Array),values:mp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hp(e.settings)&&(n.settings={inTangents:mp(e.settings.inTangents,Array),outTangents:mp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vn:t=this.InterpolantFactoryMethodDiscrete;break;case yn:t=this.InterpolantFactoryMethodLinear;break;case bn:t=this.InterpolantFactoryMethodSmooth;break;case xn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vn;case this.InterpolantFactoryMethodLinear:return yn;case this.InterpolantFactoryMethodSmooth:return bn;case this.InterpolantFactoryMethodBezier:return xn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hp(this.settings)&&(Tp(this.settings.inTangents,e),Tp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hp(this.settings)&&(Ep(this.settings.inTangents,e),Ep(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ep(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wp.prototype.ValueTypeName=``,wp.prototype.TimeBufferType=Float32Array,wp.prototype.ValueBufferType=Float32Array,wp.prototype.DefaultInterpolation=yn;var em=class extends wp{constructor(e,t,n){super(e,t,n)}};em.prototype.ValueTypeName=`bool`,em.prototype.ValueBufferType=Array,em.prototype.DefaultInterpolation=vn,em.prototype.InterpolantFactoryMethodLinear=void 0,em.prototype.InterpolantFactoryMethodSmooth=void 0;var tm=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}};tm.prototype.ValueTypeName=`color`;var nm=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}};nm.prototype.ValueTypeName=`number`;var rm=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ei.slerpFlat(i,0,a,c-o,a,c,s);return i}},im=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rm(this.times,this.values,this.getValueSize(),e)}};im.prototype.ValueTypeName=`quaternion`,im.prototype.InterpolantFactoryMethodSmooth=void 0;var am=class extends wp{constructor(e,t,n){super(e,t,n)}};am.prototype.ValueTypeName=`string`,am.prototype.ValueBufferType=Array,am.prototype.DefaultInterpolation=vn,am.prototype.InterpolantFactoryMethodLinear=void 0,am.prototype.InterpolantFactoryMethodSmooth=void 0;var om=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}};om.prototype.ValueTypeName=`vector`;var sm=class extends Ca{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cm=class extends sm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ca.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lm=new W,um=new H,dm=new H,fm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=he,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new _i(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;um.setFromMatrixPosition(e.matrixWorld),t.position.copy(um),dm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){lm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pm=new H,mm=new ei,hm=new H,gm=class extends Ca{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=or,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pm,mm,hm),hm.x===1&&hm.y===1&&hm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pm,mm,hm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pm,mm,hm),hm.x===1&&hm.y===1&&hm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pm,mm,hm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},_m=new H,vm=new V,ym=new V,bm=class extends gm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_m.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_m.x,_m.y).multiplyScalar(-e/_m.z),_m.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_m.x,_m.y).multiplyScalar(-e/_m.z)}getViewSize(e,t){return this.getViewBounds(e,vm,ym),t.subVectors(ym,vm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xm=class extends fm{constructor(){super(new bm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_r*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Sm=class extends sm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Ca.DEFAULT_UP),this.updateMatrix(),this.target=new Ca,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new xm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Cm=class extends gm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wm=class extends fm{constructor(){super(new Cm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tm=class extends sm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ca.DEFAULT_UP),this.updateMatrix(),this.target=new Ca,this.shadow=new wm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Em=class extends ic{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},eh=-90,th=1,nh=class extends Ca{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bm(eh,th,e,t);r.layers=this.layers,this.add(r);let i=new bm(eh,th,e,t);i.layers=this.layers,this.add(i);let a=new bm(eh,th,e,t);a.layers=this.layers,this.add(a);let o=new bm(eh,th,e,t);o.layers=this.layers,this.add(o);let s=new bm(eh,th,e,t);s.layers=this.layers,this.add(s);let c=new bm(eh,th,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rh=class extends bm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ih=RegExp(`[\\[\\]\\.:\\/]`,`g`),ah=`[^\\[\\]\\.:\\/]`,oh=`((?:WC+[\\/:])*)`.replace(`WC`,ah),sh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ah),ch=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ah),lh=RegExp(`^`+oh+`([^\\[\\]:\\/]+)?`+sh+ch+`$`),uh=[`material`,`materials`,`bones`,`map`],dh=[`__proto__`,`constructor`,`prototype`],fh=class{constructor(e,t,n){let r=n||ph.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ph=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ih,``)}static parseTrackName(e){let t=lh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);uh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(dh.includes(r)||dh.includes(n.objectIndex)||dh.includes(i)||dh.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function mh(e,t,n,r){let i=function(e){switch(e){case he:case ge:return{byteLength:1,components:1};case ve:case _e:case Se:return{byteLength:2,components:1};case Ce:case we:return{byteLength:2,components:4};case be:case ye:case xe:return{byteLength:4,components:1};case Ee:case et:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case tt:return e*t;case I:case ot:return e*t/i.components*i.byteLength;case st:case ct:return e*t*2/i.components*i.byteLength;case nt:return e*t*3/i.components*i.byteLength;case rt:case lt:return e*t*4/i.components*i.byteLength;case ut:case dt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ft:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case R:case ht:return Math.max(e,16)*Math.max(t,8)/4;case pt:case mt:return Math.max(e,8)*Math.max(t,8)/2;case gt:case _t:case yt:case bt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vt:case xt:case St:case Ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Tt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Et:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case en:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case tn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case rn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case an:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case on:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case sn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case cn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ln:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case un:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case dn:case fn:case pn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case mn:case hn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case gn:case _n:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ph.Composite=fh,ph.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ph.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ph.prototype.GetterByBindingType=[ph.prototype._getValue_direct,ph.prototype._getValue_array,ph.prototype._getValue_arrayElement,ph.prototype._getValue_toArray],ph.prototype.SetterByBindingTypeAndVersioning=[[ph.prototype._setValue_direct,ph.prototype._setValue_direct_setNeedsUpdate,ph.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ph.prototype._setValue_array,ph.prototype._setValue_array_setNeedsUpdate,ph.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ph.prototype._setValue_arrayElement,ph.prototype._setValue_arrayElement_setNeedsUpdate,ph.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ph.prototype._setValue_fromArray,ph.prototype._setValue_fromArray_setNeedsUpdate,ph.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var _h={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},vh=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new lu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mu(5,5,5),i=new cp({name:`CubemapFromEquirect`,uniforms:tp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=fe),new nh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nh(1,10,null),this._boxMesh=new q(new mu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bh(e,t,n){return new vh(e,{minFilter:me,generateMipmaps:t,type:Se,colorSpace:er,depthBuffer:n})}function xh(e,t,n){return new cp({name:e,uniforms:t,vertexShader:_h.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sh(e){return xh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ch(e){return xh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wh=256,Th=256,Eh=512,eg=class{constructor(e){this._cubeMapGenerator=new yh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Sr(6/i),16),wh),o=Math.min(2*a,Th),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bh(a,!1,!1),n.texture.minFilter=fe);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sr(n),Th),Eh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},tg={basic:{uniforms:np([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:_h.meshbasic_vert,fragmentShader:_h.meshbasic_frag},lambert:{uniforms:np([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:_h.meshlambert_vert,fragmentShader:_h.meshlambert_frag},phong:{uniforms:np([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_h.meshphong_vert,fragmentShader:_h.meshphong_frag},standard:{uniforms:np([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_h.meshphysical_vert,fragmentShader:_h.meshphysical_frag},toon:{uniforms:np([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:_h.meshtoon_vert,fragmentShader:_h.meshtoon_frag},matcap:{uniforms:np([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:_h.meshmatcap_vert,fragmentShader:_h.meshmatcap_frag},points:{uniforms:np([J.points,J.fog]),vertexShader:_h.points_vert,fragmentShader:_h.points_frag},dashed:{uniforms:np([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_h.linedashed_vert,fragmentShader:_h.linedashed_frag},depth:{uniforms:np([J.common,J.displacementmap]),vertexShader:_h.depth_vert,fragmentShader:_h.depth_frag},normal:{uniforms:np([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:_h.meshnormal_vert,fragmentShader:_h.meshnormal_frag},sprite:{uniforms:np([J.sprite,J.fog]),vertexShader:_h.sprite_vert,fragmentShader:_h.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_h.background_vert,fragmentShader:_h.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:_h.backgroundCube_vert,fragmentShader:_h.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_h.cube_vert,fragmentShader:_h.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_h.equirect_vert,fragmentShader:_h.equirect_frag},distance:{uniforms:np([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_h.distance_vert,fragmentShader:_h.distance_frag},shadow:{uniforms:np([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:_h.shadow_vert,fragmentShader:_h.shadow_frag}};tg.physical={uniforms:np([tg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:_h.meshphysical_vert,fragmentShader:_h.meshphysical_frag};var ng={r:0,b:0,g:0},rg=new W,ig=new U;ig.set(-1,0,0,0,1,0,0,0,1);function ag(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new eg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ng,ip(e)),n.buffers.color.setClear(ng.r,ng.g,ng.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new mu(1,1,1),new cp({name:`BackgroundCubeMaterial`,uniforms:tp(tg.backgroundCube.uniforms),vertexShader:tg.backgroundCube.vertexShader,fragmentShader:tg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ig),l.material.toneMapped=oi.getTransfer(i.colorSpace)!==nr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new wf(2,2),new cp({name:`BackgroundMaterial`,uniforms:tp(tg.background.uniforms),vertexShader:tg.background.vertexShader,fragmentShader:tg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=oi.getTransfer(i.colorSpace)!==nr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function og(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function sg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cc,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ug=256,dg=3,fg=20,pg=256,mg=16,hg=3,gg=new H,_g=new G,vg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_g));let h=new nh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ug,Sr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ug:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bh(e,!1,!1),n=Math.log2(e)-dg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pg}u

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
	`),this._integrationMaterial=xh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fg}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function yg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new vg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?gs:hs)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function wg(e,t,n){let r=new WeakMap,i=new _i;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new bi(h,p,m,u);g.type=xe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Eg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function e_(e,t,n,r,i,a){let o=new yi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ic;u.setAttribute(`position`,new _s([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _s([0,2,0,0,2,0],2));let d=new lp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new Cm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new yi(t,n,{type:Se,depthBuffer:!1,stencilBuffer:!1}),c=new yi(t,n,{type:Se,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new du(t,n),a===!0&&(l.format=at,l.type=Te)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},oi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Eg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var t_=new gi,n_=new du(1,1),r_=new fu(1),i_=new bi,a_=new t,o_=new lu,s_=[],c_=[],l_=new Float32Array(16),u_=new Float32Array(9),d_=new Float32Array(4);function f_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=s_[i];if(a===void 0&&(a=new Float32Array(i),s_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function p_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function m_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function h_(e,t){let n=c_[t];n===void 0&&(n=new Int32Array(t),c_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function g_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2fv(this.addr,t),m_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(p_(n,t))return;e.uniform3fv(this.addr,t),m_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4fv(this.addr,t),m_(n,t)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;d_.set(r),e.uniformMatrix2fv(this.addr,!1,d_),m_(n,r)}}function x_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;u_.set(r),e.uniformMatrix3fv(this.addr,!1,u_),m_(n,r)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;l_.set(r),e.uniformMatrix4fv(this.addr,!1,l_),m_(n,r)}}function C_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2iv(this.addr,t),m_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p_(n,t))return;e.uniform3iv(this.addr,t),m_(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4iv(this.addr,t),m_(n,t)}}function e1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2uiv(this.addr,t),m_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p_(n,t))return;e.uniform3uiv(this.addr,t),m_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4uiv(this.addr,t),m_(n,t)}}function i1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?i1(n_):t_,n.setTexture2D(t||a,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||a_,i)}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?i1(r_):o_,n.setTextureCube(t||a,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||i_,i)}function l1(e,t){e.uniform1fv(this.addr,t)}function u1(e,t){let n=f_(t,this.size,2);e.uniform2fv(this.addr,n)}function d1(e,t){let n=f_(t,this.size,3);e.uniform3fv(this.addr,n)}function f1(e,t){let n=f_(t,this.size,4);e.uniform4fv(this.addr,n)}function p1(e,t){let n=f_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m1(e,t){let n=f_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h1(e,t){let n=f_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function g1(e,t){e.uniform1iv(this.addr,t)}function _1(e,t){e.uniform2iv(this.addr,t)}function v1(e,t){e.uniform3iv(this.addr,t)}function y1(e,t){e.uniform4iv(this.addr,t)}function b1(e,t){e.uniform1uiv(this.addr,t)}function x1(e,t){e.uniform2uiv(this.addr,t)}function S1(e,t){e.uniform3uiv(this.addr,t)}function C1(e,t){e.uniform4uiv(this.addr,t)}function w1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i),o;p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?i1(n_):t_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function T1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i);p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||a_,a[e])}function E1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i),o;p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?i1(r_):o_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=h_(n,i);p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||i_,a[e])}var t0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return g_;case 35664:return __;case 35665:return v_;case 35666:return y_;case 35674:return b_;case 35675:return x_;case 35676:return S_;case 5124:case 35670:return C_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return E_;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return c1}}(t.type)}},n0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return l1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return h1;case 5124:case 35670:return g1;case 35667:case 35671:return _1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return b1;case 36294:return x1;case 36295:return S1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return e0}}(t.type)}},r0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i0=/(\w+)(\])?(\[|\.)?/g;function a0(e,t){e.seq.push(t),e.map[t.id]=t}function o0(e,t,n){let r=e.name,i=r.length;for(i0.lastIndex=0;;){let a=i0.exec(r),o=i0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a0(n,l===void 0?new t0(s,e,t):new n0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r0(s),a0(n,e)),n=e}}}var s0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l0=37297,u0=0,d0=new U;function f0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var p0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},m0=new H;function h0(e){return e!==``}function g0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function y0(e){return e.replace(v0,b0)}function b0(e,t){let n=_h[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return y0(n)}var x0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S0(e){return e.replace(x0,C0)}function C0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function w0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var T0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},E0={302:`ENVMAP_MODE_REFRACTION`},ev={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return T0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:E0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ev[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(h0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h0).join(`
`)).length>0&&(g+=`
`)):(h=[w0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(h0).join(`
`),g=[w0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_h.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=p0[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_h.colorspace_pars_fragment,function(e,t){let n=function(e){oi._getMatrix(d0,oi.workingColorSpace,e);let t=`mat3( ${d0.elements.map(e=>e.toFixed(4))} )`;switch(oi.getTransfer(e)){case tr:return[t,`LinearTransferOETF`];case nr:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(oi.getLuminanceCoefficients(m0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m0.x.toFixed(4)}, ${m0.y.toFixed(4)}, ${m0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(h0).join(`
`)),o=y0(o),o=g0(o,n),o=_0(o,n),s=y0(s),s=g0(s,n),s=_0(s,n),o=S0(o),s=S0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c0(i,i.VERTEX_SHADER,v),x=c0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=f0(i,b,`vertex`),n=f0(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var nv=0,rv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iv(e),t.set(e,n)),n}},iv=class{constructor(e){this.id=nv++,this.code=e,this.usedTimes=0}};function av(e,t,n,r,i,a){let o=new aa,s=new rv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,I=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:oi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?dt.length-1:null,envMapSize:re?dt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:I,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&oi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&oi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tg[t];n=ap.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new tv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ov(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function sv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||sv),r.length>1&&r.sort(t||cv),i.length>1&&i.sort(t||cv)}}}function uv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new lv,e.set(t,[i])):n>=r.length?(i=new lv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function dv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var fv=0;function pv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mv(e){let t=new dv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(pv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hv(e){let t=new mv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hv(e),t.set(n,[a])):r>=i.length?(a=new hv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`,yv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],bv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],xv=new W,Sv=new H,Cv=new H;function wv(e,t,n){let r=new bl,i=new V,a=new V,o=new _i,s=new fp,c=new pp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new cp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ic;m.setAttribute(`position`,new ms(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yi(i.x,i.y,{format:st,type:Se,minFilter:fe,magFilter:fe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new du(i.x,i.y,xe),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=it,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=le,d.map.depthTexture.magFilter=le}else l.isPointLight?(d.map=new vh(i.x),d.map.depthTexture=new fu(i.x,be)):(d.map=new yi(i.x,i.y),d.map.depthTexture=new du(i.x,i.y,be)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=it,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=fe,d.map.depthTexture.magFilter=fe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=le,d.map.depthTexture.magFilter=le);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sv.setFromMatrixPosition(l.matrixWorld),e.position.copy(Sv),Cv.copy(e.position),Cv.add(yv[t]),e.up.copy(bv[t]),e.lookAt(Cv),e.updateMatrixWorld(),n.makeTranslation(-Sv.x,-Sv.y,-Sv.z),xv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(xv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new yi(i.x,i.y,{format:st,type:Se}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tv(e,t){let n=new function(){let t=!1,n=new _i,r=null,i=new _i(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new _i().fromArray(ee),re=new _i().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),oe(e.CULL_FACE),le(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Ev(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):sr(`canvas`)}function v(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tr:oi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=oi.getPrimaries(oi.workingColorSpace),r=o.colorSpace===``?null:oi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===at,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ee={[F]:e.REPEAT,[se]:e.CLAMP_TO_EDGE,[ce]:e.MIRRORED_REPEAT},te={[le]:e.NEAREST,[ue]:e.NEAREST_MIPMAP_NEAREST,[de]:e.NEAREST_MIPMAP_LINEAR,[fe]:e.LINEAR,[pe]:e.LINEAR_MIPMAP_NEAREST,[me]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=le,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ue:le),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ee[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=oi.getPrimaries(oi.workingColorSpace),r=o.colorSpace===``?null:oi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Se(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===at,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=mh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=mh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(oi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ey(e,t){return{convert:function(n,r=``){let i,a=oi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,ry=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cp({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new wf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iy=class extends pr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ry,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new bm;T.viewport=new _i;let E=new bm;E.viewport=new _i;let D=[T,E],O=new rh,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ea,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ea,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ea,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?at:it,a=_.stencil?Te:be);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yi(d.textureWidth,d.textureHeight,{format:rt,type:he,depthTexture:new du(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yi(f.framebufferWidth,f.framebufferHeight,{format:rt,type:he,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_r*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,te=new hh;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new bm,o.layers.enable(n),o.viewport=new _i,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new pu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},ay=new W,oy=new U;oy.set(-1,0,0,0,1,0,0,0,1);function sy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(oy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ip(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function cy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),uy=null,dy=class{constructor(e={}){let{canvas:t=function(){let e=sr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=he}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([lt,ct,ot]),g=new Set([he,be,ve,Te,Ce,we]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=En;let j=0,M=0,N=null,P=-1,ee=null,te=new _i,ne=new _i,re=null,ie=new G(0),ae=0,oe=t.width,F=t.height,ce=1,le=null,ue=null,de=new _i(0,0,oe,F),pe=new _i(0,0,oe,F),ge=!1,_e=new bl,ye=new Sl,xe=!1,Ee=!1,et=new W,tt=new H,nt=new _i,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return N===null?ce:1}let I=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,L,pt,R,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),I===null){let t=`webgl2`;if((I=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),B(`WebGLRenderer: `+e.message),e}function on(){dt=new bg(I),dt.init(),nn=new ey(I,dt),ft=new cg(I,dt,e,nn),L=new Tv(I,dt),ft.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),pt=new Cg(I),R=new ov,mt=new Ev(I,dt,L,R,ft,nn,pt),ht=new yg(T),gt=new gh(I),rn=new og(I,gt),_t=new xg(I,gt,pt,rn),vt=new Tg(I,_t,gt,rn,pt),Et=new wg(I,ft,mt),Ct=new lg(R),yt=new av(T,ht,dt,ft,rn,Ct),bt=new sy(T,R),xt=new uv,St=new gv(dt),Tt=new ag(T,ht,L,vt,p,s),wt=new wv(T,vt,ft),an=new cy(I,pt,ft,L),en=new sg(I,dt,pt),tn=new Sg(I,dt,pt),pt.programs=yt.programs,T.capabilities=ft,T.extensions=dt,T.properties=R,T.renderLists=xt,T.shadowMap=wt,T.state=L,T.info=pt}m!==1009&&(w=new e_(m,t.width,t.height,o,r,i));let sn=new iy(T,I);function cn(e){e.preventDefault(),lr(`WebGLRenderer: Context Lost.`),E=!0}function ln(){lr(`WebGLRenderer: Context Restored.`),E=!1;let e=pt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),pt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),R.remove(e)}(t)}function fn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),xe===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=sn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&e!==ce&&(ce=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){sn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,F*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.viewport(te.copy(de).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),L.scissor(ne.copy(pe).multiplyScalar(at()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){L.setScissorTest(ge=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),w!==null&&w.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),mt.dispose(),R.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),rn.dispose(),an.dispose(),yt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,mn),sn.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=rt),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:oi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(xe===!0&&(Ee===!0||e!==ee)){let t=e===ee&&r.id===P;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,tt.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,mt),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,mt),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,mt),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,mt)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,mt),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,mt),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,mt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Et.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(uy===null&&(uy=new sl(ly,16,16,st,Se),uy.name=`DFG_LUT`,uy.minFilter=fe,uy.magFilter=fe,uy.wrapS=se,uy.wrapT=se,uy.generateMipmaps=!1,uy.needsUpdate=!0),uy)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&bt.refreshFogUniforms(j,a),bt.refreshMaterialUniforms(j,r,ce,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}s0.upload(I,wn(v),j,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s0.upload(I,wn(v),j,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=gt.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*at()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*at()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=St.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Ee=this.localClippingEnabled,(xe=Ct.init(this.clippingPlanes,Ee))===!0&&Ct.setGlobalState(this.clippingPlanes,t),D!==null&&wt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new hh;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=vt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,nt.z,s,t)}}else a.visible&&b.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),xe===!0&&Ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(te.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new yi(1,1,{generateMipmaps:!0,type:e?Se:he,minFilter:me,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),it&&Tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),xe===!0&&Ct.setGlobalState(T.clippingPlanes,r),bn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=rt);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=yt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,sn.setAnimationLoop(e),e===null?gn.stop():gn.start()},sn.addEventListener(`sessionstart`,mn),sn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=St.get(e,C.length),x.init(t),x.state.textureUnits=mt.getTextureUnits(),C.push(x),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):_e.setFromProjectionMatrix(et,or,t.reversedDepth),Ee=this.localClippingEnabled,xe=Ct.init(this.clippingPlanes,Ee),b=xt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,T.sortObjects)}_n(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),(it=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Ct.beginShadows();let i=x.state.shadowsArray;if(wt.render(i,e,t),xe===!0&&Ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);it&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(b,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),it&&Tt.render(e),vn(b,e,t)}N!==null&&M===0&&(mt.updateMultisampleRenderTarget(N),mt.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rn.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],mt.setTextureUnits(x.state.textureUnits),xe===!0&&Ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,L.viewport(te),L.scissor(ne),L.setScissorTest(re),P=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(de).multiplyScalar(ce).round(),ne.copy(pe).multiplyScalar(ce).round(),re=ge;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(te),L.scissor(ne),L.setScissorTest(re),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=oi._getDrawingBufferColorSpace(e),t.unpackColorSpace=oi._getUnpackColorSpace()}};function fy(e,t,n){let r=.75+.25*Math.sin(n*.9)*Math.sin(n*.37+1),i=e/100*24*r;return{x:Math.sin(t)*i,z:Math.cos(t)*i}}var py=e=>a(86,93,e),my=e=>a(5,7.5,e)*(1-a(18,20.8,e)),hy=e=>{let t=a(16.5,18.8,e)*(1-a(19.4,20.8,e)),n=a(5,6,e)*(1-a(6.5,8.5,e));return Math.max(t,n)},gy=(e,t,n=`mild`)=>({climate:n,fog:0,rain:0,wind:12,windDirection:t,hour:e});function _y({climate:e,fog:t,rain:n,wind:r,hour:i}){return e===`desert`&&t>30?t>65?`Sandstorm`:`Dusty`:py(n)>.5?`Snow`:n>65?`Heavy rain`:n>30?`Rain`:t>65?`Thick fog`:n>8?`Light rain`:t>30?`Foggy`:r>65?`Windy`:hy(i)>.5?`Sunset`:my(i)<.4?`Clear night`:`Sunny`}var vy=e=>K(e.climate===`desert`?e.fog/200:Math.max(e.rain/45,e.fog/80));function yy(e,t,n=!1){return 1/(1/(1500*.016**K(e/100)**.6)+K(t/100)/230)*(n?xu(1,4,a(5,30,e)):1)}function by(e,t){let n=new Em,r=new Float32Array(t*4);n.index=e.index,n.setAttribute(`position`,e.attributes.position),n.setAttribute(`uv`,e.attributes.uv);for(let e=0;e<r.length;e++)r[e]=Math.random();return n.setAttribute(`seed`,new cl(r,4)),n}var xy=9e3;function Sy(e,{color:t=`#ffffff`,sink:n=2.6,carried:r=.5,size:i=1}={}){let a=Math.round(xy*e),o={eye:{value:new H},moved:{value:new H},seconds:{value:0},light:{value:1},color:{value:new G(t).convertLinearToSRGB()},size:{value:i}},s=new q(by(new wf(1,1),a),new cp({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 seed; uniform vec3 eye, moved; uniform float seconds, size; varying float shade; varying vec2 vUv;
      const vec3 BOX = vec3(40., 20., 40.);
      void main() {
        vec3 drift = vec3(sin(seconds * 1.3 + seed.w * 40.), 0., cos(seconds * 1.1 + seed.w * 30.)) * .35;
        vec3 spot = mod(seed.xyz * BOX + moved * (.7 + .6 * seed.w) + drift - eye, BOX) - BOX * .5 + eye;
        float far = distance(spot, eye);
        shade = smoothstep(1., 3.5, far) * smoothstep(20., 13., far); vUv = uv * 2. - 1.;
        vec4 seen = viewMatrix * vec4(spot, 1.);
        seen.xy += position.xy * (.05 + .07 * seed.w) * size;
        gl_Position = projectionMatrix * seen;
      }`,fragmentShader:`uniform float light; uniform vec3 color; varying float shade; varying vec2 vUv; void main() { gl_FragColor = vec4(color * light, shade * .95 * smoothstep(1., .55, length(vUv))); }`}));s.frustumCulled=!1,s.renderOrder=5;let c=new H;return{root:s,update(e,t,i,l,u){s.geometry.instanceCount=Math.round(a*e),s.visible=e>0,o.moved.value.addScaledVector(c.set(t.x*r,-n,t.z*r),u),o.seconds.value=l,o.light.value=i},look(e){o.eye.value.copy(e)}}}var Cy=e=>Sy(e*.8,{color:`#dba65a`,sink:.5,carried:1.9,size:.6}),wy=e=>new G(e),Ty={top:wy(`#2f86dd`),low:wy(`#c4e6ee`),sun:wy(`#fff0d2`),light:3.1,sky:wy(`#cfe6ff`),ground:wy(`#93a05a`),fill:1.25},Ey={top:wy(`#5468b0`),low:wy(`#ffb27c`),sun:wy(`#ff9c55`),light:2.7,sky:wy(`#e9bfc4`),ground:wy(`#8a7050`),fill:.95},e2={top:wy(`#0a1436`),low:wy(`#2b3c6c`),sun:wy(`#93abff`),light:.75,sky:wy(`#5f78c4`),ground:wy(`#2a3450`),fill:.62},t2={top:wy(`#4d5a6b`),low:wy(`#8c99a5`)},n2={top:wy(`#d9a765`),low:wy(`#e6b878`)},r2={penguin:`Penguin`,"polar-bear":`Polar bear`},i2=`<circle cx="38" cy="47" r="5.5" fill="#14162a"/><circle cx="62" cy="47" r="5.5" fill="#14162a"/><circle cx="40" cy="45" r="1.8" fill="#fff"/><circle cx="64" cy="45" r="1.8" fill="#fff"/>`,a2={penguin:`<ellipse cx="50" cy="52" rx="34" ry="34" fill="#1f2740"/><path d="M50 40c-5-9-24-8-24 9 0 20 13 29 24 29s24-9 24-29c0-17-19-18-24-9z" fill="#fbfaf6"/>`+i2+`<ellipse cx="50" cy="59" rx="11" ry="6.5" fill="#ff8a1c"/><path d="M47 20q-1-11-8-13M52 20q1-9-1-15" stroke="#1f2740" stroke-width="4" fill="none" stroke-linecap="round"/>`,"polar-bear":`<circle cx="24" cy="27" r="12" fill="#fbfaf6"/><circle cx="76" cy="27" r="12" fill="#fbfaf6"/><circle cx="24" cy="28" r="6" fill="#eba7ad"/><circle cx="76" cy="28" r="6" fill="#eba7ad"/><ellipse cx="50" cy="54" rx="35" ry="33" fill="#fbfaf6"/><ellipse cx="50" cy="65" rx="15" ry="12" fill="#eee5d4"/>`+i2+`<ellipse cx="50" cy="60" rx="7" ry="5" fill="#14162a"/>`},o2=(e,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="`+t+`" stroke="#1f2740" stroke-width="7"/>`+a2[e]+`</svg>`,Y={red:`#e02a1c`,blue:`#1765e0`,cream:`#f7ead0`,dark:`#23222b`,rubber:`#1d1c22`,metal:`#b9bac0`,yellow:`#ffc31f`,orange:`#ff8a1c`,green:`#35a853`,white:`#fbfaf6`,navy:`#1f2740`,wood:`#8a5630`,black:`#0c0c10`,pink:`#eba7ad`},s2=new Map;function X(e,t=.6,n=0){let r=e+t+n;return s2.has(r)||s2.set(r,new up({color:e,roughness:t,metalness:n})),s2.get(r)}var c2=(e,t)=>new up({color:e,emissive:e,emissiveIntensity:t,roughness:.4}),l2=new H;function u2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;l2.copy(t),l2[r]=0,l2.normalize();let l=.5*o/(o+s),u=1-l2.angleTo(e)/c;return Math.sign(l2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var d2=class e extends mu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=u2(m,c,`z`,`y`,i,n),f[a+1]=1-u2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-u2(m,c,`z`,`y`,i,n),f[a+1]=1-u2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-u2(m,c,`x`,`z`,i,e),f[a+1]=u2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-u2(m,c,`x`,`z`,i,e),f[a+1]=1-u2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-u2(m,c,`x`,`y`,i,e),f[a+1]=1-u2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=u2(m,c,`x`,`y`,i,e),f[a+1]=1-u2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function f2(e,t,n){let r=new q(e,t);return r.position.set(...n),r.castShadow=r.receiveShadow=!0,r}var p2=(e,t,n,r=.07)=>f2(new d2(...e,3,Math.min(r,...e.map(e=>e/2-.001))),n,t),m2=new Tf(1,32,24);function h2(e,t,n){let r=f2(m2,n,t);return r.scale.set(...e),r}function g2(e,t,n,r){let i=new H(...e),a=new H(...t),o=a.clone().sub(i),s=f2(new hu(n,o.length(),6,14),r,i.add(a).multiplyScalar(.5).toArray());return s.quaternion.setFromUnitVectors(new H(0,1,0),o.normalize()),s}function _2(e,t,n,r){let i=f2(new gu(e,e,t,28),r,n);return i.rotation.z=Math.PI/2,i}var v2=(...e)=>new wa().add(...e);function y2(e){e.traverse(e=>{if(e instanceof q){e.geometry.dispose();for(let t of[e.material].flat())t.map?.dispose(),t.dispose()}})}function b2(e,t){return e.onBeforeCompile=e=>{e.uniforms.cover=t,e.vertexShader=`varying float vUpwards;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
      vec3 upwards = objectNormal;
      #ifdef USE_INSTANCING
        upwards = mat3(instanceMatrix) * upwards;
      #endif
      vUpwards = normalize(mat3(modelMatrix) * upwards).y;`),e.fragmentShader=`uniform float cover; varying float vUpwards;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .9, .96), cover * smoothstep(.35, .7, vUpwards));`)},e}var x2=e({COLORS:()=>Y,block:()=>p2,disc:()=>_2,dispose:()=>y2,egg:()=>h2,glow:()=>c2,group:()=>v2,paint:()=>X,snowy:()=>b2,stick:()=>g2});function S2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ic;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=C2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=C2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function C2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?xe:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ms(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var w2=new Float64Array(1),T2=new Int32Array(w2.buffer);function E2(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)w2[0]=u[e+t],n^=T2[0]^T2[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,e4(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>e4(e,y,b));return x.setIndex(v>65535?new gs(_.buffer,1):new hs(_,1)),x}function e4(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var{COLORS:t4,group:n4,paint:r4}=x2,i4=r4(t4.navy,.62),a4=r4(`#fff7e6`,.82),o4=r4(t4.orange,.38);function s4(e,...t){let n=new q(t.length===1?t[0]:S2(t),e);return n.castShadow=n.receiveShadow=!0,n}function c4(e,t,n){let r=new gl(t,e,2);return r.setMatrixAt(0,n(-1)),r.setMatrixAt(1,n(1)),r.castShadow=r.receiveShadow=!0,r}function l4(e,t,n){let r=new Tf(1,e,t),i=r.attributes.position;for(let e=0;e<i.count;e++)i.setXYZ(e,...n(i.getX(e),i.getY(e),i.getZ(e)));let a=E2(r.deleteAttribute(`uv`).deleteAttribute(`normal`));return a.computeVertexNormals(),a}function u4(e){let t=e===`crown`||e===`mask`,n=e===`mask`||e===`belly`,r={crown:15,mask:9,back:12,belly:6}[e],i=new Tf(1,t?64:40,r,0,Math.PI*2,n?0:Math.PI/2,Math.PI/2),{position:a,normal:o,uv:s}=i.attributes,c=t?.07:.21;for(let e=0;e<a.count;e++){let r=s.getX(e)*Math.PI*2,i=-Math.sin(r),l=t?1.04-.12*i-.54*Math.exp(14*(i-1)):Math.PI*(.3-.1*i),u=Er.lerp(n?0:l,n?l:Math.PI,1-s.getY(e)),d=i*Math.sin(u),f=-Math.cos(r)*Math.sin(u),p=Math.cos(u);a.setXYZ(e,f*(1-c*d),d,p*(1-c*d)),o.setXYZ(e,f,d+c*(1-2*d*d),p)}return i.deleteAttribute(`uv`),t?i.scale(.46,.39,.44):i.scale(.393,.457,.37).translate(0,.457,0)}function d4(e,t,n){return l4(16,14,(r,i,a)=>{let o=(i+1)/2;return[.048*r+e*(.19+.81*o*o),.33+t*o+(.038*a-.03*Math.sign(e)*r)*o,.045*a+.04-n*o*o]})}function f4(e){return l4(12,10,(t,n,r)=>{let i=.16+.057*n,a=.172+e*.012+.014*n-.016*n*n,o=1-.07*a/.39,s=.44*Math.sqrt(o*o*(1-(a/.39)**2)-(i/.46)**2);return[e*i,a-e*.017*t,s+.015*r]})}function p4(e){let t=e?.07:.049;return l4(28,16,(n,r,i)=>{let a=.026*n*n-.012*i,o=r>0===e?t:.014;return[n*(e?.143:.128)*(1-.22*i),(e?-.113:-.124)+a+r*o,.478+i*(e?.145:.124)]})}function m4(){let e=l4(20,20,(e,t,n)=>{let r=(t+1)/2;return[.12*e+.31*r*(1-r)-.212*r*r-.02,-(.139+.031*r**4)*n-.052-.143*r,.812*r-.34]}),t=[-1,1].map(t=>{let n=n4(s4(r4(`#253253`,.56),e));return n.scale.x=t,n.position.set(t*.345,.605,.29),n});return{torso:function(){let e=l4(16,12,(e,t,n)=>[.119*e*(1+.38*n)-.06,.59+.066*t-.098*n,-.318+.105*n]),t=l4(24,12,(e,t,n)=>[.122*e*(1+.32*n),.069*t+.033*n,.178*n]);return n4(s4(i4,u4(`back`),e),s4(a4,u4(`belly`)),c4(o4,t,e=>new W().makeRotationY(e*.22).setPosition(e*.16,.124,.379)))}(),head:function(){let e=new Tf(1,24,16).scale(.081,.098,.047),t=S2([new Tf(.024,12,8).translate(.023,.038,.037),new Tf(.01,10,6).translate(-.027,-.022,.041)]),n=e=>new W().makeRotationY(e*.35).setPosition(e*.173,.037,.396),r=n4(s4(i4,u4(`crown`),f4(-1),f4(1)),s4(a4,u4(`mask`)),s4(r4(`#29375a`,.57),d4(-.157,.202,.209),d4(.068,.252,.16)),c4(r4(`#101429`,.16),e,n),c4(r4(t4.white,.35),t,n),s4(o4,p4(!0)),s4(r4(`#eb6017`,.46),p4(!1)));return r.position.y=1.277,r}(),arms:t}}var h4=e({create:()=>m4}),g4=[-1,1],_4=X(Y.white,.88),v4=X(`#f4e7d2`,.83),y4=X(`#e6edf6`,.91);function b4(e,...t){let n=new q(t.length===1?t[0]:S2(t),e);return n.castShadow=n.receiveShadow=!0,n}function x4(e,t,n=16,r=0,i=0){return new Tf(1,n,n/2+2).scale(...t).rotateZ(r).rotateY(i).translate(...e)}function S4(e,t=24){return new Cf(e.map(([e,t])=>new V(t,e)),t)}function C4(e){let t=t=>t.rotateX(Math.PI/2).rotateY(e*.36).translate(e*.354,.375,-.04),n=S4([[-.119,0],[-.115,.04],[-.102,.082],[-.08,.116],[-.05,.141],[-.014,.156],[.02,.157],[.054,.149],[.08,.132],[.093,.111],[.092,.094],[.082,.083],[.064,.077]]),r=S4([[.068,.081],[.062,.069],[.056,.053],[.052,.03],[.051,0]]);return{rim:t(n),inner:t(r)}}function w4(e,t,n){return S4([[-.078,0],[-.053,.064],[-.02,.081],[.017,.08],[.056,.064],[.09,.044],[.126,.024],[.139,.015],[.145,0]],16).scale(n,n,n*.84).rotateZ(-.85).rotateX(-.4).translate(e,t,-.028)}function T4(){return{torso:function(){let e=S4([[0,0],[0,.21],[.018,.3],[.055,.372],[.12,.421],[.2,.45],[.29,.457],[.38,.45],[.47,.426],[.55,.392],[.63,.346],[.69,.296],[.74,.242],[.78,.208],[.828,.195],[.852,.135],[.862,.07],[.865,0]],32).scale(1,1,.87).translate(0,0,.016),t=x4([-.437,.417,-.236],[.139,.14,.134],20),n=x4([0,.386,.305],[.27,.266,.163],28);return v2(b4(_4,e,t),b4(v4,n))}(),head:function(){let e=S4([[-.385,0],[-.377,.076],[-.356,.145],[-.32,.208],[-.283,.271],[-.25,.335],[-.215,.394],[-.172,.446],[-.12,.482],[-.06,.505],[0,.51],[.06,.503],[.125,.484],[.19,.457],[.25,.419],[.31,.367],[.363,.3],[.406,.215],[.432,.121],[.441,.056],[.443,0]],36).scale(1,1,.89),t=g4.map(C4),n=x4([0,-.076,.423],[.227,.148,.172],28),r=S4([[-.069,0],[-.064,.032],[-.045,.066],[-.02,.092],[.005,.102],[.028,.097],[.045,.079],[.057,.05],[.061,0]],20).scale(1,1,.7).translate(0,-.019,.581),i=g4.map(e=>x4([e*.2,.162+e*.009,.379-e*.004],[.051,.015,.016],14,-e*.06,e*.4)),a=v2(b4(_4,e,...t.map(e=>e.rim),w4(-.069,.422,1.12),w4(.05,.411,.83)),b4(X(Y.pink,.88),...t.map(e=>e.inner)),b4(v4,n),b4(X(`#212134`,.27),r),...function(){let e=S4([[-.066,0],[-.062,.021],[-.051,.038],[-.034,.051],[-.013,.058],[.01,.059],[.031,.055],[.045,.046],[.053,.027],[.055,0]],20).scale(1,1,.69),t=x4([.015,.022,.035],[.017,.018,.009],12),n=new gl(e,X(`#17182b`,.18),2),r=new gl(t,X(`#ffffff`,.38),2);return g4.forEach((e,t)=>{let i=new W().makeRotationY(e*.36).setPosition(e*.2,.063,.408);n.setMatrixAt(t,i),r.setMatrixAt(t,i)}),n.castShadow=n.receiveShadow=!0,[n,r]}(),b4(X(`#483541`,.69),...i,new ep(new td([[-.106,-.1,.56],[-.103,-.11,.574],[-.076,-.128,.576],[-.04,-.133,.579],[0,-.119,.588],[.04,-.133,.579],[.076,-.128,.576],[.103,-.11,.574],[.106,-.1,.56]].map(([e,t,n])=>new H(e,t,n))),24,.009,8)));return a.position.y=1.25,a}(),arms:function(){let e=new H(.373,.512,.113),t=x4([.232,.438,.666],[.123,.115,.129],20),n=x4([.129,.444,.682],[.065,.068,.079],14),r=[-1,0,1].map(e=>x4([.171-e*.019,.445+e*.052,.774+e*.031],[.084,.049,.062],14,0,.23)),i=v2(b4(_4,function(){let e=[[.35,.493,-.072,0,0],[.35,.493,-.054,.082,0],[.355,.491,-.015,.126,0],[.362,.49,.045,.154,0],[.376,.486,.115,.167,0],[.391,.48,.19,.173,0],[.409,.466,.268,.17,0],[.415,.437,.337,.161,.12],[.409,.421,.4,.151,.32],[.39,.417,.459,.14,.55],[.353,.425,.514,.131,.75],[.303,.438,.559,.124,.86],[.253,.449,.6,.109,.89],[.219,.454,.627,.07,.89],[.201,.456,.644,0,.89]],t=S4(e.map(([,,e,t])=>[e,t]),20).rotateX(Math.PI/2),n=t.attributes.position;for(let t=0;t<n.count;t++){let[r,i,a,,o]=e[t%e.length],s=n.getX(t);n.setXYZ(t,r+s*Math.cos(o),i+n.getY(t),a+s*Math.sin(o))}let r=E2(t.deleteAttribute(`normal`).deleteAttribute(`uv`));return r.computeVertexNormals(),r}()),b4(y4,t,n,...r));return i.children.forEach(t=>t.position.copy(e).negate()),g4.map(t=>{let n=i.clone();n.scale.x=t,n.rotation.y=-t*.86;let r=v2(n);return r.position.copy(e),r.position.x*=t,r.rotation.set(0,-n.rotation.y,0,`YXZ`),r})}()}}var E4={penguin:h4,"polar-bear":e({create:()=>T4})};function e3(e){let{torso:t,head:n,arms:r}=E4[e].create(),i=X(Y.yellow,.9),a=X(Y.cream,.9),o=new q(new Ef(.33,.11,12,28),i);o.rotation.x=Math.PI/2,o.position.y=.84,o.castShadow=!0;let c=new wa,l=[],u=c;for(let e=0;e<7;e++){let t=new wa;t.position.z=e?-.15:0,t.add(p2([.22+e*.012,.05,.17],[0,0,-.075],e%2?a:i,.02)),u.add(t),l.push(t),u=t}return c.position.set(.16,.86,-.3),{root:v2(t,n,o,c,...r),animate:function({steer:e,look:i,air:a,side:o,seconds:c,dt:u}){let d=Math.sin(c*.7)*.12;n.rotation.y=s(n.rotation.y,K(i??-e*.75+d,-1.25,1.25),7,u),n.rotation.z=s(n.rotation.z,e*.16,6,u),t.rotation.z=s(t.rotation.z,-e*.1,6,u),r.forEach((t,n)=>{t.rotation.x=s(t.rotation.x,(n?1:-1)*e*.35,12,u)});let f=K(Math.abs(a)/26),p=.1+f*.22;l.forEach((e,t)=>{e.rotation.x=(t===0?xu(-1.35,.05,f):0)+Math.sin(c*(5+f*13)-t*.95)*p*(t?.7:.4),e.rotation.y=(t===0?K(o*.05,-.9,.9):0)+Math.sin(c*(3+f*7)-t*.8)*p*.5})}}}var t3=e=>1.2*293/(273+e),n3=(e,t,n)=>.5*e*t*n*Math.abs(n);function r3(e,t,n,r,i={x:0,z:0}){let a=t.x-e.x+i.x,o=t.z-e.z+i.z,s=Math.hypot(a,o);if(s>=n*2)return 0;s<1e-6?(a=1,o=0):(a/=s,o/=s);let c=(n*2-s)/2;e.x-=a*c,e.z-=o*c,t.x+=a*c,t.z+=o*c;let l=(e.vx-t.vx)*a+(e.vz-t.vz)*o;if(l<=0)return 0;let u=l*(1+r)/2;return e.vx-=a*u,e.vz-=o*u,t.vx+=a*u,t.vz+=o*u,l}function i3(e,t,n,r,i,a=0,o=e.count){let s=[],c=[],l=[];for(let i=a;i<=o;i++){let u=(i+e.count)%e.count,d=(i-a)*2;for(let a of[t,n])s.push(e.x[u]-e.dz[u]*a,r,e.z[u]+e.dx[u]*a),c.push(a,i*e.step);i<o&&l.push(d,d+1,d+2,d+1,d+3,d+2)}let u=new ic;u.setAttribute(`position`,new _s(s,3)),u.setAttribute(`uv`,new _s(c,2)),u.setIndex(l),u.computeVertexNormals();let d=new q(u,i);return d.receiveShadow=!0,d}function a3(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new uu(r);return i.colorSpace=En,i.wrapS=i.wrapT=F,i.anisotropy=8,i}var o3=`
uniform float wet, snow; varying vec3 vSpot;
float dot3(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(dot3(i), dot3(i + vec2(1., 0.)), f.x), mix(dot3(i + vec2(0., 1.)), dot3(i + 1.), f.x), f.y); }
`;function s3(e,t){let n=[0];for(let t=0;t<e.length;t++){let r=e[t],i=e[(t+1)%e.length];n.push(n[t]+Math.hypot(i[0]-r[0],i[1]-r[1]))}let r=n[e.length],i=Math.round(r/t),a=[];for(let t=0,o=0;t<i;t++){let s=t/i*r;for(;n[o+1]<s;)o++;let c=(s-n[o])/(n[o+1]-n[o]),l=e[o],u=e[(o+1)%e.length];a.push([xu(l[0],u[0],c),xu(l[1],u[1],c)])}return{points:a,length:r}}var c3=[[-32,-17.5],[16,-17.5],[52,17.5]];function l3(e,{scale:t,halfWidth:n,wall:r,smoothing:i,stands:a=c3,centered:o=!0,pitLane:s}){let c=e.map(e=>e[0]),l=e.map(e=>e[1]),u=o?[(Math.min(...c)+Math.max(...c))/2,(Math.min(...l)+Math.max(...l))/2]:[0,0],d=s3(e.map(e=>[(e[0]-u[0])*t,(e[1]-u[1])*t]),1).points,f=d.length;for(let e=0;e<i;e++)d=d.map((e,t)=>{let n=d[(t+f-1)%f],r=d[(t+1)%f];return[(n[0]+2*e[0]+r[0])/4,(n[1]+2*e[1]+r[1])/4]});let{points:p,length:m}=s3(d,1),h=p.length,g=e=>p[(e+h)%h],_=[],v=[];for(let e=0;e<h;e++){let t=g(e-1),n=g(e+1),r=Math.hypot(n[0]-t[0],n[1]-t[1]);_.push((n[0]-t[0])/r),v.push((n[1]-t[1])/r)}let y=m/h,b=_.map((e,t)=>{let n=(t+h-3)%h,r=(t+3)%h;return(v[n]*_[r]-_[n]*v[r])/(6*y)});return{count:h,step:y,length:m,halfWidth:n,wall:r,lap:m,pitLane:s,stands:a,x:p.map(e=>e[0]),z:p.map(e=>e[1]),dx:_,dz:v,bend:b}}function u3(e,t,n,r){let i=0,a=1/0,o=r<0?0:r-40,s=r<0?e.count:r+40;for(let r=o;r<s;r++){let o=(r+e.count)%e.count,s=(e.x[o]-t)**2+(e.z[o]-n)**2;s<a&&(i=o,a=s)}let c=t-e.x[i],l=n-e.z[i],u=e.dx[i],d=e.dz[i];return{index:i,along:i*e.step+c*u+l*d,offset:l*u-c*d}}function Z(e,t,n=0){let r=(t%e.length+e.length)%e.length/e.step,i=Math.floor(r)%e.count,a=(i+1)%e.count,o=r-Math.floor(r),s=xu(e.dx[i],e.dx[a],o),c=xu(e.dz[i],e.dz[a],o);return{x:xu(e.x[i],e.x[a],o)-c*n,z:xu(e.z[i],e.z[a],o)+s*n,heading:Math.atan2(s,c)}}function d3(e,t,n){let r=1/0,i=0;for(let a=0;a<e.count;a+=6){let o=(e.x[a]-t)**2+(e.z[a]-n)**2;o<r&&(r=o,i=a)}for(let a=i-6;a<=i+6;a++){let i=(a+e.count)%e.count;r=Math.min(r,(e.x[i]-t)**2+(e.z[i]-n)**2)}return Math.sqrt(r)}var f3=(e,t)=>{let n=(t%e.length+e.length)%e.length;return n>e.length/2?n-e.length:n};function p3(e,{along:t,offset:n}){if(!e.pitLane||n<e.halfWidth)return!1;let r=f3(e,t);return r>e.pitLane.from&&r<e.pitLane.to}function m3({x:e,z:t,dx:n,dz:r},i){let a=i.x-e,o=i.z-t;return{along:a*n+o*r,offset:o*n-a*r}}var h3=({x:e,z:t,dx:n,dz:r},i,a=0)=>({x:e+n*i-r*a,z:t+r*i+n*a,heading:Math.atan2(n,r)}),g3=({shortcuts:e=[]},t)=>e.some(e=>{let{along:n,offset:r}=m3(e,t);return n>0&&n<e.length&&Math.abs(r)<e.halfWidth}),_3=`#efe9da`;function v3(e,t,n,r,i){let a=e.count/e.length,o=n=>(t+Math.round(n*a)+e.count)%e.count,s=t=>Math.atan2(e.dx[t],e.dz[t]),l=Math.max(0,r)*.15,u=s(o(l)),d=s(o(l+6));return{angle:c(n-u),turn:c(d-u)/6*r,side:i}}var y3=(e,t)=>K(-c(Math.atan2(t.x-e.x,t.z-e.z)-e.heading)*3,-1,1),b3={standard:{drag:1.55,downforce:2.7},spoiler:{drag:2,downforce:3.6},none:{drag:8,downforce:1}},x3=X(Y.cream,.38),S3=X(Y.dark,.56),C3=X(Y.metal,.28,.64),w3=X(`#454553`,.42,.36),T3=[-1,1];function E3(e,t,n){let r=new q(e,n);return r.position.set(...t),r}function Q(e,t,n,r,i=1){return E3(new d2(...e,i,r),t,n)}function e6(e,t,n,r){return E3(new Cf(e.map(([e,t])=>new V(e,t)),20),t,n).rotateX(r)}function t6(...e){let t=new Map;for(let n of e){n.updateMatrix();let e=n.geometry.index?n.geometry.toNonIndexed():n.geometry;e.applyMatrix4(n.matrix);let r=n.material;t.has(r)||t.set(r,[]),t.get(r).push(e)}let n=new wa;for(let[e,r]of t){let t=new q(S2(r),e);t.castShadow=t.receiveShadow=!0,n.add(t)}return n}var n6=(e,t,n)=>({body:function(e){let t=X(e,.28),n=X(`#393543`,.84),r=X(Y.rubber,.9);return t6(Q([1.1,.2,3.3],[0,.28,0],w3,.06),Q([1.9,.12,1.5],[0,.42,.02],n,.04),Q([1.84,.12,1.12],[0,.6,-1.26],n,.04),Q([1.94,.66,.12],[0,.82,-.7],t,.05,2),Q([1.94,.5,.1],[0,.82,-1.8],t,.04,2),Q([1.78,.12,1.06],[0,1.74,-.14],t,.05,2),Q([.5,.122,1.07],[0,1.745,-.14],x3,.05,2),Q([1.7,.1,.16],[0,1.02,.68],S3,.04),E3(new gu(.5,.5,.36,18),[0,.86,-1.26],r).rotateX(.14),E3(new gu(.24,.24,.38,14),[0,.87,-1.26],x3).rotateX(.14),...T3.flatMap(e=>[Q([.16,.66,1.4],[e*.92,.7,.04],t,.07,2),Q([.03,.2,1.34],[+e,.66,.04],x3,.012),Q([.12,.5,1.14],[e*.93,.82,-1.26],t,.05,2),Q([.12,.8,.13],[e*.8,1.36,.5],t,.04).rotateX(-.5),Q([.14,.78,.2],[e*.8,1.36,-.62],t,.05),...[1.19,-1.19].map(t=>Q([.62,.1,1.16],[e*1.2,1.02,t],S3,.045,2)),Q([.2,.1,1.05],[e*1.06,.3,.02],w3,.045)]))}(e),nose:function(e,t){return t6(Q([1.9,.56,1.12],[0,.68,1.24],X(e,.28),.12,2),Q([1.1,.3,.06],[0,.72,1.81],S3,.03),...[-.36,-.12,.12,.36].map(e=>Q([.07,.26,.04],[e,.72,1.845],C3,.015)),Q([2,.18,.16],[0,.36,1.84],w3,.06),...T3.flatMap(e=>[Q([.3,.26,.06],[e*.74,.74,1.815],t,.05),Q([.09,.62,.08],[e*.34,.6,1.93],w3,.035)]))}(e,n),engine:t6(Q([.78,.26,.6],[0,1.04,1.16],w3,.07,2),Q([.5,.2,.44],[0,1.24,1.16],C3,.06,2),Q([.56,.18,.3],[0,1.42,1.2],X(Y.yellow,.4),.06,2),...T3.flatMap(e=>[.98,1.12,1.26].map(t=>E3(new gu(.05,.05,.4,8),[e*.5,1.12,t],C3).rotateZ(e*.7))),...T3.map(e=>E3(new gu(.07,.07,1.25,10),[e*.86,1.5,-.82],C3))),rearWing:function(e){return t6(Q([1.8,.1,.11],[0,1.94,-.72],w3,.04),...T3.map(e=>Q([.1,1,.11],[e*.72,1.45,-.78],w3,.04)),...[-.6,-.2,.2,.6].flatMap(t=>[Q([.3,.28,.12],[t,2.1,-.72],S3,.05,2),Q([.22,.2,.04],[t,2.1,-.645],e,.03)]),E3(new gu(.02,.025,1.5,6),[.84,2,-1.7],x3),Q([.04,.34,.5],[.84,2.58,-1.96],X(Y.yellow,.7),.015))}(n),bumper:function(e){return t6(Q([1.96,.2,.2],[0,.44,-1.88],x3,.08,2),...T3.flatMap(t=>[Q([.3,.22,.06],[t*.74,.84,-1.87],e,.04),E3(new Ef(.1,.035,6,12),[t*.34,.3,-1.95],X(`#e02a1c`,.5))]))}(t)}),r6={mass:2200,power:9e5,bestPush:14,bestBrakes:42,tireGrip:2.9,fastestTurn:1.3,soft:.16,wing:`none`},i6={size:.72,down:.14,back:.2},a6={radius:1.65,reach:1.15},o6=[[-1.3,1.55,.86,.72],[1.3,1.55,.86,.72],[-1.3,-1.55,.86,.72],[1.3,-1.55,.86,.72]],s6=.85,c6={back:9.6,up:4.5},l6=e({COCKPIT:()=>i6,DRIVING:()=>r6,LIFT:()=>s6,SIZE:()=>a6,VIEW:()=>c6,WHEELS:()=>o6,createParts:()=>n6}),u6=5600,d6=e=>95*Math.sin(e/270)+55*Math.sin(e/121+1.3)+18*Math.sin(e/66+.4),f6=(e,t)=>Math.abs(t-d6(e))/Math.hypot(1,95/270*Math.cos(e/270)+55/121*Math.cos(e/121+1.3)+18/66*Math.cos(e/66+.4));function p6(e,t){let n=a(40,190,e)*(1-a(5540,5620,e)*.8),r=17*d(e/88+3,t/88+7)+2*d(e/36+11,t/36),i=a(42,210,f6(e,t));return n*r+i*(8+46*d(e/150+40,t/150+2))}function m6(e,t){let n=new Float32Array(e.attributes.position.count*3),r=new G(t);for(let e=0;e<n.length;e+=3)r.toArray(n,e);return e.setAttribute(`color`,new ms(n,3)),e}function $(e,t,n,r=0,i=0){return m6((r?new d2(...e,1,r):new mu(...e)).rotateZ(i).translate(...t),n)}function h6(e,t,n,r,i,a=12){return m6(new gu(e,t,n,a).translate(...r),i)}function g6(e){return S2(e.map(e=>(e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e)))}function _6(e,t){let n=X(`#ffffff`,.93).clone();n.vertexColors=!0;let r={value:0};b2(n,r);let i=new W,a=new ei,o=new H(0,1,0),s=new H,c=new H;return{add:function(r,l,u,d,f,p=n){let m=Array.from({length:d},()=>[]);for(let e of u){let n=Er.euclideanModulo(e.along,t);m[Math.floor(n/t*d)].push(e)}let h=[];for(let t of m){if(!t.length)continue;let n=new gl(l,p,t.length);t.forEach(({x:e,y:t,z:r,angle:l,scale:u,tint:d},f)=>{s.set(e,t,r),u?c.set(...u):c.setScalar(1),n.setMatrixAt(f,i.compose(s,a.setFromAxisAngle(o,l),c)),d&&n.setColorAt(f,d)}),n.name=r,n.castShadow=f,n.receiveShadow=p instanceof up,n.computeBoundingSphere(),e.add(n),h.push(n)}return h},matte:n,snow:r}}var v6={long:15,halfWidth:3.6,high:2.5},y6=[[1555,3.5],[2585,-3.5],[3600,3.5],[4565,-3.5],[5530,0]],b6=[[720,600],[1900,620],[4800,620]],x6=(e,t,n)=>{let r=Z(e,t,n);return{x:r.x,z:r.z,dx:Math.sin(r.heading),dz:Math.cos(r.heading)}},S6=e=>y6.map(([t,n])=>({...x6(e,t,n),along:t,offset:n}));function C6(e,t,n){for(let r of e){let e=t-r.x,i=n-r.z,a=e*r.dx+i*r.dz;if(a>0&&a<v6.long&&Math.abs(i*r.dx-e*r.dz)<v6.halfWidth)return v6.high*(a/v6.long)**1.3}return 0}var w6=e=>b6.map(([t,n])=>{let r=Z(e,t),i=Z(e,t+n),a=Math.hypot(i.x-r.x,i.z-r.z);return{from:t,to:t+n,x:r.x,z:r.z,dx:(i.x-r.x)/a,dz:(i.z-r.z)/a,length:a,halfWidth:7}});function T6(e,t){let n=[],r=(e,t,r,i,a)=>n.push({x:e.x,z:e.z,y:p6(e.x,e.z),radius:xu(1.1,1.9,u(i,52)),along:t,offset:r,shortcut:a});for(let n=330,i=0;n<e.finish-160;n+=105,i++){let a=(e,t,r)=>n>e-t&&n<e+r;if(y6.some(([e])=>a(e,50,110))||t.some(({from:e,to:t})=>a(e,40,60)||a(t,60,40))||a(Math.round(n/e.lap)*e.lap,35,35))continue;let o=(u(i,50)*2-1)*(e.halfWidth-2);r(Z(e,n,o),n,o,i,null)}return t.forEach((e,t)=>{for(let n=90,i=0;n<e.length-70;n+=84,i++){let a=((i+t)%2?1:-1)*(1+u(i+t*20,51)*3.5);r(h3(e,n,a),n,a,100+i+t*20,t)}}),n.filter(n=>n.shortcut===null?t.every(e=>{let t=m3(e,n);return t.along<-10||t.along>e.length+10||Math.abs(t.offset)>e.halfWidth+4}):f6(n.x,n.z)>e.halfWidth+4)}function E6(e,t){for(let n=42;;n+=3){let r=h3(e,n,e.halfWidth+3);if(n>150||f6(r.x,r.z)>t+2.5)return r}}function eb(e){let t=(t,n,r,i,a)=>Array.from({length:t},(e,t)=>{let o=-60+u(t,n)*(u6+200),s=u(t,n+1)<.5?-1:1,c=xu(...a,u(t,n+2)),l=d6(o)+s*(r+(i-r)*u(t,n+3)**2)*1.2;return{x:o,z:l,y:p6(o,l)-.1*c,along:Math.max(0,o),angle:u(t,n+4)*6.28,scale:[c,c*(.8+.4*u(t,n+5)),c]}}).filter(({x:t,z:n})=>f6(t,n)>r&&e.shortcuts.every(e=>{let r=m3(e,{x:t,z:n});return r.along<-5||r.along>e.length+5||Math.abs(r.offset)>e.halfWidth+5}));return{rocks:t(420,10,17,130,[.5,3.4]),palms:t(44,20,24,90,[.9,1.3]).flatMap(e=>[0,1,2,3].map(t=>{let n=e.x+Math.cos(t*2.1)*t*2.6,r=e.z+Math.sin(t*2.1)*t*2.6;return{...e,x:n,z:r,y:p6(n,r),angle:e.angle+t*1.9}})),camels:t(46,30,20,60,[.9,1.15]),tents:[0,u6].flatMap((e,t)=>[-1,1].flatMap(n=>[0,1,2].map(r=>{let i=e-24+r*15,a=d6(i)+n*(24+r%2*4);return{x:i,z:a,y:p6(i,a),along:Math.max(0,i),angle:r+t,scale:[1.1,1,1.1]}})))}}function tb(){let e=new Sf(1,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=.82+.36*d(t.getX(e)*1.7+4,t.getZ(e)*1.7+t.getY(e));t.setXYZ(e,t.getX(e)*n,t.getY(e)*n*.8,t.getZ(e)*n)}return e.computeVertexNormals(),m6(e,`#ffffff`)}var nb=5,rb=-500,ib=u6+700,ab=40,ob=e=>{let t=new wa,n=_6(t,e.length);return n.matte.side=2,t.add(function(e,t){let n=new wa,r=function(){let e=[0];for(let t=0,n=3.5;t<1500;t+=n)t>60&&(n*=1.16),e.push(t+n),e.unshift(-t-n);return e}(),i=r.length,o=Math.ceil((ib-rb)/nb),s=(t,n)=>(e.shortcuts??[]).reduce((e,r)=>{let i=m3(r,{x:t,z:n});return i.along<0||i.along>r.length?e:Math.max(e,a(r.halfWidth+3,r.halfWidth-2,Math.abs(i.offset)))},0),c=new G(`#f7d28c`),l=new G(`#e9ab5c`),u=new G(`#cf8440`),f=new G(`#b9793f`),p=new G;for(let e=0;e<o;e+=ab){let m=Math.min(ab,o-e)+1,h=[],g=[],_=[],v=[];for(let t=0;t<m;t++){let n=rb+(e+t)*nb,i=d6(n);for(let e of r){let t=i+e,r=p6(n,t),o=(p6(n+1.5,t)-p6(n-1.5,t))/3,m=(p6(n,t+1.5)-p6(n,t-1.5))/3,v=Math.hypot(o,1,m);h.push(n,r,t),g.push(-o/v,1/v,-m/v);let y=d(n/24,t/24),b=K(.5+(o-m)*.9);p.copy(l).lerp(c,.35+.5*y).lerp(u,b*.5).lerp(f,Math.max(a(13.5,8,f6(n,t)),s(n,t))*(.6+.25*y)),_.push(p.r,p.g,p.b)}}for(let e=0;e<m-1;e++)for(let t=0;t<i-1;t++){let n=e*i+t,r=n+i;v.push(n,n+1,r,n+1,r+1,r)}let y=new ic;for(let[e,t]of[[`position`,h],[`normal`,g],[`color`,_]])y.setAttribute(e,new _s(t,3));y.setIndex(v);let b=new q(y,t);b.receiveShadow=!0,n.add(b)}return n}(e,n.matte)),function(e,t){let n=[],r=[new G(`#e02a1c`),new G(`#1765e0`)];for(let t=20;t<e.finish;t+=42)[-1,1].forEach((i,a)=>{let o=Z(e,t,i*(e.halfWidth+1.5));n.push({x:o.x,z:o.z,y:p6(o.x,o.z),along:t,angle:o.heading,tint:r[a]})});let i=m6(new mu(.06,.95,1.5).translate(0,3.1,-.8),`#ffffff`);t.add(`Flag poles`,h6(.07,.09,4.2,[0,1.6,0],`#f4e7c8`,7),n.map(({tint:e,...t})=>t),24,!0),t.add(`Flags`,i,n,24,!0)}(e,n),function(e,t){let n=X(`#e02a1c`,.5),r=X(Y.cream,.6),i=X(Y.yellow,.5),a=X(Y.dark,.6),o=e.halfWidth+2;for(let s=0;s*e.lap<=e.finish+1;s++){let c=s===0||(s+1)*e.lap>e.finish+1,l=Z(e,s*e.lap),u=new wa,d=(e,t,n)=>{let r=new q(new mu(...e),n);r.position.set(...t),r.castShadow=!0,u.add(r)};for(let e of[-1,1]){let t=p6(l.x+Math.cos(l.heading)*e*o,l.z-Math.sin(l.heading)*e*o)-p6(l.x,l.z);d([1,12-t,1],[e*o,3+t/2,0],c?n:i)}if(d([o*2+1.6,2,.8],[0,9,0],c?r:i),c)for(let e=0;e<26;e++)for(let t=0;t<2;t++)(e+t)%2&&d([o*2/26,1,.86],[(e-12.5)*o*2/26,8.5+t,0],a);if(!c)for(let e=0;e<s;e++)d([.5,1.2,.86],[(e-(s-1)/2)*1.3,9,0],a);u.position.set(l.x,p6(l.x,l.z),l.z),u.rotation.y=l.heading,t.add(u)}}(e,t),function(e,t,n){let r=X(`#b9793f`,.8),i=X(`#7d4b26`,.85),a=X(`#e02a1c`,.5),o=X(Y.cream,.6),s=e.ground;for(let n of S6(e))for(let c=0;c<12;c++){let l=n.along+c*v6.long/12,u=Z(e,l+.05,n.offset),d=Z(e,l+v6.long/12-.05,n.offset),f=s(u.x,u.z),p=s(d.x,d.z),m=p2([v6.halfWidth*2,.22,v6.long/12*1.04],[(u.x+d.x)/2,(f+p)/2-.08,(u.z+d.z)/2],c>9?c%2?a:o:c%2?r:i,.03);m.rotation.set(-Math.atan2(p-f,v6.long/12),u.heading,0,`YXZ`);let h=p2([v6.halfWidth*2-.5,3,v6.long/12],[(u.x+d.x)/2,(f+p)/2-1.68,(u.z+d.z)/2],i,.02);h.rotation.y=u.heading,t.add(m,h)}let c=new G(`#a4553a`),l=new G(`#c06c47`);n.add(`Hard rocks`,tb(),e.rocks.map(({x:t,y:n,z:r,radius:i,along:a,shortcut:o},s)=>({x:t,y:n+i*.25,z:r,along:o===null?a:e.shortcuts[o].from+a,angle:s*2.1,tint:s%2?c:l,scale:[i,i*1.15,i]})),24,!0);let u=new G(`#ffc31f`),d=[];for(let t of e.shortcuts)for(let e=15;e<t.length;e+=34)for(let n of[-1,1]){let r=h3(t,e,n*(t.halfWidth+1));d.push({x:r.x,z:r.z,y:p6(r.x,r.z),along:t.from+e,angle:r.heading,tint:u})}n.add(`Shortcut poles`,h6(.06,.08,3,[0,1.2,0],`#f4e7c8`,7),d.map(({tint:e,...t})=>t),24,!0),n.add(`Shortcut flags`,m6(new mu(.06,.75,1.15).translate(0,2.3,-.62),`#ffffff`),d,24,!0);for(let n of e.shortcuts){let r=E6(n,e.halfWidth),a=new wa,o=new q(new bf(new hd([[-1.7,-.45],[.5,-.45],[.5,-1.1],[2,0],[.5,1.1],[.5,.45],[-1.7,.45]].map(([e,t])=>new V(e,t))),{depth:.16,bevelEnabled:!1}),X(`#ffc31f`,.5));o.rotation.z=Math.PI/2,o.position.set(0,3.5,-.2),o.castShadow=!0,a.add(o,p2([.24,3.4,.24],[0,1.2,0],i,.04)),a.position.set(r.x,p6(r.x,r.z),r.z),a.rotation.y=r.heading,t.add(a)}}(e,t,n),function(e,t){let n=[`#b7764a`,`#cf9560`,`#9c6547`].map(e=>new G(e)),{rocks:r,palms:i,camels:a,tents:o}=eb(e);t.add(`Rocks`,tb(),r.map((e,t)=>({...e,tint:n[t%3]})),16,!0),t.add(`Palms`,function(){let e=Array.from({length:6},(e,t)=>h6(.2-t*.012,.25-t*.012,1.05,[.05*t*t*.5,.4+t,0],t%2?`#a8713f`:`#8f5c33`,8));for(let t=0;t<9;t++)for(let[n,r,i]of[[.9,.05,1],[2,-.45,.8],[2.9,-1.25,.5]])e.push(m6(new mu(1.25,.09,.62*i).rotateZ(-.25-n*.22).translate(n,6.1+r,0).rotateY(t*.7).translate(.62,0,0),t%2?`#4d9a3e`:`#72b544`));return g6(e)}(),i,14,!0),t.add(`Camels`,function(){let e=`#d79a55`,t=`#b67b3c`;return g6([$([.95,.95,2.2],[0,1.95,0],e,.3),$([.6,.75,.75],[0,2.6,-.1],t,.25),$([.42,1.5,.45],[0,2.55,1.3],e,.16),$([.46,.45,.95],[0,3.35,1.62],e,.16),$([1.02,.5,.9],[0,2.2,-.1],`#e02a1c`,.1),...[-1,1].flatMap(e=>[-.8,.8].map(n=>$([.26,1.65,.28],[e*.31,.75,n],t,.08))),...[-1,1].map(e=>$([.08,.12,.12],[e*.24,3.45,1.75],`#2b2025`))])}(),a,12,!0),t.add(`Tents`,g6([0,1,2,3,4,5,6,7].map(e=>m6(new gu(.1,3.4,3.6,1,1,!0,e*Math.PI/4,Math.PI/4).toNonIndexed().translate(0,1.7,0),e%2?`#f7ead0`:`#e5532f`))),o,2,!0)}(e,n),{root:t,update(){}}};function sb(){let e=[];for(let t=0;t<=u6+500;t+=15)e.push([t,d6(t)]);for(let t of[u6+700,u6,u6/2,0,-500])e.push([t,-1800]);for(let t=-300;t<0;t+=15)e.push([t,d6(t)]);let t=l3(e,{scale:1,halfWidth:11,wall:1/0,smoothing:30,stands:[],centered:!1}),n=t.x.findIndex(e=>e>=u6)*t.step,r={...t,finish:n,lap:n/5},i=S6(r),a=w6(r);return{...r,shortcuts:a,solids:function(e){let{rocks:t,palms:n,camels:r,tents:i}=eb(e),a=(e,t,n)=>e.map(({x:e,y:r,z:i,scale:a})=>({x:e,y:r,z:i,radius:t*a[0],high:n*a[1]})),o=Array.from({length:Math.round(e.finish/e.lap)+1},(t,n)=>[-1,1].map(t=>Z(e,n*e.lap,t*(e.halfWidth+2)))).flat(),s=e.shortcuts.map(t=>E6(t,e.halfWidth));return[...a(t,1,.8),...a(n,.4,6),...a(r,.95,3),...a(i,2.9,3),...o.map(({x:e,z:t})=>({x:e,y:p6(e,t),z:t,radius:.7,high:10})),...s.map(({x:e,z:t})=>({x:e,y:p6(e,t),z:t,radius:.3,high:4}))]}({...r,shortcuts:a}),rocks:T6(r,a),ground:(e,t)=>p6(e,t)+C6(i,e,t)}}var cb=e({END:()=>u6,PARTS:()=>5,RAMP:()=>v6,create:()=>sb,createLand:()=>ob,distance:()=>f6,height:()=>p6,rampHeight:()=>C6,ramps:()=>S6,rocks:()=>T6,shortcuts:()=>w6,way:()=>d6}),lb={title:`Dakar`,map:`desert`,car:`truck`,autopilot:.2,climate:`desert`,choices:[`repair`,`lights`],parts:5,navigation:!0},ub=(e,t,n)=>({body:function(e){let t=X(e,.28),n=X(`#393543`,.84);return t6(Q([1.25,.15,2.12],[0,.28,-.41],S3,.07),Q([1.32,.38,2.02],[0,.493,-.42],t,.12,2),Q([1.34,.38,.67],[0,.495,-1.245],t,.105,2),Q([1.23,.14,1.31],[0,.65,-.346],S3,.067,2),Q([1.04,.14,1.02],[0,.67,-.38],n,.065),Q([.95,.65,.215],[0,1.005,-.879],S3,.105,2).rotateX(-.14),Q([.75,.32,.235],[0,1.304,-.932],n,.114,2).rotateX(-.1),Q([.51,.056,.04],[0,1.303,-1.047],S3,.019),...T3.flatMap(e=>[Q([.15,.21,1.15],[e*.591,.702,-.338],t,.07,2),Q([.114,.084,1.126],[e*.567,.791,-.342],S3,.04),Q([.48,.48,1.03],[e*.787,.523,.024],t,.146,2),Q([.074,.255,.606],[e*1.001,.521,.045],S3,.036,2),...[-.14,0,.14].map(t=>Q([.044,.217,.056],[e*1.038,.52,t+.047],w3,.02).rotateX(-.44)),Q([.35,.092,.798],[e*.823,.309,.016],x3,.045)]))}(e),nose:function(e,t){let n=X(e,.28),r=Q([1.16,.47,1.56],[0,.605,.93],n,.145,3).rotateX(.205),{position:i,normal:a}=r.geometry.attributes,o=new H;for(let e=0;e<i.count;e++){let t=i.getX(e),n=1-(i.getZ(e)+.78)*.29;i.setX(e,t*n),o.fromBufferAttribute(a,e),o.x/=n,o.z+=.29*t*o.x,o.normalize(),a.setXYZ(e,o.x,o.y,o.z)}return t6(r,Q([.38,.438,1.55],[0,.628,.952],x3,.129,3).rotateX(.205),Q([.59,.264,1.09],[0,.389,.902],n,.09,2),Q([1.67,.139,.318],[0,.302,1.669],n,.064,2).rotateX(.12),Q([1.44,.09,.132],[0,.298,1.791],x3,.044),...T3.flatMap(e=>{let r=[e*.478,.88,1.036];return[Q([.1,.263,.331],[e*.823,.357,1.715],x3,.047,2).rotateX(.14),e6([[0,-.401],[.084,-.358],[.139,-.263],[.169,-.1],[.169,0]],r,n,1.48),e6([[.159,-.045],[.177,-.026],[.174,.008],[.15,.03],[.13,.03]],r,C3,1.48),e6([[.143,.021],[.133,.052],[.09,.078],[0,.086]],r,t,1.48)]}))}(e,n),engine:function(){let e=X(Y.black,.78);return t6(Q([.812,.334,.508],[0,.807,-1.308],w3,.088,2),Q([.723,.202,.442],[0,.994,-1.305],S3,.062,2),...[.937,.997,1.057].map(e=>Q([.834,.031,.537],[0,e,-1.329],C3,.014)),...T3.flatMap(t=>{let n=[t*.226,.763,-1.501];return[e6([[.117,0],[.121,.144],[.142,.19],[.142,.245],[.13,.264],[.106,.267],[.095,.254],[.095,.222]],n,C3,-1.319),e6([[.097,.226],[.087,.118],[0,.105]],n,e,-1.319)]}))}(),rearWing:function(e){let t=X(e,.28);return t6(Q([1.815,.154,.458],[0,1.29,-1.354],t,.074,2).rotateX(.165),Q([.294,.163,.469],[0,1.29,-1.354],x3,.078,2).rotateX(.165),...T3.flatMap(e=>[Q([.113,.691,.162],[e*.494,.949,-1.314],x3,.044).rotateX(-.222),Q([.123,.356,.549],[e*.895,1.301,-1.362],t,.059,2).rotateX(.165)]))}(e),bumper:function(e){return t6(Q([1.346,.185,.234],[0,.343,-1.595],x3,.089,2),Q([.693,.122,.079],[0,.533,-1.569],S3,.038,2),...[-.24,-.12,0,.12,.24].map(e=>Q([.042,.092,.038],[e,.533,-1.605],w3,.017).rotateZ(-.32)),...T3.flatMap(t=>[e6([[.148,-.135],[.161,-.025],[.153,.008],[.12,.018]],[t*.535,.602,-1.61],S3,-Math.PI/2),e6([[.153,-.005],[.155,.01],[.145,.026],[.128,.029]],[t*.535,.602,-1.61],C3,-Math.PI/2),e6([[.136,-.008],[.132,.04],[.11,.079],[.066,.101],[0,.11]],[t*.535,.602,-1.61],e,-Math.PI/2)]))}(t)}),db={mass:600,power:44e4,bestPush:16,bestBrakes:75,tireGrip:3.1,fastestTurn:1.32,soft:1,wing:`standard`},fb={size:1,down:0,back:.154},pb={radius:1.3,reach:.9},mb=[[-.98,1.43,.4,.38],[.98,1.43,.4,.38],[-1,-1.326,.48,.46],[1,-1.326,.48,.46]],hb={back:6.7,up:2.95},gb=e({COCKPIT:()=>fb,DRIVING:()=>db,LIFT:()=>0,SIZE:()=>pb,VIEW:()=>hb,WHEELS:()=>mb,createParts:()=>ub}),_b=3.5,vb=25,yb=2.5;function bb(e,t,n=1){t<5||t<e.bump+2||e.safe>0||e.burning>0||e.wrecked>0||(e.damage=Math.min(1,e.damage+n*(.08+Math.min(t,vb)*.01)),e.damage>.999&&(e.damage=1,e.burning=3))}var xb=e=>e.burning>0?.65:1-.15*e.damage;function Sb(e,t){e.burning<=0||(e.burning=Math.max(0,e.burning-t),e.burning>0||Object.assign(e,{wrecked:_b,bump:25,spinning:0,cheer:0,push:0,turn:0,slide:0,speed:0}))}function Cb(e,t){e.wrecked=Math.max(0,e.wrecked-t),e.vx=s(e.vx,0,2.5,t),e.vz=s(e.vz,0,2.5,t),e.x+=e.vx*t,e.z+=e.vz*t,e.bump=s(e.bump,0,5,t)}var wb=e=>{Object.assign(e,{damage:0,burning:0})},Tb=e=>{Object.assign(e,{damage:0,burning:0,wrecked:0,spinning:0,bump:0,slide:0,steer:0,safe:yb})},Eb=[`dry`,`wet`,`snow`],e8={dry:[[0,1],[10,.95],[25,.8],[45,.6],[70,.48],[100,.42]],wet:[[0,.76],[25,.8],[60,.86],[100,.83]],snow:[[0,.66],[30,.66],[60,.62],[100,.56]]},t8={dry:.26,wet:.42,snow:.84};function n8(e,t,n,r=0){let i=e===`dry`?xu(.95,1,a(8,32,n)):1;return xu(l(e8[e],t)*i,t8[e],r/100)}var r8=(e,t,n,r=0)=>1-n8(e,t,n,r)/Math.max(...Eb.map(e=>n8(e,t,n,r))),i8=e=>1-.85*e,a8=[[0,1],[.6,.97],[.85,.88],[1,.66]],o8=e=>l(a8,e),s8={dry:Y.yellow,wet:`#2f8cf0`,snow:`#f4f8fb`},c8={dry:{rows:0,depth:0,fill:1,gap:.047},wet:{rows:10,depth:.12,fill:.76,gap:.07},snow:{rows:12,depth:.09,fill:.8,gap:.06}},l8=e=>e===`snow`?`#eef3f6`:Y.rubber,u8=new Map,d8=[`dry`,`snow`,`wet`,`lights`,`push`,`careful`,`inside`,`outside`,`repair`],f8={push:1.6,careful:.6,inside:1,outside:1.15},p8=e=>e in f8,m8=1.6,h8=.35,g8=()=>({choosing:0,changing:0,next:null,plan:null,lane:null,near:!1}),_8=e=>{e.choosing=6},v8=e=>{e.choosing=0,e.next=`service`,e.changing=3};function y8(e,t,n){e.choosing<=0||(e.choosing=0,p8(n)?e.plan=n:n===t.tire||n===`lights`&&t.fogLights||n===`repair`&&t.damage===0||(e.next=n,e.changing=e.lane?3:m8))}function b8(e,t){if(e.choosing=Math.max(0,e.choosing-t),!e.next||(e.changing=Math.max(0,e.changing-t),e.changing>0))return null;let n=e.next;return e.next=null,n}var x8=e=>{e.plan=null,e.choosing=0},S8=e=>e.changing>0?h8:e.plan?f8[e.plan]:1,C8=28,w8=14,T8=180,E8=30,ex=(e,t,n,r)=>e.near&&r>.15&&f3(t,n)>t.pitLane.entry[0]-15;function tx(e,t,n,r,i,a=!0){let o=t.pitLane;if(!o||e.lane){e.near=!1;return}let s=u3(t,n.x,n.z,r),c=f3(t,s.along);e.near=!i&&c>o.entry[0]-T8&&c<o.entry[1],!e.near||!a||c<o.entry[0]||s.offset<t.halfWidth+.4||n.speed<1||n.spinning>0||n.wrecked>0||(e.near=!1,e.choosing=0,e.lane={step:`in`,along:c,offset:s.offset})}function nx(e,t,n,r,i,a){let s=t.pitLane,{lane:l}=e;if(!l)return;if(!s||n.wrecked>0){rx(e);return}let u=s.boxes[r]-l.along,d=n.speed,f=Math.max(0,n.speed),p=s.lane;if(l.step===`in`){let t=Math.min(C8,Math.sqrt(52*Math.max(0,u)));f=Math.max(.5,o(f,t,(f>t?45:w8)*a)),u<32&&(p=s.box),u<.1&&(l.step=`standing`,f=0,i?_8(e):v8(e))}else if(l.step===`standing`)f=0,e.choosing<=0&&!e.next&&(l.step=`out`);else{let e=l.along>s.to-E8;f=o(f,e?99:Math.max(C8,f),w8*a),e&&(p=t.halfWidth-2)}let m=K((p-l.offset)*2.2,-.3*f,.3*f);l.along+=f*a,l.offset+=m*a;let h=Z(t,l.along,l.offset),g=h.heading-Math.atan2(m,Math.max(f,3)),_=l.step===`standing`?0:c(g-n.heading)*(1-Math.exp(-9*a));Object.assign(n,{x:h.x,z:h.z,heading:c(n.heading+_),vx:Math.sin(g)*f,vz:Math.cos(g)*f,speed:f,push:(f-d)/a,turn:_/a,steer:K(-_/a),slide:0,bump:0,onGrass:!1,spinning:0,cheer:0,wheelTurn:(n.wheelTurn+f/.47*a)%(Math.PI*2)}),l.step===`out`&&(l.offset<t.halfWidth-1||l.along>s.to)&&(rx(e),n.safe=Math.max(n.safe,1))}function rx(e){Object.assign(e,{lane:null,choosing:0,changing:0,next:null})}var ix=11,ax=3,ox=2.8;function sx(e,t){let n=t%2,r=-9-Math.floor(t/2)*ix-n*ax,i=Z(e,r,n?-2.8:ox);return{place:i,racer:{index:u3(e,i.x,i.z,-1).index,along:r,laps:[],lapStart:0,finished:null,wrongWay:0,stuck:0}}}function cx(e,t,n,r,i,a){let o=u3(t,n.x,n.z,e.index),s=o.along-(e.along%t.length+t.length)%t.length;return s>t.length/2&&(s-=t.length),s<-t.length/2&&(s+=t.length),e.along+=s,e.index=o.index,e.wrongWay=n.vx*t.dx[o.index]+n.vz*t.dz[o.index]<-4?e.wrongWay+a:0,e.finished!==null||e.along<(e.laps.length+1)*t.lap?!1:(e.laps.push(i-e.lapStart),e.lapStart=i,e.laps.length===r&&(e.finished=i),!0)}var lx=(e,t)=>Math.min(e.laps.length+1,t),ux=e=>e.laps.length?Math.min(...e.laps):null,dx=e=>e.map((e,t)=>t).sort((t,n)=>(e[t].finished??1/0)-(e[n].finished??1/0)||e[n].along-e[t].along);function fx(e){if(e===null)return`–`;let t=Math.round(e*100);return Math.floor(t/6e3)+`:`+(t%6e3/100).toFixed(2).padStart(5,`0`)}var px=(e,t)=>e.map(({car:e,racer:n})=>({car:e,along:n.along,offset:u3(t,e.x,e.z,n.index).offset})),mx=(e,t,n)=>((t-e)%n.length+n.length*1.5)%n.length-n.length/2,hx=26,gx=220,_x=2.5,vx=45,yx=7.2,bx=14,xx=90,Sx=9,Cx=4.2,wx=5.4,Tx=6.5,Ex=4.4,e5=3.7,t5=(e,t,n,r)=>n.some(n=>{if(n.car===e.car||n.car.wrecked>0)return!1;let i=(n.offset-e.offset)*t;return Math.abs(mx(e.along,n.along,r))<Tx&&i>0&&i<Ex});function n5(e,t,n,r,i,a){for(let e of r){if(e.car===n.car||e.car.wrecked>0||e.car.speed>bx||e.car.speed>n.car.speed-4)continue;let r=mx(n.along,e.along,i);r>0&&r<xx&&Math.abs(e.offset-t)<3.5&&(t=e.offset>0?-4.2:Cx)}let s=Math.sign(t-e),c=s&&t5(n,s,r,i)?e:t;for(let e of r){let t=n.offset-e.offset;e.car!==n.car&&!e.car.wrecked&&Math.abs(mx(n.along,e.along,i))<Tx&&Math.abs(t)<e5&&(c=e.offset+(Math.sign(t)||1)*e5)}return o(e,K(c,-5.4,wx),Sx*a)}function r5(e,t,n,r,i,a,o,s=1){let{car:c}=e,l=Math.max(0,c.speed),u=function(e,t,n,r,i,a){let o=a.count/a.length,s=1/0;for(let c=0;c<gx;c+=6){let l=a.bend[(e+Math.round(c*o))%a.count],u=Math.max(8,1/Math.max(Math.abs(l),1e-4)+Math.sign(l)*t);s=Math.min(s,Math.sqrt(hx*n*r**2*u+44*i*n*Math.max(0,c-6)))}return s}(t,n,o8(c.wear)*n8(c.tire,a.wetness,a.temperature,a.snow),o,s,i);for(let t of r){if(t.car===c||t.car.wrecked>0)continue;let r=mx(e.along,t.along,i);r<1||r>vx||Math.abs(t.offset-e.offset)>2.5||Math.abs(t.offset-n)>2.5&&r>Tx||(u=Math.min(u,Math.max(0,t.car.speed+(r-yx)*.9)))}let d=y3(c,Z(i,e.along+7+l*.32,n));return{gas:+(l<u),brake:l>u+1?K((l-u)/10,.1,1):0,steer:d}}var i5=()=>({lane:null,charge:0,boosting:!1,streak:0,streakLeft:0,passed:null,inFront:[]}),a5=36,o5=3,s5=.05,c5=.3,l5=3,u5=1.95,d5=9,f5=.2,p5=.935,m5=1.2,h5=70,g5=.01,_5=.2,v5=8,y5=.008;function b5(e,t,n){let r=null,i=a5;for(let a of t){let t=mx(e.along,a.along,n);a.car===e.car||a.car.wrecked>0||t<2||t>i||(i=t,r=a)}return r&&{car:r,meters:i}}function x5(e,t,n){t&&(e.boosting=!e.boosting&&e.charge>0),e.boosting&&(e.charge=Math.max(0,e.charge-n/l5),e.charge||(e.boosting=!1))}function S5(e,t,n,r,i,s,c,l,u){e.lane??=K(t.offset,-Cx,Cx);let d=Math.abs(r.steer)>_5?Math.sign(r.steer):0,f=b5(t,i,s);f&&Math.abs(f.car.offset-t.offset)<2.5&&!e.boosting?e.charge=Math.min(1,e.charge+u/o5*a(a5,13,f.meters)):e.boosting||(e.charge=Math.max(0,e.charge-s5*u));let p=l?s.halfWidth+2:d?K(e.lane+r.steer*v5*u,-Cx,Cx):e.lane;e.lane=l?o(e.lane,p,9*u):n5(e.lane,p,t,i,s,u);let m=r5(t,n,e.lane,i,s,c,p5+(i.some(e=>{let n=mx(t.along,e.along,s);return e.car!==t.car&&n>0&&n<h5})?0:g5),e.boosting?m5:1);return{gas:r.gas<.1||r.brake>.1?0:m.gas,brake:Math.max(m.brake,r.brake),steer:m.steer}}function C5(e,t,n,r,i){let a=b5(t,r,i),o=[20,60,100].every(e=>Math.abs(i.bend[(n+Math.round(e/i.step))%i.count])<y5);return a&&(e.boosting||e.charge>.75&&o)?a.car:null}var w5=(e,t,n,r,i)=>!e.boosting&&!!C5(e,t,n,r,i);function T5(e,t,n,r,i,a){let o=C5(e,t,n,r,i),s=b5(t,r,i),c=e.lane??t.offset,l=o?o.offset>.6?-Cx:o.offset<-.6||c>0?Cx:-Cx:s?.car.offset??0;return{gas:1,brake:0,steer:a?1:Math.abs(l-c)<.3?0:K(l-c,-1,1)}}function E5(e,t,n,r){let i=e.inFront,a=n[t].along;e.inFront=n.flatMap(({along:e,plays:n},r)=>r!==t&&n&&e>a?[r]:[]),e.streakLeft=Math.max(0,e.streakLeft-r),e.streakLeft||(e.streak=0),e.passed!==null&&(e.passed+=r);let o=i.filter(t=>n[t]?.plays&&!e.inFront.includes(t)).length;return o&&(e.streak+=o,e.streakLeft=d5,e.passed=0,e.charge=Math.min(1,e.charge+f5*o)),o}var e7=24;function t7(e,t,n){let r=px(e,n),i=r.filter((t,n)=>e[n].racer.finished===null),a=r[t],o=b5(a,i,n),s=e=>!t5(a,e,i,n)&&!(o&&Math.abs(o.car.offset-e*4.2)<2.5),c=i.find(e=>{let t=-mx(a.along,e.along,n);return e.car!==a.car&&!e.car.wrecked&&t>3&&t<e7&&Math.abs(e.offset-a.offset)>1.75&&e.car.speed>a.car.speed}),l=o?o.car.offset-a.offset:0;return{next:o,behind:!!o&&Math.abs(l)<2.5,toNext:Math.sign(l),left:s(-1),right:s(1),attack:c?Math.sign(c.offset-a.offset):0}}var n7=({boosting:e})=>e?u5:1,r7=e=>{e.lane=null,e.boosting=!1},i7=e({READY:()=>c5,SAME_LANE:()=>_x,SIDE:()=>Cx,ahead:()=>mx,beside:()=>t5,count:()=>E5,create:()=>i5,drive:()=>S5,driveItself:()=>r5,letGo:()=>r7,look:()=>t7,moveLane:()=>n5,power:()=>n7,see:()=>px,target:()=>b5,think:()=>T5,use:()=>x5,wantsBoost:()=>w5}),a7=[.895,.97],o7=[.86,1.02],s7=.045,c7=260,l7=30,u7=[.85,.3],d7=1.7,f7=[5,2],p7=3.5,m7=.92,h7=.006,g7=60,_7=.12,v7=2.5;function y7(e,t,n=Math.random){return Array.from({length:10},(r,i)=>{let{place:a,racer:o}=sx(e,t[i]);return{car:xj(a.x,a.z,a.heading,`formula`),racer:o,pit:g8(),skill:K(1-(i+n()*.8)/10),lane:u3(e,a.x,a.z,o.index).offset,guard:0,guarding:0,sees:0,tired:0,stuck:0,tries:0,trying:0}})}var b7=e=>Eb.reduce((t,n)=>n8(n,e.wetness,e.temperature,e.snow)>n8(t,e.wetness,e.temperature,e.snow)?n:t),x7=({car:e},t)=>r8(e.tire,t.wetness,t.temperature,t.snow)>_7,S7=(e,t)=>{for(let{car:n}of e)n.tire=b7(t)};function C7(e,t,n,r,i,a,s){let{skill:c,racer:l}=e;(function(e,t,n,r,i){e.guarding=Math.max(0,e.guarding-i),e.tired=Math.max(0,e.tired-i);let a=n.find(e=>{let n=-mx(t.along,e.along,r);return e.car!==t.car&&!e.car.wrecked&&n>5&&n<l7&&Math.abs(e.offset-t.offset)>1.75&&e.car.speed>t.car.speed-1});e.sees=a?e.sees+i:0,!a||e.tired>0||e.sees<xu(u7[0],u7[1],e.skill)||(e.guard=Math.sign(a.offset-t.offset),e.guarding=d7,e.tired=6.7)})(e,t,n,i,s),function(e,t,n,r,i){e.trying=Math.max(0,e.trying-i);let a=n.find(e=>{let n=mx(t.along,e.along,r);return e.car!==t.car&&!e.car.wrecked&&n>2&&n<16&&Math.abs(e.offset-t.offset)<2.5});e.stuck=a?e.stuck+i:0,!a||e.trying>0||e.stuck<xu(f7[0],f7[1],e.skill)||(e.tries=a.offset>.5?-1:a.offset<-.5||Math.sin(t.along)>0?1:-1,e.trying=p7,e.stuck=0)}(e,t,n,i,s);let u=l.along<g7?e.lane:e.guarding>0?e.guard*Cx*.85:e.trying>0?e.tries*Cx:0;e.lane=i.pitLane&&x7(e,a)&&f3(i,l.along)>i.pitLane.entry[0]-45&&f3(i,l.along)<i.pitLane.entry[1]?o(e.lane,i.halfWidth+2.5,9*s):n5(e.lane,u,t,n,i,s);let d=r.reduce((e,t)=>Math.abs(t-l.along)<Math.abs(e)?t-l.along:e,1/0),f=i.bend[(l.index+8)%i.count],p=Math.abs(f)>h7&&t5(t,-Math.sign(f),n,i)?m7:1,m=(xu(a7[0],a7[1],c)+s7*K(d/c7,-1,1))*p;return r5(t,l.index,e.lane,n,i,a,m)}var w7=({skill:e,trying:t})=>xu(o7[0],o7[1],e)*(t>0?1.25:1);function T7(e,t,n,r,i){e.forEach((e,a)=>{let{pit:o,car:s,racer:c}=e;tx(o,t,s,c.index,c.laps.length+1>=r||!x7(e,n)),nx(o,t,s,2+a%((t.pitLane?.boxes.length??3)-2),!0,i),o.choosing>0&&y8(o,s,b7(n));let l=b8(o,i);(l===`dry`||l===`wet`||l===`snow`)&&(s.tire=l),o.lane&&(e.lane=t.halfWidth-2)})}function E7(e,t,n,r,i,a,o){e.forEach((e,s)=>{let{car:c,racer:l,pit:u}=e;cx(l,r,c,i,a,o),c.wrecked>0||u.lane||(l.stuck=Math.abs(c.speed)<2||l.wrongWay>0?l.stuck+o:0,(t[s]||l.stuck>v7)&&function(e,t,n){let{car:r,racer:i}=e,a=i.along,o=Z(n,a);for(let e=0;e<20&&t.some(e=>e!==r&&Math.hypot(e.x-o.x,e.z-o.z)<12);e++)o=Z(n,a-=8);Tb(r),Object.assign(r,o,{speed:15,vx:Math.sin(o.heading)*15,vz:Math.cos(o.heading)*15,turn:0}),Object.assign(i,{along:a,index:u3(n,o.x,o.z,-1).index,stuck:0,wrongWay:0}),Object.assign(e,{lane:0,guarding:0,trying:0})}(e,n,r))})}var e9=[`#ffcf15`,`#159553`,`#ff7917`,`#9342d9`,`#fffaf0`,`#10dce1`,`#f34ca1`,`#b4ee21`,`#464155`,`#c18b60`];function t9(e,t,n,r,i,a,o=.06){return new d2(e,t,n,1,o).translate(r,i,a)}function n9(e,t){let n=new G(t),r=e.attributes.position.count,i=new ms(new Float32Array(r*3),3);for(let e=0;e<r;e++)i.setXYZ(e,n.r,n.g,n.b);return e.setAttribute(`color`,i)}function r9(){let e=new wa,t=e9.map(e=>new G(e)),n=e9.map((e,t)=>function(e){let t=[`012456`,`25`,`02346`,`02356`,`1235`,`01356`,`013456`,`025`,`0123456`,`012356`],n=[],r=String(e);for(let e=0;e<r.length;e++){let i=((r.length-1)/2-e)*.22;for(let a of t[Number(r[e])]){let e=Number(a),t=e%3==0,r=i+(t?0:e%3==1?.074:-.074),o=1.29+(t?1-e/3:e<3?.5:-.5)*.136;n.push(new W().makeScale(t?.18:.043,t?.043:.14,1).setPosition(r,o,-1.59*vj-.032))}}return n}(t+3));function r(t,n,r=e9.length,i=!0){let a=new gl(t,n,r);return a.instanceMatrix.setUsage(ar),i&&(a.setColorAt(0,new G),a.instanceColor.setUsage(ar)),a.frustumCulled=!1,a.count=0,e.add(a),a}let i=new up({vertexColors:!0}),a=r(function(){let e=new d2(1.16,.47,1.56,1,.145),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setX(e,t.getX(e)*(1-(t.getZ(e)+.78)*.29));return e.computeVertexNormals(),S2([t9(1.32,.48,2.2,0,.46,-.5,.12),t9(2.05,.48,1.03,0,.52,.02,.14),e.rotateX(.205).translate(0,.605,.93),t9(1.72,.16,.38,0,.31,1.667),t9(1.82,.27,.46,0,1.29,-1.354),...[-.895,.895].map(e=>t9(.12,.38,.55,e,1.3,-1.362))]).scale(1,1,vj)}(),X(`#ffffff`,.28)),o=r(function(){let{dark:e,cream:t,navy:n}=Y;return S2([n9(t9(1.1,.16,1.18,0,.74,-.47),e),n9(new Tf(.44,16,10).toNonIndexed().translate(0,1.15,-.51),t),n9(new Tf(1,16,8).toNonIndexed().scale(.42,.18,.29).translate(0,1.17,-.29),n),n9(t9(1.87,.1,.12,0,.4,mb[0][1]),e),...[-.49,.49].map(t=>n9(t9(.11,.6,.21,t,.92,-1.31*vj),e)),n9(t9(1.34,.21,.24*vj,0,.39,-1.592*vj),e),n9(t9(.54,.39,.06,0,1.29,-1.59*vj,.025),t)])}(),i);a.castShadow=a.receiveShadow=!0;let s=r(function(){let e=(e,t)=>new gu(e,e,t,16).rotateZ(Math.PI/2);return S2([n9(e(1,1),Y.rubber),n9(e(.55,1.01),`#52515d`),n9(new mu(1.02,.95,.16),Y.metal)])}(),i,e9.length*mb.length),c=r(new wf().rotateY(Math.PI),X(Y.black),n.flat().length,!1),l=r(S2([-.5,.5].map(e=>new Tf(.14,10,6).scale(1,1,.64).translate(e,0,0))),new hc({toneMapped:!1}),2*e9.length),u=new W().makeTranslation(0,.46,1.74*vj),d=new W().makeTranslation(0,.58,-1.63*vj),f=new G,p=new G(`#1d1a1c`),m=new G,h=new G,g=new G(5,.12,.05),_=new Ca,v=new Ca,y=new W,b=new W;function x(e,t){e.count=t,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}return{root:e,update:function(e,r,i){m.setHex(0xfff0c0).multiplyScalar(.55+i.night*5),h.setHex(0xff2a1a).multiplyScalar(.19+i.night*.34);let S=0;for(let i=0;i<e.length;i++){let x=e[i],C=x.wrecked>0,w=C?K((_b-x.wrecked)/1.1):0;_.position.set(x.x+x.vx*r,x.y+Math.sin(Math.PI*w)*4,x.z+x.vz*r),_.rotation.set(-x.pitch,x.heading+x.turn*r,w*Math.PI*2-x.roll,`YXZ`),_.updateMatrix(),y.makeRotationZ(K(x.turn*x.speed*.0034,-.075,.075)).premultiply(_.matrix),a.setMatrixAt(i,y),a.setColorAt(i,C?p:t[i]),o.setMatrixAt(i,y),o.setColorAt(i,C?p:f);for(let e=0;e<mb.length;e++){let t=mb[e],n=t[2],r=i*mb.length+e;v.position.set(t[0],n,t[1]),v.rotation.set(x.wheelTurn*.47/n,e<2?-x.steer*.42:0,0,`YXZ`),v.scale.set(t[3],n,n),v.updateMatrix(),s.setMatrixAt(r,b.multiplyMatrices(_.matrix,v.matrix)),s.setColorAt(r,C?p:f)}if(l.setMatrixAt(i*2,b.multiplyMatrices(y,u)),l.setMatrixAt(i*2+1,b.multiplyMatrices(y,d)),l.setColorAt(i*2,C?p:m),l.setColorAt(i*2+1,C?p:x.push<-3?g:h),!C)for(let e=0;e<n[i].length;e++)c.setMatrixAt(S++,b.multiplyMatrices(y,n[i][e]))}x(a,e.length),x(o,e.length),x(s,e.length*mb.length),x(l,e.length*2),x(c,S)}}}var i9=e({COLORS:()=>e9,COUNT:()=>10,create:()=>y7,createField:()=>r9,fitTires:()=>S7,pedals:()=>C7,power:()=>w7,update:()=>E7,usePits:()=>T7}),a9=[[880,310],[980,312],[1050,314],[1108,320],[1136,343],[1147,385],[1163,411],[1190,412],[1212,386],[1232,352],[1262,339],[1295,352],[1316,385],[1325,435],[1325,495],[1308,525],[1275,531],[1215,521],[1142,521],[1116,494],[1098,471],[1074,468],[1055,487],[1060,511],[1078,537],[1075,571],[1050,581],[1025,558],[1013,525],[1010,490],[988,476],[950,480],[905,488],[881,484],[875,460],[858,444],[828,444],[815,463],[815,515],[800,536],[765,539],[738,512],[737,480],[745,440],[752,402],[775,391],[818,390],[835,374],[826,352],[804,342],[780,341],[765,326],[774,311],[800,309]],o9={from:-95,to:110,entry:[-90,-35],lane:8.7,box:10.4,boxes:[34,20,48,62,76]},s9=()=>l3(a9,{scale:1.2,halfWidth:7,wall:12,smoothing:300,pitLane:o9}),c9=26;function l9(e,t){let n=[],r=Math.min(...e)-120,i=Math.max(...e)+120;for(let e=r;e<=i;e+=t)n.push(e);for(let e=1;e<=c9;e++)n.unshift(n[0]-t-e*1.35),n.push(n[n.length-1]+t+e*1.35);return n}function u9(e,t,n){let r=m6(new Sf(1,1),`#ffffff`),i=r.attributes.position,a=r.attributes.color;for(let t=0;t<i.count;t++){let r=i.getX(t),o=i.getY(t),s=i.getZ(t),c=d(2*r+s+e[0],2*o-s+e[1])-.5,l=1+.16*c,u=n*(.8+o*.29+c*.26);i.setXYZ(t,l*r,l*o,l*s),a.setXYZ(t,u*(1+o*.15),u,u*(1-o*.15))}return r.scale(...t).translate(...e)}function d9(e,t,n,r){let i=e/2,a=t/2,o=.024,s=new bf(new hd([[-i+o,-a],[i-o,-a],[i,o-a],[i,a-o],[i-o,a],[o-i,a],[-i,a-o],[-i,o-a]].map(([e,t])=>new V(e,t))),{depth:n,bevelEnabled:!1});m6(s.translate(0,0,-n/2),r);let{position:c,normal:l,color:u}=s.attributes;for(let e=0;e<c.count;e++){let n=l.getZ(e)>.9?1.35:1+.23*c.getY(e)/t;u.setXYZ(e,u.getX(e)*n,u.getY(e)*n,u.getZ(e)*n)}return s}var f9=`#fff0c5`,p9=`#d9402a`,m9=`#41445a`,h9=`#975432`,g9=`#fff4d2`,_9=`#975334`,v9=[`#ef4930`,`#239df2`,`#ffbc19`,`#54c482`,`#ee6391`,`#9865e5`].map(e=>new G(e)),y9=(e,t)=>{let n=function(e){let t=new wa,n={value:0},r={value:0},i=e.halfWidth,{pitLane:a}=e,o=function(e,t){let n=new up({color:`#77747c`,roughness:.92});return n.onBeforeCompile=n=>{n.uniforms.wet=e,n.uniforms.snow=t,n.vertexShader=`varying vec3 vSpot;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSpot = (modelMatrix * vec4(position, 1.)).xyz;`),n.fragmentShader=o3+n.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        float patches = soft(vSpot.xz * .16) * .65 + soft(vSpot.xz * .5) * .35, grain = soft(vSpot.xz * 9.) * .5 + soft(vSpot.xz * 31.) * .5;
        float puddle = smoothstep(1.04 - wet * .62, 1.1 - wet * .62, patches + .22);
        diffuseColor.rgb *= .82 + .3 * patches + .16 * (grain - .5);
        diffuseColor.rgb *= mix(1., .5, smoothstep(0., .45, wet)) * mix(1., .62, puddle);
        float white = smoothstep(.75 - snow * .95, 1.05 - snow * .95, patches) * smoothstep(0., .1, snow);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .85, .92) * (.94 + .1 * grain), white * .92);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(mix(.92, .34, smoothstep(.05, .7, wet)), .04, puddle);
        roughnessFactor = mix(roughnessFactor, .95, white);`)},n}(n,r);t.add(i3(e,-i,i,.02,o)),a&&t.add(function(e,t,n){let r=new wa,i=t=>Math.round(t/e.step),a=e.wall-.1,o=new up({color:_3,roughness:.6});r.add(i3(e,e.halfWidth,a,.018,n,i(t.from),i(t.to))),r.add(i3(e,a-.25,a-.05,.03,o,i(t.from),i(t.to)));function s(t,n){let{x:i,z:a,heading:o}=Z(e,t,n),s=new wa;return s.position.set(i,0,a),s.rotation.y=o,r.add(s),s}let c=(e,t,n,r,i,a)=>{let o=new q(t,n);return o.position.set(r,i,a),o.receiveShadow=!0,e.add(o),o},l=[Y.red,Y.blue];t.boxes.forEach((n,r)=>{let i=s(n,t.box),a=new up({color:l[r]??`#8d97a3`,roughness:.6});c(i,new mu(2.6,.02,6.4),o,0,.022,0),c(i,new mu(2.2,.03,6),a,0,.024,0),c(i,new mu(.2,1.1,6.4),a,-(e.wall+.2-t.box),1.75,0).castShadow=!0});let u=s(t.from+6,e.wall+.3),d=new up({color:`#f7ead0`,roughness:.5}),f=function(e){let t=document.createElement(`canvas`);t.width=512,t.height=256,e(t.getContext(`2d`));let n=new uu(t);return n.colorSpace=En,n}(e=>{e.fillStyle=Y.blue,e.fillRect(0,0,512,256),e.strokeStyle=`#fff`,e.lineWidth=14,e.strokeRect(14,14,484,228),e.fillStyle=`#fff`,e.font=`700 170px "Trebuchet MS", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`PIT`,205,138),e.beginPath(),e.moveTo(420,205),e.lineTo(375,140),e.lineTo(402,140),e.lineTo(402,60),e.lineTo(438,60),e.lineTo(438,140),e.lineTo(465,140),e.fill()});c(u,new mu(.35,6.4,.35),d,0,3.2,0).castShadow=!0;let p=c(u,new mu(4.6,2.3,.2),d,2.6,5.4,0);return p.castShadow=!0,c(u,new wf(4.5,2.2),new up({map:f,roughness:.6,emissive:`#ffffff`,emissiveMap:f,emissiveIntensity:.35}),2.6,5.4,-.12).rotation.y=Math.PI,r}(e,a,o));let s=a3(8,128,e=>{e.fillStyle=`#f3e6cb`,e.fillRect(0,0,8,128),e.fillStyle=`#cf2b1b`,e.fillRect(0,0,8,64)}),c=new up({map:s,roughness:.6}),l=Math.round(e.length/3.2)/e.length;s.repeat.set(1,l),t.add(i3(e,-i-1.1,-i,.035,c),...(a?[[a.entry[1],a.to-30],[a.to,e.length+a.from]]:[[0,e.length]]).map(([t,n])=>i3(e,i,i+(n<e.length/2?.35:1.1),.035,c,Math.round(t/e.step),Math.round(n/e.step))));let u=new up({color:`#efe9da`,roughness:.6});t.add(i3(e,-i+.12,-i+.32,.032,u),i3(e,i-.32,i-.12,.032,u));let d=new up({map:a3(128,32,e=>{for(let t=0;t<16;t++)for(let n=0;n<4;n++)e.fillStyle=(t+n)%2?`#f7f3e8`:`#1b1b22`,e.fillRect(t*8,n*8,8,8)}),roughness:.6}),f=new wa,p=new q(new wf(i*2,2.6),d);p.rotation.x=-Math.PI/2,p.position.y=.04,p.receiveShadow=!0;let m=new up({color:`#e02a1c`,roughness:.4}),h=new up({color:`#f7ead0`,roughness:.5}),g=(e,t,n,r,i,a)=>{let o=new q(new mu(e,t,n),a);return o.position.set(r,i,0),o.castShadow=!0,o},_=-(a?e.wall+.5:i+2.2),v=i+2.2,y=v-_,b=(v+_)/2;f.add(p,g(.7,6.4,.7,_,3.2,h),g(.7,6.4,.7,v,3.2,h),g(y+1.2,.35,1,b,7.5,m),g(y+1.2,.35,1,b,5.75,m),g(y+.7,1.4,.7,b,6.62,d));for(let[e,t]of[[-9,-2.8],[-12,2.8]])for(let[n,r,i,a]of[[2.9,.16,0,2.8],[.16,1.4,1.4,2.1],[.16,1.4,-1.4,2.1]]){let o=new q(new wf(n,r),u);o.rotation.x=-Math.PI/2,o.position.set(t+i,.034,e+a),f.add(o)}return f.position.set(e.x[0],0,e.z[0]),f.rotation.y=Math.atan2(e.dx[0],e.dz[0]),t.add(f),{root:t,setWetness(e,t){n.value=e/100,r.value=t/100,c.roughness=.6-e*.0045,u.roughness=c.roughness}}}(e),r=function(e,t){let n=new wa,r=_6(n,e.length);function i(t,n){let r=[],i=e.wall-12;for(let[a,o,s=0]of t){let t=o+Math.sign(o)*i,{x:c,z:l,heading:u}=Z(e,a,t);d3(e,c,l)>e.wall+n&&r.push({x:c,z:l,along:a,angle:u+Math.sign(t)*Math.PI/2+s})}return r}let o=i([[166,-35,-.47],[710,-35,-.55],[1480,-35,-.32]],10),s=i([[283,-41,-.78]],10),{field:c,ground:l}=function(e,t,n,r){let i=3.5/Math.sqrt(r),o=l9(e.x,i),s=l9(e.z,i),c=o.length,l=new wf(1,1,c-1,s.length-1),f=l.attributes.position,p=new Float32Array(f.count*3),m=new G(`#62aa47`),h=new G(`#bad44f`),g=new G(`#efbf61`),_=new G(`#aec96b`),v=new G(`#549c76`),y=new G(`#51959a`),b=new G,x=e.wall+1.1+i*Math.SQRT2;for(let n=0;n<s.length;n++)for(let r=0;r<c;r++){let i=o[r],l=s[n],S=n*c+r,C=d3(e,i,l),w=a(x,53,C),T=a(90,245,C),E=a(265,485,C),D=w*(2+11*d(i*.016+5,l*.016+9)+1.6*d(i*.045,l*.045));D+=T*(8+37*d(i/104,l/104))+E*(18+57*d(i/154+31,l/154));for(let e of t){let t=(e.x-i)**2+(e.z-l)**2;t<784&&(D=xu(D,2.4*a(x,23,C),a(28,14,Math.sqrt(t))))}f.setXYZ(S,i,D-.055,l);let O=d(i/30+20,l/30),k=d(i/9,l/9);b.copy(m).lerp(h,.76*O+.24*k).lerp(g,.64*a(.61,.91,d(i/68,l/68+50))).lerp(_,a(e.wall+2,e.halfWidth,C)*(.46+k*.4)).lerp(v,T*.84).lerp(y,E*.9).multiplyScalar(.93+.14*k+.06*(u(i,l)-.5)),b.toArray(p,S*3)}l.setAttribute(`color`,new ms(p,3)),l.computeVertexNormals();let S=new q(l,n);return S.name=`Meadow`,S.receiveShadow=!0,{field:S,ground:function(e,t){let n=(e-o[c9])/i+c9,r=(t-s[c9])/i+c9,a=Math.floor(n),l=Math.floor(r),u=l*c+a,d=u+c+1,p=n-a,m=r-l;return p+m<=1?f.getY(u)*(1-p-m)+f.getY(u+1)*p+f.getY(u+c)*m:f.getY(d)*(p+m-1)+f.getY(d-1)*(1-p)+f.getY(d-c)*(1-m)}}}(e,[...o,...s],r.matte,t),f=e=>({...e,y:l(e.x,e.z)});n.add(c),r.add(`Barns`,function(){let e=new bf(new hd([new V(-5,5.25),new V(5,5.25),new V(0,8.6)]),{depth:12,bevelEnabled:!1}),t=[$([10,5.8,12],[0,2.4,0],p9),m6(e.translate(0,0,-6),`#df4c30`),$([.52,.39,13.63],[0,8.71,0],`#57596b`,.1),$([10.25,.32,12.21],[0,5.2,0],f9),$([5.29,.31,.34],[0,4.27,6.14],f9,.045),$([1.66,1.53,.18],[0,6.47,6.09],f9,.05),$([1.31,1.19,.16],[0,6.47,6.16],`#483242`)];for(let e=-1;e<=1;e++)t.push($([1.32,.09,.14],[0,6.47+.31*e,6.23],h9));let n=Math.atan(.66);for(let e of[-1,1]){t.push($([6.83,.42,13.6],[e*2.76,6.97,0],m9,.085,-e*n),$([6.78,.25,.12],[e*2.76,6.94,6.81],f9,.035,-e*n),$([.32,4.31,.34],[e*2.44,2,6.13],f9,.035),$([2.24,4.2,.19],[e*1.15,2,6.08],`#ac2a24`),$([.14,4.13,.11],[e*.105,2.03,6.2],f9),$([4.32,.19,.1],[e*1.2,2.04,6.21],f9,.022,e*1.065),$([.16,.43,.14],[e*.35,2.06,6.24],m9,.05));for(let n of[-5.91,5.91])t.push($([.32,5.6,.33],[e*4.9,2.3,n],f9,.03));for(let n of[-3.6,0,3.6])t.push($([.15,1.67,1.84],[e*5,3.09,n],f9),$([.12,1.36,1.53],[e*5.07,3.09,n],`#384759`),$([.08,1.4,.11],[e*5.14,3.09,n],f9),$([.08,.12,1.54],[e*5.15,3.09,n],f9));for(let n=0;n<4;n++)t.push($([.085,5.28,.075],[e*(2.91+.5*n),2.44,6.02],`#ea5330`))}return g6(t)}(),o.map(f),3,!0),s.length&&function(e,t){let n=[h6(2.07,3.41,12.9,[0,6,0],f9,24),h6(3.43,3.59,1.47,[0,.42,0],h9,24),h6(2.78,2.77,.48,[0,12.24,0],m9,24),h6(.28,2.79,3.07,[0,13.98,0],p9,24),h6(.19,.32,.58,[0,15.72,0],`#ffb431`),h6(.44,.55,2.33,[0,0,0],m9).rotateX(Math.PI/2).translate(0,11.43,2.97)];for(let e=0;e<8;e++){let t=g6([$([.98,1.72,.24],[0,0,0],p9,.06),$([.69,1.38,.18],[0,0,.1],m9,.05)]);t.rotateX(-.104).translate(0,6,2.77),n.push(t.rotateY(e*Math.PI/4))}let r=[h6(.97,.97,.75,[0,0,0],p9,24).rotateX(Math.PI/2),h6(.46,.56,.32,[0,0,0],`#ffc535`,20).rotateX(Math.PI/2).translate(0,0,.47)];for(let e=0;e<4;e++){let t=g6([$([.32,7.75,.32],[0,4.06,0],h9,.055),$([1.43,5.23,.16],[.83,5.21,0],`#fff6db`,.05),$([1.54,.67,.22],[.8,7.53,0],p9,.05),$([.14,5.28,.22],[1.56,5.21,0],h9)]);r.push(t.rotateZ(e*Math.PI/2+.55))}e.add(`Windmill`,g6([...n,g6(r).translate(0,11.43,3.84)]),[t],1,!0)}(r,f(s[0]));let{lamps:p,setDarkness:m}=function(e,t){let n=[],r=Math.round(e.length/36);for(let t=0;t<r;t++){let i=t%2?1:-1,a=(t+.5)/r*e.length,o=Z(e,a,i*(e.wall+1.22));d3(e,o.x,o.z)<e.wall+.4||n.push({...o,along:a,y:0,angle:o.heading+(i<0?Math.PI:0)})}let i=`#a06b41`,o=`#415263`,s=g6([h6(.132,.202,5.86,[0,2.73,0],i),d9(.23,.24,3.42,`#bb804f`).rotateY(Math.PI/2).translate(1.47,5.49,0),d9(.16,.15,1.73,i).rotateY(Math.PI/2).rotateZ(Math.PI/4).translate(.61,4.8,0),h6(.213,.235,.49,[0,.15,0],o),h6(.172,.172,.14,[0,4.04,0],o),h6(.092,.12,.32,[2.94,5.24,0],o)]),c=g6([h6(.14,.55,.29,[2.94,4.99,0],o,20),h6(.56,.56,.08,[2.94,4.84,0],`#657982`,20)]),l=X(`#ffffff`,.43,.42).clone();l.vertexColors=!0;let u=c2(`#ffe3a2`,0),d=new hc({color:`#ffc16b`,transparent:!0,opacity:0,depthWrite:!1,blending:2,map:function(){let e=new Uint8Array(65536).fill(255);for(let t=0;t<e.length/4;t++){let n=Math.hypot(t%128-63.5,Math.floor(t/128)-63.5)/63.5;e[t*4+3]=255*a(1,0,n)**1.6}let t=new sl(e,128,128);return t.magFilter=t.minFilter=fe,t.needsUpdate=!0,t}()});t.add(`Posts and brackets`,s,n,4,!0),t.add(`Lamp hoods`,c,n,3,!0,l),t.add(`Globes`,new Tf(.35,14,10).scale(1,1.13,1).translate(2.94,4.59,0),n,4,!1,u);let f=t.add(`Light pools`,new wf(18,15).rotateX(-Math.PI/2).translate(5.41,.061,0),n,3,!1,d);function p(e){u.emissiveIntensity=e*7,d.opacity=e*.52;for(let t of f)t.visible=e>0}return p(0),{lamps:n,setDarkness:p}}(e,r);{let t=p,n=[],i=[],a=[],o=[],s=e.wall+.48;for(let r of[-1,1]){let c=[0],l=Z(e,0,r*s);for(let t=1;t<=e.count;t++){let n=Z(e,t*e.step,r*s);c.push(c[t-1]+Math.hypot(n.x-l.x,n.z-l.z)),l=n}let d=c[e.count],f=Math.round(d/3.55),p=1,m=l;for(let l=0;l<f;l++){let h=(l+1)/f*d;for(;c[p]<h;)p++;let g=(p-1+(h-c[p-1])/(c[p]-c[p-1]))*e.step,_=Z(e,g,r*s),v=(m.x+_.x)/2,y=(m.z+_.z)/2,b=Math.atan2(_.x-m.x,_.z-m.z),x=Math.hypot(_.x-m.x,_.z-m.z),S=new G().setScalar(.8+u(l,r)*.38);d3(e,m.x,m.z)>e.wall+.2&&n.push({...m,along:g,y:.5+.1*u(l,8),angle:m.heading+.2*(u(l,r)-.5),tint:S});let C=v+Math.cos(b)*r*.15,w=y-Math.sin(b)*r*.15;if(d3(e,C,w)>e.wall+.1&&i.push({x:C,z:w,along:g,angle:b,y:.038*(u(l,9)-.5),scale:[1,1,x+.018],tint:S}),u(l,12*r)<.64){let n=Z(e,g,r*(s+.89)),i=.62+u(l,7)*.63;if(d3(e,n.x,n.z)>e.wall+1.1&&!t.some(e=>(e.x-n.x)**2+(e.z-n.z)**2<1)){let e={...n,y:-.055,angle:n.heading+r*1.57,along:g,scale:[i,i,i]};a.push(e),u(l,51*r)<.29&&o.push(e)}}m=_}}r.add(`Fence posts`,d9(.26,.26,1.39,`#a06a3f`).rotateX(-Math.PI/2),n,9,!0);let c=d9(.11,.215,1,`#be8043`);r.add(`Fence rails`,g6([c.clone().translate(0,.4,0),c.translate(0,.91,0)]),i,9,!0),r.add(`Grass`,function(){let e=[];for(let t=0;t<10;t++){let n=2.4*t,r=.06+u(t,11)*.33,i=.31+u(t,12)*.31,a=new _u(.081,i,4,1,!0);a.translate(0,i/2,0).rotateZ(-r*1.65).translate(r,-.07,0).rotateY(n),e.push(m6(a,[`#559c32`,`#88bd31`,`#b6d945`][t%3]))}return g6(e)}(),a,7,!1),r.add(`Flowers`,function(){let e=[];for(let[t,n,r,i]of[[-.18,.45,0,`#fff3d4`],[.09,.62,-.08,`#ffb440`],[.21,.38,.14,`#fff3d4`]]){e.push(m6(new gu(.015,.02,n,4,1,!0).translate(t,n/2,r),`#599433`));let a=new gu(.13,.09,.057,10),o=a.attributes.position;for(let e=0;e<o.count;e++)Math.cos(Math.atan2(o.getX(e),o.getZ(e))*5)<0&&o.setXYZ(e,o.getX(e)*.63,o.getY(e),o.getZ(e)*.63);let s=g6([m6(a,i),h6(.04,.055,.04,[0,.04,0],`#ff8823`,5)]);e.push(s.rotateX(.91).translate(t,n,r))}return g6(e)}(),o,5,!1)}let h=i(e.stands,4),g=i([-49,-10,4,33,72,97,124,188,213].flatMap(e=>[[e,-14.5],[e,14.5,Math.PI]]),2);{let e=h.map(f),n=g.map(f),i=t,a=[];e.forEach((e,t)=>{let n=Math.cos(e.angle),r=Math.sin(e.angle);for(let o=0;o<3;o++)for(let s=-6;s<=6;s++){let c=s+o*16+t*64;if(u(c,9)>.91*i)continue;let l=1.16*s,d=1.7-1.7*o;a.push({x:e.x+l*n+d*r,z:e.z-l*r+d*n,y:e.y+1.2+.82*o,angle:e.angle+.56*(u(c,4)-.5),along:e.along,tint:v9[Math.floor(u(c,7)*v9.length)],scale:[1,.83+u(c,5)*.32,1]})}});let o=g6([$([.68,.78,.62],[0,.36,0],`#ffffff`,.18),$([.83,.34,.76],[0,1.34,0],`#ffffff`,.16),h6(.33,.33,.09,[0,1.23,.66],`#ffffff`).scale(1,1,.55),h6(.097,.13,.66,[0,0,0],`#ffffff`,8).rotateZ(-.37).translate(.39,.63,0)]),s=g6([$([.79,.71,.72],[0,.94,0],g9,.23),m6(new Tf(.134,7,5).translate(.498,.94,0),g9),...[-1,1].map(e=>$([.084,.16,.05],[e*.154,.97,.362],`#382738`))]);r.add(`Grandstands`,function(){let e=[$([16.48,.19,.25],[0,1.09,2.66],g9,.04),$([16.48,.28,.26],[0,4.88,2.49],_9,.04)];for(let t=0;t<3;t++){let n=1.2+t*.82,r=1.7-1.7*t;e.push($([16,n+.3,1.7],[0,n/2-.29,r],_9),$([16.17,.18,1.71],[0,n-.09,r+.03],`#e7aa5d`,.035))}for(let t of[-7.93,7.93])for(let n of[-2.49,2.49])e.push($([.31,5.66,.31],[t,2.44,n],`#bf793e`,.05));for(let t=0;t<13;t++){let n=(t-6)*1.31,r=t%2?g9:`#ed3c28`;e.push($([1.31,.3,6.24],[n,5.23,0],r,.045),$([1.307,.54,.24],[n,4.95,3.03],r,.11))}return g6(e)}(),e,1,!0),r.add(`Fans`,o,a,1,!1),r.add(`Faces`,s,a.map(({tint:e,...t})=>t),1,!1),r.add(`Flagstaffs`,h6(.058,.089,6.36,[0,2.89,0],_9),n,1,!0),r.add(`Pennants`,function(){let e=new mu(2.42,1.38,.075,12,2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e)+1.21,r=t.getY(e);t.setXYZ(e,n,5.36+r*(1-.19*n)+.1*Math.sin(2.8*n),t.getZ(e)+.2*Math.sin(3.2*n))}return e.computeVertexNormals(),g6([m6(e,`#ffffff`),h6(.135,.135,.21,[0,6.12,0],`#ffffff`)])}(),n.map((e,t)=>({...e,tint:v9[t%4]})),1,!0)}let _=i([[-20,15],[37,-15],[84,15],[115,-15],[153,-16],[205,15],[645,-16],[777,-15],[1456,-16],[1540,15],[1825,-16]],2.4),v=[];for(let e of _){for(let t of[-.86,.86])v.push(f({...e,x:e.x+t*Math.cos(e.angle),z:e.z-t*Math.sin(e.angle)}));v.push({...e,y:l(e.x,e.z)+1.42})}r.add(`Hay`,function(){let e=[[0,.78],[.26,.8],[.36,.77],[.55,.8],[.71,.78],[.8,.74],[.84,.65]],t=m6(new Cf([...e.map(([e,t])=>new V(e,-t)),...e.reverse().map(([e,t])=>new V(e,t))],16),`#f2ac33`),{position:n,color:r}=t.attributes;for(let e=0;e<n.count;e++){let t=Math.hypot(n.getX(e),n.getZ(e));t<.75&&r.setXYZ(e,1,t>.31&&t<.43?.31:.62,.064)}return g6([t,...[-.48,.48].map(e=>h6(.854,.854,.092,[0,e,0],`#a6632c`,16))]).rotateX(Math.PI/2).translate(0,.8,0)}(),v,4,!0);let y=[...o,...s].flatMap(t=>{let n=Z(e,t.along-90);return[.2,.4,.6].map(e=>({...t,x:t.x+e*(n.x-t.x),z:t.z+e*(n.z-t.z)}))});return function(e,t,n,r,i){let a=[],o=[],s=[],c=r.map(e=>({...e,radius:11})),l=[`#67b33c`,`#9dca38`,`#50ad4e`,`#79be36`,`#3a9d55`,`#ffb52e`,`#f2812e`,`#edcc3e`];function d(t,r){let i=r===`tree`,d=u(t,1)*e.length,f=.79+u(t,2)*.53,p=u(t,3),m=f*(i&&p<.29?.76:i&&p>.74?1.19:1),h=f*(i&&p<.29?1.24:i&&p>.74?.86:1),g=m*(i?2.8:1.85),_=u(t,4)<.5?1:-1,v=e.wall+g+(i?5.25:1.7),{x:y,z:b}=Z(e,d,_*(v+u(t,5)**2*(i?83:25))),x=d3(e,y,b);if(x<v||c.some(e=>(e.x-y)**2+(e.z-b)**2<(e.radius+g)**2))return;let S=u(t,6),C=r===`rock`?`#afa297`:l[Math.floor(S**1.35*(i?l.length:5))],w={x:y,z:b,y:n(y,b),along:d,angle:u(t,7)*6.28,scale:[m,h,m],tint:new G(C)};i?a.push({...w,distance:x}):r===`rock`?s.push(w):o.push(w),c.push({...w,radius:g})}for(let e=0;e<2500&&a.length<490*i;e++)d(e,`tree`);for(let e=3e3;e<4400&&o.length<240*i;e++)d(e,`bush`);for(let e=4500;e<5100&&s.length<94*i;e++)d(e,`rock`);let f=function(){let e=[m6(new gu(.21,.38,4.1,9,1,!0).translate(0,1.65,0),`#945631`),m6(new gu(.34,.55,.78,9,1,!0).translate(0,.09,0),`#814626`)];for(let t of[-1,1]){let n=new gu(.12,.2,1.86,7,1,!0);e.push(m6(n.rotateZ(t*.73).translate(-t*.59,2.71,0),`#995d33`))}let t=g6([u9([0,4.43,0],[1.93,1.97,1.86],.9),u9([-1.27,4.04,.24],[1.3,1.32,1.31],.91),u9([1.22,3.86,-.07],[1.22,1.21,1.35],.8),u9([.24,4.18,1.22],[1.4,1.43,1.19],.95),u9([-.27,4.44,-1.26],[1.45,1.37,1.16],1),u9([.91,5.41,-.42],[1.37,1.25,1.34],1.11),u9([-.41,5.85,.28],[1.55,1.4,1.47],1.24)]);return{trunk:g6(e),leaves:t}}();a.sort((e,t)=>e.distance-t.distance);let p=a.slice(0,235*i),m=a.slice(235*i);t.add(`Trunks`,f.trunk,a.map(({tint:e,...t})=>t),7,!0),t.add(`Orchard`,f.leaves,p,8,!0),t.add(`Woodland`,f.leaves,m,7,!1),t.add(`Hedges`,g6([u9([0,.48,0],[1,1,.92],1.13),u9([.91,.25,.15],[.83,.77,.67],.96),u9([-.84,.27,-.22],[.77,.71,.76],.88)]),o,6,!1),t.add(`Boulders`,g6([u9([0,.24,0],[1.23,.98,.94],1.04),u9([1.03,.12,.22],[.62,.48,.63],.86)]),s,4,!1)}(e,r,l,[...o,...s,...y,...h,..._,...g],t),{root:n,setDarkness:m,setSnow(e){r.snow.value=e/100}}}(e,t);return{root:new wa().add(n.root,r.root),update({wetness:e,snow:t,darkness:i}){n.setWetness(e,t),r.setSnow(t),r.setDarkness(i)}}},b9=e({create:()=>s9,createLand:()=>y9}),x9={meters:230,speed:45},S9=25,C9=130,w9=62.5,T9=74;function E9(e,t,n=Math.random){let r=Math.max(...Eb.map(e=>n8(e,t.wetness,t.temperature,t.snow)));return{times:[null,null],field:Array.from({length:e},(t,i)=>(xu(w9,T9,i/(e-1))+(n()-.5)*1.6)/Math.sqrt(r)),board:null}}function eS(e,t,n,r){if(e.board!==null)return e.board-=r,e.board<=0||n;let i=e.times.filter(e=>e!==null).length,a=Math.min(...e.times.map(e=>e??1/0));return(i===e.times.length||t>C9||t>a+x9.meters/x9.speed+S9)&&(e.board=7),!1}var tS=({times:e,field:t})=>[...e,...t].map((e,t)=>({who:t,time:e})).sort((e,t)=>(e.time??1/0)-(t.time??1/0)||e.who-t.who);function nS(e){let t=tS(e);return t.map((e,n)=>t.findIndex(e=>e.who===n))}var rS=e({BOARD_SECONDS:()=>7,ROLLING:()=>x9,create:()=>E9,order:()=>tS,slots:()=>nS,update:()=>eS}),iS={qualifying:{title:`Qualifying: you steer`,does:`Drive one fast lap. Your time decides where you start.`,gas:`Hold to go`,stick:`Steer through the corners`,brake:`Slow down before corners`,boost:`Boost. You have one, so use it on a straight`,steps:[]},race:{title:`Race: you overtake`,does:`The car takes the corners by itself. You pass the others.`,gas:`Hold to go`,stick:`Move left or right on the road`,brake:null,boost:`Boost`,steps:[`Drive right behind a car. Your boost fills`,`Press boost`,`Follow the yellow arrow and go past`]}},aS={title:`Formula`,map:`circuit`,car:`formula`,autopilot:.6,climate:`mild`,choices:[`dry`,`snow`,`wet`,`lights`]},oS=(e,t,n,r)=>({body:function(e,t){let n=X(e,.28),r=X(`#393543`,.84);return t6(Q([1.5,.16,3.1],[0,.3,0],S3,.06),Q([1.9,.1,1.5],[0,.42,-.2],r,.04),Q([1.48,.5,1],[0,.6,-1.12],S3,.08),Q([2.2,.16,1.02],[0,1.03,-1.22],n,.07,2),Q([.5,.17,1.03],[0,1.032,-1.222],x3,.07,2),Q([2.24,.62,.34],[0,.72,-1.56],n,.1,2),Q([1.66,.11,.98],[0,1.74,-.3],n,.05,2),Q([.9,.112,.8],[0,1.747,-.3],x3,.05,2),...lS(t,(e,t,n,r)=>({size:[n*.13,.03,r*.25],at:[-e*.15,1.806,-.3+t*.26]})),Q([1.7,.1,.16],[0,1.02,.68],S3,.04),...T3.flatMap(e=>[Q([.16,.66,1.38],[e*1.04,.68,.06],n,.07,2),Q([.03,.44,.74],[e*1.118,.7,.04],x3,.012),...lS(t,(t,n,r,i)=>({size:[.03,i*.15,r*.1],at:[e*1.132,.7+n*.145,.04-e*t*.13]})),Q([.12,.84,.13],[e*.82,1.36,.42],n,.04).rotateX(-.62),Q([.11,.7,.12],[e*.84,1.36,-.24],S3,.04),Q([.12,.8,.2],[e*.82,1.36,-.88],n,.05).rotateX(.42),Q([.1,.13,.5],[e*1.09,.33,.05],S3,.04)]))}(e,r),nose:function(e,t){let n=X(e,.28);return t6(Q([1.48,.46,1.1],[0,.56,1.1],S3,.07),Q([2.24,.56,.42],[0,.6,1.66],n,.13,2),Q([1.1,.2,.06],[0,.56,1.86],S3,.03),Q([1.9,.08,.16],[0,.31,1.82],x3,.035),...T3.flatMap(e=>[Q([.38,.17,.06],[e*.82,.73,1.865],t,.03),Q([.36,.14,.84],[e*.94,.9,1.1],n,.06,2)]))}(e,n),engine:function(e){return t6(Q([1.66,.16,1.16],[0,.93,1.16],X(e,.28),.07,2).rotateX(.05),Q([.5,.17,1.17],[0,.933,1.16],x3,.07,2).rotateX(.05),Q([.62,.12,.4],[0,1.05,.98],w3,.05,2))}(e),rearWing:function(e){return t6(Q([2.1,.3,.07],[0,1.26,-1.64],X(e,.28),.03).rotateX(-.3),Q([.5,.302,.075],[0,1.26,-1.64],x3,.03).rotateX(-.3),...T3.map(e=>Q([.06,.34,.26],[e*1.06,1.25,-1.6],S3,.025)))}(e),bumper:function(e){return t6(Q([2.2,.24,.2],[0,.46,-1.68],x3,.09,2),Q([.6,.15,.05],[0,.78,-1.73],X(Y.cream,.6),.02),...T3.flatMap(t=>[Q([.5,.19,.06],[t*.76,.84,-1.73],e,.03),Q([.16,.12,.2],[t*.5,.3,-1.72],w3,.05)]))}(t)}),sS={1:[2,5],2:[0,2,3,4,6],3:[0,2,3,5,6],4:[1,2,3,5],5:[0,1,3,5,6],6:[0,1,3,4,5,6],7:[0,2,5],8:[0,1,2,3,4,5,6],9:[0,1,2,3,5,6]},cS=[[0,1,!0],[-1,.5,!1],[1,.5,!1],[0,0,!0],[-1,-.5,!1],[1,-.5,!1],[0,-1,!0]],lS=(e,t)=>sS[e].map(n=>{let[r,i,a]=cS[n],{size:o,at:s}=t(e===1?0:r,i,a?2.5:.55,a?.3:1.1);return Q(o,s,S3,.008)}),uS={mass:1200,power:84e4,bestPush:12,bestBrakes:48,tireGrip:2.7,fastestTurn:1.05,soft:1,wing:`spoiler`},dS={size:.72,down:.14,back:.2},fS={radius:1.3,reach:.9},pS=[[-.98,1.43,.4,.38],[.98,1.43,.4,.38],[-1,-1.326,.48,.46],[1,-1.326,.48,.46]],mS={back:6.7,up:2.95},hS=6.5,gS=1.5,_S=.33,vS=.3,yS=.78,bS=25,xS=14,SS=({wear:e})=>e>=1,CS=(e,{speed:t})=>t>bS?{...e,gas:0,brake:Math.max(e.brake,.12)}:e,wS=({wear:e})=>Math.max(0,1-e)*hS,TS=({wear:e})=>e>yS,ES=({wear:e,damage:t})=>e>_S||t>vS;function eC(e,t,n,r){let i=wS(e);return n/r.lap+.15>i&&(i<1.75||e.wear>.5+.3*t)}var tC=.55;function nC(e,t,n){let r=SS(e);(function(e,t,n){let r=e.wear;e.wear=Math.min(1,r+Math.abs(e.speed)*n*(1+gS*e.slide)/(hS*t.lap)),r<1&&SS(e)&&(e.bump=Math.max(e.bump,xS))})(e,t,n),!r&&SS(e)?e.burstSeconds=0:e.burstSeconds!==void 0&&(e.burstSeconds+=n,!SS(e)||e.burstSeconds>=.55)&&delete e.burstSeconds}var rC=e({RUBBER_SECONDS:()=>tC,almostGone:()=>TS,computerStops:()=>eC,isBurst:()=>SS,lapsLeft:()=>wS,limp:()=>CS,update:()=>nC,worthIt:()=>ES});function iC(e,t){let[n,r]=pS[t];return e.root.children.find(e=>e.position.x===n&&e.position.z===r)}function aC(e,t){let[n,r,i]=pS[3],a=iC(e,3),o=e.seat.parent.parent,s=new gl(t.geometry,t.material,6),c=new Ca;return s.frustumCulled=!1,e.root.add(s),function(e,t,l){let u=t&&e.wear>=1,d=(e.burstSeconds??.55)/tC;if(s.visible=u&&l&&d<1,!u)return;let f=Math.sin(e.wheelTurn*2);if(a.scale.set(1.34,.46,1.08),a.position.y=i*.46,a.rotation.z=.2*f,a.rotation.y=Math.cos(e.wheelTurn)*.14,o.rotation.z-=.115+f*.015,o.rotation.x-=.055,o.position.y-=.093,s.visible){for(let e=0;e<s.count;e++)c.position.set(n+(e-1)*1.1*d,.22+(6+e)*d*(1-d),r-(4+e*.52)*d),c.rotation.set(d*(14+e),e+d*9,d*16),c.scale.setScalar(1-d*d),c.updateMatrix(),s.setMatrixAt(e,c.matrix);s.instanceMatrix.needsUpdate=!0}}}var oC=()=>p2([.17,.085,.52],[0,0,0],X(Y.rubber),.035),sC=e({COCKPIT:()=>dS,DRIVING:()=>uS,LIFT:()=>0,SIZE:()=>fS,VIEW:()=>mS,WHEELS:()=>pS,createFlat:()=>aC,createParts:()=>oS,rubber:()=>oC,wheel:()=>iC}),cC=2.5;function lC(e,t){if(Math.abs(e.x-t.x)>9||Math.abs(e.z-t.z)>9||Math.abs(e.y-t.y)>2)return;let n=function(e,t){let n={apart:{x:0,z:0},x:0,z:0,distance:1/0,atA:0,atB:0},{reach:r}=wA[e.kind].SIZE;for(let i of[-r,0,r])for(let a of[-r,0,r]){let r={x:Math.sin(t.heading)*a-Math.sin(e.heading)*i,z:Math.cos(t.heading)*a-Math.cos(e.heading)*i},o=t.x-e.x+r.x,s=t.z-e.z+r.z,c=Math.max(Math.hypot(o,s),1e-6);c<n.distance&&(n={apart:r,x:o,z:s,distance:c,atA:i,atB:a})}return n}(e,t),r=n.x/n.distance,i=n.z/n.distance,a=e.vx*r+e.vz*i,o=-(t.vx*r+t.vz*i),s=r3(e,t,wA[e.kind].SIZE.radius,.5,n.apart),c=a>=o,l=c?e:t,u=c?t:e,d=Math.min(a,o)>Math.max(a,o)*.6;if(bb(u,s),bb(l,s,d?1:.4),e.bump=Math.max(e.bump,s),t.bump=Math.max(t.bump,s),s<5)return;let f=Math.min(s*.45,9)*(c?1:-1);u.vx+=r*f,u.vz+=i*f,dC(u,c?n.atB:n.atA,r*f,i*f)&&!d&&(l.cheer=1.6,l.safe=Math.max(l.safe,1.5)),d&&dC(l,c?n.atA:n.atB,-r*f,-i*f)}function uC(e){return e.safe>0||e.spinning>0?!1:(e.spin=e.steer>0?-1:1,e.spinning=yj,e.safe=yj+cC,!0)}function dC(e,t,n,r){if(e.safe>0)return!1;let i=n*Math.cos(e.heading)-r*Math.sin(e.heading);return e.spin=Math.sign(i*(t||1))||1,e.spinning=yj,e.vx-=Math.cos(e.heading)*e.spin*7,e.vz+=Math.sin(e.heading)*e.spin*7,e.safe=yj+cC,!0}var fC=17,pC=.72,mC=1.5;function hC(e,t){let{radius:n,reach:r}=wA[e.kind].SIZE,i=Math.sin(e.heading),a=Math.cos(e.heading);for(let o of t)if(!(Math.abs(o.x-e.x)>9||Math.abs(o.z-e.z)>9||e.y-o.y>(o.high??mC)))for(let t of[r,0,-r]){let r=e.x+i*t-o.x,s=e.z+a*t-o.z,c=Math.max(Math.hypot(r,s),1e-6),l=o.radius*.9+n*pC-c;if(l<=0)continue;let u=r/c,d=s/c,f=-(e.vx*u+e.vz*d);if(e.x+=u*l,e.z+=d*l,f<=0)continue;let p=f>4?1.35:1;e.vx+=u*f*p,e.vz+=d*f*p,bb(e,f,.9),f>fC&&uC(e),e.bump=Math.max(e.bump,f)}}var gC=190,_C=28,vC=75,yC=9,bC=22,xC=32,SC=-13.4,CC=5,wC=17,TC=45,EC=16,ew=10,tw=54,nw=34,rw=40,iw={inside:-4.5,outside:4.5},aw=5,ow=2,sw=(e,t)=>Math.abs(e-t)>aw,cw=e=>({along:Math.max(...e)+gC,offset:SC,speed:_C,seconds:0,green:null,leader:e.indexOf(Math.max(...e))}),lw=()=>({nerves:[0,0],falling:[],crashed:0,along:0,seconds:null,pause:15}),uw=24,dw=7,fw=5,pw=45,mw=32,hw=3,gw=3.5,_w=25,vw=.62,yw=7,bw=.45,xw=(e,t,{length:n})=>{let r=((t-e)%n+n)%n;return r>n/2?r-n:r};function Sw(e,t,n,r,i,a=Math.random){if(e.seconds!==null){e.seconds+=i;for(let t of e.falling)(t.seconds-=i)<=0&&ww(n[t.rival].car,a)&&e.crashed++;if(e.falling=e.falling.filter(({seconds:e})=>e>0),e.seconds<gw)return!1;let t=e.crashed>=hw;return Object.assign(e,lw(),{pause:_w}),t}e.pause=Math.max(0,e.pause-i);let o=n.map(({car:e})=>e.wrecked===0&&e.spinning===0),s=-1;if(t.forEach((t,a)=>{let c=n.map(({racer:e},n)=>t&&o[n]?xw(t.racer.along,e.along,r):1/0),l=c.filter(e=>e>=0&&e<uw),u=l.length>0&&c.some(e=>e<0&&e>-24);e.nerves[a]=K(e.nerves[a]+(u&&e.pause===0?i/dw:-i/fw)),e.nerves[a]===1&&(s=c.indexOf(Math.min(...l)))}),s<0&&e.pause===0&&(s=n.findIndex(({car:e})=>e.spinning>yj-i*1.5)),s<0)return!1;let{along:c}=n[s].racer;return e.seconds=0,e.crashed=0,e.along=c,e.nerves=e.nerves.map(()=>0),e.falling=n.flatMap(({racer:e},t)=>{let n=Math.abs(xw(c,e.along,r));return n<pw?[{rival:t,seconds:n/mw+a()*.3*Math.sign(n)}]:[]}),!1}var Cw=(e,t)=>{e.nerves=e.nerves.map(e=>K(e-t/fw))};function ww(e,t){if(e.wrecked>0)return!1;if(e.spinning>0)return!0;e.safe=0,uC(e);let n=(t()<.5?-1:1)*yw*(.5+t()/2);return e.vx=e.vx*vw+Math.cos(e.heading)*n,e.vz=e.vz*vw-Math.sin(e.heading)*n,e.damage=Math.max(e.damage,bw),!0}function Tw({along:e,seconds:t},n,r){let i=xw(n,e,r);return t!==null&&i>-20&&i<350?Math.max(0,i):null}var Ew=150,eT=2,tT=3.7,nT=.2,rT=9,iT=[6,12],aT=75,oT=350,sT=90,cT=290,lT=15,uT=75,dT=20,fT=1.1,pT=8,mT=12,hT=.004,gT=45,_T=180,vT=2.6,yT=()=>({wait:rT,seconds:0,now:null,stages:[`far`,`far`],paceCar:null,pileUp:lw(),overtime:0});function bT({along:e,length:t},n,r){let i=((e-n)%r.length+r.length)%r.length;return i>r.length-t-sT?i-r.length:i}var xT=(e,t,n)=>{let r=bT(e,t,n);return r<0&&r>-e.length};function ST({now:e,stages:t,paceCar:n,pileUp:r,overtime:i},a,o,s){if(n)return n.green===null?{kind:`pace`,title:`Pace car`,advice:`Slow down, no passing`,meters:n.along-o,left:0,right:0}:{kind:`green`,title:`Green flag!`,advice:i?`Overtime! Go, go, go!`:`Go, go, go!`,meters:null,left:0,right:0};let c=Tw(r,o,s);return c===null?!e||t[a]!==`warned`?r.nerves[a]<.35?null:{kind:`nervous`,title:`The pack gets nervous`,advice:`Get out of the middle!`,meters:null,left:0,right:0}:{kind:e.kind,...CT(e),meters:bT(e,o,s),left:e.left,right:e.right}:{kind:`pile-up`,title:`Big pile-up!`,advice:`Find a way through`,meters:c,left:0,right:0}}function CT({kind:e,left:t,right:n}){return e===`water`?{title:`Burst water pipe`,advice:`Slippery corner, brake!`}:{title:e===`fuel`?`Fuel on the road`:`Crash ahead`,advice:t+n>2?`Keep left`:t+n<-2?`Keep right`:`Stay at the edge`}}function wT(e,t,n,{halfWidth:r}){return e===`water`?{kind:e,along:t,length:120,left:-r,right:r}:e===`accident`?{kind:e,along:t,length:14,left:n*5-5,right:n*5+5}:{kind:e,along:t,length:50,left:n>0?-1:n<0?-r:-6,right:n>0?r:n<0?1:6}}var TT=({along:e,left:t,right:n},r)=>[[4,-2.6,.9],[10,2.5,-2]].map(([i,a,o])=>{let s=Z(r,e+i,(t+n)/2+a);return{...s,heading:s.heading+o}});function ET(e,t,n){let{kind:r,along:i,length:a,left:o,right:s}=e,c=t+bT(e,t,n);if(r===`water`)return[];let l=[];for(let e=2;e<a;e+=12)for(let t=o+1.5;t<=s-1;t+=3.5)l.push({...Z(n,i+e,t),y:0,radius:1.7,along:c+e,offset:t,shortcut:null});return l}function eE({now:e,paceCar:t},n,r,i){if(t&&t.green===null)return{lane:r,pace:fT};if(!e)return{lane:r,pace:1};let{kind:a,length:o,left:s,right:c}=e,l=bT(e,n,i);if(l>_T||l<-o-6)return{lane:r,pace:1};if(a===`water`)return{lane:r,pace:l<120?.6:1};if(r<s-vT||r>c+vT)return{lane:r,pace:1};let u=i.halfWidth-1.8;return{lane:u-c>s+u?xu(c+vT,u,K((r+4)/6)):xu(-u,s-vT,K((r+4)/6)),pace:.85}}var tE=(e,t,n,r)=>e.kind===`water`&&xT(e,t,r)?n?dT:uT:0,nE=(e,t,n,r,i)=>e.kind===`water`&&bT(e,t,i)<_T?{...r,wetness:Math.max(r.wetness,n?dT:uT)}:r,rE=({car:e,racer:t,pit:n})=>e.wrecked===0&&e.spinning===0&&e.speed>pT&&!n?.lane&&t.finished===null;function iE({paceCar:e},t,{car:n,racer:r,pit:i},a,o){if(!e||e.green!==null||r.finished!==null)return t;let s=e=>((e-r.along)%o.length+o.length)%o.length,c=e=>u3(o,e.car.x,e.car.z,e.racer.index).offset,l=a[e.leader].car===n,u=e=>!!i&&!!e.pit&&Math.abs(e.racer.along-r.along)<mT,d=a.filter(e=>e.car!==n&&rE(e)&&!(l&&u(e)));return function(e,t,n,r,i){let a=K(Math.min(...i.map(e=>e.speed+(e.meters-(e.kind===`pace`?EC:e.kind===`player`&&sw(e.offset,n)?ow:ew))*.5)),0,r?nw:tw);return t>a+1?{...e,gas:0,brake:Math.max(e.brake,K((t-a)/12,.05,.7))}:t<Math.min(a,rw)-1?{...e,gas:Math.max(e.gas,.7),brake:0}:t>a-1?{...e,gas:Math.min(e.gas,.3)}:e}(t,n.speed,c({car:n,racer:r}),l,[{meters:s(e.along),speed:e.speed,offset:0,kind:`pace`},...d.map(e=>({meters:u(e)?e.racer.along-r.along:s(e.racer.along),speed:e.car.speed,offset:c(e),kind:i&&e.pit?`player`:`pack`}))])}var aE=({paceCar:e},t)=>e?[`inside`,`outside`]:t,oE=({paceCar:e},{plan:t})=>e?.green===null&&(t===`inside`||t===`outside`)?iw[t]:null,sE=({along:e,length:t},n)=>{let{pitLane:r}=n,i=f3(n,e);return!!r&&i+t>r.entry[0]-60&&i<r.to+20};function cE(e,t,n){if(!(n<Ew||e.overtime||t.some(({racer:e})=>e.finished!==null))){e.now=null,e.paceCar=cw(t.map(({racer:e})=>e.along));for(let{pit:e}of t)x8(e),e.lane||_8(e)}}function lE(e,t,n,r,a,s,c,l=Math.random){if(e.paceCar){let n=t.filter(({racer:e})=>e.finished===null),i=t[e.paceCar.leader],a=e=>e.racer.along-i.racer.along,l=t.findIndex(e=>e!==i&&rE(e)&&(rE(i)?a(e)>24:a(e)>-12));l>=0&&(e.paceCar.leader=l),e.paceCar.green===null&&(e.overtime=Math.max(e.overtime,Math.max(...t.map(({racer:e})=>e.laps.length))+1+eT-s));let u=e.paceCar.green===null,d=function(e,t,n){let r=t.map(({along:e})=>e),i=Math.max(...r),a=e.along-i,[s,c]=t,l=!t.some(({choosing:e})=>e)&&i-Math.min(...r)<(c&&sw(s.offset,c.offset)?6:xC);return e.seconds+=n,e.green===null?(e.seconds>bC||e.seconds>yC&&l&&a<48)&&(e.green=0):e.green+=n,e.speed=o(e.speed,e.green===null?a>TC?wC:_C+Math.max(0,22-a)*3:vC,40*n),e.along+=e.speed*n,e.offset=o(e.offset,e.green===null?0:SC,CC*n),(e.green??0)>5}(e.paceCar,n.map(({car:e,racer:t,pit:n})=>({along:t.along,offset:u3(r,e.x,e.z,t.index).offset,choosing:n.choosing>0})),c);if(u&&e.paceCar.green!==null)for(let{car:e,racer:t,pit:i}of n)i.plan&&=u3(r,e.x,e.z,t.index).offset>0?`outside`:`inside`;if(n.length===t.length&&!d)return;for(let{pit:e}of t)x8(e);e.paceCar=null;return}if(!e.now){if(Sw(e.pileUp,t.map(e=>e.racer.finished===null&&!e.pit.lane&&e.car.wrecked===0?e:null),n,r,c,l)&&cE(e,t,a),e.paceCar||e.pileUp.seconds!==null||(e.wait-=c,e.wait>0))return;e.now=a>550?function(e,t,n,r,i){let a=r>tT*n.lap||i()<nT;for(let r=0;r<40;r++){let r=[`fuel`,`water`,`accident`][Math.floor(i()*3)],o=wT(r,i()*n.length,Math.floor(i()*3)-1,n);if((r!==`accident`||a)&&!(r===`water`&&Math.abs(n.bend[Math.floor((o.along+60)/n.step)%n.count])<hT)&&!(e.some(({racer:e})=>bT(o,e.along,n)<oT)||sE(o,n))&&t.every(({racer:e})=>{let t=bT(o,e.along,n);return t>gT||t<-o.length-10}))return o}return null}(t,n,r,a,l):null,e.seconds=0,e.stages=t.map(()=>`far`),e.now||(e.wait=1);return}let{now:u}=e;e.seconds+=c,Cw(e.pileUp,c),t.forEach(({racer:t,pit:n},i)=>{let a=bT(u,t.along,r);e.stages[i]===`far`&&a<cT?(e.stages[i]=`warned`,t.finished===null&&!n.lane&&_8(n)):e.stages[i]===`warned`&&(a<-u.length-8||a>390)&&(e.stages[i]=`passed`,x8(n))});for(let{car:e,racer:i,pit:a}of[...t,...n]){let n=bT(u,i.along,r);if(e.wrecked>0||i.finished!==null||a?.lane||n>60||(t.some(t=>t.car===e&&t.pit.plan===`careful`)&&(e.safe=Math.max(e.safe,.1)),u.kind===`accident`&&hC(e,uE(u,r)),u.kind!==`fuel`||n>0||n<-u.length||Math.abs(e.speed)<lT))continue;let{offset:o}=u3(r,e.x,e.z,i.index);o>u.left&&o<u.right&&uC(e)}if(!(e.seconds<aT&&t.some(({racer:t},n)=>t.finished===null&&e.stages[n]!==`passed`))){for(let{pit:e}of t)x8(e);e.now=null,u.kind===`accident`&&cE(e,t,a),e.wait=i(iT[0],iT[1],l)}}var uE=(e,t)=>TT(e,t).flatMap(({x:e,z:t,heading:n})=>[-1.2,1.2].map(r=>({x:e+Math.sin(n)*r,y:0,z:t+Math.cos(n)*r,radius:1.5,along:0,offset:0,shortcut:null}))),dE=70,fE=7,pE=26,mE=12;function hE(){let e=X(`#ff6a10`,.6),t=X(`#fff8ec`,.6),n=(e,t,n,r,i)=>{let a=new q(new gu(r,n,t-e,16).translate(0,(e+t)/2,0),i);return a.castShadow=!0,a};return v2(p2([.8,.1,.8],[0,.05,0],e,.03),n(.1,.4,.32,.24,e),n(.4,.7,.24,.16,t),n(.7,1.1,.16,.06,e))}function gE(e){let t=new gu(1,1,.02,26),n=new gl(t,new up({color:`#2b1540`,roughness:.32,metalness:.1}),dE),r=new gl(t,new up({color:`#4aa8ee`,roughness:.05,metalness:.2,transparent:!0,opacity:.7,depthWrite:!1}),dE);n.frustumCulled=r.frustumCulled=!1,n.receiveShadow=!0;let i=Array.from({length:fE},hE),a=X(`#e02a1c`,.45),o=X(`#b9c3cc`,.35,.5),s=v2(...[[0,0],[1.3,.5],[.4,1.5]].map(([e,t])=>{let n=v2(_2(.5,1.3,[0,0,0],a),_2(.53,.12,[0,0,0],o));return n.position.set(e,.53,t),n.rotation.y=e*2,n})),c=new gl(new Tf(.22,10,8),c2(`#9fdcff`,.35),pE),l=new gl(new Tf(1,14,10),new up({color:`#4b4750`,roughness:1,transparent:!0,opacity:.55,depthWrite:!1}),mE);c.frustumCulled=l.frustumCulled=!1;let d=[`#f2efe6`,`#19b5b0`].map((e,t)=>({model:Cj(e,`stock-car`,t+8),car:xj(0,0,0,`stock-car`)})),f={model:Cj(`#fbf7ee`,`stock-car`,7),car:xj(0,0,0,`stock-car`)},p=[-.5,.5].map(e=>p2([.75,.2,.32],[e,2.02,-.55],c2(`#ff8a00`,1),.06));f.model.root.add(...p,p2([1.9,.08,.4],[0,1.9,-.55],X(Y.dark,.6),.03));let m=new wa,h=v2(m,f.model.root);m.add(n,r,...i,s,c,l,...d.map(({model:e})=>e.root)),m.visible=f.model.root.visible=!1;let g=new W,_=new ei,v=new H,y=new H,b=``;return{root:h,update:function({now:t,paceCar:a},o,x=0){if(h.visible=!0,m.visible=!!t,f.model.root.visible=!!a&&(a.green??0)<3.5,a&&function(t,n,r){let{model:i,car:a}=f,o=t.along+t.speed*r,s=Z(e,o,t.offset);Object.assign(a,s,{speed:t.speed,wheelTurn:o/.45,push:0}),i.root.position.set(s.x,0,s.z),i.root.rotation.y=s.heading,i.animate(a,{changing:!1,braking:!1,...n}),p.forEach((e,t)=>{e.material.emissiveIntensity=Math.sin(n.seconds*14+t*Math.PI)>0?4:.2})}(a,o,x),!t){b=``;return}let S=t.kind+t.along;S!==b&&(b=S,function(t){let{kind:a,along:o,length:f,left:p,right:m}=t;if(n.visible=s.visible=a===`fuel`,r.visible=c.visible=a===`water`,l.visible=a===`accident`,a!==`accident`){let t=a===`fuel`?n:r;for(let n=0;n<dE;n++){let r=1.3+u(n,3)*2.4,{x:i,z:a}=Z(e,o+2+u(n,1)*(f-4),xu(p+r*.7,m-r*.7,u(n,2)));t.setMatrixAt(n,g.compose(v.set(i,.05+n*6e-4,a),_,y.set(r,1,r*(.7+u(n,4)*.5))))}t.instanceMatrix.needsUpdate=!0}let h=p+m>2?-1:1,b=h>0?p:m,x=h>0?m:p;i.forEach((t,n)=>{let r=Z(e,o-34+n*4.5,a===`water`?(n%2?1:-1)*(e.halfWidth+.8):xu(b,x,n/6));t.position.set(r.x,0,r.z),t.rotation.y=r.heading});let S=Z(e,o+f/3,(p+m<0?-1:1)*(e.halfWidth+2));s.position.set(S.x,0,S.z),TT(t,e).forEach((e,t)=>{Object.assign(d[t].car,e,{damage:.95}),d[t].model.root.position.set(e.x,0,e.z),d[t].model.root.rotation.y=e.heading});for(let{model:e}of d)e.root.visible=a===`accident`}(t));let{seconds:C}=o;if(t.kind===`water`){let{x:n,z:r}=Z(e,t.along+t.length/2,e.halfWidth+2);for(let e=0;e<pE;e++){let t=(C*.8+e/pE)%1,i=t*(1+u(e,5)*2.5),a=u(e,6)*Math.PI*2;c.setMatrixAt(e,g.compose(v.set(n+Math.cos(a)*i,20*t*(1-t),r+Math.sin(a)*i),_,y.setScalar(1.3-t*.6)))}c.instanceMatrix.needsUpdate=!0}if(t.kind===`accident`){for(let e=0;e<mE;e++){let{car:t}=d[e%2],n=(C*.35+e/mE)%1;l.setMatrixAt(e,g.compose(v.set(t.x+Math.sin(t.heading)*1.6+n*2+Math.sin(e*3)*.3,1+n*7,t.z+Math.cos(t.heading)*1.6),_,y.setScalar((.35+n*1.5)*Math.min(1,(1-n)*3))))}l.instanceMatrix.needsUpdate=!0;for(let{model:e,car:t}of d)e.animate(t,{changing:!1,braking:!1,...o})}}}}var _E=e({ahead:()=>bT,choices:()=>aE,create:()=>yT,createModel:()=>gE,make:()=>wT,obey:()=>iE,obstacles:()=>ET,roadAhead:()=>nE,route:()=>eE,side:()=>oE,sign:()=>ST,update:()=>lE,wetness:()=>tE,wrecks:()=>TT}),vE=()=>({lane:null,wide:0,turning:0,good:0,boost:0}),yE=12,bE=1.7,xE=2,SE=30,CE=.55,wE=5,TE=.006,EE=110,eD=.06,tD=.6,nD=2,rD=1.5,iD=1.5,aD=(e,t)=>o8(e.wear)*n8(e.tire,t.wetness,t.temperature,t.snow),oD=(e,t)=>e.bend[(Math.round(t/e.step)%e.count+e.count)%e.count],sD=(e,t,n)=>Math.sqrt(SE*n*(1/Math.abs(e)+Math.sign(e)*t));function cD({lane:e},t,n,r,i){let a=0;for(let e=0;e<=EE;e+=5){let t=oD(i,n+e);Math.abs(t)>Math.abs(a)&&(a=t)}return Math.abs(a)<TE?null:sD(a,e??0,aD(t,r))}function lD(e,t,n,r,i){let a=cD(e,t,n,r,i),o=a===null?null:t.speed/a-1;return{perfect:a,off:o,good:o!==null&&Math.abs(o)<eD,wide:e.wide>1,cheer:e.boost>0}}var uD=(e,t)=>Math.abs(oD(e,t))>TE;function dD(e,t,{along:n,index:r},i,a,s,c,l){let u=a.halfWidth-bE;e.lane??=K(u3(a,t.x,t.z,r).offset,-u,u),(i.steer||Math.abs(e.lane)>u)&&(e.lane=K(e.lane+(i.steer||-Math.sign(e.lane))*yE*l,-u,c&&i.steer>0?a.halfWidth+xE:Math.max(u,e.lane-yE*l)));let d=oD(a,n),f=t.speed**2*Math.abs(d)/(1+d*e.lane)-SE*aD(t,s);e.wide=Math.abs(d)>TE&&f>0?Math.min(e.wide+f*CE*l,a.wall+u):o(e.wide,0,wE*l),e.boost=Math.max(0,e.boost-l),Math.abs(d)>TE?(e.turning+=l,Math.abs(t.speed/sD(d,e.lane,aD(t,s))-1)<eD&&(e.good+=l)):(e.turning>nD&&e.good/e.turning>tD&&(e.boost=rD),e.turning=e.good=0);let p=K(e.lane+Math.sign(d)*e.wide,-a.wall,a.wall),m=y3(t,Z(a,n+7+Math.max(0,t.speed)*.32,p));return{...i,steer:t.speed<-.5?-m:m}}var fD=({lane:e},t)=>e!==null&&e>t.halfWidth,pD=e=>Object.assign(e,vE()),mD=({boost:e})=>e>0?iD:1,hD=e({create:()=>vE,drive:()=>dD,isTurning:()=>uD,letGo:()=>pD,look:()=>lD,perfectSpeed:()=>cD,power:()=>mD,wantsPits:()=>fD}),gD=108,_D=95,vD=12,yD=e=>Array.from({length:13},(t,n)=>{let r=n/vD*Math.PI;return[e*(gD+_D*Math.sin(r)),e*_D*Math.cos(r)-_D]}),bD=[[0,0],...yD(1),...yD(-1)],xD=[-110,-91,-72,-53,-34,16,35,54,73,92].map(e=>[e,17.5]),SD={from:-100,to:105,entry:[-92,-34],lane:12.6,box:13.7,boxes:[36,16]},CD=()=>l3(bD,{scale:1,halfWidth:11,wall:15,smoothing:900,stands:xD,pitLane:SD}),wD=e({create:()=>CD,createLand:()=>y9}),TD=[10,9],ED=[.33,.66],eO=ED.length+1,tO=e=>ED.map(t=>Math.floor(e*t));function nO(e,t){return tO(t).flatMap(t=>{let n=e.map(e=>e.laps.length<t?1/0:e.laps.slice(0,t).reduce((e,t)=>e+t,0)),r=Math.min(...n);return Number.isFinite(r)?[{winner:n.indexOf(r),seconds:r}]:[]})}var rO=(e,t)=>e.map((n,r)=>nO(e,t).reduce((e,{winner:t})=>e+TD[t===r?0:1],0));function iO(e,t,n=0){let r=[...tO(t),t+n],i=r.findIndex(t=>e<t);return i<0?{stage:eO,left:0}:{stage:i+1,left:r[i]-e}}var aO=e({COUNT:()=>eO,POINTS:()=>TD,ends:()=>tO,now:()=>iO,over:()=>nO,points:()=>rO}),oO={title:`NASCAR`,map:`oval`,car:`stock-car`,autopilot:0,climate:`steady`,choices:[`push`,`careful`,`repair`],lapsTimes:2,traffic:!0};function sO({emergencies:e,players:t},n){let{paceCar:r,pileUp:i}=e,a=t[0].racer,o=t[1].racer;return a.finished!==null||o.finished!==null?`checkered`:r?.green===null||i.seconds!==null?`yellow`:r?`green`:Math.max(a.laps.length,o.laps.length)>=n-1?`white`:`green`}function cO(e,{block:t,person:n,build:r}){let{cream:i,navy:a,orange:o,yellow:s}=Y,c=n(o);c.body.position.set(0,2.6,0),c.body.rotation.y=Math.PI,c.arms[1].rotation.z=1.58,c.arms[0].rotation.z=-.42;let l=r(v2(c.body,t(a,[1.32,2.5,1.32],[0,1.25,0]),t(i,[2,.32,2],[0,2.44,0]),t(o,[2.05,.16,2.05],[0,2.28,0]),t(s,[1.36,.36,1.36],[0,1.76,0]))),u=function(){let e=new wf(3,2,12,8).translate(-1.5,1.48,0).toNonIndexed(),t=e.getAttribute(`position`),n=t.clone(),r=new ms(new Float32Array(t.count*3),3).setUsage(ar);e.setAttribute(`color`,r);let i=new hc({side:2,toneMapped:!1,vertexColors:!0}),a={green:65380,yellow:0xffdf00,white:0xffffff,checkered:0xffffff},o=new q(e,i);return t.setUsage(ar),e.boundingSphere=new xs(new H(-1.5,1.48,0),2.6),{mesh:o,wave:function(e,o){let s=e===`checkered`;i.color.setHex(a[e]);for(let e=0;e<t.count;e++){let i=-n.getX(e)/3,a=n.getY(e),c=o*11-i*9+a*.65,l=Math.sin(c),u=s&&(Math.floor(e/12)+Math.floor(e/144))%2==0?.008:.83+l*.17;r.setXYZ(e,u,u,u),t.setY(e,a+i*(.18*l-.22)),t.setZ(e,i*(.44*Math.cos(c)+.15*Math.sin(c*2)))}t.needsUpdate=r.needsUpdate=!0}}}(),d=v2(u.mesh,p2([.11,3.02,.11],[0,1,0],X(i)),h2([.14,.14,.14],[0,2.53,0],c2(s,.6)));d.position.set(-.74,3.35,0);let f=v2(l.root,d),p=Z(e,-3,-e.wall);return f.position.set(p.x,0,p.z),f.rotation.y=p.heading,f.scale.setScalar(1.5),{root:f,update:function(e,t,n){let r=Math.sin(n*5);c.arms[1].rotation.z=Math.PI/2+r*.38,c.head.rotation.z=r*.12,l.update(),d.position.y=3.35+r*.15,d.rotation.z=-.14+.21*r,d.rotation.x=.3*Math.cos(n*5),u.wave(sO(e,t),n)}}}function lO({lane:e},t){return e?e.step===`in`?a(42,10,t-e.along):e.step===`out`?1-a(9,29,e.along-t):1:0}function uO({block:e,disc:t,person:n},r,i){let{body:o,arms:s,feet:c,head:l}=n(r),{yellow:u,navy:d,rubber:f,cream:p,metal:m}=Y,[h,g,_,v]=pS[i],y=Math.sign(g),b=v2(e(u,[.23,.24,.42],[0,0,0]),e(d,[.13,.29,.15],[0,-.15,0]),e(m,[.13,.13,.27],[0,0,.31]));s[1].add(b),b.position.set(0,-.52,.14),b.rotation.x=Math.PI/2;function x(n){let r=v2(t(f,_,v,[0,0,0]),t(n?u:m,_*.78,v+.01,[0,0,0]),t(d,_*.57,v+.02,[0,0,0]),e(p,[v+.03,.12,_*.91],[0,0,0]));return{wheel:r,roll:function(e,t){let n=a(0,.32,e),i=a(.23,1,e);r.position.set(h+.54*n,_+.04+t*(1-n),g+y*i*4.3),r.rotation.x=y*i*4.3/_,r.scale.setScalar(e<=0?0:1-a(.78,1,e))}}}let S=x(!1),C=x(!0);return{root:v2(o,S.wheel,C.wheel),update:function(e,t,n,r,u){let d=e===`loosen`||e===`tighten`,f=e===`cheer`,p=e===`run`?Math.sin(u*22+i):0,m=f?Math.abs(Math.sin(u*10+i)):0,h=d?Math.sin(u*57)*.035:0,v=a(0,.7,t);o.position.set(xu(-2.44,2.15,v),.04+Math.sin(v*Math.PI)*1.85+Math.abs(p)*.14+m*.54,xu(y*3.92,g-.34,a(.68,1,t))),o.rotation.y=Math.PI*(.5-t),l.rotation.y=Math.sin(u*2+i)*.28,l.rotation.x=d?.26:0;for(let e=0;e<2;e++){let t=e?1:-1;c[e].position.y=.18+Math.max(0,t*p)*.26,s[e].rotation.z=t*(f?2.55+Math.sin(u*17)*.48:0),s[e].rotation.x=d?-Math.PI/2+(.75-r-_)+h:p*t*.93}b.scale.setScalar(+!!d),S.roll((n-.25)*4,r),C.roll((.75-n)*4,r)}}}var dO={mass:620,power:32e4,bestPush:19,bestBrakes:38,tireGrip:3.2,fastestTurn:1.4,soft:.2,wing:`none`},fO={size:1,down:0,back:-.08},pO={radius:1.22,reach:.7},mO=[[-.98,1,.45,.54],[.98,1,.45,.54],[-1,-.97,.54,.68],[1,-.97,.54,.68]],hO={back:7,up:3.65},gO=X(`#fff2cd`,.32),_O=X(`#e7a65a`),vO=X(`#292338`),yO=X(`#ffbb26`,.26,.32),bO=[-1,1];function xO(e,t,n){let r=X(e,.24);return{body:v2(p2([1.23,.24,2.45],[0,.32,0],_O,.11),p2([1.14,.36,1.65],[0,.51,0],r,.17),p2([.89,.21,.77],[0,.64,-.2],vO),p2([.92,.81,.2],[0,.94,-.55],vO,.1),...bO.flatMap(e=>[p2([.55,.51,.7],[e*.76,.5,.03],r,.18),_2(.17,.04,[e*1.03,.51,.03],gO),_2(.09,.05,[e*1.05,.51,.03],yO)])),nose:v2(p2([1.15,.52,1],[0,.6,.92],r,.24),p2([.23,.53,1.01],[0,.6,.92],gO,.11),p2([1.9,.26,.28],[0,.34,1.38],_O,.13),...bO.map(e=>h2([.16,.16,.09],[e*.34,.66,1.38],n))),engine:v2(p2([1.14,.48,.65],[0,.65,-.94],r,.16),...bO.flatMap(e=>[g2([e*.32,.74,-.89],[e*.38,.97,-1.26],.17,vO),_2(.245,.26,[e*.38,.97,-1.26],yO).rotateX(Math.PI/2),_2(.177,.03,[e*.38,.97,-1.4],vO).rotateX(Math.PI/2)])),rearWing:v2(...bO.map(e=>g2([e*.48,.8,-.73],[e*.48,1.28,-.78],.065,_O)),p2([1.86,.2,.38],[0,1.31,-.79],r,.1),p2([.29,.21,.39],[0,1.31,-.79],gO,.09)),bumper:v2(p2([2.07,.34,.27],[0,.42,-1.36],_O,.13),...bO.map(e=>p2([.41,.18,.1],[e*.69,.44,-1.49],t,.05)))}}var SO=e({COCKPIT:()=>fO,DRIVING:()=>dO,LIFT:()=>0,SIZE:()=>pO,VIEW:()=>hO,WHEELS:()=>mO,createParts:()=>xO});function CO(e,t){let n=e=>1+Math.cos(Math.min(Math.PI,Math.abs(t-e)/17));return 1.35*n(85)+1.7*n(212)}function wO(){return{...l3([[0,0],[120,0],[176,38],[182,111],[132,154],[62,135],[24,178],[19,241],[-43,278],[-126,258],[-173,194],[-146,121],[-172,56],[-121,0]],{scale:1.12,halfWidth:9,wall:13,smoothing:640,stands:[],centered:!1}),ground:CO,boxesEvery:210}}var TO=`#ff504b`,EO=`#ffca28`,ek=`#3979ed`,tk=`#fff3ce`,nk=`#efb875`,rk=`#32305b`,ik=`#ff8b99`,ak=[TO,EO,ek,`#19bc94`,`#9b63da`,ik],ok={block:new mu,roll:new gu(1,1,1,16),tip:new _u(1,1,16),ball:new Tf(1,20,14)},sk=`#fff6db`,ck=`#495379`,lk=`#252948`,uk=e=>({root:new wa().add(function(e){let t=[],n=[],r=[],i=new G;function a(e,r,a){t.push(e,CO(e,r)+a,r),n.push(i.r,i.g,i.b)}function o(){let e=t.length/3-4;r.push(e,e+1,e+2,e+1,e+3,e+2)}let s=[`#7bd8c3`,`#99e1c0`,`#86d9db`,`#a8e7d6`];for(let e=-270;e<270;e+=30)for(let t=-90;t<360;t+=3)i.set(s[(e/30+2*Math.floor(t/30)+20)%4]),a(e,t,-.06),a(e,t+3,-.06),a(e+30,t,-.06),a(e+30,t+3,-.06),o();let c=e.halfWidth;for(let t=0;t<e.count;t++){function n(n,r,s){i.set(s);for(let i of[t,(t+1)%e.count])for(let t of[n,r])a(e.x[i]-e.dz[i]*t,e.z[i]+e.dx[i]*t,.02);o()}let r=Math.floor(t/4)%2?`#ff5956`:`#ffca32`;for(let e of[-1,1])n(e*c-.65,e*c+.65,r),n(e*c-.85,e*c-.65,e<0?lk:sk),n(e*c+.65,e*c+.85,e<0?sk:lk);let s=c-.85;if(t<3)for(let e=0;e<16;e++)n((e-8)*s/8,(e-7)*s/8,(t+e)%2?lk:sk);else n(-s,-.16,ck),n(-.16,.16,t%10<4?sk:ck),n(.16,s,ck)}let l=new ic;l.setAttribute(`position`,new _s(t,3)),l.setAttribute(`color`,new _s(n,3)),l.setIndex(r),l.computeVertexNormals();let u=new q(l,new up({vertexColors:!0}));return u.receiveShadow=!0,u}(e),function(e){let t=new wa,n={block:[],roll:[],tip:[],ball:[]},r=new Ca;function i(e,t,i,a,o,s,c,l,u=0,d=0){r.position.set(i,a,o),r.scale.set(s,c,l),r.rotation.set(d,u,0,`YXZ`),r.updateMatrix(),n[e].push({matrix:r.matrix.clone(),color:t})}let a=Math.round(e.length/11);for(let t of[-e.wall,e.wall])for(let n=0;n<a;n++){let r=Z(e,e.length*n/a,t),o=Z(e,e.length*(n+1)/a,t),s=CO(r.x,r.z),c=CO(o.x,o.z)-s,l=o.x-r.x,u=o.z-r.z,d=Math.hypot(l,c,u),f=Math.atan2(l,u),p=Math.acos(c/d);function m(e,t,n,a,o){let m=(n+a)/2;i(e,t,r.x+l*m,s+c*m+.53,r.z+u*m,o,d*(a-n),o,f,p)}let h=ak[n%ak.length];m(`roll`,ik,0,.09,.55),m(`roll`,tk,.09,.14,.57),m(`roll`,h,.14,.78,.55),m(`tip`,nk,.78,1,.55),m(`tip`,h,.93,1,.19)}function o(t,n,r){if(d3(e,t,n)<e.wall+11)return;let a=CO(t,n),o=ak[r%ak.length];switch(r%5){case 0:case 1:for(let e=0;e<2+r%3;e++){let o=a+e*9-.6;if(i(`block`,ak[(r+e)%ak.length],t,o+4.5,n,11,9,11,e*.15),e===1+r%3)for(let e of[-2.7,2.7])for(let r of[-2.7,2.7])i(`roll`,tk,t+e,o+9.5,n+r,1.8,1,1.8)}break;case 2:for(let e=0;e<3;e++){let o=ak[(r+e)%ak.length],s=.35*Math.sin(r+e),c=a+1+e*3.4;i(`block`,tk,t,c,n,15,2.6,10,s);for(let e of[-1,1])i(`block`,o,t,c+e*1.5,n,16,.4,11,s);i(`block`,o,t-5*Math.sin(s),c,n-5*Math.cos(s),16,2.6,1,s)}break;case 3:i(`ball`,o,t,a+6,n,6,6,6),i(`roll`,tk,t,a+6,n,6.01,1.6,6.01,r,.5),i(`roll`,EO,t,a+6,n,6.04,.7,6.04,r,.5);break;case 4:i(`roll`,o,t,a+9,n,2.8,20,2.8),i(`tip`,o,t,a+21.5,n,2.55,5,2.55),i(`roll`,tk,t,a+10,n,2.82,12,2.82);for(let e of[5,15])i(`roll`,rk,t,a+e,n,2.85,.45,2.85);i(`ball`,o,t,a+10,n,2.89,3.5,2.89)}}for(let t=0;t<32;t++){let n=e.length*t/32,r=Z(e,n,-33);if(o(r.x,r.z,t),t%2==0&&t>3&&t<29){let r=Z(e,n,30);o(r.x,r.z,t)}}for(let e of[-270,270])i(`block`,`#b9defa`,e,35,135,2,80,450),i(`block`,tk,e,4,135,4,10,450);for(let e of[-90,360])i(`block`,`#cce7fe`,0,35,e,540,80,2),i(`block`,tk,0,4,e,540,10,4);for(let e=0;e<5;e++){let t=50-e*22;i(`block`,rk,t,3,25,22,2,8);for(let e of[-1,1])for(let n of[-6,6])i(`roll`,TO,t+n,2.5,25+e*4,2.5,1.5,2.5,0,Math.PI/2),i(`roll`,EO,t+n,2.5,25+e*4.8,1,.3,1,0,Math.PI/2);if(e){i(`block`,ak[e],t,6.5,25,19,5,8);for(let n of[-5,0,5])i(`ball`,ak[e+1],t+n,9,25,2.4,2.4,2.4)}else i(`roll`,TO,t+3,7,25,3.5,13,3.5,Math.PI/2,Math.PI/2),i(`roll`,rk,t+6,12,25,1.5,6,1.5),i(`roll`,EO,t+6,15,25,2.3,1,2.3),i(`block`,ek,t-6,9,25,8,10,8),i(`block`,tk,t-6,10,25,5,5,8.2),i(`block`,EO,t-6,14,25,10,1,10)}let s=new up({roughness:.52});function c(e){let r=n[e],i=new gl(ok[e],s,r.length);r.forEach(({matrix:e,color:t},n)=>{i.setMatrixAt(n,e),i.setColorAt(n,new G(t))}),i.receiveShadow=!0,t.add(i)}return c(`block`),c(`roll`),c(`tip`),c(`ball`),t}(e)),update(){}}),dk=e({create:()=>wO,createLand:()=>uk,height:()=>CO}),fk=()=>({holding:null,rocket:0,shield:0,parachute:0}),pk=()=>({taken:[],oils:[]}),mk=480,hk=170,gk=[-.72,-.24,.24,.72],_k=2.4,vk=3.5,yk=5.5,bk=2.3,xk={ahead:{oil:.5,shield:.38,rocket:.12},behind:{oil:.18,shield:.22,rocket:.6}},Sk=new WeakMap;function Ck(e){let t=Sk.get(e);if(t)return t;let n=e.finish??e.length,r=e.boxesEvery??mk,i=Math.floor((n-hk-120)/r)+1,a=Array.from({length:i},(t,n)=>gk.map(t=>{let i=hk+n*r,a=t*(e.halfWidth-1),{x:o,z:s}=Z(e,i,a);return{x:o,y:e.ground?.(o,s)??0,z:s,along:i,offset:a}})).flat();return Sk.set(e,a),a}function wk(e,t=Math.random(),n=xk,r=!0){let i=Object.entries(n[e>0?`ahead`:`behind`]).filter(([e])=>r||e!==`repair`),a=t*i.reduce((e,[,t])=>e+t,0);return(i.find(([,e])=>(a-=e)<0)??i.at(-1))[0]}function Tk(e,t,n,r,i,a=xk){Ck(r).forEach((n,r)=>{if((e.taken[r]??0)>0){e.taken[r]=Math.max(0,e.taken[r]-i);return}let o=t.find(({car:e,plays:t})=>t&&!e.wrecked&&Math.abs(e.x-n.x)<2.3&&Math.hypot(e.x-n.x,e.z-n.z)<2.3&&Math.abs(e.y-n.y)<3);o&&(e.taken[r]=5,o.pocket.holding??=wk(o.lead,Math.random(),a,o.car.damage>.05))});for(let{pocket:e,car:n}of t){if(e.rocket=Math.max(0,e.rocket-i),e.shield=Math.max(0,e.shield-i),e.parachute<=0)continue;e.parachute=Math.max(0,e.parachute-i);let t=1/(1+.016*Math.hypot(n.vx,n.vz)*i);n.vx*=t,n.vz*=t}for(let t of e.oils){t.left-=i;for(let e of n)!e.wrecked&&Math.hypot(e.x-t.x,e.z-t.z)<2.7&&Math.abs(e.y-t.y)<1&&e.speed>6&&uC(e)&&(t.left=Math.min(t.left,.4))}e.oils=e.oils.filter(({left:e})=>e>0)}function Ek(e,t,n,r,i){if(!(!e.holding||n.wrecked>0)){if(e.holding===`parachute`){if(!i||i.car.wrecked>0)return;i.pocket.shield<=0&&(i.pocket.parachute=vk)}else if(e.holding===`repair`)wb(n);else if(e.holding===`rocket`)e.rocket=_k;else if(e.holding===`shield`)e.shield=9,n.safe=Math.max(n.safe,9);else{let e=n.x-Math.sin(n.heading)*yk,i=n.z-Math.cos(n.heading)*yk;t.oils.push({x:e,z:i,y:r.ground?.(e,i)??0,left:25})}e.holding=null}}var eA=({rocket:e})=>e>0?bk:1,tA=({holding:e},t,n)=>e===`repair`?!0:e===`parachute`?t>-60:e===`rocket`?n<.004:e===`oil`?t<-6&&t>-45:e===`shield`&&Math.abs(t)<30;function nA(e,t,n,r){let i=K(n%t.length,0,t.length);return Ck(t).reduce((t,n,a)=>n.along<i+5||n.along>i+90||(e.taken[a]??0)>0||t!==null&&Math.abs(t-r)<Math.abs(n.offset-r)?t:n.offset,null)}var rA={ahead:{oil:38,shield:42,repair:14,rocket:5,parachute:1},behind:{oil:2,shield:5,repair:8,rocket:55,parachute:30}},iA=[`#19e5c1`,`#ffda18`,`#ff8823`,`#91e52b`,`#ba70ff`,`#ff69af`];function aA(e,t,n=Math.random){return Array.from({length:6},(r,i)=>{let{place:a,racer:o}=sx(e,t[i]),s=u3(e,a.x,a.z,o.index).offset;return{car:xj(a.x,a.z,a.heading,`kart`),racer:o,pocket:fk(),lane:s,home:Math.sign(s)*[4,1,2.5][Math.floor(i/2)],luck:n(),boxes:0,wait:0}})}var oA=({pocket:e})=>eA(e);function sA({car:e,racer:t,lane:n,home:r,pocket:i,luck:a},o,s,c){let l=(i.holding?null:nA(s,c,t.along,n))??r+Math.sin(t.along/26+a*10)*.9,u=[];function d(n,r,i,a){if(Math.hypot(n-e.x,r-e.z)>i)return;let o=u3(c,n,r,t.index+Math.round(i/(2*c.step))),s=f3(c,o.along-t.along);s>=-3&&s<i&&u.push({offset:o.offset,weight:a})}for(let e of s.oils)d(e.x,e.z,55,24);for(let t of o)t!==e&&!t.wrecked&&t.speed<=e.speed+3&&d(t.x,t.z,17,7);if(!u.length)return l;let f=l,p=1/0;for(let e of[l,n,-6,-4,-2,0,2,4,6]){let t=Math.abs(e-l)+Math.abs(e-n)*.55;for(let{offset:n,weight:r}of u)t+=r*Math.max(0,1-Math.abs(e-n)/4.5);t<p&&(p=t,f=e)}return f}function cA(e,t,n,r,i,a){let{car:s,racer:c,luck:l}=e,u=Math.max(0,s.speed);if(c.finished!==null)return{gas:0,brake:u>1?.022:0,steer:y3(s,Z(i,c.along+8+u*.4))};e.lane=o(e.lane,sA(e,t,r,i),9*a);let d=y3(s,Z(i,c.along+7+u*.32,e.lane)),f=K((c.along-Math.min(...n))/120),p=K((Math.max(...n)-c.along)/120),m=.81+l*.11+p*.11-f*.13,h=62*m;for(let e=0;e<110;e+=5){let t=Math.abs(i.bend[(c.index+Math.round(e/i.step))%i.count]);h=Math.min(h,Math.sqrt(22*m**2/Math.max(t,1e-4)+36*Math.max(0,e-6)))}return{steer:d,gas:u<h?Math.min(1,m):0,brake:K((u-h-1)/10)}}function lA(e,t,n,r){let{car:i,racer:a,pocket:o,luck:s}=e,c=Ck(r).findIndex(({x:e,y:n,z:r},a)=>!t.taken[a]&&Math.abs(n-i.y)<3&&Math.hypot(e-i.x,r-i.z)<2.3);c<0||(t.taken[c]=5,o.holding=wk(n.filter(e=>e.racer.along>a.along).length<n.length/2?1:-1,u(s,++e.boxes),rA,i.damage>.05),e.wait=1+3*u(s,-e.boxes))}function uA(e,t,n,r,i){let a=[...n,...e];for(let n of e){let{car:e,racer:o,pocket:s}=n;if(e.wrecked||o.finished!==null)continue;if(!s.holding){lA(n,t,a,r);continue}if(n.wait=Math.max(0,n.wait-i),n.wait||e.spinning)continue;let c,l=1/0,u=1/0;for(let t of a){if(t.car===e||t.car.wrecked||t.racer.finished!==null)continue;let n=f3(r,t.racer.along-o.along);n>0&&n<l&&(c=t,l=n),n<=0&&(u=Math.min(u,-n))}(s.holding===`parachute`?l<60&&!c?.pocket.shield&&!c?.pocket.parachute:s.holding===`rocket`?!s.rocket&&[0,20,40].every(e=>Math.abs(r.bend[(o.index+Math.round(e/r.step))%r.count])<.004):s.holding===`shield`?!s.shield&&tA(s,Math.min(l,u),0):tA(s,-u,0))&&Ek(s,t,e,r,c)}}function dA(e,t,n,r,i,a,o){e.forEach((e,s)=>{let{car:c,racer:l}=e;if(cx(l,r,c,i,a,o),c.wrecked||l.finished!==null||(l.stuck=c.vx*r.dx[l.index]+c.vz*r.dz[l.index]<2?l.stuck+o:0,!t[s]&&l.stuck<2.5))return;let u=l.along,d=Z(r,u);for(let e=0;e<20&&n.some(e=>e!==c&&Math.hypot(e.x-d.x,e.z-d.z)<10);e++)d=Z(r,u-=8);Tb(c),Object.assign(c,d,{y:r.ground?.(d.x,d.z)??0,vy:0,air:0,pitch:0,roll:0,speed:15,vx:Math.sin(d.heading)*15,vz:Math.cos(d.heading)*15,turn:0}),Object.assign(l,{along:u,index:u3(r,d.x,d.z,-1).index,stuck:0,wrongWay:0}),e.lane=0})}var fA=`#fff2cd`,pA=`#292338`,mA=`#e7a65a`,hA=`#ffbd27`,gA=`#ff907b`,_A=[-1,1],vA=Math.PI/2;function yA(){let e=new wa,t=new Ca,n=new Ca,r=new W,i=new G,a=new up({roughness:.39}),o=new up({roughness:.23,metalness:.38}),s=new hc,c=[];function l(s,l,u=a){let d=new gl(s,u,6*l);return d.frustumCulled=!1,d.castShadow=d.receiveShadow=u===a||u===o,d.instanceMatrix.setUsage(ar),d.count=0,c.push(d),e.add(d),(e,a,o,s,c,l=c,u=c,f=0,p=0,m=0,h=1)=>{n.position.set(a,o,s),n.scale.set(c,l,u),n.rotation.set(f,p,m,`YXZ`),n.updateMatrix(),d.setMatrixAt(d.count,r.multiplyMatrices(t.matrix,n.matrix)),d.setColorAt(d.count++,i.set(e).multiplyScalar(h))}}let u=l(new d2(1,1,1,1,.18),18),d=l(new Tf(1,16,12),30),f=l(new gu(1,1,1,16),24),p=l(new Ef(1,.21,8,24),4,o),m=l(new Tf(1,12,8),9,s),h=l(new Tf(1,24,16),1,new dp({transparent:!0,opacity:.32,depthWrite:!1,shininess:90}));return{root:e,update:function(e,n,r){for(let e of c)e.count=0;e.forEach(({car:e,pocket:i,racer:a},o)=>{let s=r.seconds+o,c=iA[o],l=e.wrecked?K((_b-e.wrecked)/1.1):0;t.position.set(e.x+e.vx*n,e.y+4*Math.sin(l*Math.PI),e.z+e.vz*n),t.rotation.set(-e.pitch,e.heading+e.turn*n,l*2*Math.PI-e.roll,`YXZ`),t.updateMatrix(),u(mA,0,.32,0,1.23,.24,2.45*vj),u(c,0,.54,0,2.05,.51,.86),u(pA,0,.95,-.69,.92,.8,.22),u(c,0,.6,1.18,1.15,.52,1.3),u(fA,0,.6,1.18,.23,.54,1.32),u(c,0,.65,-1.22,1.14,.48,.84),u(c,0,1.31,-1.03,1.86,.2,.49);for(let t of _A)if(u(mA,0,.38,t*1.78,2,.3,.36),f(mA,t*.48,1,-1,.07,.6,.07),f(hA,t*.38,.97,-1.62,.25,.36,.25,vA),f(pA,t*.38,.97,-1.81,.18,.04,.18,vA),m(fA,t*.34,.66,1.8,.16,.16,.12,0,0,0,.8+r.night*3),m(`#ff3725`,t*.69,.44,-1.96,.2,.09,.06,0,0,0,e.push<-3?3:.6),i.rocket>0){let e=.85+.17*Math.sin(s*41+t);m(`#ff7a12`,t*.38,.97,-1.8-e,.18,.18,e),m(`#fff36a`,t*.38,.97,-2.22,.21,.21,.49)}for(let[t,n,r,i]of mO){let a=n>0?-e.steer*.42:0,o=Math.sign(t)*i/2;f(pA,t,r,n,r,i,r,0,a,vA),f(fA,t+o*Math.cos(a),r,n-o*Math.sin(a),r*.58,.04,r*.58,0,a,vA),u(c,t+o*1.06*Math.cos(a),r,n-o*1.06*Math.sin(a),.05,r*.9,.13,e.wheelTurn*.47/r,a)}(function(e,t,n){let r=1.68+n;d(t,0,1.06,-.15,.41,.5,.35);for(let e of _A)d(t,e*.39,1.1,.21,.16,.15,.24);if(e===0){u(`#c8e7e7`,0,r,-.12,1.09,.86,.87),u(pA,0,r,.31,.92,.45,.09),f(pA,0,r+.52,-.16,.04,.26,.04),d(gA,0,r+.7,-.16,.12);for(let e of _A)d(t,e*.55,r,-.12,.13,.24,.23),m(t,e*.21,r,.37,.09,.13,.05);return}if(e===1)d(t,0,r,-.1,.53,.51,.51),d(`#ff8222`,0,r-.11,.42,.34,.12,.25),d(t,0,r+.48,-.18,.1,.2,.11,-.6);else if(e===2){let e=`#b76b3d`;d(e,0,r,-.1,.57,.53,.49);for(let t of _A)d(e,t*.42,r+.37,-.18,.23),d(mA,t*.42,r+.37,-.03,.15);d(fA,0,r-.12,.35,.27,.19,.16),d(pA,0,r-.06,.5,.1,.07,.06)}else if(e===3){d(t,0,r,-.1,.49,.51,.5);for(let e=0;e<5;e++)d(`#ff8325`,0,r+.49*Math.cos(e*.5),-.1-.49*Math.sin(e*.5),.12,.17,.14);u(t,0,r-.14,.42,.86,.36,.53);for(let e of _A)d(pA,e*.23,r-.09,.68,.04),u(fA,e*.29,r-.34,.56,.1,.15,.1)}else if(e===4)u(mA,0,r-.31,-.12,1,.26,.82,0,.18),u(t,0,r+.08,-.04,.82,.55,.8),u(hA,0,r+.5,-.08,.48,.35,.48,0,-.3);else{d(t,0,r,-.1,.56);for(let e of _A)p(fA,0,r+e*.29,-.1,.42,.42,.29,vA);d(hA,0,r+.53,-.1,.15,.06,.15)}let i=e===5?.42:.36;for(let e of _A)d(pA,e*.2,r+.12,i,.071,.094,.08),d(fA,e*.2-.02,r+.15,i+.07,.022)})(o,c,Math.sin(s*9)*.045);let g=a.along*.14;f(hA,0,1.69,-1.04,.076,.64,.076),f(hA,0,2,-1.04,.12,.4,.12,vA);for(let e of _A)p(hA,e*.33*Math.cos(g),2+e*.33*Math.sin(g),-1.25,.3);if(i.shield>0&&h(`#70faff`,0,1.02,0,1.96,1.97,2.45),i.parachute>0){let e=2.38+Math.sin(s*6)*.1;for(let t=0;t<8;t++){let n=t*Math.PI/4;d(t%2?fA:c,.84*Math.sin(n),e+.84*Math.cos(n),-4.4,.59,.59,.7)}d(fA,0,e,-4.67,.77);for(let t of _A)for(let n of _A){let r=e+n*.84-.85;f(fA,t*.42,.85+r/2,-2.95,.024,Math.hypot(.84,r,2.9),.024,-Math.atan2(2.9,r),0,-Math.atan2(t*.84,Math.hypot(r,2.9)))}}});for(let e of c)e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}}}var bA=e({COLORS:()=>iA,COUNT:()=>6,create:()=>aA,createRivals:()=>yA,pedals:()=>cA,power:()=>oA,update:()=>dA,useItems:()=>uA}),xA={formula:aS,nascar:oO,dakar:lb,toys:{title:`Toys`,map:`playroom`,car:`kart`,autopilot:.7,climate:`steady`,choices:[],boxes:rA}},SA=Object.keys(xA),CA=[`formula`,`nascar`,`dakar`],wA={formula:gb,"stock-car":sC,truck:l6,kart:SO},TA={circuit:b9,oval:wD,desert:cb,playroom:dk},EA={nascar:function(e,t,n){let r=function(){let e=X(`#ffffff`),t=p2([1,1,1],[0,0,0],e,.26).geometry,n=_2(1,1,[0,0,0],e).geometry.rotateZ(Math.PI/2);return function(){let r=[],i=[];function a(e,t,n,i=r){let a=new Ca;return a.position.set(...n),a.scale.set(...t),a.name=e,i.push(a),a}let o=(e,t,n,r)=>a(e,[n,t,t],r,i);return{block:a,disc:o,build:function(a){function o(t,n){let r=new gl(t,e,n.length);return n.forEach((e,t)=>r.setColorAt(t,new G(e.name))),r.instanceMatrix.setUsage(ar),r.boundingSphere=new xs(new H,10),r}let s=o(t,r),c=o(n,i);function l(e,t){for(let n=0;n<t.length;n++)e.setMatrixAt(n,t[n].matrixWorld);e.instanceMatrix.needsUpdate=!0}return{root:v2(s,c),update:function(){a.updateMatrixWorld(),l(s,r),l(c,i)}}},person:function(e){let{navy:t,cream:n,white:r,black:i}=Y,s=v2(a(e,[.83,.74,.78],[0,0,0]),a(r,[.16,.75,.79],[0,0,0]),a(t,[.79,.4,.25],[0,-.02,.3]));s.position.y=1.15;let c=v2(s,a(e,[.59,.64,.49],[0,.59,0]),a(n,[.61,.11,.51],[0,.51,0])),l=[],u=[];for(let e of[-1,1]){s.add(o(n,.14,.09,[e*.41,0,0]),a(r,[.14,.22,.06],[e*.16,0,.42]),a(i,[.07,.14,.04],[e*.14,-.02,.45]));let c=v2(a(t,[.21,.42,.22],[0,-.16,0]),a(n,[.28,.26,.29],[0,-.4,0]));c.position.set(e*.34,.75,0),l.push(c),u.push(a(t,[.29,.34,.45],[e*.17,.18,.06]))}return c.add(...l,...u),{body:c,head:s,arms:l,feet:u}}}}}(),i=cO(e,r()),o=oC(),s=n.map(({model:n},i)=>function(e,t,n,r,i){let o=e.pitLane,s=o.boxes[t],c=Z(e,s,o.box),l=uO(i,n,1),u=uO(i,n,3),{block:d,build:f}=i,p=d(Y.metal,[.38,1,.38],[0,0,-1.78]),m=v2(p,d(Y.yellow,[.76,.16,1.35],[0,.12,-2.04]),d(Y.navy,[.16,.16,1.2],[0,.21,-2.97])),h=f(v2(l.root,u.root,m));h.root.position.set(c.x,0,c.z),h.root.rotation.y=c.heading;let g=[iC(r,1),iC(r,3)];return{root:h.root,update:function({pit:e},t,n){if(!n)return g[0].visible=g[1].visible=!0,!1;let i=function(e,t){let{lane:n,changing:r}=e;if(!n)return`wait`;if(n.step===`standing`&&r>0){let e=1-r/3;return e<.25?`loosen`:e<.5?`remove`:e<.75?`fit`:`tighten`}return n.step!==`in`&&n.along-t<9?`cheer`:lO(e,t)>0?`run`:`wait`}(e,s),o=lO(e,s),c=e.lane?.step===`standing`?1-e.changing/3:0,d=.43*a(0,.16,c)*a(1,.84,c);return r.root.position.y+=d,m.scale.setScalar(Math.min(1,d*16)),p.scale.y=.17+d,p.position.y=.13+p.scale.y/2,g[0].visible=g[1].visible=c<=.25||c>=.75,l.update(i,o,c,d,t),u.update(i,o,c,d,t),h.update(),c>=.75}}}(e,i,t[i],n,r())),c=n.map(({model:e})=>aC(e,o)),l=v2(i.root,...s.map(e=>e.root));return{root:l,update:function(e,t,n){l.visible=n;let r=e.phase===`countdown`?-e.countdown:e.seconds;n&&i.update(e,t,r);for(let t=0;t<s.length;t++){let i=e.players[t],a=s[t].update(i,r,n);c[t](i.car,n&&!a,!i.pit.lane&&i.racer.finished===null&&i.car.wrecked===0)}}}}},ej={nascar:_E},tj={nascar:rC},nj={nascar:aO},rj=()=>yT(),ij=()=>vE(),aj={nascar:hD},oj={formula:i7},sj=()=>i5(),cj={formula:iS},lj={formula:i9},uj={toys:bA},dj={formula:rS},fj=(e,t)=>xA[e].parts??t*(xA[e].lapsTimes??1),pj=e=>fj(e.series,e.totalLaps)+e.emergencies.overtime,mj=e=>xA[e].parts?`Part`:`Lap`,hj=.2,gj=e=>({least:Math.max(0,xA[e].autopilot-hj),most:Math.min(1,xA[e].autopilot+hj)}),_j=(e,t)=>{let{least:n,most:r}=gj(e);return K(t,n,r)},vj=1.3,yj=1.2,bj={gas:0,brake:0,steer:0},xj=(e,t,n,r=`formula`)=>({kind:r,x:e,z:t,heading:n,vx:0,vz:0,steer:0,speed:0,push:0,turn:0,slide:0,bump:0,wheelTurn:0,onGrass:!1,tire:`dry`,wear:0,wing:wA[r].DRIVING.wing,fogLights:!1,spinning:0,spin:0,safe:0,cheer:0,damage:0,burning:0,wrecked:0,y:0,vy:0,air:0,pitch:0,roll:0,slipstream:0});function Sj(e,t,n,r){let{mass:i,power:l,bestPush:u,bestBrakes:d,tireGrip:f,fastestTurn:p,soft:m}=wA[e.kind].DRIVING,h=e.spinning>0;h&&(t=bj);let g=Math.sin(e.heading),_=Math.cos(e.heading),v=e.vx*g+e.vz*_,y=e.vz*g-e.vx*_,b=Math.abs(v);e.onGrass=n.onGrass;let x=t.steer*e.steer<=0||Math.abs(t.steer)<Math.abs(e.steer);e.steer=o(e.steer,t.steer,r*(x?16:8));let S=t3(n.airTemperature),C=-(n.wind.x*g+n.wind.z*_),w=function(e,t,n){let{drag:r,downforce:i}=b3[e];return{drag:n3(n,r,t),downforce:Math.abs(n3(n,i,t))}}(e.wing,v+C,S),T=o8(e.wear),E=T*n8(e.tire,n.wetness,n.asphaltTemperature,n.snow)*(n.onGrass?.76:1),D=e.air>.12?0:1,O=D*f*E*(9.81+w.downforce/i),k=n.onGrass?0:1-T*(1-r8(e.tire,n.wetness,n.asphaltTemperature,n.snow)),A=0;t.gas>0&&(A+=t.gas*(n.onGrass?.8:1)*n.power*i8(k)*Math.min(u,l/i/Math.max(b,1))),t.brake>0&&(A-=v>.5?Math.sqrt(t.brake)*d:v>-11?t.brake*13:0),t.gas>0&&(A+=t.gas*2.5*e.slipstream),A=K(A,-O*2.2,O),e.push=A;let j=D*(n.onGrass?xu(.5,3+.03*b*b,m):.5)*K(v,-1,1),M=b<1?0:w.drag/i*(1-.42*e.slipstream);v+=(A-j-M)*r,t.gas===0&&t.brake===0&&Math.abs(v)<.15&&(v=0);let N=(1+.37*a(14,43,b)*(1-.9*t.gas*a(34,58,b)))*(O-(A<0?.28:.16)*Math.min(Math.abs(A),O))*(h?.3:1),P=a(.04,.25,k),ee=xu(E,E/(1-k),P),te=N*ee/E,ne=v/2.1*Math.tan(.5),re=Math.min(p*Math.sqrt(ee),te*.97/Math.max(Math.abs(v),1)),ie=b>3?Math.atan2(y,b):0,ae=function(e,t,n,r){let i=r*a(6,18,n)*(1-a(.8,1.4,Math.abs(t.angle))),o=Math.sign(t.side)*Math.max(0,Math.abs(t.side)-2.5),s=t.turn+3*(K(o*.05,-.3,.3)-t.angle);return e*(1-.6*i)+s*i}(-e.steer*K(ne,-re,re),n.road,v,n.autopilot);ae=K(ae,-re,re);let oe=Math.sign(ie)*Math.max(0,Math.abs(ie)-.24*P);ae-=K(oe*xu(1.6,2.6,P),-.65-.6*P,.65+.6*P),e.turn=h?e.spin*4*Math.PI/yj*e.spinning/yj:s(e.turn,ae,x?32:26,r),e.heading=c(e.heading+e.turn*r);let F=e.turn*r,se=v*Math.cos(F)+y*-Math.sin(F),ce=y*Math.cos(F)+v*Math.sin(F);v=se,y=o(ce,0,N*r);let le=Math.abs(y);v-=K(le*.5,0,6)*r*Math.sign(v),e.slide=s(e.slide,K((le-.6)/4),10,r),y+=(n.wind.z*g-n.wind.x*_)*.05*K(b/20)*r;let ue=Math.sin(e.heading),de=Math.cos(e.heading);e.vx=ue*v-de*y,e.vz=de*v+ue*y,e.x+=e.vx*r,e.z+=e.vz*r,e.speed=v,e.wheelTurn=(e.wheelTurn+v/.47*r)%(Math.PI*2),e.bump=s(e.bump,0,5,r),e.spinning=Math.max(0,e.spinning-r),e.safe=Math.max(0,e.safe-r),e.cheer=Math.max(0,e.cheer-r)}function Cj(e,t=`formula`,n=1){let r=new wa,i=new Map,a=new wa().add(r);function o(e,t){let n=i.get(e);n&&r.remove(n),i.set(e,t),r.add(t)}let c=c2(`#ff2a1a`,.6),l=c2(`#fff0c0`,.4),u=new q(S2([-.36,.36].map(e=>new Tf(.15,16,12).scale(1,1,.6).translate(e,.5,1.82))),c2(`#ffd21f`,5));r.add(u);let{COCKPIT:d,WHEELS:f,LIFT:p,createParts:m}=wA[t];a.rotation.order=`YXZ`;for(let[t,r]of Object.entries(m(e,c,l,n)))o(t,r);let{steering:h,column:g}=function(){let e=t6(E3(new Ef(.19,.034,8,24),[0,0,0],S3),Q([.377,.054,.045],[0,0,0],w3,.021),Q([.054,.19,.045],[0,-.095,0],w3,.021),E3(new gu(.065,.065,.086,12),[0,0,0],x3).rotateX(Math.PI/2));return e.position.set(0,1.14,.32),e.rotation.x=.7,{steering:e,column:t6(E3(new gu(.046,.046,.398,12),[0,1.012,.472],w3).rotateX(-.871))}}(),{arms:_,pose:v}=function(e){let t=new gl(new gu(1,1,1,10),X(Y.metal,.34,.54),12);t.castShadow=t.receiveShadow=!0;let n=new H,r=new Ca,i=new H(0,1,0);return{arms:t,pose:function(a){a.updateMatrix(),e.forEach(([e,o,s],c)=>{for(let l=0;l<3;l++){let u=l===2?.09:-.07;n.set(Math.sign(e)*(o>0?.24:.57),s+u,o/vj+(l===2?0:l?.23:-.23)).applyMatrix4(a.matrix),r.position.set(e*.85,s+u*.5,o),n.sub(r.position),r.position.addScaledVector(n,.5),r.scale.set(.034,n.length(),.034),r.quaternion.setFromUnitVectors(i,n.normalize()),r.updateMatrix(),t.setMatrixAt(c*3+l,r.matrix)}}),t.instanceMatrix.needsUpdate=!0}}}(f);a.add(_),r.scale.z=vj,v(r);let y=new wa;y.position.set(0,.74,-.38);let b=new wa().add(h,g,y);b.scale.set(d.size,d.size,d.size/vj),b.position.set(0,-d.down,-d.back),r.add(b);let x=f.map(([e,t,n])=>{let r=new wa;return r.position.set(e,n,t),a.add(r),r}),S=new Map,C=null,w=1,T=X(`#1d1a1c`,.95,0),E=new Map,D=0,O=0,k=0;return{root:a,seat:y,fit:o,animate:function(e,{changing:t,braking:n,night:o,seconds:d,dt:m}){(function(e){e!==C&&(C&&(w=0),C=e,S.has(e)||S.set(e,f.map(([,,t,n])=>function(e,t,n){let r=`${e}/${t}/${n}`;return u8.has(r)||u8.set(r,function(e,t,n){let r=new wa,{rows:i,depth:a,gap:o}=c8[e],s=(e,r=32)=>new Cf(e.map(([e,r])=>new V(e*t,r*n)),r).rotateZ(-Math.PI/2),c=(e,t)=>s(e,t).translate(-.04*n,0,0),l=e=>[e,e.clone().rotateY(Math.PI)],u=(e,...t)=>r.add(new q(S2(t),e)),d=1-a,f=Math.min(d-.006,.958),p=[[.56,-.46],[.61,-.487],[.68,-.5],[.78,-.5],[.84,-.487]],m=[[.84,-.487],[f-.022,-.45],[f,-.402]],h=[[f,-.402],[d,-.33],[d,-o]];u(X(l8(e),.87),...l(s(p.slice(0,3))),...l(s(p.slice(3))),...l(s(h))),u(X(s8[e],.48),s([[d,-o],[d,o]]),...l(s([[.68,-.5],[.78,-.5]])),...l(s(m)),...l(c([[.215,.465],[.2,.509],[.16,.535],[.09,.535]],16))),u(X(Y.cream,.34,.14),...l(c([[.58,.44],[.6,.48],[.58,.516],[.54,.53],[.485,.524],[.45,.484],[.41,.473],[.16,.473]],24)));let g=Array.from({length:5},(e,n)=>c([[.087,.471],[.078,.481],[0,.481]],10).translate(0,t*.331,0).rotateX(n*Math.PI*.4));u(X(Y.dark,.55),...l(S2(g))),u(X(Y.metal,.27,.65),...l(c([[.12,.52],[.12,.55],[.1,.566],[0,.566]],6))),i&&r.add(function(e,t,n){let{rows:r,depth:i,fill:a,gap:o}=c8[e],s=Math.PI*a/r,c=[],l=[],u=[o,o,o+.025,.32,.38,.402,.402],d=[-s,-s,-s+.026,0,s-.026,s,s];for(let r of[-1,1]){let a=c.length/3;d.forEach((s,d)=>u.forEach((u,f)=>{let p=Math.min(d,f,6-d,6-f),m=t*(1-(p===0?i+.012:p===1?.023:0)-Math.max(0,u-.32)*.29),h=s+(u-o-.025)*(e===`wet`?.46:.23);if(c.push(r*u*n,m*Math.cos(h),m*Math.sin(h)),d&&f&&(d!==1&&d!==6||f!==1&&f!==6)){let e=a+d*7+f,t=[e-8,e-1,e,e-8,e,e-7];l.push(...r>0?t:t.reverse())}}))}let f=new ic;f.setAttribute(`position`,new _s(c,3)),f.setIndex(l),f.computeVertexNormals();let p=new gl(f,X(e===`snow`?`#dfe7ec`:`#28272e`,.83),r);for(let e=0;e<r;e++)p.setMatrixAt(e,new W().makeRotationX(e*2*Math.PI/r));let m=new H(n*.402,t,t);return p.boundingBox=new So(m.clone().negate(),m),p}(e,t,n)),e===`snow`&&r.add(function(e,t){let n=[-.3,-.1,.1,.3],r=new gl(new _u(.02,.07,6).translate(0,.03,0),X(`#8d97a3`,.3,.7),16*n.length),i=new W;for(let a=0;a<16;a++)n.forEach((o,s)=>r.setMatrixAt(a*n.length+s,i.makeRotationX((a+s%2/2)*2*Math.PI/16).multiply(new W().makeTranslation(o*t,e*.985,0))));return r}(t,n));for(let e of r.children)e.castShadow=e.receiveShadow=!0;return r}(e,t,n)),u8.get(r).clone()}(e,t,n))),S.get(e).forEach((e,t)=>x[t].clear().add(e)))})(e.tire),function(e){let t=i.get(`bumper`),n=i.get(`rearWing`),r=i.get(`nose`);t.visible=e<.4,n.visible=e<.7,t.rotation.z=e*.3,n.rotation.z=e*-.22,r.rotation.y=e*.1}(e.damage),function(e){if(e!==E.size>0){if(e)a.traverse(e=>{e instanceof q&&(E.set(e,e.material),e.material=T)});else{for(let[e,t]of E)e.material=t;E.clear()}}}(e.wrecked>0),u.visible=e.fogLights,D=s(D,K(e.turn*e.speed*.0034,-.075,.075),8,m),O=s(O,K(-e.push*.002,-.033,.05),8,m),k=s(k,Math.min(e.bump,12)*.009,20,m);let g=(e.onGrass?.035:.008)*K(Math.abs(e.speed)/20);w=Math.min(1,w+m*2.6);let _=Math.sin(Math.PI*K((yj-e.spinning)/.6))*+(e.spinning>0),y=e.wrecked>0?K((_b-e.wrecked)/1.1):0;a.position.y=e.y+_*.9+Math.sin(Math.PI*y)*4,a.rotation.z=y*Math.PI*2-e.roll,a.rotation.x=-e.pitch,r.rotation.set(O,0,D+_*e.spin*.22);let b=Math.sin(w*Math.PI);r.position.y=p+Math.sin(d*47)*g+k+(t?.32+Math.sin(d*40)*.03:0)+b*.16,r.scale.set(1+k*.25,1-k,(1+k*.25)*vj),v(r),x.forEach((n,r)=>{let i=t?Math.abs(Math.sin(d*9+r))*.5:0;n.position.x=f[r][0]+Math.sign(f[r][0])*i;let a=1+b*.12;n.position.y=f[r][2]*a+(t?.25:0),n.rotation.set(0,r<2?-e.steer*.42:0,0),n.children[0]&&(n.children[0].rotation.x=e.wheelTurn*.47/f[r][2]),n.scale.set(1+b*.08,a,1+b*.025)}),h.rotation.z=-e.steer*1.2,c.emissiveIntensity=n?5:.5+o,l.emissiveIntensity=.4+o*5}}}var wj=new G(`#dcecf8`),Tj=new G(`#f3efe6`),Ej=new G(`#b99a63`),eM=new G(`#ffffff`),tM=[new G(`#ffd21f`),new G(`#ff7a1a`),new G(`#fff6d8`)],nM=new G(`#3b373b`),rM=new G(`#9a969a`),iM=new G(`#ecc078`),aM=(e,t)=>e.layers.enable(2-t),oM=7,sM=3.4,cM=[`#ffd21f`,`#ff5a3c`,`#5ab4ff`,`#7dff8a`,`#ff8ad8`,`#fff3d6`],lM=(e,t)=>t/sM+e/oM+u(e,3)*.1,uM=(e,t)=>Array.from({length:oM},(n,r)=>Math.floor(lM(r,t))-Math.floor(lM(r,e))).reduce((e,t)=>e+Math.max(0,t),0),dM=()=>({round:0,points:[0,0],added:[0,0],winner:null}),fM=CA.length,pM=({round:e})=>CA[e],mM=({round:e})=>e===fM-1,hM=e=>mM(e)&&e.winner!==null;function gM(e){let[t]=dx(e),n=e.map(e=>ux(e)??1/0),r=n.indexOf(Math.min(...n));return e.map((e,i)=>({place:i===t?55:35,fastestLap:i===r&&Number.isFinite(n[r])?1:0}))}function _M(e,t,n=t.map(()=>0)){let[r]=dx(t),i=mM(e)?2:1;e.added=gM(t).map(({place:e,fastestLap:t},r)=>(e+t+n[r])*i),e.points=e.points.map((t,n)=>t+e.added[n]),e.winner=r}var vM=({points:e,winner:t})=>e[0]===e[1]?t??0:e[0]>e[1]?0:1;function yM(e){let{championship:t}=e,n=!!t&&hM(t);return{player:n?vM(t):dx(e.players.map(({racer:e})=>e))[0],final:n}}var bM=[{from:.13,pace:45,cars:[[0,-3.2],[4,.9],[13,-3.6],[17,.5]]},{from:.6,pace:48,cars:[[0,1.8],[5,-2.2],[14,1.4]]}],xM=bM.reduce((e,t)=>e+t.cars.length,0);function SM({car:e,racer:t,lane:n,pace:r},i,a,o,s={lane:n,pace:1}){let c=Math.max(...Eb.map(e=>n8(e,o.wetness,o.temperature,o.snow))),l=r*s.pace*(.55+.45*c),u=Math.sin(e.heading),d=Math.cos(e.heading);for(let t of i){if(t===e||t.wrecked>0)continue;let n=t.x-e.x,r=t.z-e.z,i=n*u+r*d;i<1||i>(t.spinning>0?12:34)||Math.abs(r*u-n*d)>2.7||(l=Math.min(l,Math.max(0,t.speed+(i-11)*.6)))}let f=y3(e,Z(a,t.along+9+Math.max(0,e.speed)*.4,s.lane));return{gas:+(e.speed<l),brake:e.speed>l+3?.25:0,steer:f}}function CM({car:e,racer:t,lane:n,pace:r},i,a){let o=t.along,s=Z(a,o,n);for(let t=0;t<20&&i.some(t=>t!==e&&Math.hypot(t.x-s.x,t.z-s.z)<16);t++)s=Z(a,o-=8,n);let c=r*.6;Tb(e),Object.assign(e,s,{speed:c,vx:Math.sin(s.heading)*c,vz:Math.cos(s.heading)*c,turn:0}),Object.assign(t,{along:o,index:u3(a,s.x,s.z,-1).index,stuck:0,wrongWay:0})}var wM=[`#f7b71d`,`#36a852`,`#f07d1a`,`#8b4fc9`,`#f2efe6`,`#19b5b0`,`#ef6aa8`];function TM(e,t=()=>0){let n=new bm(62,1,.1,2400),r=null,i=0,a=0,o=0;return{camera:n,follow:function(l,u,d,f=!1){let p=r??l.heading,m=l.spinning>0?Math.hypot(l.vx,l.vz)>3?p+c(Math.atan2(l.vx,l.vz)-p)*.3:p:Math.abs(l.speed)>4&&l.speed>0?l.heading+c(Math.atan2(l.vx,l.vz)-l.heading)*.5:l.heading;r=r===null?m:r+c(m-r)*(1-Math.exp(-7*d)),i=s(i,Math.min(l.bump,10)*.02,18,d),o=s(o,+!!f,5,d);let h=r-o*.85,g=Math.sin(h),_=Math.cos(h),v=K(Math.abs(l.speed)/70),y=e.back+v*.9+o*1.7;a=Math.abs(l.y-a)>30?l.y:s(a,l.y,9,d);let b=l.x-g*y,x=l.z-_*y;n.position.set(b+Math.sin(u*61)*i,Math.max(a+e.up,t(b,x)+e.up*.6)+v*.15+Math.sin(u*53)*i,x),n.lookAt(l.x+g*5*(1-o),a+e.up*(.42-o*.12),l.z+_*5*(1-o)),n.fov=60+v*14}}}var EM=(e,t,n)=>s(e,t,.02,n),eN=(e,t,n)=>((e,t,n,r)=>e+20*t*(1-n*.8)*(1-r/130))(t.temperature,my(n.hour),vy(n),e),tN=(e,t)=>({wetness:0,snow:0,temperature:eN(0,e,t)}),nN=e=>e.snow>30?`Snow`:(e=>e<12?`Dry`:e<45?`Damp`:e<80?`Wet`:`Puddles`)(e.wetness),rN=`<path d="M27 62a16 16 0 0 1 2-32 21 21 0 0 1 40-2 17 17 0 0 1 4 34z" fill="#bccbe4" stroke="#1f2740" stroke-width="5" stroke-linejoin="round"/>`,iN={sun:`<g stroke="#ff9d1f" stroke-width="7" stroke-linecap="round">`+Array.from({length:10},(e,t)=>{let n=t*Math.PI/5;return`<path d="M`+(50+Math.cos(n)*36)+` `+(50+Math.sin(n)*36)+`L`+(50+Math.cos(n)*44)+` `+(50+Math.sin(n)*44)+`"/>`}).join(``)+`</g><circle cx="50" cy="50" r="24" fill="#ffcf33" stroke="#1f2740" stroke-width="5"/>`,sunset:`<path d="M22 62a28 28 0 0 1 56 0z" fill="#ff9c46" stroke="#1f2740" stroke-width="5"/><path d="M10 74h80M26 86h48" stroke="#e0632c" stroke-width="6" stroke-linecap="round"/>`,moon:`<path d="M62 14a38 38 0 1 0 26 54A32 32 0 0 1 62 14z" fill="#ffe08a" stroke="#1f2740" stroke-width="5" stroke-linejoin="round"/>`,rain:rN+`<path d="M32 74l-6 14M52 74l-6 14M72 74l-6 14" stroke="#3b94f0" stroke-width="7" stroke-linecap="round"/>`,snow:rN+`<g fill="#fff" stroke="#1f2740" stroke-width="3"><circle cx="30" cy="78" r="6"/><circle cx="52" cy="86" r="6"/><circle cx="72" cy="76" r="6"/></g>`,fog:rN+`<path d="M20 76h60M30 88h42" stroke="#9a9c98" stroke-width="6" stroke-linecap="round"/>`,sand:`<path d="M10 34h58a11 11 0 1 0-11-11M8 52h78M20 70h60M34 86h34" fill="none" stroke="#c98a3c" stroke-width="8" stroke-linecap="round"/>`,wind:`<path d="M12 36h46a13 13 0 1 0-13-13M12 54h64a13 13 0 1 1-13 13M12 72h32a11 11 0 1 1-11 11" fill="none" stroke="#1f2740" stroke-width="7" stroke-linecap="round"/>`},aN=e=>e===`Snow`?`snow`:e===`Sandstorm`||e===`Dusty`?`sand`:/rain/i.test(e)?`rain`:/fog/i.test(e)?`fog`:e===`Windy`?`wind`:e===`Sunset`?`sunset`:e===`Clear night`?`moon`:`sun`,oN=[{gas:`W`,stick:`A D`,brake:`S`,boost:`Space`},{gas:`↑`,stick:`← →`,brake:`↓`,boost:`Enter`}],sN={gas:`RT`,stick:`Stick`,brake:`LT`,boost:`RB`},cN={gas:null,stick:`◀ ▶`,brake:`Brake`,boost:`Boost`},lN=(e,t)=>({keyboard:oN[t],controller:sN,touch:cN})[E(e.controls,t)];function uN(e){let t=document.createElement(`div`);t.className=`briefing`;let n=``;return{root:t,update:function(r){let{briefing:i,series:a}=r,o=i&&cj[a]?.[i.part];if(t.hidden=!i||!o||r.paused||!!r.computers[e],!i||!o||t.hidden)return;let s=E(r.controls,e),c=lN(r,e),l=i.ready[e],u=JSON.stringify([i,c]);if(u===n)return;n=u;let d=(e,t)=>t===null||e===null?``:`<li><kbd>`+e+`</kbd><span>`+t+`</span></li>`;t.innerHTML=`<div data-touch="ready"><h2>`+o.title+`</h2><p>`+o.does+(s===`touch`?` It goes without a gas button.`:``)+`</p><ul>`+d(c.gas,o.gas)+d(c.stick,o.stick)+d(c.brake,o.brake)+d(c.boost,o.boost)+`</ul>`+(o.steps.length?`<ol>`+o.steps.map(e=>`<li>`+e+`</li>`).join(``)+`</ol>`:``)+`<footer data-ready="`+l+`">`+(l?`Ready! Waiting for the other player`:s===`touch`?`<kbd>Tap here</kbd> when you are ready`:`Press <kbd>`+(s===`keyboard`?c.boost:`A`)+`</kbd> when you are ready`)+`</footer></div>`}}}var dN=(e,t,n)=>n===`desert`?9:K(38+t*.5+e*.35,0,100),fN=(e,t,n)=>n===`desert`?9+34*my(e):xu(11+16*my(e)-t*.06,-2,py(t)),pN=e=>mN({fog:4,rain:e.climate===`desert`?0:5,wind:14,temperature:0,humidity:0},e);function mN(e,t){return e.temperature=fN(t.hour,t.rain,t.climate),e.humidity=dN(t.fog,t.rain,t.climate),e}var hN=[`fog`,`rain`,`wind`],gN=e=>e()<.4?i(0,12,e):i(35,100,e),_N=(e,t,n=Math.random)=>({seconds:0,goals:t.climate===`desert`?{fog:i(65,100,n),rain:0,wind:i(50,100,n)}:{fog:gN(n)*.7,rain:i(55,100,n),wind:gN(n)},forecast:{fog:e.fog,rain:e.rain,wind:e.wind},weather:{fog:t.fog,rain:t.rain,wind:t.wind}});function vN(e,t,n,r){let{goals:a,forecast:o,weather:s}=e;for(let e of t)r()<.14&&(n||e!==`rain`)&&(a[e]=gN(r)),o[e]=K(o[e]+K((a[e]-o[e])*.4,-16,16)+i(-3,3,r),0,100),n&&(s[e]=K(s[e]+K((o[e]-s[e])*.45,-20,20)+i(-2,2,r),0,100))}function yN(e,t,n,r,i,a=Math.random){for(e.seconds+=i;e.seconds>=10;)e.seconds-=10,vN(e,n.climate===`steady`?[]:n.climate===`desert`?[`fog`,`wind`]:hN,r,a);for(let r of hN)t[r]=s(t[r],e.forecast[r],.5,i),n[r]=s(n[r],e.weather[r],.3,i)}function bN(e=`mild`,t=Math.random){let n=gy(i(11,17,t),i(0,Math.PI*2,t),e),r=pN(n);return{randomizer:_N(r,n,t),forecast:r,weather:n,road:tN(r,n)}}function xN({randomizer:e,forecast:t,weather:n,road:r},i,a,o=Math.random){yN(e,t,n,i,a,o),n.hour=(n.hour+a*.02)%24,mN(t,n),function(e,t,n,r){e.wetness=function(e,t,n,r,i){let a=t<4?0:Math.min(100,15+t*1.05);return K(s(e,a,a>e?.055:.012*(1+n/100)*(1.6-r/100),i),0,100)}(e.wetness,n.rain,n.wind,t.humidity,r);let i=py(n.rain)*100;e.snow=K(s(e.snow,i,i>e.snow?.12:.04,r),0,100),e.temperature=EM(e.temperature,eN(e.wetness,t,n),r)}(r,t,n,a)}var SN=(e=Math.random())=>({luck:e,lane:0}),CN={formula:26,"stock-car":24,truck:13,kart:22},wN={formula:22,"stock-car":16,truck:10,kart:20},TN=({luck:e},t,n)=>.95+.05*Math.sin(t/9+e*40)+.04*(e-.5)+.06*K(n/120,-1,1),EN=e=>Eb.reduce((t,n)=>n8(n,e.wetness,e.temperature,e.snow)>n8(t,e.wetness,e.temperature,e.snow)?n:t),eP=(e,t)=>r8(e.tire,t.wetness,t.temperature,t.snow);function tP(e,{car:t,racer:n,pit:r},i,a,s,l,d,f,p,m=!1,h=null){let g=TN(e,f,a),_=Math.max(0,t.speed),v=o8(t.wear)*n8(t.tire,d.wetness,d.temperature,d.snow),y=1/0,b=l.count/l.length;for(let e=0;e<220;e+=6){let r=Math.abs(l.bend[(n.index+Math.round(e*b))%l.count]);y=Math.min(y,Math.sqrt(CN[t.kind]*v*g**2/Math.max(r,1e-4)+2*wN[t.kind]*v*Math.max(0,e-6)))}let x=(l.shortcuts??[]).findIndex(({from:t,to:r},i)=>n.along>t-8&&n.along<r-25&&u(Math.floor(e.luck*1e3),i)<.6);if(x>=0){let n=l.shortcuts[x],r=m3(n,t),i=(l.rocks??[]).flatMap(e=>e.shortcut===x&&e.along>r.along-3&&e.along<r.along+130?[{offset:e.offset,meters:e.along-r.along}]:[]);return e.lane=o(e.lane,rP(e.lane,0,n.halfWidth-2,i),10*p),{gas:+(_<50),brake:0,steer:y3(t,h3(n,r.along+8+_*.3,e.lane))}}let S=nP({car:t,racer:n,pit:r},l,d,m)?l.halfWidth+2.5:rP(e.lane,m&&r.near?l.halfWidth-2.5:h??s??(e.luck-.5)*3,l.halfWidth-2.5,function(e,t,n,r){let i=n.flatMap(n=>{if(n.wrecked>0||n.speed>e.speed+2||Math.hypot(n.x-e.x,n.z-e.z)>75)return[];let i=u3(r,n.x,n.z,t.index+38),a=c((i.along-t.along)/r.length*Math.PI*2)/(Math.PI*2)*r.length;return a<-5?[]:[{offset:i.offset,meters:a}]});for(let e of r.rocks??[])e.shortcut===null&&e.along>t.along-4&&e.along<t.along+130&&i.push({offset:e.offset,meters:e.along-t.along});return i}(t,n,h===null?i:i.filter(({speed:e})=>e<8),l),h===null?.02:1);e.lane=o(e.lane,S,10*p);let C=y3(t,Z(l,n.along+7+_*.32,e.lane));return{gas:+(_<y),brake:_>y+1.5?K((_-y)/12,.1,1):0,steer:C}}function nP({car:e,racer:t,pit:n},r,i,a){return!!r.pitLane&&n.near&&(a||eP(e,i)>.12)&&f3(r,t.along)>r.pitLane.entry[0]-45}function rP(e,t,n,r,i=.02){let a=t,o=1/0;for(let s of[t,K(e,-n,n),-n,-n*.7,-n*.35,0,n*.35,n*.7,n]){let n=Math.abs(s-e)*.05+Math.abs(s-t)*i+r.reduce((e,{offset:t,meters:n})=>e+Math.max(0,1-Math.abs(t-s)/4.2)*(1.4-Math.max(0,n)/130)*4,0);n<o&&(o=n,a=s)}return a}function iP({luck:e},{car:t,pit:n},r,i,a,o=null){return n.choosing<=0||n.choosing>4.5?null:r.includes(`repair`)&&t.damage>.3?`repair`:r.includes(`inside`)?o===`inside`?`outside`:o===`outside`||e>.5?`inside`:`outside`:r.includes(`careful`)?e>.5?`push`:`careful`:r.includes(`dry`)&&eP(t,i)>.04?EN(i):!t.fogLights&&a>45?`lights`:t.tire}function aP(e,t,n,r,i=xA[r].autopilot,a=t){let{place:o,racer:s}=sx(e,a);return{autopilot:i,driver:n,racer:s,car:xj(o.x,o.z,o.heading,xA[r].car),pit:g8(),pocket:fk(),steering:ij(),duel:sj()}}var oP=(e,t)=>xA[t].traffic?function(e,t){return bM.flatMap(n=>n.cars.map(([r,i])=>{let a=n.from*e.length-r,o=Z(e,a,i),s={index:u3(e,o.x,o.z,-1).index,along:a,laps:[],lapStart:0,finished:null,wrongWay:0,stuck:0};return{car:xj(o.x,o.z,o.heading,t),racer:s,lane:i,pace:n.pace}}))}(e,xA[t].car):[],sP=(e,t,n)=>lj[t]?.create(e,n?.slice(2)??Array.from({length:lj[t].COUNT},(e,t)=>t+2))??[],cP=(e,t)=>uj[t]?.create(e,Array.from({length:uj[t].COUNT},(e,t)=>t))??[],lP=e=>[...e.players,...e.field,...e.rivals].map(({racer:e})=>e),uP=e=>uj[e]?.COUNT??0,dP=(e,t=`formula`)=>({phase:`menu`,paused:!1,totalLaps:5,series:t,selected:`play`,brightness:.75,wantsFullScreen:!1,countdown:0,briefing:null,knows:[],seconds:0,leftover:0,watch:!1,computers:[null,null],championship:null,items:pk(),traffic:oP(e,t),field:sP(e,t),rivals:cP(e,t),qualifying:null,emergencies:rj(),players:[aP(e,0,`penguin`,t,void 0,uP(t)),aP(e,1,`polar-bear`,t,void 0,uP(t)+1)],conditions:bN(xA[t].climate),controls:{held:{},taps:[],controllersOn:!0,alone:!1,seats:[null,null],down:{},lost:null,touch:null}});function fP(e,t){if(Array.isArray(t))return Array.isArray(e)?e.map((e,n)=>n in t?fP(e,t[n]):e):t;if(typeof t!=`object`||!t)return e===void 0?t:e;if(typeof e!=`object`||!e)return e===null?e:t;for(let[n,r]of Object.entries(t))e[n]=fP(e[n],r);return e}function pP(e,t){let n=document.createElement(`div`);n.className=`duel-panel`,n.innerHTML=`<div class="cheer" role="status"><strong></strong><span></span></div><div class="duel"><b class="side left"></b><div class="middle"><div class="tip"><kbd></kbd><span class="hint"></span></div><div class="charge"><i></i><u></u></div></div><b class="side right"></b></div>`;let r=e=>n.querySelector(e),i=r(`.cheer`),a=r(`.cheer strong`),o=r(`.cheer span`),s=r(`.duel`),c=r(`.hint`),l=r(`.tip kbd`),u=[r(`.left`),r(`.right`)],d=(e,t)=>{e.textContent!==t&&(e.textContent=t)};return{root:n,update:function(r){let f=oj[r.series],{racer:p,pit:m,car:h,duel:g}=r.players[t],{qualifying:_}=r;if(n.hidden=!f||p.finished!==null||r.phase!==`race`,!f||n.hidden)return;let v=g.passed!==null&&g.passed<1.9&&!_;if(i.dataset.on=String(v),v&&(d(a,`P`+(dx(lP(r)).indexOf(t)+1)+`!`),d(o,g.streak>1?g.streak+` in a row!`:`Overtake!`)),s.hidden=!!m.lane||h.wrecked>0||!!r.computers[t],s.hidden)return;let y=lN(r,t),b=g.charge>=f.READY,{gas:x}=A(r.controls,t),{next:S,behind:C,toNext:w,left:T,right:E,attack:D}=_?{next:null,behind:!1,toNext:0,left:!1,right:!1,attack:0}:f.look([...r.players,...r.field],t,e),O=(e,t,n=``,r=0)=>({now:e,text:t,press:n,go:r}),k=T?-1:+!!E,j=x<.1&&(!_||_.board===null)?y.gas?O(`stop`,`Hold to go`,y.gas):O(`stop`,`Braking`):m.near&&!_?O(`tow`,`Pit stop: keep right`,``,1):g.boosting?O(`boost`,S&&C?k?`Go past!`:`Both sides are closed`:`Boost!`,``,S&&C?k:0):_?g.charge>0?O(``,`Boost on a straight`,y.boost):O(``,`No boost left`):S&&!C?O(`tow`,`Get behind this car`,``,w):S?b?k?O(`ready`,`Boost!`,y.boost):O(`tow`,`Wait for a free side`):O(`tow`,`Stay behind: boost fills`):D?O(`attack`,`Block them!`,``,D):b?O(``,`Boost to go faster`,y.boost):O(``,dx(lP(r))[0]===t?`You lead!`:`Catch the next car`);n.dataset.now=j.now,n.style.setProperty(`--charge`,Math.round(g.charge*100)+`%`),n.style.setProperty(`--ready`,f.READY*100+`%`),u.forEach((e,t)=>{e.dataset.now=j.go===(t?1:-1)?`go`:!S||!C?``:(t?E:T)?`free`:`closed`}),d(l,j.press),l.hidden=!j.press,d(c,j.text)}}}var mP={oil:`<path d="M32 8C32 8 14 29 14 41a18 18 0 0 0 36 0C50 29 32 8 32 8Z" fill="#23202d"/><path d="M23 41a9 9 0 0 0 8 9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,shield:`<path d="M32 7 53 14V31C53 45 43 54 32 58 21 54 11 45 11 31V14Z" fill="#2f9df4" stroke="#1f2740" stroke-width="4"/><path d="M32 14V51C24 47 18 41 18 31V19Z" fill="#a9dcff"/>`,repair:`<path d="M44 8a14 14 0 0 0-15 19L9 47a6 6 0 0 0 8 8l20-20A14 14 0 0 0 56 20l-8 8-8-4-4-8Z" fill="#2fae5b" stroke="#1f2740" stroke-width="4" stroke-linejoin="round"/>`,parachute:`<path d="M8 30 30 56h4L56 30M24 30l7 26M40 30l-7 26" fill="none" stroke="#1f2740" stroke-width="3"/><path d="M6 31a26 26 0 0 1 52 0Z" fill="#e02a1c" stroke="#1f2740" stroke-width="4" stroke-linejoin="round"/><path d="M23 31c0-13 4-22 9-25 5 3 9 12 9 25Z" fill="#fff3d6"/>`,rocket:`<path d="M25 44h14l-7 15Z" fill="#ff8a1c"/><path d="M19 32 9 48l12-3ZM45 32 55 48 43 45Z" fill="#1f2740"/><path d="M32 4C22 14 20 28 23 45H41C44 28 42 14 32 4Z" fill="#e02a1c" stroke="#1f2740" stroke-width="3"/><circle cx="32" cy="24" r="5.5" fill="#fff" stroke="#1f2740" stroke-width="3"/>`},hP=[`Space`,`Enter`],gP=[Y.red,Y.blue],_P={dry:`Dry`,snow:`Snow`,wet:`Wet`,lights:`Lights`,repair:`Repair`,push:`Full speed`,careful:`Careful`,inside:`Inside`,outside:`Outside`},vP={dry:`Dry road`,snow:`Spikes`,wet:`Wet road`,lights:`See further`,repair:`Like new`,push:`More power`,careful:`Cannot spin`,inside:`Shorter way`,outside:`More power`},yP={dry:`Dry tires`,wet:`Wet tires`,snow:`Snow tires`},bP={...s8,lights:`#ffd21f`,repair:`#2fae5b`,push:`#e02a1c`,careful:`#3b94f0`,inside:`#ffb400`,outside:`#8a5cf0`},xP=[[`1`,`2`,`3`,`4`],[`7`,`8`,`9`,`0`]],SP=[`X`,`Y`,`B`,`A`],CP=[[`Q`,`E`],[`,`,`.`]];function wP(e){let t=document.createElement(`div`);t.className=`player-panel`,t.innerHTML=`<div class="who"><div class="face"></div><span class="place"></span></div><div class="laps"><strong></strong><div class="lap-time"></div><div class="last"></div><div class="stage"></div></div><div class="item"><svg viewBox="0 0 64 64"></svg><kbd></kbd></div><div class="notice" role="status"></div><div class="big"></div><div class="damage"><span>Damage</span><div><i></i></div></div><div class="tire"><i></i><span></span></div><div class="plan" hidden><i></i><span></span></div><div class="autopilot"><span>Autopilot <b></b></span><div class="rail"><i></i><u></u></div><small><kbd data-touch="less"></kbd> less <em></em> more <kbd data-touch="more"></kbd></small></div><div class="speed"><strong></strong> km/h</div><div class="choice"><h2>Choose one <span class="cost"></span> <b></b></h2><div class="options">`+d8.map(e=>`<div data-tire="`+e+`" style="--tire:`+bP[e]+`"><kbd></kbd><i></i><strong>`+_P[e]+`</strong><span>`+vP[e]+`</span></div>`).join(``)+`</div></div>`;let n=e=>t.querySelector(e),r=n(`.face`),i=n(`.place`),a=n(`.laps strong`),o=n(`.lap-time`),s=n(`.last`),c=n(`.stage`),l=n(`.notice`),u=n(`.big`),d=n(`.tire`),f=n(`.tire span`),p=n(`.speed strong`),m=n(`.choice`),h=n(`.choice b`),g=n(`.cost`),_=[...t.querySelectorAll(`.options > div`)],v=n(`.autopilot`),y=n(`.autopilot b`),b=[...t.querySelectorAll(`.autopilot kbd`)],x=n(`.item`),S=n(`.item svg`),C=n(`.item kbd`),w=n(`.damage`),T=n(`.plan`),D=n(`.plan span`),O=``,k=(e,t)=>{e.textContent!==t&&(e.textContent=t)};return{root:t,update:function(t){let{car:n,racer:A,pit:j}=t.players[e],M=dx(lP(t)).indexOf(e)+1;O!==t.players[e].driver&&(O=t.players[e].driver,r.innerHTML=o2(t.players[e].driver,gP[e]));let N=E(t.controls,e),{holding:P,rocket:ee,shield:te}=t.players[e].pocket,ne=P??(ee>0?`rocket`:te>0?`shield`:null);x.dataset.item!==(ne??``)&&(x.dataset.item=ne??``,S.innerHTML=ne?mP[ne]:``),x.dataset.ready=String(!!P),k(C,P&&!t.computers[e]?{keyboard:hP[e],controller:`RB`,touch:``}[N]:``);let re=fj(t.series,t.totalLaps),ie=pj(t),{overtime:ae}=t.emergencies,oe=ej[t.series],F=xA[t.series].choices,se=oe?.choices(t.emergencies,F)??F;d.hidden=n.kind===`kart`,x.hidden=!xA[t.series].boxes,k(i,t.qualifying?``:M+`.`),k(a,t.qualifying?`Qualifying`:mj(t.series)+` `+lx(A,ie)+`/`+ie),k(o,fx(A.finished===null?t.phase===`race`?t.seconds-A.lapStart:0:A.finished));let ce=A.laps.at(-1);k(s,ce===void 0?``:`Last `+fx(ce)+(A.laps.length>1?`  Best `+fx(ux(A)):``));let le=nj[t.series],ue=t.players.map(e=>e.racer),de=le?.now(Math.max(...ue.map(({laps:e})=>e.length)),re,ae);k(c,!de||!de.left?``:(ae?`Overtime: `:`Stage `+de.stage+` of `+le.COUNT+`: `)+(de.left===1?`last lap`:de.left+` laps left`));let fe=le?.over(ue,re)??[],pe=fe.at(-1),me=pe?.winner===e,he=pe&&t.seconds-pe.seconds<4?(me?`You win stage `:`Second in stage `)+fe.length+`! +`+le.POINTS[+!me]+` points`:``;k(p,String(Math.round(Math.abs(n.speed)*3.6))),k(f,(n.kind===`truck`?`Sand tires`:yP[n.tire])+(n.fogLights?` + lights`:``)),d.style.setProperty(`--tire`,s8[n.tire]);let ge=tj[t.series],_e=ge?ge.lapsLeft(n):0,ve=!!ge?.almostGone(n)&&!j.lane&&A.finished===null&&A.laps.length+1<ie,ye=!!ge?.isBurst(n)&&A.finished===null;d.dataset.wear=String(!!ge),ge&&(k(f,_e>0?`Tires: `+_e.toFixed(1)+` laps`:`Tire burst!`),d.style.setProperty(`--life`,Math.round(Math.max(0,1-n.wear)*100)+`%`),d.style.setProperty(`--tire`,n.wear>.78?`#e02a1c`:n.wear>.5?`#ffb400`:`#2fae5b`)),T.hidden=!j.plan,j.plan&&(k(D,_P[j.plan]),T.style.setProperty(`--tire`,bP[j.plan])),w.hidden=n.damage===0,w.style.setProperty(`--share`,Math.round(n.damage*100)+`%`),w.dataset.bad=String(n.damage>.65),v.hidden=!!t.computers[e]||!!aj[t.series]||!!oj[t.series];let be=Math.round(t.players[e].autopilot*100),xe={keyboard:CP[e],controller:[`R ◀`,`▶ R`],touch:[`−`,`+`]}[N];k(y,be?be+`%`:`off`),v.style.setProperty(`--share`,be+`%`);let{least:Se,most:Ce}=gj(t.series);v.style.setProperty(`--least`,Se*100+`%`),v.style.setProperty(`--most`,Ce*100+`%`),b.forEach((e,t)=>k(e,xe[t]));let we=t.seconds,Te=t.phase===`race`&&we<1.1;k(u,t.briefing?``:t.phase===`countdown`?String(Math.ceil(t.countdown)):Te?`GO!`:A.finished===null?``:t.qualifying?t.qualifying.board===null?`Lap done!`:``:`Finished!`),u.dataset.size=A.finished===null?``:`small`,t.phase===`countdown`?u.style.scale=String(1+.35*(t.countdown-Math.floor(t.countdown))):u.style.scale=`1`,k(l,t.controls.lost===e?`Controller lost. Use the `+(N===`touch`?`screen`:`keyboard`)+`, or press a button on it.`:n.wrecked>0?`Boom! Back in `+Math.ceil(n.wrecked):n.burning>0?`Your car is on fire!`:j.changing>0?(j.next===`lights`?`Adding lights…`:j.next===`repair`?`Repairing…`:j.next===`service`?`New tires and repair…`:`Changing tires…`)+(j.lane?` `+Math.ceil(j.changing):``):j.lane?.step===`in`?`To the pit stop…`:n.spinning>0?`Crash!`:t.players[e].pocket.parachute>0?`Parachute! It slows you down`:ye?`Tire burst! Slowly to the pits`:n.cheer>0?`Nice hit!`:A.wrongWay>1?`Wrong way!`:he||(j.near?`Pit stop: keep right`:ve?`Tires burst soon! Go to the pits`:n.slipstream>.45&&!oj[t.series]?`Slipstream!`:``));let Ee=l.textContent.startsWith(`Tires burst`)||!!he&&l.textContent===he;if(l.dataset.small=String(l.textContent===`Slipstream!`||Ee),l.dataset.low=String(Ee),m.dataset.open=String(j.choosing>0),j.choosing>0){let r={keyboard:xP[e],controller:SP,touch:[``,``,``,``]}[N];k(g,oe?t.emergencies.paceCar?`Your side for the restart`:`How do you get past it?`:j.lane?`The crew needs 3 seconds`:`Changing costs a little speed`),k(h,String(Math.ceil(j.choosing))),_.forEach(e=>{let t=se.indexOf(e.dataset.tire);e.hidden=t<0,t<0||(e.dataset.touch=`choice`+t,k(e.querySelector(`kbd`),r[t]),e.dataset.now=String(e.dataset.tire===`repair`?!1:e.dataset.tire===`lights`?n.fogLights:e.dataset.tire===n.tire))})}}}}var TP=[[`W`,`A`,`S`,`D`],[`↑`,`←`,`↓`,`→`]],EP=[5,10],eF=(e,t,n=``)=>`<button type="button" data-press="`+e+`" class="`+n+`">`+t+`</button>`,tF=[[`leave0`,`play`,`leave1`],[`leave0`,`players1`,`players2`,`leave1`],[`leave0`,`championship`,`watch`,`leave1`],[`leave0`,`formula`,`nascar`,`dakar`,`toys`,`leave1`],[`leave0`,`laps5`,`laps10`,`leave1`],[`leave0`,`swap`,`leave1`]],nF=[[`resume`],[`fullScreen`],[`brightness`],[`openMenu`]],rF=e=>e===`leave0`||e===`leave1`,iF=({championship:e})=>e?hM(e)?`championship`:`next`:`play`,aF=e=>hM(e)?`Final points`:`Points after race `+(e.round+1)+` of `+fM,oF=1.2,sF=.55,cF=(e,t)=>{Object.assign(e,{y:t?.(e.x,e.z)??0,vy:0,air:0,pitch:0,roll:0})},lF=e=>K(e/(2*oF),-.55,sF);function uF(e,t,n){let{x:r,z:i}=e,a=t(r,i),o=lF(t(r+oF,i)-t(r-oF,i)),c=lF(t(r,i+oF)-t(r,i-oF)),l=Math.hypot(e.vx,e.vz),u=l<1?0:oF/l,d=u?K((a-t(r-e.vx*u,i-e.vz*u))/u,-.55*l,sF*l):0;e.vy-=13*n,e.y+=e.vy*n;let f=Math.sin(e.heading),p=Math.cos(e.heading);if(e.y<=a){let t=d-e.vy;e.air>.2&&t>4&&(e.bump=Math.max(e.bump,Math.min(2.9,t*.3))),e.y=a,e.vy=d,e.air=0,e.vx-=9.8*o*n,e.vz-=9.8*c*n,e.pitch=s(e.pitch,Math.atan(o*f+c*p),11,n),e.roll=s(e.roll,Math.atan(c*f-o*p),11,n)}else e.air+=n,e.pitch=s(e.pitch,Math.atan2(e.vy,Math.max(8,Math.abs(e.speed)))*.7,2,n),e.roll=s(e.roll,0,1.5,n)}var dF=38,fF=2.8,pF=20,mF=2,hF=(e,t,n)=>{let r=function(e,t){if(e.speed<pF)return 0;let n=Math.sin(e.heading),r=Math.cos(e.heading),i=0;for(let o of t){if(o===e||o.wrecked>0||o.speed<pF||Math.abs(o.y-e.y)>mF)continue;let t=o.x-e.x,s=o.z-e.z,c=t*n+s*r,l=Math.abs(s*n-t*r);c<3||c>dF||l>fF||(i=Math.max(i,a(dF,12,c)*a(fF,1.2,l)))}return i}(e,t);e.slipstream=s(e.slipstream,r,r>e.slipstream?3:.9,n)};function gF(e,t,n,r,i){let a=fy(n.weather.wind,n.weather.windDirection,r),o=e.map(({car:e})=>e);for(let{car:r,pedals:s,near:c,power:l,autopilot:u,inPit:d,wetness:f=0}of e){if(r.wrecked>0){Cb(r,i),t.ground&&uF(r,t.ground,i);continue}if(d){Sb(r,i);continue}hF(r,o,i);let e=u3(t,r.x,r.z,c),{index:p,offset:m}=e,h=v3(t,p,r.heading,r.speed,m);Sj(r,s,{wetness:Math.max(n.road.wetness,f),snow:n.road.snow,asphaltTemperature:n.road.temperature,airTemperature:n.forecast.temperature,wind:a,onGrass:Math.abs(m)>t.halfWidth+1.6&&!p3(t,e)&&!g3(t,r),power:l*xb(r),road:h,autopilot:u},i),t.ground&&uF(r,t.ground,i),Sb(r,i)}let s=e.filter(({car:e,inPit:t,ghost:n})=>!e.wrecked&&!t&&!n);for(let e=0;e<s.length;e++)for(let t=e+1;t<s.length;t++)lC(s[e].car,s[t].car);if(t.rocks)for(let{car:e}of s)hC(e,t.rocks);if(t.solids)for(let{car:e}of s)hC(e,t.solids);for(let{car:n,near:r}of e)_F(n,t,r)}function _F(e,t,n){let{index:r,offset:i}=u3(t,e.x,e.z,n),a=t.wall-1.1;if(Math.abs(i)<=a)return;let o=Math.sign(i),s=-t.dz[r]*o,c=t.dx[r]*o,l=Math.abs(i)-a;e.x-=s*l,e.z-=c*l;let u=e.vx*s+e.vz*c;u<=0||(e.vx-=s*u*1.25,e.vz-=c*u*1.25,e.vx*=1-Math.min(.7,u*.065),e.vz*=1-Math.min(.7,u*.065),bb(e,u,.5),e.bump=Math.max(e.bump,u))}var vF=1/120,yF=[1,.75,.6,.45],bF={gas:0,brake:0,steer:0};function xF(e,t,n){e.players=e.players.map((r,i)=>aP(t,i,r.driver,e.series,r.autopilot,n?.[i]??uP(e.series)+i)),e.field=sP(t,e.series,n),e.rivals=cP(t,e.series),e.qualifying=null,e.items=pk(),e.computers=e.players.map((t,n)=>e.watch||e.controls.alone&&n===1?SN():null),e.traffic=oP(t,e.series),e.emergencies=rj(),e.conditions=bN(xA[e.series].climate),e.seconds=0,e.leftover=0,e.paused=!1,e.briefing=null}function SF(e,t,n){let r=e.conditions;xF(e,t,n),n&&(e.conditions=r),lj[e.series]?.fitTires(e.field,e.conditions.road),ie(e.controls),e.countdown=5,e.phase=`countdown`}function CF(e,t){let n=dj[e.series];if(!n)return SF(e,t);xF(e,t),ie(e.controls),e.qualifying=n.create(e.field.length,e.conditions.road),e.field=[];for(let{car:r,racer:i,duel:a}of e.players){a.charge=1;let{meters:e,speed:o}=n.ROLLING,s=Z(t,-e);Object.assign(r,s,{speed:o,vx:Math.sin(s.heading)*o,vz:Math.cos(s.heading)*o}),Object.assign(i,{along:-e,index:u3(t,s.x,s.z,-1).index})}e.countdown=3,e.phase=`countdown`,wF(e,`qualifying`)}function wF(e,t){if(!cj[e.series]||e.knows.includes(t))return;let n=e.computers.map(Boolean);n.every(Boolean)||(e.knows.push(t),e.briefing={part:t,ready:n})}function TF(e,t){e.watch=!1,e.championship=null,e.knows=[],xF(e,t),ie(e.controls),e.phase=`menu`}function EF({players:e}){[e[0].driver,e[1].driver]=[e[1].driver,e[0].driver]}function eI(e,t){if(e.series!==t){e.series=t;for(let n of e.players)n.autopilot=xA[t].autopilot}}var tI=({players:e},t)=>e.every(({car:e,racer:n})=>n.index<t.count&&Math.abs(u3(t,e.x,e.z,n.index).offset)<Math.min(t.wall+1,lI)),nI=(e,t)=>e.championship?CF(e,t):TF(e,t);function rI(e,t){let n=pM(e.championship);e.series===n?CF(e,t):eI(e,n)}function iI(e,t,n){n===`play`?CF(e,t):n===`championship`?(e.championship=dM(),rI(e,t)):n===`next`?e.championship&&!hM(e.championship)&&(function(e){e.round++,e.winner=null}(e.championship),rI(e,t)):n===`watch`?(e.championship=null,e.watch=!0,CF(e,t)):n===`openMenu`?TF(e,t):n===`resume`?e.paused=!1:n===`fullScreen`?e.wantsFullScreen=!0:n===`brightness`?e.brightness=yF[(yF.indexOf(e.brightness)+1)%yF.length]:n===`swap`?EF(e):n===`formula`||n===`nascar`||n===`dakar`||n===`toys`?eI(e,n):n===`laps5`||n===`laps10`?e.totalLaps=n===`laps5`?5:10:n===`players1`||n===`players2`?O(e.controls,n===`players1`):n===`controllers`?function(e,t){e.controllersOn=t,e.lost=null,t||(e.seats=[null,null])}(e.controls,!e.controls.controllersOn):D(e.controls,n===`leave0`?0:1)}function aI(e,t){let{x:n,y:r,press:i}=re(e.controls);e.selected=function(e,t,n,r){if(!e.length)return null;let i=e.findIndex(e=>e.includes(t));if(i<0)return e.flat().find(e=>!rF(e));let a=e[Math.max(0,Math.min(e.length-1,i+r))];return r?a.includes(t)?t:a.find(e=>!rF(e)):a[Math.max(0,Math.min(a.length-1,a.indexOf(t)+n))]}(function(e){let{phase:t,paused:n,series:r,controls:{seats:i,touch:a}}=e;return t===`results`?[[iF(e),`openMenu`]]:t===`menu`?tF.filter(e=>(!xA[r].parts||!e.includes(`laps5`))&&(!a||!e.includes(`players2`))).map(e=>e.filter(e=>!rF(e)||i[Number(e.at(-1))]!==null)):n?nF:[]}(e),e.selected,n,r),i&&e.selected&&iI(e,t,e.selected),ie(e.controls)}function oI(e,t,n){if(e.players.forEach((t,r)=>{if(e.computers[r]||aj[e.series]||oj[e.series]&&!e.qualifying)return;let i=function(e,t){let n=k(e,t);return T(e,t).map(t=>S(e.held,t)).find(Boolean)||(n?v(n):E(e,t)===`touch`?w(e.touch):0)}(e.controls,r);i&&(t.autopilot=_j(e.series,t.autopilot+i*.25*n))}),e.phase===`countdown`){let{briefing:t}=e;if(t){t.ready=t.ready.map((t,n)=>ee(e.controls,n)||t),t.ready.every(Boolean)&&(e.briefing=null);return}if(e.countdown-=n,e.countdown>0)return;e.phase=`race`}if(e.phase!==`race`)return;if(e.qualifying)return function(e,t,n,r){let{players:i,computers:a,conditions:{road:o}}=e,s=t.board===null;e.seconds+=r;let c=i.map(({car:e})=>e.wrecked>0),l=i.map(({car:e})=>e.bump),u=i.map((t,i)=>t.racer.finished!==null||!s?cI(t,n):a[i]?tP(a[i],t,[],0,null,n,o,e.seconds,r):A(e.controls,i)),d=oj[e.series];d&&s&&i.forEach(({duel:t,racer:i},o)=>d.use(t,a[o]?!t.boosting&&i.along>0&&(e=>[0,60,120].every(t=>Math.abs(n.bend[(e.index+Math.round(t/n.step))%n.count])<.004))(i):P(e.controls,o),r)),i.forEach(({car:t,racer:i,duel:o,autopilot:s},c)=>gF([{car:t,near:i.index,power:d?.power(o)??1,autopilot:a[c]?0:s,ghost:!0,pedals:u[c]}],n,e.conditions,e.seconds,r)),i.forEach((i,o)=>{let{car:d,racer:f}=i;a[o]||j(e.controls,o,l[o],d.bump),f.along<0&&(f.lapStart=e.seconds),cx(f,n,d,1,e.seconds,r)&&s&&(t.times[o]=f.laps[0]),c[o]&&d.wrecked===0&&(dI(i,n),Tb(d)),uI(i,n,u[o],r)});let f=dj[e.series],p=!s&&re(e.controls).press;f.update(t,e.seconds,p,r)&&(SF(e,n,f.slots(t)),wF(e,`race`))}(e,e.qualifying,t,n);let{players:r,computers:i}=e,a=r.some(e=>e.racer.laps.length>0);e.seconds+=n,xN(e.conditions,a,n);let o=[...r,...e.traffic,...e.field,...e.rivals].map(({car:e})=>e),s=e.rivals.map(({car:e})=>e.wrecked>0),c=e.traffic.map(e=>e.car.wrecked>0),l=e.field.map(({car:e})=>e.wrecked>0),u=ej[e.series],{now:d}=e.emergencies,{road:f}=e.conditions,p=r.map(({racer:e})=>u&&d?{...t,rocks:u.obstacles(d,e.along,t)}:t),m=tj[e.series],g=n=>t.lap*pj(e)-n.racer.along,_=(e,n)=>m?.computerStops(e.car,i[n].luck,g(e),t),y=e=>e.pit.plan===`careful`,b=aj[e.series],C=r.map(t=>u?.side(e.emergencies,t.pit)??null),D=oj[e.series],O=lj[e.series],te=uj[e.series],ne=D?.see([...r,...e.field],t)??[],ie=pj(e),ae=ne.filter((t,n)=>[...r,...e.field][n].racer.finished===null),oe=({car:e})=>r8(e.tire,f.wetness,f.temperature,f.snow)>.05||e.damage>.25,F=r.map((a,s)=>i[s]&&D?D.think(a.duel,ne[s],a.racer.index,ae,t,oe(a)&&a.pit.near):i[s]?tP(i[s],a,o.filter(e=>e!==a.car),r[1-s].racer.along-a.racer.along,a.pocket.holding||!xA[e.series].boxes?null:nA(e.items,t,a.racer.along,i[s].lane),p[s],u&&d?u.roadAhead(d,a.racer.along,y(a),f,t):f,e.seconds,n,_(a,s),C[s]):A(e.controls,s));D&&r.forEach(({duel:r,racer:a},o)=>D.use(r,a.finished===null&&(i[o]?D.wantsBoost(r,ne[o],a.index,ae,t):P(e.controls,o)),n));let se=F.map((a,o)=>{let s=r[o],c=C[o],l=m?.isBurst(s.car)?m.limp({...a,steer:b&&!i[o]&&s.pit.near?1:a.steer},s.car):a,p=u?u.obey(e.emergencies,l,s,[...r,...e.traffic],t):l;if(D)return s.car.wrecked>0||s.pit.lane||s.racer.finished!==null?(D.letGo(s.duel),p):D.drive(s.duel,ne[o],s.racer.index,p,ae,t,f,oe(s)&&ex(s.pit,t,s.racer.along,p.steer),n);if(!b||i[o])return p;if(s.car.wrecked>0||s.pit.lane)return b.letGo(s.steering),p;let h=p.steer||c===null||s.steering.lane===null?p.steer:K(c-s.steering.lane,-1,1);return b.drive(s.steering,s.car,s.racer,{...p,steer:h},t,u&&d?{...f,wetness:Math.max(f.wetness,u.wetness(d,s.racer.along,y(s),t))}:f,ex(s.pit,t,s.racer.along,p.steer),n)}),ce=r.map(e=>e.car.bump),le=r.map(e=>e.car.wrecked>0);r.forEach((r,a)=>{let{pit:o,car:s,racer:c}=r;c.finished===null?(tx(o,t,s,c.index,c.laps.length+1>=pj(e)||!!m&&!m.worthIt(s)||!!D&&!oe(r),i[a]?_(r,a)??!0:!b||b.wantsPits(r.steering,t)),nx(o,t,s,a,!m,n),!o.lane&&s.wrecked===0&&m?.update(s,t,n)):(o.lane&&rx(o),o.near=!1)});let ue=n=>{let i=SM(n,o,t,f,u?u.route(e.emergencies,n.racer.along,n.lane,t):void 0);return u?u.obey(e.emergencies,i,n,r,t):i};O?.usePits(e.field,t,f,ie,n),gF([...r.map((e,n)=>({car:e.car,near:e.racer.index,power:S8(e.pit)*eA(e.pocket)*(b?.power(e.steering)??1)*(D?.power(e.duel)??1),autopilot:i[n]||b||D||ex(e.pit,t,e.racer.along,se[n].steer)?0:e.autopilot,inPit:e.pit.lane!==null,wetness:u&&d?u.wetness(d,e.racer.along,y(e),t):0,ghost:e.racer.finished!==null,pedals:e.racer.finished===null?se[n]:cI(e,t)})),...e.traffic.map(e=>({car:e.car,near:e.racer.index,power:1,autopilot:0,wetness:u&&d?u.wetness(d,e.racer.along,!1,t):0,pedals:ue(e)})),...e.field.map((e,i)=>({car:e.car,near:e.racer.index,power:O.power(e)*S8(e.pit),autopilot:0,inPit:e.pit.lane!==null,ghost:e.racer.finished!==null,pedals:e.racer.finished===null?O.pedals(e,ne[r.length+i],ae,r.map(({racer:e})=>e.along),t,f,n):cI(e,t)})),...e.rivals.map(i=>({car:i.car,near:i.racer.index,power:te.power(i),autopilot:0,ghost:i.racer.finished!==null,pedals:te.pedals(i,o,r.map(({racer:e})=>e.along),e.items,t,n)}))],t,e.conditions,e.seconds,n),function(e,t,n,r,i,a,o){e.forEach((e,s)=>{let{car:c,racer:l}=e;cx(l,r,c,1/0,a,o),c.wrecked>0||(c.tire=Eb.reduce((e,t)=>n8(t,i.wetness,i.temperature,i.snow)>n8(e,i.wetness,i.temperature,i.snow)?t:e),l.stuck=Math.abs(c.speed)<3||l.wrongWay>0?l.stuck+o:0,!t[s]&&l.stuck<2.5)||CM(e,n,r)})}(e.traffic,c,o,t,e.conditions.road,e.seconds,n),O?.update(e.field,l,o,t,ie,e.seconds,n),te?.update(e.rivals,s,o,t,ie,e.seconds,n),function(e,t,n,r){let{players:i}=e,{boxes:a}=xA[e.series];if(!a)return;i.forEach((n,r)=>{let{car:a,racer:o,pocket:s,pit:c}=n,l=[i[1-r],...e.rivals].filter(e=>e.racer.finished===null),u=i[1-r].racer.along-o.along,d=(o.index+Math.round(a.speed*1.2/t.step))%t.count;(e.computers[r]?tA(s,u,Math.abs(t.bend[d])):P(e.controls,r))&&o.finished===null&&!c.lane&&Ek(s,e.items,a,t,sI(o,l)??i[1-r])});let o=[...i,...e.rivals],s=o.reduce((e,{racer:t})=>e+t.along,0)/o.length;Tk(e.items,[...i.map(({car:e,pocket:t,racer:n,pit:r})=>({car:e,pocket:t,lead:n.along-s,plays:n.finished===null&&!r.lane})),...e.rivals.map(({car:e,pocket:t})=>({car:e,pocket:t,lead:0,plays:!1}))],n,t,r,a)}(e,t,o,n),te?.useItems(e.rivals,e.items,r,t,n),u?.update(e.emergencies,r,e.traffic,t,Math.min(...r.map(g)),fj(e.series,e.totalLaps),n),r.forEach((t,n)=>{i[n]||j(e.controls,n,ce[n],t.car.bump)}),r.forEach((a,o)=>{cx(a.racer,t,a.car,pj(e),e.seconds,n)&&a.racer.finished===null&&!t.pitLane&&!u&&xA[e.series].choices.length&&_8(a.pit);let s=u?.choices(e.emergencies,xA[e.series].choices)??xA[e.series].choices,c=!i[o]&&a.pit.choosing>0?function(e,t){for(let n=0;n<h.length;n++)if(T(e,t).some(t=>M(e,x[t].choices[n]))||M(e,`controller`+t+`:`+h[n])||N(e,t,`choice`+n))return n;return null}(e.controls,o):null,l=i[o]?iP(i[o],a,s,e.conditions.road,e.conditions.weather.fog,r[1-o].pit.plan):c===null?void 0:s[c];l&&y8(a.pit,a.car,l);let d=b8(a.pit,n);d===`lights`?a.car.fogLights=!0:d===`repair`?wb(a.car):d===`service`?(wb(a.car),a.car.wear=0):d&&(a.car.tire=d),D&&a.pit.lane?.step===`standing`&&wb(a.car),le[o]&&a.car.wrecked===0&&(dI(a,p[o]),Tb(a.car)),a.pit.lane||uI(a,p[o],se[o],n)});let de=D&&[...r,...e.field].map(({car:e,racer:t,pit:n})=>({along:t.along,plays:!e.wrecked&&!n.lane&&t.finished===null}));de&&r.forEach(({duel:e},t)=>D.count(e,t,de,n));let fe=Math.min(...r.map(e=>e.racer.finished??1/0)),pe=r.filter((e,t)=>!i[t]),me=pe.length?Math.max(...pe.map(e=>e.racer.finished??1/0)):1/0;if((r.every(t=>t.racer.finished!==null&&e.seconds-t.racer.finished>3)||e.seconds-fe>90||e.seconds-me>10)&&(e.phase=`results`,e.championship)){let t=r.map(e=>e.racer);_M(e.championship,t,nj[e.series]?.points(t,fj(e.series,e.totalLaps)))}}var sI=(e,t)=>t.filter(({racer:t})=>t.along>e.along).sort((e,t)=>e.racer.along-t.racer.along)[0];function cI({car:e,racer:t},n){return e.speed<1?bF:{gas:0,brake:.022,steer:y3(e,Z(n,t.along+8+e.speed*.4))}}var lI=150;function uI(e,t,n,r){let{car:i,racer:a}=e;a.stuck=!i.wrecked&&a.finished===null&&n.gas>.3&&Math.abs(i.speed)<1.5?a.stuck+r:0,t.finish&&a.along<-150&&Object.assign(a,{along:0,index:0,stuck:2}),(a.stuck>=2||Math.abs(u3(t,i.x,i.z,a.index).offset)>lI)&&dI(e,t)}function dI({car:e,racer:t,steering:n,duel:r},i){n.lane=null,n.wide=0,r.lane=null;let a=e=>i.rocks?.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<11),o=t.along,s=Z(i,o);for(let e=0;e<6&&a(s);e++)s=Z(i,o+=7);Object.assign(e,{...s,vx:0,vz:0,turn:0,speed:0}),cF(e,i.ground),t.stuck=0}function fI(e,t,n,r=.035){e.setTargetAtTime(t,n,r)}function pI(e,t){let n=e.createGain();return n.gain.value=0,n.connect(t),n}function mI(e,t=!1){let n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0),i=1;for(let n=0;n<r.length;n++)t&&(i=Math.random()<24/e.sampleRate?Math.random():i*.993),r[n]=(2*Math.random()-1)*i;return n}function hI(e,t,n,r,i=.8){let a=e.createBufferSource(),o=e.createBiquadFilter(),s=pI(e,t);return a.buffer=n,a.loop=!0,o.type=`bandpass`,o.frequency.value=r,o.Q.value=i,a.connect(o).connect(s),a.start(0,Math.random()*n.duration),{gain:s.gain,frequency:o.frequency}}function gI(e,t,n,r,i){let a=pI(e,t);return a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(r,n+.008),a.gain.exponentialRampToValueAtTime(1e-4,n+i),a.gain.linearRampToValueAtTime(0,n+i+.01),a}function _I(e,t,n,r,i,a,o=r){let s=e.createOscillator();s.frequency.setValueAtTime(r,n),s.frequency.exponentialRampToValueAtTime(o,n+i),s.connect(gI(e,t,n,a,i)),s.start(n),s.stop(n+i+.02)}var vI={formula:{idle:115,peak:495,gears:[19,34,49,65,81,100]},"stock-car":{idle:52,peak:195,gears:[18,35,54,75,96]},truck:{idle:38,peak:126,gears:[12,24,38,53,72]},kart:{idle:90,peak:340,gears:[13,27,43]}};function yI(e,t,n){let r=e.createOscillator(),i=e.createOscillator(),a=e.createBiquadFilter(),o=pI(e,t);return r.type=`sawtooth`,i.type=`triangle`,r.detune.value=i.detune.value=n,a.type=`lowpass`,a.Q.value=-4,r.connect(a),i.connect(a),a.connect(o),r.start(),i.start(),(e,t,n=1)=>{if(!e)return fI(o.gain,0,t);let s=function(e,t){let{idle:n,peak:r,gears:i}=vI[e],a=Math.abs(t),o=i.findIndex(e=>a<e);if(o<0)return r;let s=o===0?0:i[o-1],c=o===0?n:r*.65;return c+(r-c)*(a-s)/(i[o]-s)}(e.kind,e.speed),c=e.push>0,l=e.kind===`truck`?.91:e.kind===`stock-car`?.5:1.99;fI(r.frequency,s,t),fI(i.frequency,s*l,t),fI(a.frequency,s*(c?3:2)+100,t),fI(o.gain,e.wrecked?0:n*(c?.065:.032),t,.06)}}function bI({field:e,players:t},n){let r=t[n].car;return e.map(({car:e})=>({car:e,meters:Math.hypot(e.x-r.x,e.z-r.z)})).filter(({car:e,meters:t})=>!e.wrecked&&t<60).sort((e,t)=>e.meters-t.meters).slice(0,2)}var xI=e=>Math.max(.13,5/Math.abs(e)),SI=e=>.12+.95*(1-e)**2,CI=e=>Math.sin(2*Math.PI*e);function wI(e,t){let n=t.getChannelData(0);function r(t,r,i=24e3){let a=e.createBuffer(1,Math.ceil(t*i),i),o=a.getChannelData(0);for(let e=0;e<o.length;e++){let a=e/i;o[e]=r(a,n[e])*Math.min(1,a*850,(t-a)*150)}return a}return{clip:r,bells:function(e,t,n){return r(t*(e.length-1)+.38,r=>{let i=Math.min(e.length-1,Math.floor(r/t)),a=r-i*t,o=i===e.length-1?.38:t,s=e[i]*a;return n*(CI(s)+.22*CI(2*s))*Math.min(1,a*250,(o-a)*100)*Math.exp(-4*a/o)})}}}var TI=(e,t)=>eL(e,function(e,t){let{clip:n,bells:r}=wI(e,t);function i(e){let t=0;return n(1.05,(n,r)=>{t+=.24*(r-t);let i=0;for(let t=1;t<=16;t++){let r=(e?290:175)+t*7.3,a=t*t*.31+r*n*(1+(e?.18:-.22)*n)+.18*CI((3+t/7)*n);i+=CI(a)+.55*CI(2*a)}return(e?2:3)*(.008*i+(e?.16:.08)*t)*Math.min(1,n*6)*(1-n/1.05)},12e3)}return{bang:n(.28,(e,t)=>.52*t*Math.exp(-29*e)+.21*CI(210*e-340*e*e)*Math.exp(-20*e)),flap:n(.095,(e,t)=>(.12*CI(162*e-620*e*e)+.04*t)*Math.exp(-38*e)),tick:n(.04,e=>.13*CI(1280*e)*Math.exp(-115*e)),gun:n(.29,(e,t)=>{let n=Math.exp(e%.034*-140);return(.15*t+.1*CI(245*e+125*e*e))*(.22+n)}),crash:n(.55,(e,t)=>{let n=CI(326*e)+CI(503*e)+CI(1178*e),r=CI(1260*e-580*e*e+.34*CI(23*e));return .29*t*Math.exp(-23*e)+.052*n*Math.exp(-14*e)+.043*r*(1-e/.55)}),oh:i(!1),cheer:i(!0),go:r([640,960],.075,.13),first:r([587,740,880,1175],.095,.12),second:r([440,587],.095,.075),green:r([392,784,1568],.075,.17),overtime:r([494,370,494],.15,.14)}}(e,t)),EI=(e,t)=>eL(e,function(e,t){let{clip:n,bells:r}=wI(e,t),i=0;return{full:r([1320,1760],.045,.105),boost:n(.48,(e,t)=>{i+=(.08+e)*(t-i);let n=CI(240*e+830*e*e);return(.29*i+.073*n)*Math.min(1,e*18)*(1-e/.48)}),empty:n(.14,e=>.075*CI(720*e-1500*e*e)*Math.exp(-24*e)),pass:r([660,830,990],.067,.135),lost:r([330,247],.09,.078),lap:r([784,1047,1319,1568],.09,.14)}}(e,t));function eL(e,t){let n=new Set;return{play:function({sound:r,level:i=1,rate:a=1},o,s){let c=e.createBufferSource();if(c.buffer=t[r],c.playbackRate.value=a,i===1)c.connect(o);else{let t=e.createGain();t.gain.value=i,c.connect(t).connect(o)}n.add(c),c.onended=()=>n.delete(c),c.start(s),c.stop(s+c.buffer.duration/a)},stop:function(){for(let e of n)e.stop();n.clear()}}}function tL(e){let t=e.createDynamicsCompressor();t.connect(e.destination);let n=pI(e,t),r=mI(e),i=mI(e,!0),a=[-1,1].map(t=>function(e,t,n,r,i){let a=e.createStereoPanner(),o=pI(e,t);a.pan.value=i*.32,a.connect(o);let s=yI(e,a,i*6),c=hI(e,a,n,900,12),l=hI(e,a,n,320),u=hI(e,a,r,1650),d=0,f=null,p=0,m=0,h=0,g=!1,_=!1;return{update:function({car:t,racer:r,pocket:v},y,b,x,S,C){fI(o.gain,x&&i>0?0:1,y),fI(a.pan,x?0:i*.32,y),s(t,y);let w=t.wrecked||t.air>.12?0:Math.min(1,Math.abs(t.speed)/16);if(fI(c.frequency,780+550*t.slide,y),fI(c.gain,.48*t.slide*w,y),fI(l.gain,t.onGrass?.28*w:0,y),fI(u.gain,t.burning>0?.52:0,y),b){let i=t.bump-d;!S&&i>.5&&_I(e,a,y,155,.32,Math.min(.28,.06+i*.02),46),!g&&t.wrecked>0&&function(e,t,n,r){_I(e,t,r,145,.65,.38,32);let i=e.createBufferSource(),a=e.createBiquadFilter();i.buffer=n,a.frequency.setValueAtTime(4200,r),a.frequency.exponentialRampToValueAtTime(180,r+.7),i.connect(a).connect(gI(e,t,r,.85,1.6)),i.start(r),i.stop(r+1.65)}(e,a,n,y),!f&&v.holding&&[780,980,1240].forEach((t,n)=>_I(e,a,y+n*.07,t,.12,.13)),v.rocket>m&&_I(e,a,y,190,1.5,.26,900),f===`repair`&&!v.holding&&[320,320,480].forEach((t,n)=>_I(e,a,y+n*.11,t,.09,.22)),v.parachute>p&&_I(e,a,y,900,.7,.2,180),v.shield>h&&_I(e,a,y,420,.5,.18,1100),!C&&!_&&r.finished!==null&&(_I(e,a,y,660,.32,.16),_I(e,a,y+.09,990,.5,.16))}d=t.bump,f=v.holding,p=v.parachute,m=v.rocket,h=v.shield,g=t.wrecked>0,_=r.finished!==null},pan:a}}(e,n,r,i,t)),o=hI(e,n,r,3400),s=hI(e,n,r,240),c=pI(e,t);c.gain.value=1;let l=null,u,d=!1,f=0,p=[],m,h,g=a.map(()=>[]),_,v,y;function b(){e.state===`suspended`&&e.resume().catch(()=>{})}function x(){if(m?.stop(),h?.stop(),d)for(let t of g)for(let n of t)n(void 0,e.currentTime);y=void 0,_=void 0,d&&fI(n.gain,0,e.currentTime,.006),d=!1}return document.addEventListener(`visibilitychange`,x),window.addEventListener(`pointerdown`,b),window.addEventListener(`keydown`,b),{update:function(t){if(e.state===`suspended`){let e=Object.entries(t.controls.down).flatMap(([e,t])=>t.map(t=>e+`:`+t));e.some(e=>!p.includes(e))&&b(),p=e}let i=t.paused||!!t.controls.touch?.upright;(function(t){if(!t||e.state!==`running`||document.hidden){l=null;return}let n=performance.now()/1e3,r=e.currentTime;l===null?[523,659,784,1047].forEach((t,n)=>_I(e,c,r+n*.14,t,n===3?.9:.22,.2)):uM(l,n)&&(_I(e,c,r,120,.55,.3,38),_I(e,c,r+.05,1900,.25,.02,700)),l=n})(t.phase===`results`);let S=t.phase===`countdown`&&!t.briefing?Math.ceil(t.countdown):0;if(e.state!==`running`||document.hidden||i||t.phase===`menu`||t.phase===`results`){t.phase===`menu`||t.phase===`results`?u=void 0:(document.hidden||i)&&(u=S),x();return}let C=e.currentTime,w=t.conditions.weather;d||fI(n.gain,1,C,.012),fI(o.gain,w.rain*85e-5,C,.3),fI(s.gain,w.wind*.002,C,.3),fI(s.frequency,170+w.wind*3,C,.3);let T=function(e,t){return t>0&&t!==e?520:t===0&&e!==void 0&&e>0?1040:0}(u,S);T&&(d||S>0)&&_I(e,n,C,T,S?.32:.65,.18);let E=t.controls.alone&&!t.watch,D;if(ej[t.series]){v??=TA[xA[t.series].map].create(),m??=TI(e,r);let i=function(e,t,n){let{emergencies:r,players:i,seconds:a,series:o}=e,{pileUp:s,paceCar:c,overtime:l}=r,u=[],d=e.controls.alone&&!e.watch?i.slice(0,1):i,f=d.map((r,i)=>function(e,t,n,r,i){let{series:a,emergencies:o,seconds:s}=e,{car:c,pit:l,racer:u}=e.players[n],d=tj[a],f=!!d?.isBurst(c),p=d&&l.lane?.step===`standing`?Math.ceil(4*l.changing/3):0,m=o.pileUp.nerves[n],h=m>0&&ej[a]?.sign(o,n,u.along,t)?.kind===`nervous`,g=r?.flapAt??s,_=r?.tickAt??s;return r&&(f&&!r.burst&&i.push({sound:`bang`,player:n}),p&&p!==r.gun&&i.push({sound:`gun`,player:n,rate:1+p*.025}),r.gun&&!l.changing&&i.push({sound:`go`,player:n}),f&&r.burst&&!c.wrecked&&c.air<=.12&&s-g>=xI(c.speed)&&(i.push({sound:`flap`,player:n}),g=s),h&&s-_>=SI(m)&&(i.push({sound:`tick`,player:n}),_=s)),{burst:f,gun:p,flapAt:r?.burst&&f?g:s,tickAt:h?_:s}}(e,t,i,n?.sides[i],u)),p=nj[o]?.over(i.map(e=>e.racer),fj(o,e.totalLaps))??[],m=c?.green,h=s.seconds===null?null:s.crashed,g=a;if(n&&ej[o]&&(n.green===null&&typeof m==`number`&&u.push({sound:`green`},{sound:`cheer`}),!n.overtime&&l>0&&u.push({sound:`overtime`}),h!==null)){let e=n.crashed===null;if(n.crashed===null||h>n.crashed&&a-n.crashAt>=.1){let n=d.map(({racer:e})=>function(e,t,n){let r=Math.abs(e-t)%n;return .12+.88/(1+(Math.min(r,n-r)/85)**2)}(e.along,s.along,t.length));e&&u.push({sound:`oh`,level:Math.max(...n)}),n.forEach((e,t)=>u.push({sound:`crash`,player:t,level:e,rate:.9+s.crashed%4*.07}))}else h=n.crashed,g=n.crashAt}if(n&&p.length>n.stages){let e=p.at(-1).winner;d.forEach((t,n)=>u.push({sound:e===n?`first`:`second`,player:n}))}return{cues:u,heard:{sides:f,green:m,overtime:l,stages:p.length,crashed:h,crashAt:g}}}(t,v,y);y=i.heard,D=i.cues;for(let e of D)m.play(e,e.player===void 0?n:a[e.player].pan,C)}else y=void 0;if(oj[t.series]){let n=function(e,t){let{players:n,seconds:r,qualifying:i}=e,a=[],o=e.controls.alone&&!e.watch?n.slice(0,1):n,s=t&&t.qualifying===!!i&&t.seconds<=r;return{cues:a,heard:{sides:o.map(({duel:n,racer:o,pit:c,car:l},u)=>{let d=s?t.sides[u]:void 0,{boosting:f,passed:p,streak:m,inFront:h}=n,g=n.charge===1,_=i?i.times[u]!==null||i.board!==null:o.finished!==null,v=d?.lowAt??-1/0,y=d?.boostAt??-1/0;return d&&oj[e.series]&&!d.done&&(i&&_?a.push({player:u,sound:`lap`}):_||c.lane||l.wrecked||(g&&!d.full&&a.push({player:u,sound:`full`}),f&&!d.boosting&&(!e.computers[u]||r-y>.5)&&a.push({player:u,sound:`boost`}),d.boosting&&!f&&!n.charge&&a.push({player:u,sound:`empty`}),!i&&p!==null&&(p<(d.passed??1/0)||m>d.streak)&&a.push({player:u,sound:`pass`,rate:1+(m-1)/(m+5)}),!i&&r-v>=2&&h.some(e=>d.behind.includes(e))&&(a.push({player:u,sound:`lost`}),v=r))),f&&(y=r),{full:g,boosting:f,passed:p,streak:m,done:_,behind:i?[]:function(e,t){let n=e.players[t];return n.pit.lane||n.car.wrecked||n.racer.finished!==null?[]:[...e.players,...e.field].flatMap(({racer:e,pit:r,car:i},a)=>a!==t&&!r.lane&&!i.wrecked&&e.finished===null&&e.along<=n.racer.along?[a]:[])}(e,u),lowAt:v,boostAt:y}}),seconds:r,qualifying:!!i}}}(t,_);_=n.heard,h??=EI(e,r);for(let e of n.cues)h.play(e,a[e.player].pan,C)}else _=void 0;a.forEach((n,r)=>{let i=D?.some(e=>e.sound===`bang`&&e.player===r);if(n.update(t.players[r],C,d,E,!!i,!!t.qualifying),!_||E&&r)return;let a=bI(t,r);for(;g[r].length<a.length;)g[r].push(yI(e,n.pan,g[r].length?17:-17));g[r].forEach((e,t)=>{let n=a[t];e(n?.car,C,n?.35*(1-n.meters/60)**2:0)})});let O=t.emergencies.stages.filter((e,t)=>e===`warned`&&!(E&&t)).length+(t.emergencies.paceCar?.green===null?3:0);d&&O>f&&[880,660,880,660].forEach((t,r)=>_I(e,n,C+r*.13,t,.12,.2)),f=O,d=!0,u=S},dispose:function(){document.removeEventListener(`visibilitychange`,x),window.removeEventListener(`pointerdown`,b),window.removeEventListener(`keydown`,b),x(),setTimeout(()=>void e.close().catch(()=>{}),70)}}}var nL=`project-racing-state`,rL=function(e){let t=sessionStorage.getItem(nL);sessionStorage.removeItem(nL);let n=t&&JSON.parse(t);return n?function(e){e.map===`map-2`&&(e.series=`nascar`),delete e.map,e.watch=!!e.watch,e.watch&&(e.computers=e.computers.map(e=>e??SN())),xA[e.series]||(e.series=`formula`);let{climate:t}=xA[e.series];t===`steady`&&e.conditions.weather.climate!==t&&(e.conditions=bN(t)),e.conditions.weather.climate=t;for(let t of e.players){let{car:n,pit:r}=t;t.autopilot=_j(e.series,t.autopilot),n.kind=xA[e.series].car,Eb.includes(n.tire)||(n.tire=`dry`),r.next!==null&&r.next!==`service`&&!d8.includes(r.next)&&(r.next=null),r.lane&&e.phase!==`race`&&(r.lane=null)}if(e.emergencies.paceCar&&(e.emergencies.paceCar.leader??=0),xA[e.series].traffic||(e.traffic=[]),lj[e.series]||(e.field=[]),uj[e.series]||(e.rivals=[]),!xA[e.series].boxes){e.items=pk();for(let t of e.players)t.pocket=fk()}for(let t of[...e.traffic,...e.field,...e.rivals])t.car=fP(t.car,xj(0,0,0,t.car.kind));return e}(fP(n,e)):e}(dP(TA.circuit.create()));(navigator.maxTouchPoints>0&&matchMedia(`(pointer: coarse)`).matches||location.search.includes(`touch`))&&(rL.controls.touch||(rL.brightness=1),function(e){e.touch??={fingers:{},steer:0,ownGas:!0,upright:!1},O(e,!0)}(rL.controls)),function(e){let t=t=>{t.ctrlKey||t.metaKey||t.altKey||((t.code.startsWith(`Arrow`)||t.code===`Space`)&&t.preventDefault(),t.repeat||e.taps.push(t.code),e.held[t.code]=!0,e.lost!==null&&T(e,e.lost).includes((e=>x.findIndex(({choices:t,...n})=>[...t,...Object.values(n)].includes(e)))(t.code))&&(e.lost=null))},n=t=>{e.held[t.code]=!1},r=()=>{e.held={}};addEventListener(`keydown`,t),addEventListener(`keyup`,n),addEventListener(`blur`,r);let i=e.touch&&function(e,t){let n=t=>{if(e.fingers[t.pointerId]!==`steer`)return;let n=document.querySelector(`[data-touch=steer]`)?.getBoundingClientRect();n?.width&&(e.steer=function(e,t,n){let r=(e-t-n/2)/(n/2);return Math.sign(r)*K((Math.abs(r)-.12)/.68)}(t.clientX,n.left,n.width))},r=r=>{let i=r.target.closest?.(`[data-touch]`)?.dataset.touch;if(i){if(i===`steer`)for(let[t,n]of Object.entries(e.fingers))n===i&&delete e.fingers[Number(t)];e.fingers[r.pointerId]=i,n(r),t(i)}},i=t=>{delete e.fingers[t.pointerId]},a=()=>{e.fingers={}},o=()=>{e.upright=innerHeight>innerWidth},s=e=>e.preventDefault();return addEventListener(`pointerdown`,r),addEventListener(`pointermove`,n),addEventListener(`pointerup`,i),addEventListener(`pointercancel`,i),addEventListener(`blur`,a),addEventListener(`resize`,o),addEventListener(`contextmenu`,s),a(),o(),()=>{removeEventListener(`pointerdown`,r),removeEventListener(`pointermove`,n),removeEventListener(`pointerup`,i),removeEventListener(`pointercancel`,i),removeEventListener(`blur`,a),removeEventListener(`resize`,o),removeEventListener(`contextmenu`,s)}}(e.touch,t=>{e.taps.push(`touch:`+t),e.lost=null});return()=>{i?.(),removeEventListener(`keydown`,t),removeEventListener(`keyup`,n),removeEventListener(`blur`,r)}}(rL.controls);var iL=function(){let e;try{return e=new AudioContext,tL(e)}catch{return e?.close().catch(()=>{}),{update(e){},dispose(){}}}}(),aL=oL();tI(rL,aL.track)||TF(rL,aL.track);function oL(){let e=rL.series,{map:t}=xA[e],n=TA[t].create();return{name:e,track:n,screen:function(e,t,n,r){let{car:i,map:o}=xA[t],{VIEW:s}=wA[i],l=document.createElement(`div`);l.className=`screen`;let d=new dy({antialias:!0,powerPreference:`high-performance`});d.shadowMap.enabled=!0,d.shadowMap.type=1,d.toneMapping=4,d.toneMappingExposure=1.02;let f=document.createElement(`div`);f.className=`split`;let p=function(){let e=document.createElement(`div`);e.className=`conditions-bar`;let t=e=>`<div class="row"><span>`+e+`</span><i class="meter `+e.toLowerCase()+`"><b></b></i><span class="value"></span></div>`;e.innerHTML=`<section class="now"><svg viewBox="0 0 100 100" aria-hidden="true"></svg><div><strong></strong><time></time></div></section><section class="air"><div class="line"><span>Air</span><span class="temperature"></span></div><div class="line"><span>Humidity</span><span class="humidity"></span></div><i class="meter"><b></b></i></section><section class="forecast"><em><strong>Forecast</strong>next minute</em><div>`+t(`Fog`)+t(`Rain`)+t(`Wind`)+`</div></section><section class="road"><div class="line"><span>Road</span><strong></strong></div><i class="meter"><b></b></i><div class="line small"><span class="ground">Asphalt</span><span class="asphalt"></span></div></section>`;let n=t=>e.querySelector(t),r=n(`.now svg`),i=n(`.now strong`),a=n(`.now time`),o=n(`.temperature`),s=n(`.humidity`),c=n(`.air b`),l=n(`.road strong`),u=n(`.road b`),d=n(`.asphalt`),f=[`fog`,`rain`,`wind`].map(e=>({kind:e,bar:n(`.`+e+` b`),value:n(`.`+e+` + .value`)})),p=[...e.querySelectorAll(`.row > span:first-child`)],m=n(`.ground`),h=``,g=(e,t)=>{e.textContent!==t&&(e.textContent=t)};return{root:e,update:function({weather:e,forecast:t,road:n}){let{wetness:_,temperature:v}=n,y=e.climate===`desert`,b=_y(e);g(p[0],y?`Sand`:`Fog`),p[1].parentElement.hidden=y,g(m,y?`Ground`:`Asphalt`),b!==h&&(h=b,r.innerHTML=iN[aN(b)]),g(i,b),g(a,function(e){let t=Math.floor(e*12)*5;return Math.floor(t/60)+`:`+String(t%60).padStart(2,`0`)}(e.hour)),g(o,Math.round(t.temperature)+` °C`),g(s,Math.round(t.humidity)+`%`),c.style.width=t.humidity+`%`;for(let{kind:e,bar:n,value:r}of f)n.style.width=t[e]+`%`,g(r,String(Math.round(t[e])));g(l,y?`Sand`:nN(n)),l.dataset.wet=String(_>=12),u.style.width=_+`%`,g(d,Math.round(v)+` °C`)}}}(),m=[0,1].map(wP),h=function(){let e=document.createElement(`div`);e.className=`menu`;let t=e=>`<section class="player" data-player="`+e+`" style="--player:`+gP[e]+`"><div class="face"></div><div><h2>Player `+(e+1)+`</h2><p class="driver"></p></div><div class="keys" aria-label="Keys to drive">`+TP[e].map(e=>`<kbd>`+e+`</kbd>`).join(``)+`</div><div class="triggers"><span><kbd>RT</kbd> Gas</span><span><kbd>LT</kbd> Brake</span></div><div class="pad"><p></p>`+eF(e?`leave1`:`leave0`,`Remove`)+`</div></section>`;e.innerHTML=`<h1>Project Racing</h1><div class="setup">`+t(0)+`<section class="middle">`+eF(`play`,`Play`,`play`)+`<fieldset class="people"><legend>Players</legend>`+eF(`players1`,`1`)+eF(`players2`,`2`)+`</fieldset><div class="pair">`+eF(`championship`,`Championship`)+eF(`watch`,`Watch`)+`</div><fieldset class="races"><legend>Race</legend>`+SA.map(e=>eF(e,xA[e].title)).join(``)+`</fieldset><fieldset class="laps-choice"><legend>Laps</legend>`+EP.map(e=>eF(e===5?`laps5`:`laps10`,String(e))).join(``)+`</fieldset>`+eF(`swap`,`Swap animals`)+eF(`controllers`,`Controllers <b></b>`,`controllers`)+`<p class="hint"><kbd class="a">A</kbd> Press <kbd>Stick</kbd> Move</p></section>`+t(1)+`</div>`;let n=e.querySelector(`.controllers`),r=[...e.querySelectorAll(`[data-press^=laps]`)],i=[...e.querySelectorAll(`.people button`)],a=[...e.querySelectorAll(`.races button`)];n.role=`switch`;let o=[...e.querySelectorAll(`.player`)].map(e=>({element:e,remove:e.querySelector(`.pad button`),title:e.querySelector(`h2`),face:e.querySelector(`.face`),driver:e.querySelector(`.driver`),pad:e.querySelector(`.pad p`)})),s=``;return{root:e,update:function({players:t,totalLaps:c,series:l,controls:{controllersOn:u,seats:d,alone:f}}){let p=JSON.stringify([t.map(e=>e.driver),c,l,u,d,f]);p!==s&&(s=p,o.forEach(({element:e,remove:n,title:r,face:i,driver:a,pad:o},s)=>{let c=d[s]!==null,l=d.indexOf(null)===s;i.innerHTML=o2(t[s].driver,gP[s]),a.textContent=r2[t[s].driver],r.textContent=f&&s?`Computer`:`Player `+(s+1),e.dataset.computer=String(f&&s===1),e.dataset.connected=String(c),o.textContent=c?`Controller connected. Steer with the left stick`:u?l?`Press any button on a controller to connect it`:`Connect player 1 first`:`Controllers are off`,n.hidden=!c}),n.ariaChecked=String(u),n.querySelector(`b`).textContent=u?`on`:`off`,e.querySelector(`.laps-choice`).hidden=!!xA[l].parts,i.forEach((e,t)=>{e.ariaPressed=String(f===(t===0))}),a.forEach(e=>{e.ariaPressed=String(e.dataset.press===l)}),r.forEach((e,t)=>{e.ariaPressed=String(EP[t]===c),e.textContent=String(fj(l,EP[t]))}))}}}(),g=function(){let e=document.createElement(`div`);e.className=`dialog`,e.innerHTML=`<div><h2>Paused</h2>`+eF(`resume`,`Continue`,`play`)+eF(`fullScreen`,`Full screen`)+eF(`brightness`,`Brightness <b></b>`)+eF(`openMenu`,`Back to menu`)+`<p class="hint"><kbd class="a">A</kbd> Press <kbd>Stick</kbd> Move</p></div>`;let t=e.querySelector(`[data-press=brightness] b`);return{root:e,update({brightness:e}){let n=Math.round(e*100)+`%`;t.textContent!==n&&(t.textContent=n)}}}(),_=function(){let e=document.createElement(`div`);e.className=`dialog results`,e.innerHTML=`<div><h2></h2><p></p><table><thead></thead><tbody></tbody></table><div class="points"></div><footer>`+eF(`play`,`Race again`,`play`)+eF(`next`,`Next race`,`play`)+eF(`championship`,`New championship`,`play`)+eF(`openMenu`,`Back to menu`)+`</footer><p class="hint"><kbd class="a">A</kbd> Press <kbd>Stick</kbd> Move</p></div>`;let t=``,n=e.querySelector(`.points`),r=[...e.querySelectorAll(`button.play`)];return{root:e,update:function(i){let{players:a,totalLaps:o,series:s,championship:c}=i,l=fj(s,o),u=pj(i),d=mj(s),f=JSON.stringify([s,a.map(e=>[e.driver,e.racer.laps]),c,innerWidth,innerHeight]);if(f===t)return;t=f;let[p,m]=dx(a.map(e=>e.racer)),h=a[p],g=lP(i).map(e=>ux(e)??1/0),_=Math.min(...g),v=g.indexOf(_),y=dx(lP(i)),b=a.map((e,t)=>y.indexOf(t)+1),x=y.length,S=b[p]===1&&b[m]===2&&h.racer.finished!==null&&a[m].racer.finished!==null?a[m].racer.finished-h.racer.finished:null;e.querySelector(`h2`).textContent=yM(i).final?r2[a[yM(i).player].driver]+` is the champion!`:b[p]>1?r2[h.driver]+` is number `+b[p]+` of `+x+`!`:r2[h.driver]+` wins!`,e.querySelector(`p`).textContent=(S===null?``:`By `+S.toFixed(2)+` seconds. `)+(Number.isFinite(_)?`Fastest `+d.toLowerCase()+`: `+(a[v]?r2[a[v].driver]:`car `+(v-a.length+1))+`, `+fx(_):``);let C=iF(i);for(let e of r)e.hidden=e.dataset.press!==C;let w=nj[s],T=a.map(e=>e.racer);if(n.hidden=!c&&!w,!c&&w){let e=w.points(T,l);n.innerHTML=`<h3>`+xA[s].title+` points</h3>`+gM(T).map(({place:t,fastestLap:n},r)=>`<span style="--player:`+gP[r]+`"><b>`+(t+e[r]+n)+`</b> `+r2[a[r].driver]+` <small class="parts">Race `+t+`, stages `+e[r]+(n?`, fastest lap `+n:``)+`</small></span>`).join(``)}c&&(n.innerHTML=`<h3>`+aF(c)+`</h3>`+a.map((e,t)=>`<span style="--player:`+gP[t]+`"><b>`+c.points[t]+`</b> `+r2[e.driver]+` <small>+`+c.added[t]+`</small></span>`).join(``)+(c.round===fM-2?`<p>The last race counts double!</p>`:``));let E=u>10?2:1,D=Math.ceil(u/E),O=e=>`<tr>`+Array.from({length:E},(t,n)=>e(n)).join(``)+`</tr>`;e.querySelector(`thead`).innerHTML=O(()=>`<th></th>`+a.map((e,t)=>`<th><div class="face">`+o2(e.driver,gP[t])+`</div>`+r2[e.driver]+`</th>`).join(``)),e.querySelector(`tbody`).innerHTML=Array.from({length:D},(e,t)=>O(e=>{let n=t+e*D;return n>=u?`<td></td>`.repeat(3):`<th>`+d+` `+(n+1)+`</th>`+a.map(e=>`<td`+(e.racer.laps[n]===_?` class="best"`:``)+`>`+fx(e.racer.laps[n]??null)+`</td>`).join(``)})).join(``)+`<tr class="total">`+`<td></td>`.repeat((E-1)*3)+`<th>Total</th>`+a.map(e=>`<td>`+fx(e.racer.finished)+`</td>`).join(``)+`</tr>`+(x>a.length?`<tr class="total">`+`<td></td>`.repeat((E-1)*3)+`<th>Place</th>`+b.map(e=>`<td>`+e+` of `+x+`</td>`).join(``)+`</tr>`:``);let k=e.firstElementChild;k.style.zoom=`1`;let A=k.offsetHeight;A===0?t=``:k.style.zoom=String(Math.min(1,innerHeight*.96/A))}}}(),v=function(){let e=document.createElement(`div`);e.className=`fps`,e.innerHTML=`<strong>–</strong> FPS<br><span></span>`;let t=e.querySelector(`strong`),n=e.querySelector(`span`),r=0,i=0,a=0,o=0;return{root:e,count:function(s){if(!i||s-i>1){r=i=s,a=o=0;return}if(a++,o=Math.max(o,s-i),i=s,s-r<.5)return;let c=Math.round(a/(s-r));t.textContent=String(c),n.textContent=`longest wait `+Math.round(o*1e3)+` ms`,e.dataset.speed=c<24?`bad`:c<28?`slow`:`good`,r=s,a=o=0}}}(),y=document.createElement(`div`),b=m.map((t,n)=>function(e,t){let n=e.finish?Math.round(e.finish/e.step):e.count,r=e.x.slice(0,n),i=e.z.slice(0,n),a=Math.min(...r),o=Math.min(...i),s=Math.max(...r)-a,c=Math.max(...i)-o,l=100/Math.max(s,c),u=(e,t)=>[50+(e-a-s/2)*l,50+(t-o-c/2)*l].map(e=>e.toFixed(1)).join(` `),d=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);d.classList.add(`mini-map`),d.setAttribute(`viewBox`,`-8 -8 116 116`),d.setAttribute(`role`,`img`),d.setAttribute(`aria-label`,`Map of the track`);let f=`M`+Array.from({length:Math.floor(n/8)},(e,t)=>u(r[t*8],i[t*8])).join(`L`)+(e.finish?``:`Z`),p=5/l,m=-e.dz[0]*p,h=e.dx[0]*p;d.innerHTML=`<path class="edge" d="`+f+`"/><path class="way" d="`+f+`"/><path class="line" d="M`+u(r[0]-m,i[0]-h)+`L`+u(r[0]+m,i[0]+h)+`"/><g></g><g class="warning" visibility="hidden"><path d="M0-11 11 8H-11Z"/><path d="M0-4V2M0 5v.1"/></g>`+[1-t,t].map(e=>`<circle r="`+(e===t?7:5)+`" fill="`+gP[e]+`"/>`).join(``);let[g,_]=d.querySelectorAll(`:scope > circle`),v=d.querySelector(`g`),y=d.querySelector(`.warning`);return{root:d,update:function({players:n,traffic:r,field:i,rivals:a,qualifying:o,emergencies:{now:s,paceCar:c}}){let l=s?s.along+s.length/2:c?.along;if(y.setAttribute(`visibility`,l===void 0?`hidden`:`visible`),l!==void 0){let t=Math.floor(l/e.step)%e.count;y.setAttribute(`transform`,`translate(`+u(e.x[t],e.z[t])+`)`)}let d=[...r,...o?[]:i,...a];v.childElementCount!==d.length&&(v.innerHTML=`<circle class="rival" r="3"/>`.repeat(d.length)),d.forEach(({car:e},t)=>v.children[t].setAttribute(`transform`,`translate(`+u(e.x,e.z)+`)`)),_.setAttribute(`transform`,`translate(`+u(n[t].car.x,n[t].car.z)+`)`),g.setAttribute(`transform`,`translate(`+u(n[1-t].car.x,n[1-t].car.z)+`)`)}}}(e,n));m.forEach((e,t)=>e.root.append(b[t].root));let x=ej[t]?m.map((n,r)=>{let i=function(e,t,n){let r=ej[t],i=document.createElement(`div`);i.className=`emergency-sign`,i.innerHTML=`<div class="clear">Track clear</div><div class="alarm" role="status"><b>!</b><div><strong></strong><span></span></div><i><u></u></i><em></em></div>`;let a=e=>i.querySelector(e),o=a(`strong`),s=a(`span`),c=a(`u`),l=a(`em`),u=(e,t)=>{e.textContent!==t&&(e.textContent=t)};return{root:i,update:function(t){let a=r?.sign(t.emergencies,n,t.players[n].racer.along,e);if(i.dataset.alarm=String(!!a),i.dataset.kind=a?.kind??``,!a)return;let{meters:d}=a,f=t=>(t/e.halfWidth+1)*50;u(o,a.title),u(s,a.advice),u(l,d===null?``:d>0?Math.ceil(d/10)*10+` m`:`Now!`),c.dataset.kind=a.kind,c.style.left=Math.max(0,f(a.left))+`%`,c.style.right=Math.max(0,100-f(a.right))+`%`}}}(e,t,r);return n.root.append(i.root),i}):[],S=xA[t].navigation?m.map((t,n)=>{let r=function(e,t){let n=document.createElement(`div`);n.className=`navigation`,n.innerHTML=`<div class="compass"><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><g class="dial">`+[`N`,`E`,`S`,`W`].map((e,t)=>`<text y="-31" transform="rotate(`+t*90+`)"`+(t?``:` class="north"`)+`>`+e+`</text>`).join(``)+`</g><path class="needle" d="M0-27 14 15 0 7-14 15Z"/></svg><div role="status"><strong></strong><span></span></div></div><canvas width="300" height="300" role="img" aria-label="Map of what is near you"></canvas>`;let r=e=>n.querySelector(e),i=r(`.compass`),a=r(`.dial`),o=r(`.needle`),s=r(`strong`),c=r(`.compass span`),l=r(`canvas`).getContext(`2d`),u=(e,t)=>{e.textContent!==t&&(e.textContent=t)};function d({x:t,z:n},r){let i=(e.shortcuts??[]).find(r=>g3(e,{x:t,z:n})&&Math.abs(m3(r,{x:t,z:n}).offset)<=r.halfWidth+2);return i?h3(i,Math.min(i.length,m3(i,{x:t,z:n}).along+55),0):Z(e,Math.min(r+55,e.finish??1/0))}function f({players:n}){let r=n[t].car,{index:i}=n[t].racer,a=Math.sin(r.heading),o=Math.cos(r.heading),s=300/285,c=(e,t)=>{let n=e-r.x,i=t-r.z;return[150+(i*a-n*o)*s,198-(n*a+i*o)*s]},u=(e,t,n,r=[])=>{l.strokeStyle=t,l.lineWidth=n,l.setLineDash(r),l.beginPath(),e.forEach(([e,t],n)=>n?l.lineTo(e,t):l.moveTo(e,t)),l.stroke()},d=(e,t,n,r,i=!0)=>{let[a,o]=c(e,t);a<-9||o<-9||a>309||o>309||(l.fillStyle=r,l.beginPath(),l.arc(a,o,n,0,7),l.fill(),i&&(l.strokeStyle=`#1f2740`,l.lineWidth=3,l.setLineDash([]),l.stroke()))};l.fillStyle=`#efc27a`,l.fillRect(0,0,300,300),l.lineCap=l.lineJoin=`round`;for(let{x:t,z:n,radius:r}of e.solids??[])d(t,n,Math.max(2,r*s),`#b98550`,!1);let f=Math.round((e.finish??e.length)/e.step),p=[],m=i>f+400?i-e.count:i;for(let t=Math.max(-40,m-220);t<=Math.min(f,m+330);t+=6){let n=(t+e.count)%e.count;p.push(c(e.x[n],e.z[n]))}let h=(e.shortcuts??[]).map(e=>[c(e.x,e.z),c(e.x+e.dx*e.length,e.z+e.dz*e.length)]);for(let e of h)u(e,`#1f2740`,13);u(p,`#1f2740`,e.halfWidth*2*s+7);for(let e of h)u(e,`#ffd21f`,8,[14,12]);u(p,`#fff8ec`,e.halfWidth*2*s);for(let{x:t,z:n}of e.rocks??[])d(t,n,5,`#c0392b`,!1);for(let t=0;t*e.lap<=(e.finish??0)+1;t++)u([-1,1].map(n=>{let{x:r,z:i}=Z(e,t*e.lap,n*(e.halfWidth+3));return c(r,i)}),`#2fae5b`,9);n.forEach(({car:e},n)=>{n!==t&&d(e.x,e.z,9,gP[n])}),l.setLineDash([]),l.fillStyle=gP[t],l.strokeStyle=`#1f2740`,l.lineWidth=4,l.beginPath(),l.moveTo(150,179),l.lineTo(163,211),l.lineTo(150,204),l.lineTo(137,211),l.closePath(),l.fill(),l.stroke()}return{root:n,update:function(n){let{car:r,racer:l}=n.players[t],p=d(r,l.along),m=180/Math.PI,{offset:h}=u3(e,r.x,r.z,l.index),g=Math.abs(h)-e.halfWidth,_=g>4&&!g3(e,r);a.setAttribute(`transform`,`rotate(`+(r.heading*m-180).toFixed(1)+`)`),o.setAttribute(`transform`,`rotate(`+((r.heading-Math.atan2(p.x-r.x,p.z-r.z))*m).toFixed(1)+`)`),i.dataset.lost=String(_);let v=Math.min(l.laps.length+1,Math.round((e.finish??e.lap)/e.lap)),y=e.finish!==void 0&&v*e.lap>e.finish-1;u(s,_?`Back to the route`:y?`Finish`:`Checkpoint `+v),u(c,_?Math.round(g)+` m away`:Math.max(0,Math.ceil((v*e.lap-l.along)/10)*10)+` m`),f(n)}}}(e,n);return t.root.append(r.root),r}):[],C=aj[t]?m.map((t,n)=>{let r=function(e,t){let n=document.createElement(`div`);n.className=`turn-gauge`,n.innerHTML=`<div class="title"><span></span><b></b></div><div class="scale"><i></i></div><div class="hint" role="status"></div>`;let r=n.querySelector(`.title span`),i=n.querySelector(`.title b`),a=n.querySelector(`.hint`),o=(e,t)=>{e.textContent!==t&&(e.textContent=t)};return{root:n,update:function(s){let c=aj[s.series],l=ej[s.series],{car:u,racer:d,pit:f,steering:p}=s.players[t],{now:m}=s.emergencies;if(n.hidden=!c||!!s.computers[t]||!!f.lane||d.finished!==null||!!tj[s.series]?.isBurst(u),!c||n.hidden)return;let h=l&&m?l.roadAhead(m,d.along,f.plan===`careful`,s.conditions.road,e):s.conditions.road,{perfect:g,off:_,good:v,wide:y,cheer:b}=c.look(p,u,d.along,h,e);n.dataset.now=b?`cheer`:_===null?`straight`:v?`good`:_>0?`fast`:`slow`,o(r,g===null?`Straight`:`Turn`),o(i,g===null?`full gas`:Math.round(g*3.6)+` km/h`),n.style.setProperty(`--needle`,(_===null?50:50+Math.max(-1,Math.min(1,_/.25))*47)+`%`),o(a,b?`Perfect turn! Boost`:_===null?``:v?`Perfect`:_>0?y?`Too fast, you go wide`:`Too fast`:`More gas`)}}}(e,n);return t.root.append(r.root),r}):[],w=oj[t]?m.map((t,n)=>{let r=pP(e,n);return t.root.append(r.root),r}):[],T=cj[t]?m.map((e,t)=>{let n=uN(t);return e.root.append(n.root),n}):[],D=function(){let e=document.createElement(`div`);e.className=`dialog qualifying-board`,e.innerHTML=`<div data-touch="press"><h2>Starting order</h2><ol></ol><p></p></div>`;let t=e.querySelector(`ol`),n=e.querySelector(`p`),r=``;return{root:e,update:function({series:i,qualifying:a,players:o,phase:s}){let c=dj[i],l=lj[i];if(e.hidden=!c||!a||a.board===null||s!==`race`,!c||!a||e.hidden)return;let u=`The race starts in `+Math.ceil(a.board);n.textContent!==u&&(n.textContent=u);let d=JSON.stringify([a.times,a.field,o.map(({driver:e})=>e)]);if(d===r)return;r=d;let f=c.order(a),p=f[0].time;t.innerHTML=f.map(({who:e,time:t},n)=>{let r=o[e],i=r?gP[e]:l?.COLORS[e-o.length],a=r?`<span class="face">`+o2(r.driver,i)+`</span>`+r2[r.driver]:`<i></i>Car `+(e-o.length+1);return`<li`+(r?` class="you"`:``)+` style="--car:`+i+`"><b>`+(n+1)+`</b><span class="name">`+a+`</span><span>`+(t===null?`No time`:n&&p!==null?`+`+(t-p).toFixed(2):fx(t))+`</span></li>`}).join(``)}}}();p.root.hidden=x.length>0||xA[t].climate===`steady`;let O=function(){let e=document.createElement(`div`);e.className=`touch-buttons`,e.innerHTML=`<button type="button" data-touch="menu" aria-label="Pause"></button><div class="steer" data-touch="steer"><i></i><u></u></div><div class="right"><b data-touch="item"></b><b data-touch="brake">Brake</b><b data-touch="gas">Gas</b></div>`;let t=t=>e.querySelector(`[data-touch=`+t+`]`),n=t(`steer`),r=t(`item`),i=t(`gas`),a=t(`brake`);return{root:e,update:function(t){let{touch:o}=t.controls,{pocket:s,duel:c,pit:l,racer:u}=t.players[0],d=!!oj[t.series],f=Object.values(o?.fingers??{});if(e.hidden=!o||t.paused||!!t.briefing||!!t.qualifying&&t.qualifying.board!==null,!o||e.hidden)return;let p=!t.watch&&E(t.controls,0)===`touch`&&u.finished===null;n.hidden=a.hidden=!p,i.hidden=!p||o.ownGas,r.hidden=!p||!d&&!xA[t.series].boxes;let m=d?`Boost`:`Use`;r.textContent!==m&&(r.textContent=m),r.dataset.ready=String(d?c.charge>0&&!l.lane:!!s.holding);for(let e of[r,i,a])e.dataset.held=String(f.includes(e.dataset.touch));n.style.setProperty(`--steer`,String(f.includes(`steer`)?o.steer:0))}}}(),k=document.createElement(`div`);k.className=`turn-phone`,k.innerHTML=`<i></i>Turn your phone sideways`,y.append(...m.map(e=>e.root),f,p.root,O.root,D.root),l.append(d.domElement,y,h.root,g.root,_.root,v.root);let A=document.createElement(`div`);A.className=`shade`,l.append(A,k),document.body.append(l);let j=[...l.querySelectorAll(`[data-press]`)];l.addEventListener(`click`,e=>{let t=e.target.closest(`[data-press]`);t&&(t.blur(),n(t.dataset.press),l.dataset.touch===`true`&&t.classList.contains(`play`)&&!document.fullscreenElement&&he())});let M=new oo,N=new vg(d);M.environment=N.fromScene(function(){let e=new cp({side:1,vertexShader:`varying vec3 way; void main() { way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 way; void main() { vec3 d = normalize(way); float y = d.y; vec3 c = y < 0. ? mix(vec3(.42, .42, .4), vec3(.16, .17, .17), min(1., -y * 3.)) : mix(vec3(1.5, 1.55, 1.6), vec3(.7, .9, 1.25), smoothstep(0., .8, y)); c += vec3(2.4) * smoothstep(.9, .99, dot(d, normalize(vec3(.4, .8, .45)))); gl_FragColor = vec4(c, 1.); }`});return new oo().add(new q(new Tf(10,24,16),e))}(),.02).texture,N.dispose();let P=function(e,t){let n={top:{value:wy(`#000`)},low:{value:wy(`#000`)},sunColor:{value:wy(`#000`)},sunWay:{value:new H(0,1,0)},night:{value:0},gray:{value:0},haze:{value:0},thick:{value:0},seconds:{value:0}},r=new q(new Tf(1800,32,20),new cp({uniforms:n,side:1,depthWrite:!1,fog:!1,vertexShader:`varying vec3 way; void main() { way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
      uniform vec3 top, low, sunColor, sunWay; uniform float night, gray, haze, thick, seconds; varying vec3 way;
      float dots(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(dots(i), dots(i + vec2(1., 0.)), f.x), mix(dots(i + vec2(0., 1.)), dots(i + 1.), f.x), f.y); }
      float puffs(vec2 p) { return soft(p) * .5 + soft(p * 2.1 + 4.) * .28 + soft(p * 4.3 + 9.) * .15 + soft(p * 9.) * .07; }
      void main() {
        vec3 d = normalize(way); float y = max(d.y, 0.);
        vec3 c = mix(low, top, smoothstep(0., .5, y));
        vec2 spot = vec2(atan(d.z, d.x) * 5., d.y * 9.);
        vec2 grid = spot * 14.; vec2 cell = floor(grid);
        if (dots(cell) > .965) c += night * (1. - gray) * smoothstep(.14, .02, length(fract(grid) - .3 - .4 * vec2(dots(cell + 1.), dots(cell + 2.)))) * vec3(1., .95, .8) * smoothstep(.05, .2, y);
        float close = dot(d, sunWay);
        c += sunColor * (1. - gray) * (smoothstep(.9988, .9993, close) * 3. + pow(max(close, 0.), 60.) * .28 * (1. - night * .6));
        vec2 flat2 = d.xz / (y + .16) * 1.15 + seconds * .012; float cloud = puffs(flat2), under = puffs(flat2 * .94);
        float cover = smoothstep(.56 - gray * .2, .63 - gray * .1, cloud) * smoothstep(.06, .16, y);
        vec3 puff = mix(vec3(1.), low, .25) * mix(1.02, .74, smoothstep(-.06, .12, under - cloud + .03)) * mix(vec3(1.), sunColor, .25);
        puff = mix(puff * (1. - night * .84), mix(low, top, .6) * .92, gray);
        c = mix(c, puff, cover * mix(.95, .75, gray));
        c = mix(c, low, haze * smoothstep(.75, .0, y) + (1. - haze) * smoothstep(.05, .0, y));
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb = mix(gl_FragColor.rgb, linearToOutputTexel(vec4(low, 1.)).rgb, thick * (1. - .25 * y));   // Thick fog covers the whole sky, in the color of the fog on the ground
      }`}));r.frustumCulled=!1,r.renderOrder=-1;let i=new Tm(`#fff`,3),o=new cm(`#fff`,`#888`,1),s=new ao(`#fff`,.001),c=function(e){let t=Math.round(7e3*e),n=Math.round(700*e),r={eye:{value:new H},moved:{value:new H},streak:{value:new H},seconds:{value:0},light:{value:1}},i={uniforms:r,transparent:!0,depthWrite:!1,side:2},a=new q(by(new wf(1,1),t),new cp({...i,vertexShader:`
      attribute vec4 seed; uniform vec3 eye, moved, streak; varying float shade; varying vec2 vUv;
      const vec3 BOX = vec3(44., 22., 44.);
      void main() {
        vec3 spot = mod(seed.xyz * BOX + moved * (.85 + .3 * seed.w) - eye, BOX) - BOX * .5 + eye;
        vec3 along = streak * (.75 + .5 * seed.w), side = normalize(cross(along, spot - eye));
        float far = distance(spot, eye);
        spot += along * position.y + side * position.x * (.022 + .0021 * far);
        shade = smoothstep(.8, 3., far) * smoothstep(24., 12., far); vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * vec4(spot, 1.);
      }`,fragmentShader:`uniform float light; varying float shade; varying vec2 vUv; void main() { gl_FragColor = vec4(vec3(.86, .93, 1.) * light, shade * .8 * smoothstep(0., .3, vUv.y)); }`})),o=new q(by(new wf(1,1).rotateX(-Math.PI/2),n),new cp({...i,vertexShader:`
      attribute vec4 seed; uniform vec3 eye; uniform float seconds; varying float age; varying vec2 vUv;
      void main() {
        float life = seconds * (1.6 + seed.w) + seed.z * 9., turn = floor(life); age = fract(life);
        vec2 jump = fract(seed.xy + turn * vec2(.618, .381)), place = mod(jump * 40. - eye.xz, 40.) - 20. + eye.xz;
        vUv = uv * 2. - 1.;
        gl_Position = projectionMatrix * viewMatrix * vec4(place.x + position.x * (.15 + age * .55), .07, place.y + position.z * (.15 + age * .55), 1.);
      }`,fragmentShader:`uniform float light; varying float age; varying vec2 vUv; void main() { float r = length(vUv); gl_FragColor = vec4(vec3(.86, .93, 1.) * light, smoothstep(.62, .8, r) * smoothstep(1., .86, r) * (1. - age) * .55); }`}));a.frustumCulled=o.frustumCulled=!1,a.renderOrder=5,o.renderOrder=4;let s=new H;return{root:new wa().add(a,o),update(e,i,c,l,u){let d=Math.max(0,e-4)/96*(1-py(e));a.geometry.instanceCount=Math.round(t*d),o.geometry.instanceCount=Math.round(n*d),s.set(i.x*.7,-17,i.z*.7),r.moved.value.addScaledVector(s,u),r.seconds.value=l,r.light.value=c},look(e,t){r.eye.value.copy(e),r.streak.value.set(s.x-t.x*.35,s.y,s.z-t.z*.35).multiplyScalar(.044)}}}(t.rain),l=Sy(t.rain),u=Cy(t.rain);i.castShadow=!0,i.shadow.mapSize.set(t.shadows,t.shadows),Object.assign(i.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:260}),i.shadow.bias=-4e-4,i.shadow.normalBias=.06,i.shadow.radius=3,e.add(r,i,i.target,o,c.root,l.root,u.root),e.fog=s;let d=(e,t,n,r)=>e.copy(e2[t]).lerp(Ty[t],n).lerp(Ey[t],r),f=new H,p=new G,m=null;return{update:function(t,r,h){m=t;let g=my(t.hour),_=hy(t.hour)*.85,v=vy(t),y=xu(.16,1,g);d(n.top.value,`top`,g,_).lerp(p.copy(t2.top).multiplyScalar(y),v*.9),d(n.low.value,`low`,g,_).lerp(p.copy(t2.low).multiplyScalar(y),v*.9),t.climate===`desert`&&(n.top.value.lerp(p.copy(n2.top).multiplyScalar(y),K(t.fog/90)),n.low.value.lerp(p.copy(n2.low).multiplyScalar(y),K(.45+t.fog/60))),d(n.sunColor.value,`sun`,g,_);let b=(t.hour-5.5)/15*Math.PI;f.set(Math.cos(b),Math.max(.24,Math.sin(b)*.95),.45).lerp(new H(-.45,.62,-.55),a(.35,.05,g)).normalize(),n.sunWay.value.copy(f),n.night.value=1-g,n.gray.value=v,n.seconds.value=r,n.haze.value=K(t.fog/60+t.rain/220),i.color.copy(n.sunColor.value),i.intensity=xu(xu(e2.light,Ty.light,g),Ey.light,_)*(1-v*.8),d(o.color,`sky`,g,_),d(o.groundColor,`ground`,g,_),o.intensity=xu(xu(e2.fill,Ty.fill,g),Ey.fill,_)*(1-v*.12),s.color.copy(n.low.value),n.thick.value=a(35,85,t.fog),e.environmentIntensity=xu(.1,.42,g);let x=fy(t.wind,t.windDirection,r),S=xu(.4,1,g);return c.update(t.rain,x,S,r,h),l.update(py(t.rain),x,S,r,h),u.update(t.climate===`desert`?K(t.fog/80):0,x,S,r,h),K(1-g+v*.45)},look:function(e,t,n,a){m&&(s.density=1.5/yy(m.fog,m.rain,a)),r.position.copy(e),i.target.position.set(Math.round(t.x/2)*2,Math.round(t.y/2)*2,Math.round(t.z/2)*2),i.position.copy(i.target.position).addScaledVector(f,130),i.target.updateMatrixWorld(),c.look(e,n),l.look(e),u.look(e)}}}(M,r),ee=TA[o].createLand(e,r.nature),te=function(){let e=new gl(new Sf(1,2),new up({roughness:1,transparent:!0,opacity:.72}),700);e.frustumCulled=!1;let t=Array.from({length:700},()=>({floor:0,x:0,y:-9,z:0,vx:0,vy:0,vz:0,age:1,life:1,size:0})),n=new W,r=0;for(let t=0;t<700;t++)e.setColorAt(t,Tj);function i(n,i,a,o){let s=Math.sin(n.heading),c=Math.cos(n.heading),l=Math.random()<.5?-1:1,u=()=>Math.random()-.5,d=t[r];d.x=n.x-s*1.7-c*l*1.05+u()*.3,d.z=n.z-c*1.7+s*l*1.05+u()*.3,d.y=n.y+.15,d.floor=n.y,d.vx=n.vx*.35-c*l*1.6+u()*2,d.vz=n.vz*.35+s*l*1.6+u()*2,d.vy=o*(.6+Math.random()),d.age=0,d.life=.45+Math.random()*.45,d.size=a*(.6+Math.random()*.7),e.setColorAt(r,i),e.instanceColor.needsUpdate=!0,r=(r+1)%700}function a(n,i,a,o){let s=()=>(Math.random()-.5)*1.1;Object.assign(t[r],{x:n.x-Math.sin(n.heading)*1.1+s(),floor:n.y,y:n.y+.8,z:n.z-Math.cos(n.heading)*1.1+s(),vx:n.vx*.86+s(),vz:n.vz*.86+s(),vy:o*(.7+Math.random()*.6),age:0,life:.5+Math.random()*.6,size:a*(.6+Math.random()*.7)}),e.setColorAt(r,i),e.instanceColor.needsUpdate=!0,r=(r+1)%700}let o=[],s=[];return{root:e,update:function(c,l,u,d){c.forEach((n,i)=>{n.bump>(o[i]??0)+3&&d>0&&function(n,i){for(let a=0;a<Math.min(50,10+i*3);a++){let i=t[r],o=Math.random()*Math.PI*2,s=3+Math.random()*7;Object.assign(i,{x:n.x,floor:n.y,y:n.y+.7,z:n.z,vx:n.vx*.5+Math.sin(o)*s,vz:n.vz*.5+Math.cos(o)*s,vy:1.5+Math.random()*4,age:0,life:.4+Math.random()*.5,size:.08+Math.random()*.2}),e.setColorAt(r,a%4?tM[a%3]:Tj),r=(r+1)%700}e.instanceColor.needsUpdate=!0}(n,n.bump),o[i]=n.bump,n.wrecked>0&&s[i]===!1&&function(n){for(let i=0;i<170;i++){let a=Math.random()*Math.PI*2,o=2+Math.random()*11,s=i%3==0;Object.assign(t[r],{x:n.x,floor:n.y,y:n.y+.8,z:n.z,vx:Math.sin(a)*o,vz:Math.cos(a)*o,vy:2+Math.random()*9,age:0,life:(s?1.2:.6)+Math.random()*.8,size:.3+Math.random()*.55}),e.setColorAt(r,s?nM:tM[i%2]),r=(r+1)%700}e.instanceColor.needsUpdate=!0}(n),s[i]=n.wrecked>0});for(let e of c){let t=Math.abs(e.speed),n=e=>Math.random()<e*d,r=e.burning>0||e.wrecked>0;if(r)for(let t=0;t<2;t++)n(55)&&a(e,tM[Math.random()<.4?0:1],.24,4);if((r?n(40):e.damage>.35&&n(e.damage*26))&&a(e,e.damage>.65?nM:rM,.12+e.damage*.14,2.8),!(e.wrecked>0)&&!(e.air>.1)){if(e.wear>=1&&t>3&&n(45)&&i(e,nM,.24,1.6),e.kind===`truck`)t>5&&n(30+t)&&i(e,iM,.34+t*.004,2);else if(e.onGrass&&t>3)n(45)&&i(e,u>40?eM:Ej,.26,1.6);else{if(l>18&&u<40&&t>8)for(let r=0;r<2;r++)n(l*.9*K(t/35))&&i(e,wj,.08+l*.0011,3.2);(e.slide>.25||e.push>14&&t<14)&&n(80)&&i(e,u>40?eM:l>30?wj:Tj,.24,1)}}}t.forEach((t,r)=>{if(t.age>=t.life)return e.setMatrixAt(r,n.makeScale(0,0,0));t.age+=d,t.vy-=4*d,t.x+=t.vx*d,t.z+=t.vz*d,t.y=Math.max(t.floor+.08,t.y+t.vy*d);let i=K(t.age/t.life),a=t.size*(.5+i)*(1-i**3);e.setMatrixAt(r,n.makeScale(a,a,a).setPosition(t.x,t.y,t.z))}),e.instanceMatrix.needsUpdate=!0}}}(),ne=lj[t]?.createField();ne&&M.add(ne.root);let re=uj[t]?.createRivals();re&&M.add(re.root);let ie=xA[t].traffic?function(e){let t=new wa,n=Array.from({length:xM},(n,r)=>{let i=Cj(wM[r%wM.length],e,r+3);return i.seat.add(function(e){let t=X(`#b9c3cc`,.35,.5),n=X(Y.dark,.6),r=c2(`#7df3ff`,2.5),i=c2(e,1.5);return v2(p2([.62,.62,.46],[0,.42,0],t),p2([.66,.5,.52],[0,1.08,0],t),p2([.52,.22,.06],[0,1.12,.25],n,.03),h2([.07,.07,.04],[-.13,1.12,.29],r),h2([.07,.07,.04],[.13,1.12,.29],r),g2([0,1.3,0],[0,1.52,0],.025,n),h2([.07,.07,.07],[0,1.56,0],i))}(wM[r%wM.length])),t.add(i.root),i});return{root:t,update:function(e,t,r){n.forEach((n,i)=>{let a=e[i]?.car;n.root.visible=!!a,a&&(n.root.position.set(a.x+a.vx*t,0,a.z+a.vz*t),n.root.rotation.y=a.heading+a.turn*t,n.animate(a,{changing:!1,braking:a.push<-3,...r}))})}}}(i):null,ae=function(e,t){let n=Z(e,16),r=e.ground?.(n.x,n.z)??0,i=X(Y.cream,.6),a=X(Y.yellow,.5),o=X(Y.navy,.6),s=v2(p2([1.9,1.7,1.7],[0,.85,0],i,.1),p2([2,.16,1.8],[0,1.65,0],a,.06),p2([.16,.8,.06],[0,.8,.86],o,.02)),c=v2(p2([1.9,.85,1.7],[0,.425,0],i,.1),p2([2,.14,1.8],[0,.7999999999999999,0],X(`#c3c8d0`,.3,.5),.06),...[-.13,.13].map(e=>p2([.13,.5,.06],[e,.4,.86],o,.02)));s.position.x=-1.05,c.position.x=1.05;let l=function(){let e=X(`#ffc62b`,.22,.85),t=X(Y.dark,.5),n=new q(new Cf([[.02,0],[.24,0],[.24,.05],[.06,.12],[.05,.3],[.2,.4],[.31,.62],[.33,.9],[.29,.9],[.27,.64],[.02,.45]].map(([e,t])=>new V(e,t)),28),e),r=[-1,1].map(t=>{let n=new q(new Ef(.15,.035,10,20),e);return n.position.set(t*.38,.68,0),n});return v2(p2([.52,.16,.52],[0,-.08,0],t),n,...r)}(),d=function(){let e=new gl(new Sf(.42,0),new hc({toneMapped:!1,fog:!1}),490);e.frustumCulled=!1;let t=new W,n=new G;for(let t=0;t<490;t++)e.setColorAt(t,n);return{root:e,update:function(r){for(let i=0;i<oM;i++){let a=lM(i,r),o=Math.floor(a),s=(a-o)*sM,c=s/2.2,l=e=>u(o*7+i,e),d=(l(1)-.5)*62,f=15+l(2)*13,p=l(3)*14,m=(6+l(4)*5)*(1-Math.exp(-3.2*s));for(let a=0;a<70;a++){let o=i*70+a,u=1-2*(a+.5)/70,h=Math.sqrt(1-u*u),g=a*2.4,_=c>1?0:(1-c**2)*(a%2&&c>.5?.5+.5*Math.sin(r*40+a):1);e.setMatrixAt(o,t.makeScale(_,_,_).setPosition(d+Math.cos(g)*h*m,f+u*m-1.5*s*s,p+Math.sin(g)*h*m)),e.setColorAt(o,n.set(cM[(Math.floor(l(5)*cM.length)+(a%3?0:1))%cM.length]))}}e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}}(),f=v2(s,c,l,d.root);d.root.position.z=-62,f.position.set(n.x,r,n.z),f.rotation.y=n.heading;let p=[0,1].map(e=>({driver:null,animal:null,seat:v2(p2([1.05,.16,1.05],[0,.08,0],X(t[e],.5),.05))}));return f.add(...p.map(({seat:e})=>e)),{root:f,update:function(e,t,n){let{player:r,final:i}=yM(e);p.forEach((i,a)=>{let{driver:o}=e.players[a],s=a===r;i.driver!==o&&(i.animal&&i.seat.remove(i.animal.root),i.driver=o,i.animal=e3(o),i.animal.root.position.y=.16,i.seat.add(i.animal.root)),i.seat.position.set(s?-1.05:1.05,(s?1.7:.85)+(s?Math.abs(Math.sin(t*5))*.35:0),0),i.seat.rotation.y=s?Math.sin(t*2.5)*.5:-.25,i.animal.animate({steer:s?Math.sin(t*10):0,look:s?null:-.7+Math.sin(t)*.2,air:9,side:2,seconds:t,dt:n})});let a=i?1.5:.85;l.scale.setScalar(a),l.position.set(-1.05,4.05+Math.sin(t*2)*.08,0),l.rotation.y=t*1.4,d.update(t)},look:function(t,i,a){let o=Z(e,27.5,Math.sin(a*.25)*1.2),s=Z(e,16,-2.9);t.position.set(o.x,r+3,o.z),t.lookAt(s.x,r+3.1,s.z),t.fov=42,i.set(n.x,r,n.z)}}}(e,gP),oe=function(e){let t=Ck(e),n=function(){let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=e.height=128,t.fillStyle=`#ffc31f`,t.fillRect(0,0,128,128),t.strokeStyle=`#1f2740`,t.lineWidth=12,t.strokeRect(6,6,116,116),t.font=`900 100px Trebuchet MS, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineJoin=`round`,t.lineWidth=16,t.strokeText(`?`,64,70),t.fillStyle=`#ffffff`,t.fillText(`?`,64,70);let n=new uu(e);return n.colorSpace=En,n}(),r=new gl(new mu(1.5,1.5,1.5),new up({map:n,roughness:.4,emissive:`#ffffff`,emissiveMap:n,emissiveIntensity:.25}),t.length),i=new gl(new gu(1,1,.5,28).translate(0,-.22,0),new hc({color:`#15101d`}),72);r.castShadow=!0,r.frustumCulled=i.frustumCulled=!1;let a=[0,1].map(()=>new q(new Tf(1,32,20),new up({color:`#7fd4ff`,emissive:`#3aa9ff`,emissiveIntensity:.5,transparent:!0,opacity:.28,roughness:.1,depthWrite:!1}))),o=[0,1].map(()=>v2(...[-.45,.45].flatMap(e=>[[`#ff6a10`,.2,1.5,.6],[`#ffd640`,.13,1,.85],[`#fffbe0`,.07,.55,1]].map(([t,n,r,i])=>new q(new _u(n,r,14).rotateX(-Math.PI/2).translate(e,.62,-2.35-r/2),new hc({color:t,toneMapped:!1,transparent:!0,opacity:i,depthWrite:!1})))))),s=[0,1].map(e=>{let t=function(){let e=v2(...Array.from({length:12},(e,t)=>new q(new Tf(1.7,5,10,t*Math.PI/6,Math.PI/6,0,Math.PI*.45).rotateX(-Math.PI/2),new up({color:t%2?`#fff3d6`:`#e02a1c`,roughness:.7,side:2})))),t=Array.from({length:12},(e,t)=>[Math.cos(t*Math.PI/6)*1.68,Math.sin(t*Math.PI/6)*1.68,-.27]);return e.add(new cu(new ic().setFromPoints(t.flatMap(([e,t,n])=>[new H(e,t,n),new H(0,-1,4)])),new Cl({color:`#1f2740`}))),e.position.set(0,1.8,-6.4),v2(e)}();return t.traverse(t=>t.layers.set(e+1)),t}),c=v2(r,i,...a,...o,...s),l=new W,u=new ei,d=new ia,f=new H,p=new H;return{root:c,update:function({items:e,players:n},c,m){t.forEach(({x:t,y:n,z:i},a)=>{let o=e.taken[a]??0,s=o>.4?0:1-o/.4;r.setMatrixAt(a,l.compose(f.set(t,n+1.35+Math.sin(m*2.2+a)*.15,i),u.setFromEuler(d.set(.35,m*1.5+a,.2)),p.setScalar(s)))}),r.instanceMatrix.needsUpdate=!0;for(let t=0;t<24;t++)for(let n=0;n<3;n++){let r=e.oils[t],a=r?Math.min(1,(25-r.left)*4,r.left*2.5)*[2.3,1.5,1.3][n]:0;i.setMatrixAt(t*3+n,l.compose(f.set((r?.x??0)+[0,1.3,-1.1][n]*Math.min(1,a),(r?.y??0)+.05+n*.012,(r?.z??0)+[0,.8,1.2][n]*Math.min(1,a)),u.identity(),p.set(a,1,a)))}i.instanceMatrix.needsUpdate=!0,n.forEach(({pocket:e,car:t},n)=>{let{x:r,y:i,z:l,heading:u}=c[n],d=t.kind===`truck`?1.35:1,f=e.shield<1.5&&Math.sin(m*22)<0;a[n].visible=e.shield>0&&!f&&t.wrecked===0,a[n].position.set(r,i+.9*d,l),a[n].scale.set(2.1*d,1.9*d,3.1*d),a[n].rotation.y=u;let p=Math.min(1,(vk-e.parachute)*5,e.parachute*5);s[n].visible=e.parachute>0&&t.wrecked===0,s[n].position.set(r,i,l),s[n].rotation.set(0,u+Math.sin(m*9)*.05,0),s[n].scale.setScalar(Math.max(.05,p)),o[n].visible=e.rocket>0&&t.wrecked===0,o[n].position.set(r,i,l),o[n].rotation.set(-t.pitch,u,0,`YXZ`),o[n].scale.set(d,d,d*(.8+.3*Math.sin(m*47)))})}}}(e),F=ej[t]?.createModel(e);M.add(ee.root,te.root,ae.root,oe.root),ie&&M.add(ie.root),F&&M.add(F.root);let se=gP.map((e,t)=>{let n=Cj(e,i,t+1),r=new Sm(`#ffe9c0`,0,75,.5,.7,1.3);return r.position.set(0,1.1,1.3),r.target.position.set(0,0,14),n.root.add(r,r.target),M.add(n.root),{model:n,light:r,driver:null,animal:null}}),ce=EA[t]?.(e,gP,se);ce&&M.add(ce.root);let le=[0,1].map(()=>TM(s,e.ground)),ue=new bm(42,1,.1,2400),de=new H,fe=new V;le.forEach(({camera:e},t)=>aM(e,t));let pe=g.root.querySelector(`[data-press=fullScreen]`),me=()=>{pe.textContent=document.fullscreenElement?`Leave full screen`:`Full screen`};async function he(){try{await document.documentElement.requestFullscreen(),await window.screen.orientation.lock?.(`landscape`)}catch{}}function ge(){d.setPixelRatio(Math.min(devicePixelRatio,r.sharpness)),d.setSize(innerWidth,innerHeight,!1)}document.addEventListener(`fullscreenchange`,me),me(),pe.hidden=!document.fullscreenEnabled,addEventListener(`resize`,ge),ge();function _e(e,t,n,r,i=!1){d.getSize(fe);let a=Math.round(fe.x*t),o=Math.round(fe.x*n);e.aspect=o/fe.y,e.updateProjectionMatrix(),e.updateMatrixWorld(),P.look(e.position,de,r,i),d.setViewport(a,0,o,fe.y),d.setScissor(a,0,o,fe.y),d.setScissorTest(!0),d.render(M,e)}return{draw:function(n,r,i){v.count(r),l.dataset.touch=String(!!n.controls.touch);let{players:a,conditions:o,phase:u}=n,d=u===`countdown`||u===`race`,E=d&&!n.paused,k=E?i:0,M=fy(o.weather.wind,o.weather.windDirection,r),N=P.update(o.weather,r,n.paused?0:i);ee.update({...o.road,darkness:N});let fe=E?n.leftover:0,pe=a.map(({car:t})=>({...t,x:t.x+t.vx*fe,y:e.ground?t.y+t.vy*fe:0,z:t.z+t.vz*fe,heading:t.heading+t.turn*fe}));se.forEach((e,t)=>{let n=pe[t],o=a[t];e.driver!==o.driver&&(e.animal&&e.model.seat.remove(e.animal.root),e.driver=o.driver,e.animal=e3(o.driver),e.model.seat.add(e.animal.root)),e.model.root.position.set(n.x,0,n.z),e.model.root.rotation.y=n.heading,e.model.animate(n,{changing:!ce&&o.pit.changing>0,braking:n.push<-3,night:N,seconds:r,dt:i}),e.light.intensity=n.wrecked>0?0:Math.max(0,N-.25,n.fogLights?1.6:0)*260;let s=pe[1-t],l=c(Math.atan2(s.x-n.x,s.z-n.z)-n.heading),d=Math.hypot(s.x-n.x,s.z-n.z)<11&&Math.abs(l)<2,f=Math.sin(n.heading),p=Math.cos(n.heading);e.animal.animate({steer:n.steer,look:u===`menu`?Math.sin(r*.6+t*2)*.45:d&&Math.sin(r*.8+t)>0?l:null,air:n.speed-M.x*f-M.z*p,side:M.x*p-M.z*f,seconds:r,dt:i})}),ce?.update(n,pj(n),d),ie?.update(n.traffic,fe,{night:N,seconds:r,dt:i}),ne&&(ne.root.visible=u!==`results`&&!n.qualifying,ne.update(n.field.map(({car:e})=>e),fe,{night:N,seconds:r,dt:i})),re&&(re.root.visible=u!==`results`,re.update(n.rivals,fe,{night:N,seconds:r,dt:i})),te.update([...a,...n.traffic,...n.qualifying?[]:n.field,...n.rivals].map(({car:e})=>e),o.road.wetness,o.road.snow,k),y.hidden=!d,h.root.hidden=u!==`menu`,A.style.opacity=String(1-n.brightness),g.update(n),g.root.hidden=!(d&&n.paused),_.root.hidden=u!==`results`;let me=u===`results`;oe.root.visible=d&&!!xA[t].boxes,oe.root.visible&&oe.update(n,pe,r),F?.update(n.emergencies,{night:N,seconds:r,dt:k},fe),F&&!d&&(F.root.visible=!1),ae.root.visible=v.root.hidden=me,te.root.visible=!me;for(let{model:e}of se)e.root.visible=!me;ie&&(ie.root.visible=!me);for(let e of j)e.classList.toggle(`selected`,e.dataset.press===n.selected);if(u===`menu`)return h.update(n),function(e,t,n,r){let i=12.4*(1+(n.back/6.7-1)*.8),a=n.up/2.95,{y:o}=t[0],s=(t[0].x+t[1].x)/2,c=(t[0].z+t[1].z)/2,l=t[0].heading+Math.sin(r*.16)*.22;e.position.set(s+Math.sin(l)*i,o+2.5*a,c+Math.cos(l)*i),e.lookAt(s,o-.35*a,c),e.fov=42}(ue,pe,s,r),de.set(pe[0].x,pe[0].y,pe[0].z),_e(ue,0,1,{x:0,z:0});if(me)return _.update(n),ae.update(n,r,i),ae.look(ue,de,r),_e(ue,0,1,{x:0,z:0});p.update(o),D.update(n),O.update(n);let he=n.controls.alone&&!n.watch?1:2;f.hidden=he===1,m.forEach(({root:e},t)=>{e.hidden=t>=he,e.dataset.whole=String(he===1)}),le.slice(0,he).forEach(({camera:e,follow:t},o)=>{t(pe[o],r,n.paused?0:i,!!ce&&a[o].pit.lane?.step===`standing`&&a[o].pit.changing>.5),n.qualifying&&se.forEach(({model:e},t)=>{e.root.visible=t===o}),de.set(pe[o].x+Math.sin(pe[o].heading)*24,pe[o].y,pe[o].z+Math.cos(pe[o].heading)*24),_e(e,o/he,1/he,{x:pe[o].vx,z:pe[o].vz},pe[o].fogLights),m[o].update(n),b[o].update(n),x[o]?.update(n),S[o]?.update(n),C[o]?.update(n),w[o]?.update(n),T[o]?.update(n)})},dispose:function(){removeEventListener(`resize`,ge),document.removeEventListener(`fullscreenchange`,me),y2(M),d.dispose(),d.forceContextLoss(),l.remove()},toggleFullScreen:async function(){try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{pe.textContent=`Press F11 on the keyboard`}},scene:M,renderer:d}}(n,e,e=>iI(rL,n,e),rL.controls.touch?oe:ae)}}var sL=performance.now();requestAnimationFrame(cL);function cL(e){requestAnimationFrame(cL);let t=Math.min(.1,Math.max(0,(e-sL)/1e3));sL=e,rL.series!==aL.name&&(aL.screen.dispose(),aL=oL(),nI(rL,aL.track));let{track:n,screen:r}=aL;(function(e,t,n){(function(e){if(!e.controllersOn)return;let t=g();e.seats.forEach((n,r)=>{n===null||t.some(e=>e.index===n)||(e.seats[r]=null,e.lost=r)});for(let n of t){let t=e.down[n.index]??[],r=y(n,t),i=r.filter(e=>!t.includes(e));if(e.down[n.index]=r,!i.length)continue;let a=e.seats.indexOf(n.index);if(a>=0){for(let t of i)e.taps.push(`controller`+a+`:`+t);continue}let o=e.alone?0:e.seats.indexOf(null);o<0||i.every(e=>e>=m.left)||(e.seats[o]=n.index,e.lost===o&&(e.lost=null))}})(e.controls);let r=ne(e.controls);if(e.phase===`menu`||e.phase===`results`)return r&&iI(e,t,e.phase===`menu`?`play`:iF(e)),aI(e,t);if((r||M(e.controls,`Escape`))&&(e.paused=!e.paused,e.selected=null),e.paused)return aI(e,t);e.selected=null;let{touch:i}=e.controls;if(i&&(i.ownGas=!aj[e.series]),!i?.upright&&(e.leftover+=Math.min(n,.1),!(e.leftover<.008333333333333333))){for(;e.leftover>=vF;)e.leftover-=vF,oI(e,t,vF);ie(e.controls)}})(rL,n,t),iL?.update(rL),rL.wantsFullScreen&&(rL.wantsFullScreen=!1,r.toggleFullScreen()),r.draw(rL,e/1e3,t)}