var Cl=Object.defineProperty;var Pl=(s,t,e)=>t in s?Cl(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var L=(s,t,e)=>Pl(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="166",Ll=0,ya=1,Il=2,Dl=0,Uc=1,Nc=2,An=3,Hn=0,ke=1,Ae=2,kn=0,Oi=1,ye=2,Sa=3,wa=4,Ul=5,ei=100,Nl=101,Fl=102,Ol=103,zl=104,Bl=200,kl=201,Gl=202,Hl=203,co=204,lo=205,Vl=206,Wl=207,Xl=208,ql=209,Yl=210,Kl=211,Zl=212,$l=213,Jl=214,jl=0,Ql=1,th=2,cr=3,eh=4,nh=5,ih=6,sh=7,Fc=0,rh=1,oh=2,Gn=0,ah=1,ch=2,lh=3,Oc=4,hh=5,uh=6,dh=7,zc=300,ki=301,Gi=302,ho=303,uo=304,mr=306,Hi=1e3,si=1001,fo=1002,Ve=1003,fh=1004,bs=1005,an=1006,Rr=1007,ri=1008,Pn=1009,Bc=1010,kc=1011,vs=1012,Xo=1013,oi=1014,_n=1015,ys=1016,qo=1017,Yo=1018,Vi=1020,Gc=35902,Hc=1021,Vc=1022,hn=1023,Wc=1024,Xc=1025,zi=1026,Wi=1027,Ko=1028,Zo=1029,qc=1030,$o=1031,Jo=1033,nr=33776,ir=33777,sr=33778,rr=33779,po=35840,mo=35841,go=35842,_o=35843,vo=36196,xo=37492,Mo=37496,yo=37808,So=37809,wo=37810,bo=37811,Eo=37812,To=37813,Ao=37814,Ro=37815,Co=37816,Po=37817,Lo=37818,Io=37819,Do=37820,Uo=37821,or=36492,No=36494,Fo=36495,Yc=36283,Oo=36284,zo=36285,Bo=36286,ph=3200,mh=3201,Kc=0,gh=1,Bn="",Pe="srgb",Vn="srgb-linear",jo="display-p3",gr="display-p3-linear",lr="linear",le="srgb",hr="rec709",ur="p3",fi=7680,ba=519,_h=512,vh=513,xh=514,Zc=515,Mh=516,yh=517,Sh=518,wh=519,ko=35044,Ea="300 es",Rn=2e3,dr=2001;class Ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ta=1234567;const fs=Math.PI/180,Xi=180/Math.PI;function Cn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[s&255]+Ie[s>>8&255]+Ie[s>>16&255]+Ie[s>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Te(s,t,e){return Math.max(t,Math.min(e,s))}function Qo(s,t){return(s%t+t)%t}function bh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Eh(s,t,e){return s!==t?(e-s)/(t-s):0}function ps(s,t,e){return(1-e)*s+e*t}function Th(s,t,e,n){return ps(s,t,1-Math.exp(-e*n))}function Ah(s,t=1){return t-Math.abs(Qo(s,t*2)-t)}function Rh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Ch(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Ph(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Lh(s,t){return s+Math.random()*(t-s)}function Ih(s){return s*(.5-Math.random())}function Dh(s){s!==void 0&&(Ta=s);let t=Ta+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Uh(s){return s*fs}function Nh(s){return s*Xi}function Fh(s){return(s&s-1)===0&&s!==0}function Oh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bh(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const qt={DEG2RAD:fs,RAD2DEG:Xi,generateUUID:Cn,clamp:Te,euclideanModulo:Qo,mapLinear:bh,inverseLerp:Eh,lerp:ps,damp:Th,pingpong:Ah,smoothstep:Rh,smootherstep:Ch,randInt:Ph,randFloat:Lh,randFloatSpread:Ih,seededRandom:Dh,degToRad:Uh,radToDeg:Nh,isPowerOfTwo:Fh,ceilPowerOfTwo:Oh,floorPowerOfTwo:zh,setQuaternionFromProperEuler:Bh,normalize:re,denormalize:cn};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,i,r,o,a,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],v=i[4],b=i[7],C=i[2],T=i[5],R=i[8];return r[0]=o*_+a*y+c*C,r[3]=o*m+a*v+c*T,r[6]=o*p+a*b+c*R,r[1]=l*_+h*y+d*C,r[4]=l*m+h*v+d*T,r[7]=l*p+h*b+d*R,r[2]=u*_+f*y+g*C,r[5]=u*m+f*v+g*T,r[8]=u*p+f*b+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=u*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cr.makeScale(t,e)),this}rotate(t){return this.premultiply(Cr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Cr=new Ht;function $c(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kh(){const s=fr("canvas");return s.style.display="block",s}const Aa={};function ta(s){s in Aa||(Aa[s]=!0,console.warn(s))}function Gh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ra=new Ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ca=new Ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Es={[Vn]:{transfer:lr,primaries:hr,toReference:s=>s,fromReference:s=>s},[Pe]:{transfer:le,primaries:hr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[gr]:{transfer:lr,primaries:ur,toReference:s=>s.applyMatrix3(Ca),fromReference:s=>s.applyMatrix3(Ra)},[jo]:{transfer:le,primaries:ur,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Ca),fromReference:s=>s.applyMatrix3(Ra).convertLinearToSRGB()}},Hh=new Set([Vn,gr]),oe={enabled:!0,_workingColorSpace:Vn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Hh.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=Es[t].toReference,i=Es[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Es[s].primaries},getTransfer:function(s){return s===Bn?lr:Es[s].transfer}};function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let pi;class Vh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{pi===void 0&&(pi=fr("canvas")),pi.width=t.width,pi.height=t.height;const n=pi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=pi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wh=0;class Jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Cn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Lr(i[o].image)):r.push(Lr(i[o]))}else r=Lr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Lr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xh=0;class Fe extends Ki{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=si,i=si,r=an,o=ri,a=hn,c=Pn,l=Fe.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Cn(),this.name="",this.source=new Jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=zc;Fe.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,i=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,b=(f+1)/2,C=(p+1)/2,T=(h+u)/4,R=(d+_)/4,D=(g+m)/4;return v>b&&v>C?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=R/n):b>C?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=T/i,r=D/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=R/r,i=D/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qh extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Jc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends qh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jc extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yh extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ze{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*_,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const C=Math.sqrt(v),T=Math.atan2(C,p*y);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}const b=a*y;if(c=c*m+u*b,l=l*m+f*b,h=h*m+g*b,d=d*m+_*b,m===1-a){const C=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=C,l*=C,h*=C,d*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ir.copy(this).projectOnVector(t),this.sub(Ir)}reflect(t){return this.sub(Ir.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ir=new w,Pa=new Ze;class li{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,nn):nn.fromBufferAttribute(r,o),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ts.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(t.matrixWorld),this.union(Ts)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),As.subVectors(this.max,Ji),mi.subVectors(t.a,Ji),gi.subVectors(t.b,Ji),_i.subVectors(t.c,Ji),In.subVectors(gi,mi),Dn.subVectors(_i,gi),Xn.subVectors(mi,_i);let e=[0,-In.z,In.y,0,-Dn.z,Dn.y,0,-Xn.z,Xn.y,In.z,0,-In.x,Dn.z,0,-Dn.x,Xn.z,0,-Xn.x,-In.y,In.x,0,-Dn.y,Dn.x,0,-Xn.y,Xn.x,0];return!Dr(e,mi,gi,_i,As)||(e=[1,0,0,0,1,0,0,0,1],!Dr(e,mi,gi,_i,As))?!1:(Rs.crossVectors(In,Dn),e=[Rs.x,Rs.y,Rs.z],Dr(e,mi,gi,_i,As))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yn=[new w,new w,new w,new w,new w,new w,new w,new w],nn=new w,Ts=new li,mi=new w,gi=new w,_i=new w,In=new w,Dn=new w,Xn=new w,Ji=new w,As=new w,Rs=new w,qn=new w;function Dr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){qn.fromArray(s,r);const a=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),c=t.dot(qn),l=e.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Kh=new li,ji=new w,Ur=new w;class Zi{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);const e=ji.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ji,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(Ur)),this.expandByPoint(ji.copy(t.center).sub(Ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new w,Nr=new w,Cs=new w,Un=new w,Fr=new w,Ps=new w,Or=new w;class Qc{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Nr.copy(t).add(e).multiplyScalar(.5),Cs.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(Nr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Cs),a=Un.dot(this.direction),c=-Un.dot(Cs),l=Un.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Nr).addScaledVector(Cs,u),f}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),i=Sn.dot(Sn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,i,r){Fr.subVectors(e,t),Ps.subVectors(n,t),Or.crossVectors(Fr,Ps);let o=this.direction.dot(Or),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Un.subVectors(this.origin,t);const c=a*this.direction.dot(Ps.crossVectors(Un,Ps));if(c<0)return null;const l=a*this.direction.dot(Fr.cross(Un));if(l<0||c+l>o)return null;const h=-a*Un.dot(Or);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(t,e,n,i,r,o,a,c,l,h,d,u,f,g,_,m){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,u,f,g,_,m)}set(t,e,n,i,r,o,a,c,l,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/vi.setFromMatrixColumn(t,0).length(),r=1/vi.setFromMatrixColumn(t,1).length(),o=1/vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zh,t,$h)}lookAt(t,e,n){const i=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Nn.crossVectors(n,Ye),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Nn.crossVectors(n,Ye)),Nn.normalize(),Ls.crossVectors(Ye,Nn),i[0]=Nn.x,i[4]=Ls.x,i[8]=Ye.x,i[1]=Nn.y,i[5]=Ls.y,i[9]=Ye.y,i[2]=Nn.z,i[6]=Ls.z,i[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],v=n[7],b=n[11],C=n[15],T=i[0],R=i[4],D=i[8],S=i[12],M=i[1],I=i[5],H=i[9],G=i[13],Y=i[2],Z=i[6],z=i[10],V=i[14],U=i[3],$=i[7],tt=i[11],ht=i[15];return r[0]=o*T+a*M+c*Y+l*U,r[4]=o*R+a*I+c*Z+l*$,r[8]=o*D+a*H+c*z+l*tt,r[12]=o*S+a*G+c*V+l*ht,r[1]=h*T+d*M+u*Y+f*U,r[5]=h*R+d*I+u*Z+f*$,r[9]=h*D+d*H+u*z+f*tt,r[13]=h*S+d*G+u*V+f*ht,r[2]=g*T+_*M+m*Y+p*U,r[6]=g*R+_*I+m*Z+p*$,r[10]=g*D+_*H+m*z+p*tt,r[14]=g*S+_*G+m*V+p*ht,r[3]=y*T+v*M+b*Y+C*U,r[7]=y*R+v*I+b*Z+C*$,r[11]=y*D+v*H+b*z+C*tt,r[15]=y*S+v*G+b*V+C*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*f-n*c*f)+_*(+e*c*f-e*l*u+r*o*u-i*o*f+i*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=d*m*l-_*u*l+_*c*f-a*m*f-d*c*p+a*u*p,v=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,b=h*_*l-g*d*l+g*a*f-o*_*f-h*a*p+o*d*p,C=g*d*c-h*_*c-g*a*u+o*_*u+h*a*m-o*d*m,T=e*y+n*v+i*b+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=y*R,t[1]=(_*u*r-d*m*r-_*i*f+n*m*f+d*i*p-n*u*p)*R,t[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*p+n*c*p)*R,t[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*f-n*c*f)*R,t[4]=v*R,t[5]=(h*m*r-g*u*r+g*i*f-e*m*f-h*i*p+e*u*p)*R,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*R,t[7]=(o*u*r-h*c*r+h*i*l-e*u*l-o*i*f+e*c*f)*R,t[8]=b*R,t[9]=(g*d*r-h*_*r-g*n*f+e*_*f+h*n*p-e*d*p)*R,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*R,t[12]=C*R,t[13]=(h*_*i-g*d*i+g*n*u-e*_*u-h*n*m+e*d*m)*R,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*m-e*a*m)*R,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,_=o*h,m=o*d,p=a*d,y=c*l,v=c*h,b=c*d,C=n.x,T=n.y,R=n.z;return i[0]=(1-(_+p))*C,i[1]=(f+b)*C,i[2]=(g-v)*C,i[3]=0,i[4]=(f-b)*T,i[5]=(1-(u+p))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(g+v)*R,i[9]=(m-y)*R,i[10]=(1-(u+_))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=vi.set(i[0],i[1],i[2]).length();const o=vi.set(i[4],i[5],i[6]).length(),a=vi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],sn.copy(this);const l=1/r,h=1/o,d=1/a;return sn.elements[0]*=l,sn.elements[1]*=l,sn.elements[2]*=l,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=d,sn.elements[9]*=d,sn.elements[10]*=d,e.setFromRotationMatrix(sn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Rn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(a===Rn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===dr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Rn){const c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-r),u=(e+t)*l,f=(n+i)*h;let g,_;if(a===Rn)g=(o+r)*d,_=-2*d;else if(a===dr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const vi=new w,sn=new Wt,Zh=new w(0,0,0),$h=new w(1,1,1),Nn=new w,Ls=new w,Ye=new w,La=new Wt,Ia=new Ze;class Ue{constructor(t=0,e=0,n=0,i=Ue.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return La.makeRotationFromQuaternion(t),this.setFromRotationMatrix(La,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ia.setFromEuler(this),this.setFromQuaternion(Ia,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ue.DEFAULT_ORDER="XYZ";class tl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jh=0;const Da=new w,xi=new Ze,wn=new Wt,Is=new w,Qi=new w,jh=new w,Qh=new Ze,Ua=new w(1,0,0),Na=new w(0,1,0),Fa=new w(0,0,1),Oa={type:"added"},tu={type:"removed"},Mi={type:"childadded",child:null},zr={type:"childremoved",child:null};class me extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new w,e=new Ue,n=new Ze,i=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Ht}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xi.setFromAxisAngle(t,e),this.quaternion.multiply(xi),this}rotateOnWorldAxis(t,e){return xi.setFromAxisAngle(t,e),this.quaternion.premultiply(xi),this}rotateX(t){return this.rotateOnAxis(Ua,t)}rotateY(t){return this.rotateOnAxis(Na,t)}rotateZ(t){return this.rotateOnAxis(Fa,t)}translateOnAxis(t,e){return Da.copy(t).applyQuaternion(this.quaternion),this.position.add(Da.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ua,t)}translateY(t){return this.translateOnAxis(Na,t)}translateZ(t){return this.translateOnAxis(Fa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Is.copy(t):Is.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Qi,Is,this.up):wn.lookAt(Is,Qi,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),xi.setFromRotationMatrix(wn),this.quaternion.premultiply(xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oa),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tu),zr.child=t,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oa),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,t,jh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,Qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}me.DEFAULT_UP=new w(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new w,bn=new w,Br=new w,En=new w,yi=new w,Si=new w,za=new w,kr=new w,Gr=new w,Hr=new w;class ln{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),rn.subVectors(t,e),i.cross(rn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){rn.subVectors(i,e),bn.subVectors(n,e),Br.subVectors(t,e);const o=rn.dot(rn),a=rn.dot(bn),c=rn.dot(Br),l=bn.dot(bn),h=bn.dot(Br),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,En)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,En.x),c.addScaledVector(o,En.y),c.addScaledVector(a,En.z),c)}static isFrontFacing(t,e,n,i){return rn.subVectors(n,e),bn.subVectors(t,e),rn.cross(bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),rn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;yi.subVectors(i,n),Si.subVectors(r,n),kr.subVectors(t,n);const c=yi.dot(kr),l=Si.dot(kr);if(c<=0&&l<=0)return e.copy(n);Gr.subVectors(t,i);const h=yi.dot(Gr),d=Si.dot(Gr);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(yi,o);Hr.subVectors(t,r);const f=yi.dot(Hr),g=Si.dot(Hr);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Si,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return za.subVectors(r,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(za,a);const p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(yi,o).addScaledVector(Si,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const el={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function Vr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Qo(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vr(o,r,t+1/3),this.g=Vr(o,r,t),this.b=Vr(o,r,t-1/3)}return oe.toWorkingColorSpace(this,i),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=el[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return oe.fromWorkingColorSpace(De.copy(this),t),Math.round(Te(De.r*255,0,255))*65536+Math.round(Te(De.g*255,0,255))*256+Math.round(Te(De.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(De.copy(this),e);const n=De.r,i=De.g,r=De.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Pe){oe.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,i=De.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Ds);const n=ps(Fn.h,Ds.h,e),i=ps(Fn.s,Ds.s,e),r=ps(Fn.l,Ds.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new Vt;Vt.NAMES=el;let eu=0;class hi extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=Oi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=lo,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ba,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ba&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}}class ce extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new w,Us=new gt;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ko,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return ta("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Us.fromBufferAttribute(this,e),Us.applyMatrix3(t),this.setXY(e,Us.x,Us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ko&&(t.usage=this.usage),t}}class nl extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class il extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class jt extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nu=0;const je=new Wt,Wr=new me,wi=new w,Ke=new li,ts=new li,be=new w;class _e extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($c(t)?il:nl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return Wr.lookAt(t),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ts.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(Ke.min,ts.min),Ke.expandByPoint(be),be.addVectors(Ke.max,ts.max),Ke.expandByPoint(be)):(Ke.expandByPoint(ts.min),Ke.expandByPoint(ts.max))}Ke.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)be.fromBufferAttribute(a,l),c&&(wi.fromBufferAttribute(t,l),be.add(wi)),i=Math.max(i,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new w,c[D]=new w;const l=new w,h=new w,d=new w,u=new gt,f=new gt,g=new gt,_=new w,m=new w;function p(D,S,M){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,D),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[D].add(_),a[S].add(_),a[M].add(_),c[D].add(m),c[S].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,S=y.length;D<S;++D){const M=y[D],I=M.start,H=M.count;for(let G=I,Y=I+H;G<Y;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const v=new w,b=new w,C=new w,T=new w;function R(D){C.fromBufferAttribute(i,D),T.copy(C);const S=a[D];v.copy(S),v.sub(C.multiplyScalar(C.dot(S))).normalize(),b.crossVectors(T,S);const I=b.dot(c[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,I)}for(let D=0,S=y.length;D<S;++D){const M=y[D],I=M.start,H=M.count;for(let G=I,Y=I+H;G<Y;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new w,r=new w,o=new w,a=new w,c=new w,l=new w,h=new w,d=new w;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new Oe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ba=new Wt,Yn=new Qc,Ns=new Zi,ka=new w,bi=new w,Ei=new w,Ti=new w,Xr=new w,Fs=new w,Os=new gt,zs=new gt,Bs=new gt,Ga=new w,Ha=new w,Va=new w,ks=new w,Gs=new w;class O extends me{constructor(t=new _e,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Fs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(Xr.fromBufferAttribute(d,t),o?Fs.addScaledVector(Xr,h):Fs.addScaledVector(Xr.sub(e),h))}e.add(Fs)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(Ns.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Ns,ka)===null||Yn.origin.distanceToSquared(ka)>(t.far-t.near)**2))&&(Ba.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(Ba),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,C=v;b<C;b+=3){const T=a.getX(b),R=a.getX(b+1),D=a.getX(b+2);i=Hs(this,p,t,n,l,h,d,T,R,D),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);i=Hs(this,o,t,n,l,h,d,y,v,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,C=v;b<C;b+=3){const T=b,R=b+1,D=b+2;i=Hs(this,p,t,n,l,h,d,T,R,D),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,v=m+1,b=m+2;i=Hs(this,o,t,n,l,h,d,y,v,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function iu(s,t,e,n,i,r,o,a){let c;if(t.side===ke?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Hn,a),c===null)return null;Gs.copy(a),Gs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Gs);return l<e.near||l>e.far?null:{distance:l,point:Gs.clone(),object:s}}function Hs(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,bi),s.getVertexPosition(c,Ei),s.getVertexPosition(l,Ti);const h=iu(s,t,e,n,bi,Ei,Ti,ks);if(h){i&&(Os.fromBufferAttribute(i,a),zs.fromBufferAttribute(i,c),Bs.fromBufferAttribute(i,l),h.uv=ln.getInterpolation(ks,bi,Ei,Ti,Os,zs,Bs,new gt)),r&&(Os.fromBufferAttribute(r,a),zs.fromBufferAttribute(r,c),Bs.fromBufferAttribute(r,l),h.uv1=ln.getInterpolation(ks,bi,Ei,Ti,Os,zs,Bs,new gt)),o&&(Ga.fromBufferAttribute(o,a),Ha.fromBufferAttribute(o,c),Va.fromBufferAttribute(o,l),h.normal=ln.getInterpolation(ks,bi,Ei,Ti,Ga,Ha,Va,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new w,materialIndex:0};ln.getNormal(bi,Ei,Ti,d.normal),h.face=d}return h}class ie extends _e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function g(_,m,p,y,v,b,C,T,R,D,S){const M=b/R,I=C/D,H=b/2,G=C/2,Y=T/2,Z=R+1,z=D+1;let V=0,U=0;const $=new w;for(let tt=0;tt<z;tt++){const ht=tt*I-G;for(let At=0;At<Z;At++){const Bt=At*M-H;$[_]=Bt*y,$[m]=ht*v,$[p]=Y,l.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=T>0?1:-1,h.push($.x,$.y,$.z),d.push(At/R),d.push(1-tt/D),V+=1}}for(let tt=0;tt<D;tt++)for(let ht=0;ht<R;ht++){const At=u+ht+Z*tt,Bt=u+ht+Z*(tt+1),X=u+(ht+1)+Z*(tt+1),st=u+(ht+1)+Z*tt;c.push(At,Bt,st),c.push(Bt,X,st),U+=6}a.addGroup(f,U,S),f+=U,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Be(s){const t={};for(let e=0;e<s.length;e++){const n=qi(s[e]);for(const i in n)t[i]=n[i]}return t}function su(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function sl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const ru={clone:qi,merge:Be};var ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ou,this.fragmentShader=au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class rl extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const On=new w,Wa=new gt,Xa=new gt;class Ge extends rl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Wa,Xa),e.subVectors(Xa,Wa)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ai=-90,Ri=1;class cu extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ge(Ai,Ri,t,e);i.layers=this.layers,this.add(i);const r=new Ge(Ai,Ri,t,e);r.layers=this.layers,this.add(r);const o=new Ge(Ai,Ri,t,e);o.layers=this.layers,this.add(o);const a=new Ge(Ai,Ri,t,e);a.layers=this.layers,this.add(a);const c=new Ge(Ai,Ri,t,e);c.layers=this.layers,this.add(c);const l=new Ge(Ai,Ri,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ol extends Fe{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ki,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lu extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ol(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ie(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:kn});r.uniforms.tEquirect.value=e;const o=new O(i,r),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=an),new cu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const qr=new w,hu=new w,uu=new Ht;class Qn{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=qr.subVectors(n,e).cross(hu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||uu.getNormalMatrix(t),i=this.coplanarPoint(qr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new Zi,Vs=new w;class ea{constructor(t=new Qn,e=new Qn,n=new Qn,i=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],y=i[13],v=i[14],b=i[15];if(n[0].setComponents(c-r,u-l,m-f,b-p).normalize(),n[1].setComponents(c+r,u+l,m+f,b+p).normalize(),n[2].setComponents(c+o,u+h,m+g,b+y).normalize(),n[3].setComponents(c-o,u-h,m-g,b-y).normalize(),n[4].setComponents(c-a,u-d,m-_,b-v).normalize(),e===Rn)n[5].setComponents(c+a,u+d,m+_,b+v).normalize();else if(e===dr)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){return Kn.center.set(0,0,0),Kn.radius=.7071067811865476,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Vs.x=i.normal.x>0?t.max.x:t.min.x,Vs.y=i.normal.y>0?t.max.y:t.min.y,Vs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function al(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function du(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c._updateRange,u=c.updateRanges;if(s.bindBuffer(l,a),d.count===-1&&u.length===0&&s.bufferSubData(l,0,h),u.length!==0){for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}d.count!==-1&&(s.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count),d.count=-1),c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class He extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*u-o;for(let v=0;v<l;v++){const b=v*d-r;g.push(b,-y,0),_.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const v=y+l*p,b=y+l*(p+1),C=y+1+l*(p+1),T=y+1+l*p;f.push(v,b,T),f.push(b,C,T)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.widthSegments,t.heightSegments)}}var fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pu=`#ifdef USE_ALPHAHASH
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
#endif`,mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xu=`#ifdef USE_AOMAP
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
#endif`,Mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yu=`#ifdef USE_BATCHING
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
#endif`,Su=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tu=`#ifdef USE_IRIDESCENCE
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
#endif`,Au=`#ifdef USE_BUMPMAP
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fu=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Ou=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zu=`vec3 transformedNormal = objectNormal;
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
#endif`,Bu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wu=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ju=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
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
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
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
#endif`,ud=`struct PhysicalMaterial {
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
}`,dd=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sd=`#if defined( USE_POINTS_UV )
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
#endif`,wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Td=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rd=`#ifdef USE_MORPHTARGETS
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
#endif`,Cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nd=`#ifdef USE_NORMALMAP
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
#endif`,Fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jd=`float getShadowMask() {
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
}`,jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,tf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ef=`#ifdef USE_SKINNING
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
#endif`,nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,of=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,af=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pf=`uniform sampler2D t2D;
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xf=`#include <common>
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
}`,Mf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,yf=`#define DISTANCE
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
}`,Sf=`#define DISTANCE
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`uniform float scale;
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
}`,Tf=`uniform vec3 diffuse;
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
}`,Af=`#include <common>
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Cf=`#define LAMBERT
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
}`,Pf=`#define LAMBERT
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
}`,Lf=`#define MATCAP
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
}`,If=`#define MATCAP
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
}`,Df=`#define NORMAL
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
}`,Uf=`#define NORMAL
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
}`,Nf=`#define PHONG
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
}`,Ff=`#define PHONG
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
}`,Of=`#define STANDARD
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
}`,zf=`#define STANDARD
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
}`,Bf=`#define TOON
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
}`,kf=`#define TOON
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
}`,Gf=`uniform float size;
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Vf=`#include <common>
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
}`,Wf=`uniform vec3 color;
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
}`,Xf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,qf=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:fu,alphahash_pars_fragment:pu,alphamap_fragment:mu,alphamap_pars_fragment:gu,alphatest_fragment:_u,alphatest_pars_fragment:vu,aomap_fragment:xu,aomap_pars_fragment:Mu,batching_pars_vertex:yu,batching_vertex:Su,begin_vertex:wu,beginnormal_vertex:bu,bsdfs:Eu,iridescence_fragment:Tu,bumpmap_pars_fragment:Au,clipping_planes_fragment:Ru,clipping_planes_pars_fragment:Cu,clipping_planes_pars_vertex:Pu,clipping_planes_vertex:Lu,color_fragment:Iu,color_pars_fragment:Du,color_pars_vertex:Uu,color_vertex:Nu,common:Fu,cube_uv_reflection_fragment:Ou,defaultnormal_vertex:zu,displacementmap_pars_vertex:Bu,displacementmap_vertex:ku,emissivemap_fragment:Gu,emissivemap_pars_fragment:Hu,colorspace_fragment:Vu,colorspace_pars_fragment:Wu,envmap_fragment:Xu,envmap_common_pars_fragment:qu,envmap_pars_fragment:Yu,envmap_pars_vertex:Ku,envmap_physical_pars_fragment:rd,envmap_vertex:Zu,fog_vertex:$u,fog_pars_vertex:Ju,fog_fragment:ju,fog_pars_fragment:Qu,gradientmap_pars_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:sd,lights_toon_fragment:od,lights_toon_pars_fragment:ad,lights_phong_fragment:cd,lights_phong_pars_fragment:ld,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:dd,lights_fragment_maps:fd,lights_fragment_end:pd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:_d,logdepthbuf_vertex:vd,map_fragment:xd,map_pars_fragment:Md,map_particle_fragment:yd,map_particle_pars_fragment:Sd,metalnessmap_fragment:wd,metalnessmap_pars_fragment:bd,morphinstance_vertex:Ed,morphcolor_vertex:Td,morphnormal_vertex:Ad,morphtarget_pars_vertex:Rd,morphtarget_vertex:Cd,normal_fragment_begin:Pd,normal_fragment_maps:Ld,normal_pars_fragment:Id,normal_pars_vertex:Dd,normal_vertex:Ud,normalmap_pars_fragment:Nd,clearcoat_normal_fragment_begin:Fd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Bd,opaque_fragment:kd,packing:Gd,premultiplied_alpha_fragment:Hd,project_vertex:Vd,dithering_fragment:Wd,dithering_pars_fragment:Xd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:Yd,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:Zd,shadowmap_vertex:$d,shadowmask_pars_fragment:Jd,skinbase_vertex:jd,skinning_pars_vertex:Qd,skinning_vertex:tf,skinnormal_vertex:ef,specularmap_fragment:nf,specularmap_pars_fragment:sf,tonemapping_fragment:rf,tonemapping_pars_fragment:of,transmission_fragment:af,transmission_pars_fragment:cf,uv_pars_fragment:lf,uv_pars_vertex:hf,uv_vertex:uf,worldpos_vertex:df,background_vert:ff,background_frag:pf,backgroundCube_vert:mf,backgroundCube_frag:gf,cube_vert:_f,cube_frag:vf,depth_vert:xf,depth_frag:Mf,distanceRGBA_vert:yf,distanceRGBA_frag:Sf,equirect_vert:wf,equirect_frag:bf,linedashed_vert:Ef,linedashed_frag:Tf,meshbasic_vert:Af,meshbasic_frag:Rf,meshlambert_vert:Cf,meshlambert_frag:Pf,meshmatcap_vert:Lf,meshmatcap_frag:If,meshnormal_vert:Df,meshnormal_frag:Uf,meshphong_vert:Nf,meshphong_frag:Ff,meshphysical_vert:Of,meshphysical_frag:zf,meshtoon_vert:Bf,meshtoon_frag:kf,points_vert:Gf,points_frag:Hf,shadow_vert:Vf,shadow_frag:Wf,sprite_vert:Xf,sprite_frag:qf},vt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},mn={basic:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Be([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Be([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Be([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Be([vt.points,vt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Be([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Be([vt.common,vt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Be([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Be([vt.sprite,vt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Be([vt.common,vt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Be([vt.lights,vt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};mn.physical={uniforms:Be([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const Ws={r:0,b:0,g:0},Zn=new Ue,Yf=new Wt;function Kf(s,t,e,n,i,r,o){const a=new Vt(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const b=g(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),v=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){const b=g(v);b&&(b.isCubeTexture||b.mapping===mr)?(h===void 0&&(h=new O(new ie(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:qi(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Zn.copy(v.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yf.makeRotationFromEuler(Zn)),h.material.toneMapped=oe.getTransfer(b.colorSpace)!==le,(d!==b||u!==b.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=b,u=b.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new O(new He(2,2),new vn({name:"BackgroundMaterial",uniforms:qi(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=oe.getTransfer(b.colorSpace)!==le,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||u!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=b,u=b.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Ws,sl(s)),n.buffers.color.setClear(Ws.r,Ws.g,Ws.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:m}}function Zf(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(M,I,H,G,Y){let Z=!1;const z=d(G,H,I);r!==z&&(r=z,l(r.object)),Z=f(M,G,H,Y),Z&&g(M,G,H,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,b(M,I,H,G),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,I,H){const G=H.wireframe===!0;let Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let Z=Y[I.id];Z===void 0&&(Z={},Y[I.id]=Z);let z=Z[G];return z===void 0&&(z=u(c()),Z[G]=z),z}function u(M){const I=[],H=[],G=[];for(let Y=0;Y<e;Y++)I[Y]=0,H[Y]=0,G[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:G,object:M,attributes:{},index:null}}function f(M,I,H,G){const Y=r.attributes,Z=I.attributes;let z=0;const V=H.getAttributes();for(const U in V)if(V[U].location>=0){const tt=Y[U];let ht=Z[U];if(ht===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),tt===void 0||tt.attribute!==ht||ht&&tt.data!==ht.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function g(M,I,H,G){const Y={},Z=I.attributes;let z=0;const V=H.getAttributes();for(const U in V)if(V[U].location>=0){let tt=Z[U];tt===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor));const ht={};ht.attribute=tt,tt&&tt.data&&(ht.data=tt.data),Y[U]=ht,z++}r.attributes=Y,r.attributesNum=z,r.index=G}function _(){const M=r.newAttributes;for(let I=0,H=M.length;I<H;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){const H=r.newAttributes,G=r.enabledAttributes,Y=r.attributeDivisors;H[M]=1,G[M]===0&&(s.enableVertexAttribArray(M),G[M]=1),Y[M]!==I&&(s.vertexAttribDivisor(M,I),Y[M]=I)}function y(){const M=r.newAttributes,I=r.enabledAttributes;for(let H=0,G=I.length;H<G;H++)I[H]!==M[H]&&(s.disableVertexAttribArray(H),I[H]=0)}function v(M,I,H,G,Y,Z,z){z===!0?s.vertexAttribIPointer(M,I,H,Y,Z):s.vertexAttribPointer(M,I,H,G,Y,Z)}function b(M,I,H,G){_();const Y=G.attributes,Z=H.getAttributes(),z=I.defaultAttributeValues;for(const V in Z){const U=Z[V];if(U.location>=0){let $=Y[V];if($===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){const tt=$.normalized,ht=$.itemSize,At=t.get($);if(At===void 0)continue;const Bt=At.buffer,X=At.type,st=At.bytesPerElement,at=X===s.INT||X===s.UNSIGNED_INT||$.gpuType===Xo;if($.isInterleavedBufferAttribute){const it=$.data,St=it.stride,Pt=$.offset;if(it.isInstancedInterleavedBuffer){for(let Ut=0;Ut<U.locationSize;Ut++)p(U.location+Ut,it.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ut=0;Ut<U.locationSize;Ut++)m(U.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,Bt);for(let Ut=0;Ut<U.locationSize;Ut++)v(U.location+Ut,ht/U.locationSize,X,tt,St*st,(Pt+ht/U.locationSize*Ut)*st,at)}else{if($.isInstancedBufferAttribute){for(let it=0;it<U.locationSize;it++)p(U.location+it,$.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let it=0;it<U.locationSize;it++)m(U.location+it);s.bindBuffer(s.ARRAY_BUFFER,Bt);for(let it=0;it<U.locationSize;it++)v(U.location+it,ht/U.locationSize,X,tt,ht*st,ht/U.locationSize*it*st,at)}}else if(z!==void 0){const tt=z[V];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(U.location,tt);break;case 3:s.vertexAttrib3fv(U.location,tt);break;case 4:s.vertexAttrib4fv(U.location,tt);break;default:s.vertexAttrib1fv(U.location,tt)}}}}y()}function C(){D();for(const M in n){const I=n[M];for(const H in I){const G=I[H];for(const Y in G)h(G[Y].object),delete G[Y];delete I[H]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const H in I){const G=I[H];for(const Y in G)h(G[Y].object),delete G[Y];delete I[H]}delete n[M.id]}function R(M){for(const I in n){const H=n[I];if(H[M.id]===void 0)continue;const G=H[M.id];for(const Y in G)h(G[Y].object),delete G[Y];delete H[M.id]}}function D(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function $f(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_];for(let _=0;_<u.length;_++)e.update(g,n,u[_])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jf(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==hn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Pn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==_n&&!R)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=f>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,maxTextures:u,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:p,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:C}}function jf(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Qn,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:n,v=y*4;let b=p.clippingState||null;c.value=b,b=h(g,u,v,f);for(let C=0;C!==v;++C)b[C]=e[C];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=f;v!==_;++v,b+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Qf(s){let t=new WeakMap;function e(o,a){return a===ho?o.mapping=ki:a===uo&&(o.mapping=Gi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ho||a===uo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new lu(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class cl extends rl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Fi=4,qa=[.125,.215,.35,.446,.526,.582],ni=20,Yr=new cl,Ya=new Vt;let Kr=null,Zr=0,$r=0,Jr=!1;const ti=(1+Math.sqrt(5))/2,Ci=1/ti,Ka=[new w(-ti,Ci,0),new w(ti,Ci,0),new w(-Ci,0,ti),new w(Ci,0,ti),new w(0,ti,-Ci),new w(0,ti,Ci),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class Za{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Kr=this._renderer.getRenderTarget(),Zr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ja(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ja(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kr,Zr,$r),this._renderer.xr.enabled=Jr,t.scissorTest=!1,Xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ki||t.mapping===Gi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kr=this._renderer.getRenderTarget(),Zr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:ys,format:hn,colorSpace:Vn,depthBuffer:!1},i=$a(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$a(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tp(r)),this._blurMaterial=ep(r,t,e)}return i}_compileMaterial(t){const e=new O(this._lodPlanes[0],t);this._renderer.compile(e,Yr)}_sceneToCubeUV(t,e,n,i){const a=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Ya),h.toneMapping=Gn,h.autoClear=!1;const f=new ce({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new O(new ie,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Ya),_=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const v=this._cubeSize;Xs(i,y*v,p>2?v:0,v,v),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ki||t.mapping===Gi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ja()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ja());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new O(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Xs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Yr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ka[(i-r-1)%Ka.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new O(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ni-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ni;m>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ni}`);const p=[];let y=0;for(let R=0;R<ni;++R){const D=R/_,S=Math.exp(-D*D/2);p.push(S),R===0?y+=S:R<m&&(y+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;const b=this._sizeLods[i],C=3*b*(i>v-Fi?i-v+Fi:0),T=4*(this._cubeSize-b);Xs(e,C,T,3*b,2*b),c.setRenderTarget(e),c.render(d,Yr)}}function tp(s){const t=[],e=[],n=[];let i=s;const r=s-Fi+1+qa.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Fi?c=qa[o-s+Fi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),v=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let T=0;T<f;T++){const R=T%3*2/3-1,D=T>2?0:-1,S=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];y.set(S,_*g*T),v.set(u,m*g*T);const M=[T,T,T,T,T,T];b.set(M,p*g*T)}const C=new _e;C.setAttribute("position",new Oe(y,_)),C.setAttribute("uv",new Oe(v,m)),C.setAttribute("faceIndex",new Oe(b,p)),t.push(C),i>Fi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $a(s,t,e){const n=new ai(s,t,e);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ep(s,t,e){const n=new Float32Array(ni),i=new w(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:na(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Ja(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:na(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function ja(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function na(){return`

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
	`}function np(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ho||c===uo,h=c===ki||c===Gi;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Za(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Za(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ip(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ta("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function sp(s,t,e,n){const i={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",o),delete i[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const g in u)t.update(u[g],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],s.ARRAY_BUFFER)}}function l(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let v=0,b=y.length;v<b;v+=3){const C=y[v+0],T=y[v+1],R=y[v+2];u.push(C,T,T,R,R,C)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,b=y.length/3-1;v<b;v+=3){const C=v+0,T=v+1,R=v+2;u.push(C,T,T,R,R,C)}}else return;const m=new($c(u)?il:nl)(u,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function rp(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y];for(let y=0;y<_.length;y++)e.update(p,n,_[y])}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function op(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ap(s,t,e){const n=new WeakMap,i=new he;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let b=0;g===!0&&(b=1),_===!0&&(b=2),m===!0&&(b=3);let C=a.attributes.position.count*b,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*T*4*d),D=new jc(R,C,T,d);D.type=_n,D.needsUpdate=!0;const S=b*4;for(let I=0;I<d;I++){const H=p[I],G=y[I],Y=v[I],Z=C*T*4*I;for(let z=0;z<H.count;z++){const V=z*S;g===!0&&(i.fromBufferAttribute(H,z),R[Z+V+0]=i.x,R[Z+V+1]=i.y,R[Z+V+2]=i.z,R[Z+V+3]=0),_===!0&&(i.fromBufferAttribute(G,z),R[Z+V+4]=i.x,R[Z+V+5]=i.y,R[Z+V+6]=i.z,R[Z+V+7]=0),m===!0&&(i.fromBufferAttribute(Y,z),R[Z+V+8]=i.x,R[Z+V+9]=i.y,R[Z+V+10]=i.z,R[Z+V+11]=Y.itemSize===4?i.w:1)}}u={count:d,texture:D,size:new gt(C,T)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function cp(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class ll extends Fe{constructor(t,e,n,i,r,o,a,c,l,h=zi){if(h!==zi&&h!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=oi),n===void 0&&h===Wi&&(n=Vi),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=c!==void 0?c:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const hl=new Fe,Qa=new ll(1,1),ul=new jc,dl=new Yh,fl=new ol,tc=[],ec=[],nc=new Float32Array(16),ic=new Float32Array(9),sc=new Float32Array(4);function $i(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=tc[i];if(r===void 0&&(r=new Float32Array(i),tc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Se(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function we(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function _r(s,t){let e=ec[t];e===void 0&&(e=new Int32Array(t),ec[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function lp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2fv(this.addr,t),we(e,t)}}function up(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;s.uniform3fv(this.addr,t),we(e,t)}}function dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4fv(this.addr,t),we(e,t)}}function fp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;sc.set(n),s.uniformMatrix2fv(this.addr,!1,sc),we(e,n)}}function pp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;ic.set(n),s.uniformMatrix3fv(this.addr,!1,ic),we(e,n)}}function mp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;nc.set(n),s.uniformMatrix4fv(this.addr,!1,nc),we(e,n)}}function gp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function _p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2iv(this.addr,t),we(e,t)}}function vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3iv(this.addr,t),we(e,t)}}function xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4iv(this.addr,t),we(e,t)}}function Mp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function yp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2uiv(this.addr,t),we(e,t)}}function Sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3uiv(this.addr,t),we(e,t)}}function wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4uiv(this.addr,t),we(e,t)}}function bp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Qa.compareFunction=Zc,r=Qa):r=hl,e.setTexture2D(t||r,i)}function Ep(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||dl,i)}function Tp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||fl,i)}function Ap(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ul,i)}function Rp(s){switch(s){case 5126:return lp;case 35664:return hp;case 35665:return up;case 35666:return dp;case 35674:return fp;case 35675:return pp;case 35676:return mp;case 5124:case 35670:return gp;case 35667:case 35671:return _p;case 35668:case 35672:return vp;case 35669:case 35673:return xp;case 5125:return Mp;case 36294:return yp;case 36295:return Sp;case 36296:return wp;case 35678:case 36198:case 36298:case 36306:case 35682:return bp;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return Tp;case 36289:case 36303:case 36311:case 36292:return Ap}}function Cp(s,t){s.uniform1fv(this.addr,t)}function Pp(s,t){const e=$i(t,this.size,2);s.uniform2fv(this.addr,e)}function Lp(s,t){const e=$i(t,this.size,3);s.uniform3fv(this.addr,e)}function Ip(s,t){const e=$i(t,this.size,4);s.uniform4fv(this.addr,e)}function Dp(s,t){const e=$i(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Up(s,t){const e=$i(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Np(s,t){const e=$i(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Fp(s,t){s.uniform1iv(this.addr,t)}function Op(s,t){s.uniform2iv(this.addr,t)}function zp(s,t){s.uniform3iv(this.addr,t)}function Bp(s,t){s.uniform4iv(this.addr,t)}function kp(s,t){s.uniform1uiv(this.addr,t)}function Gp(s,t){s.uniform2uiv(this.addr,t)}function Hp(s,t){s.uniform3uiv(this.addr,t)}function Vp(s,t){s.uniform4uiv(this.addr,t)}function Wp(s,t,e){const n=this.cache,i=t.length,r=_r(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||hl,r[o])}function Xp(s,t,e){const n=this.cache,i=t.length,r=_r(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||dl,r[o])}function qp(s,t,e){const n=this.cache,i=t.length,r=_r(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||fl,r[o])}function Yp(s,t,e){const n=this.cache,i=t.length,r=_r(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ul,r[o])}function Kp(s){switch(s){case 5126:return Cp;case 35664:return Pp;case 35665:return Lp;case 35666:return Ip;case 35674:return Dp;case 35675:return Up;case 35676:return Np;case 5124:case 35670:return Fp;case 35667:case 35671:return Op;case 35668:case 35672:return zp;case 35669:case 35673:return Bp;case 5125:return kp;case 36294:return Gp;case 36295:return Hp;case 36296:return Vp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return Xp;case 35680:case 36300:case 36308:case 36293:return qp;case 36289:case 36303:case 36311:case 36292:return Yp}}class Zp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rp(e.type)}}class $p{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kp(e.type)}}class Jp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const jr=/(\w+)(\])?(\[|\.)?/g;function rc(s,t){s.seq.push(t),s.map[t.id]=t}function jp(s,t,e){const n=s.name,i=n.length;for(jr.lastIndex=0;;){const r=jr.exec(n),o=jr.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){rc(e,l===void 0?new Zp(a,s,t):new $p(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Jp(a),rc(e,d)),e=d}}}class ar{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);jp(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function oc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Qp=37297;let tm=0;function em(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function nm(s){const t=oe.getPrimaries(oe.workingColorSpace),e=oe.getPrimaries(s);let n;switch(t===e?n="":t===ur&&e===hr?n="LinearDisplayP3ToLinearSRGB":t===hr&&e===ur&&(n="LinearSRGBToLinearDisplayP3"),s){case Vn:case gr:return[n,"LinearTransferOETF"];case Pe:case jo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function ac(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+em(s.getShaderSource(t),o)}else return i}function im(s,t){const e=nm(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sm(s,t){let e;switch(t){case ah:e="Linear";break;case ch:e="Reinhard";break;case lh:e="OptimizedCineon";break;case Oc:e="ACESFilmic";break;case uh:e="AgX";break;case dh:e="Neutral";break;case hh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function rm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function om(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function am(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ds(s){return s!==""}function cc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Go(s){return s.replace(cm,hm)}const lm=new Map;function hm(s,t){let e=Gt[t];if(e===void 0){const n=lm.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Go(e)}const um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hc(s){return s.replace(um,dm)}function dm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function uc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Uc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function pm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ki:case Gi:t="ENVMAP_TYPE_CUBE";break;case mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Gi:t="ENVMAP_MODE_REFRACTION";break}return t}function gm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Fc:t="ENVMAP_BLENDING_MULTIPLY";break;case rh:t="ENVMAP_BLENDING_MIX";break;case oh:t="ENVMAP_BLENDING_ADD";break}return t}function _m(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vm(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=fm(e),l=pm(e),h=mm(e),d=gm(e),u=_m(e),f=rm(e),g=om(r),_=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),p.length>0&&(p+=`
`)):(m=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),p=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,im("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),o=Go(o),o=cc(o,e),o=lc(o,e),a=Go(a),a=cc(a,e),a=lc(a,e),o=hc(o),a=hc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ea?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ea?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=y+m+o,b=y+p+a,C=oc(i,i.VERTEX_SHADER,v),T=oc(i,i.FRAGMENT_SHADER,b);i.attachShader(_,C),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(I){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(_).trim(),G=i.getShaderInfoLog(C).trim(),Y=i.getShaderInfoLog(T).trim();let Z=!0,z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,C,T);else{const V=ac(i,C,"vertex"),U=ac(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+V+`
`+U)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||Y==="")&&(z=!1);z&&(I.diagnostics={runnable:Z,programLog:H,vertexShader:{log:G,prefix:m},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(C),i.deleteShader(T),D=new ar(i,_),S=am(i,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Qp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}let xm=0;class Mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ym(t),e.set(t,n)),n}}class ym{constructor(t){this.id=xm++,this.code=t,this.usedTimes=0}}function Sm(s,t,e,n,i,r,o){const a=new tl,c=new Mm,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,I,H,G){const Y=H.fog,Z=G.geometry,z=S.isMeshStandardMaterial?H.environment:null,V=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),U=V&&V.mapping===mr?V.image.height:null,$=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const tt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ht=tt!==void 0?tt.length:0;let At=0;Z.morphAttributes.position!==void 0&&(At=1),Z.morphAttributes.normal!==void 0&&(At=2),Z.morphAttributes.color!==void 0&&(At=3);let Bt,X,st,at;if($){const Jt=mn[$];Bt=Jt.vertexShader,X=Jt.fragmentShader}else Bt=S.vertexShader,X=S.fragmentShader,c.update(S),st=c.getVertexShaderID(S),at=c.getFragmentShaderID(S);const it=s.getRenderTarget(),St=G.isInstancedMesh===!0,Pt=G.isBatchedMesh===!0,Ut=!!S.map,Kt=!!S.matcap,P=!!V,$t=!!S.aoMap,kt=!!S.lightMap,Xt=!!S.bumpMap,wt=!!S.normalMap,se=!!S.displacementMap,It=!!S.emissiveMap,ct=!!S.metalnessMap,A=!!S.roughnessMap,x=S.anisotropy>0,N=S.clearcoat>0,j=S.dispersion>0,nt=S.iridescence>0,et=S.sheen>0,xt=S.transmission>0,ft=x&&!!S.anisotropyMap,_t=N&&!!S.clearcoatMap,Lt=N&&!!S.clearcoatNormalMap,rt=N&&!!S.clearcoatRoughnessMap,K=nt&&!!S.iridescenceMap,pt=nt&&!!S.iridescenceThicknessMap,mt=et&&!!S.sheenColorMap,ot=et&&!!S.sheenRoughnessMap,bt=!!S.specularMap,Ft=!!S.specularColorMap,Qt=!!S.specularIntensityMap,F=xt&&!!S.transmissionMap,lt=xt&&!!S.thicknessMap,J=!!S.gradientMap,Q=!!S.alphaMap,ut=S.alphaTest>0,Dt=!!S.alphaHash,Zt=!!S.extensions;let de=Gn;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(de=s.toneMapping);const ge={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:X,defines:S.defines,customVertexShaderID:st,customFragmentShaderID:at,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&G._colorsTexture!==null,instancing:St,instancingColor:St&&G.instanceColor!==null,instancingMorph:St&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Vn,alphaToCoverage:!!S.alphaToCoverage,map:Ut,matcap:Kt,envMap:P,envMapMode:P&&V.mapping,envMapCubeUVHeight:U,aoMap:$t,lightMap:kt,bumpMap:Xt,normalMap:wt,displacementMap:u&&se,emissiveMap:It,normalMapObjectSpace:wt&&S.normalMapType===gh,normalMapTangentSpace:wt&&S.normalMapType===Kc,metalnessMap:ct,roughnessMap:A,anisotropy:x,anisotropyMap:ft,clearcoat:N,clearcoatMap:_t,clearcoatNormalMap:Lt,clearcoatRoughnessMap:rt,dispersion:j,iridescence:nt,iridescenceMap:K,iridescenceThicknessMap:pt,sheen:et,sheenColorMap:mt,sheenRoughnessMap:ot,specularMap:bt,specularColorMap:Ft,specularIntensityMap:Qt,transmission:xt,transmissionMap:F,thicknessMap:lt,gradientMap:J,opaque:S.transparent===!1&&S.blending===Oi&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:ut,alphaHash:Dt,combine:S.combine,mapUv:Ut&&_(S.map.channel),aoMapUv:$t&&_(S.aoMap.channel),lightMapUv:kt&&_(S.lightMap.channel),bumpMapUv:Xt&&_(S.bumpMap.channel),normalMapUv:wt&&_(S.normalMap.channel),displacementMapUv:se&&_(S.displacementMap.channel),emissiveMapUv:It&&_(S.emissiveMap.channel),metalnessMapUv:ct&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:ft&&_(S.anisotropyMap.channel),clearcoatMapUv:_t&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ot&&_(S.sheenRoughnessMap.channel),specularMapUv:bt&&_(S.specularMap.channel),specularColorMapUv:Ft&&_(S.specularColorMap.channel),specularIntensityMapUv:Qt&&_(S.specularIntensityMap.channel),transmissionMapUv:F&&_(S.transmissionMap.channel),thicknessMapUv:lt&&_(S.thicknessMap.channel),alphaMapUv:Q&&_(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(wt||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(Ut||Q),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:At,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:Ut&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ae,flipSided:S.side===ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&S.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.doubleSided&&a.enable(10),M.flipSided&&a.enable(11),M.useDepthPacking&&a.enable(12),M.dithering&&a.enable(13),M.transmission&&a.enable(14),M.sheen&&a.enable(15),M.opaque&&a.enable(16),M.pointsUvs&&a.enable(17),M.decodeVideoTexture&&a.enable(18),M.alphaToCoverage&&a.enable(19),S.push(a.mask)}function b(S){const M=g[S.type];let I;if(M){const H=mn[M];I=ru.clone(H.uniforms)}else I=S.uniforms;return I}function C(S,M){let I;for(let H=0,G=h.length;H<G;H++){const Y=h[H];if(Y.cacheKey===M){I=Y,++I.usedTimes;break}}return I===void 0&&(I=new vm(s,M,S,r),h.push(I)),I}function T(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:C,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:D}}function wm(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function bm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function dc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,g,_,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||bm),n.length>1&&n.sort(u||dc),i.length>1&&i.sort(u||dc)}function h(){for(let d=t,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Em(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new fc,s.set(n,[o])):i>=r.length?(o=new fc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Tm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new Vt};break;case"SpotLight":e={position:new w,direction:new w,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new w,halfWidth:new w,halfHeight:new w};break}return s[t.id]=e,e}}}function Am(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Rm=0;function Cm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Pm(s){const t=new Tm,e=Am(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);const i=new w,r=new Wt,o=new Wt;function a(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,v=0,b=0,C=0,T=0,R=0;l.sort(Cm);for(let S=0,M=l.length;S<M;S++){const I=l[S],H=I.color,G=I.intensity,Y=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*G,d+=H.g*G,u+=H.b*G;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],G);R++}else if(I.isDirectionalLight){const z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const V=I.shadow,U=e.get(I);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=z,f++}else if(I.isSpotLight){const z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(H).multiplyScalar(G),z.distance=Y,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[_]=z;const V=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,V.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[_]=V.matrix,I.castShadow){const U=e.get(I);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=Z,b++}_++}else if(I.isRectAreaLight){const z=t.get(I);z.color.copy(H).multiplyScalar(G),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=z,m++}else if(I.isPointLight){const z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){const V=I.shadow,U=e.get(I);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=z,g++}else if(I.isHemisphereLight){const z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(G),z.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[p]=z,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==v||D.numSpotShadows!==b||D.numSpotMaps!==C||D.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,D.directionalLength=f,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=v,D.numSpotShadows=b,D.numSpotMaps=C,D.numLightProbes=R,n.version=Rm++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const v=l[p];if(v.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),d++}else if(v.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function pc(s){const t=new Pm(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Lm(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new pc(s),t.set(i,[a])):r>=o.length?(a=new pc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Im extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dm extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Um=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nm=`uniform sampler2D shadow_pass;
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
}`;function Fm(s,t,e){let n=new ea;const i=new gt,r=new gt,o=new he,a=new Im({depthPacking:mh}),c=new Dm,l={},h=e.maxTextureSize,d={[Hn]:ke,[ke]:Hn,[Ae]:Ae},u=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Um,fragmentShader:Nm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new O(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let p=this.type;this.render=function(T,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),H=s.state;H.setBlending(kn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const G=p!==An&&this.type===An,Y=p===An&&this.type!==An;for(let Z=0,z=T.length;Z<z;Z++){const V=T[Z],U=V.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const $=U.getFrameExtents();if(i.multiply($),r.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,U.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,U.mapSize.y=r.y)),U.map===null||G===!0||Y===!0){const ht=this.type!==An?{minFilter:Ve,magFilter:Ve}:{};U.map!==null&&U.map.dispose(),U.map=new ai(i.x,i.y,ht),U.map.texture.name=V.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();const tt=U.getViewportCount();for(let ht=0;ht<tt;ht++){const At=U.getViewport(ht);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),H.viewport(o),U.updateMatrices(V,ht),n=U.getFrustum(),b(R,D,U.camera,V,this.type)}U.isPointLightShadow!==!0&&this.type===An&&y(U,D),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,I)};function y(T,R){const D=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ai(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(R,null,D,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(R,null,D,f,_,null)}function v(T,R,D,S){let M=null;const I=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=D.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const H=M.uuid,G=R.uuid;let Y=l[H];Y===void 0&&(Y={},l[H]=Y);let Z=Y[G];Z===void 0&&(Z=M.clone(),Y[G]=Z,R.addEventListener("dispose",C)),M=Z}if(M.visible=R.visible,M.wireframe=R.wireframe,S===An?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:d[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=s.properties.get(M);H.light=D}return M}function b(T,R,D,S,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===An)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const G=t.update(T),Y=T.material;if(Array.isArray(Y)){const Z=G.groups;for(let z=0,V=Z.length;z<V;z++){const U=Z[z],$=Y[U.materialIndex];if($&&$.visible){const tt=v(T,$,S,M);T.onBeforeShadow(s,T,R,D,G,tt,U),s.renderBufferDirect(D,null,G,tt,T,U),T.onAfterShadow(s,T,R,D,G,tt,U)}}}else if(Y.visible){const Z=v(T,Y,S,M);T.onBeforeShadow(s,T,R,D,G,Z,null),s.renderBufferDirect(D,null,G,Z,T,null),T.onAfterShadow(s,T,R,D,G,Z,null)}}const H=T.children;for(let G=0,Y=H.length;G<Y;G++)b(H[G],R,D,S,M)}function C(T){T.target.removeEventListener("dispose",C);for(const D in l){const S=l[D],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}function Om(s){function t(){let F=!1;const lt=new he;let J=null;const Q=new he(0,0,0,0);return{setMask:function(ut){J!==ut&&!F&&(s.colorMask(ut,ut,ut,ut),J=ut)},setLocked:function(ut){F=ut},setClear:function(ut,Dt,Zt,de,ge){ge===!0&&(ut*=de,Dt*=de,Zt*=de),lt.set(ut,Dt,Zt,de),Q.equals(lt)===!1&&(s.clearColor(ut,Dt,Zt,de),Q.copy(lt))},reset:function(){F=!1,J=null,Q.set(-1,0,0,0)}}}function e(){let F=!1,lt=null,J=null,Q=null;return{setTest:function(ut){ut?at(s.DEPTH_TEST):it(s.DEPTH_TEST)},setMask:function(ut){lt!==ut&&!F&&(s.depthMask(ut),lt=ut)},setFunc:function(ut){if(J!==ut){switch(ut){case jl:s.depthFunc(s.NEVER);break;case Ql:s.depthFunc(s.ALWAYS);break;case th:s.depthFunc(s.LESS);break;case cr:s.depthFunc(s.LEQUAL);break;case eh:s.depthFunc(s.EQUAL);break;case nh:s.depthFunc(s.GEQUAL);break;case ih:s.depthFunc(s.GREATER);break;case sh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=ut}},setLocked:function(ut){F=ut},setClear:function(ut){Q!==ut&&(s.clearDepth(ut),Q=ut)},reset:function(){F=!1,lt=null,J=null,Q=null}}}function n(){let F=!1,lt=null,J=null,Q=null,ut=null,Dt=null,Zt=null,de=null,ge=null;return{setTest:function(Jt){F||(Jt?at(s.STENCIL_TEST):it(s.STENCIL_TEST))},setMask:function(Jt){lt!==Jt&&!F&&(s.stencilMask(Jt),lt=Jt)},setFunc:function(Jt,We,pn){(J!==Jt||Q!==We||ut!==pn)&&(s.stencilFunc(Jt,We,pn),J=Jt,Q=We,ut=pn)},setOp:function(Jt,We,pn){(Dt!==Jt||Zt!==We||de!==pn)&&(s.stencilOp(Jt,We,pn),Dt=Jt,Zt=We,de=pn)},setLocked:function(Jt){F=Jt},setClear:function(Jt){ge!==Jt&&(s.clearStencil(Jt),ge=Jt)},reset:function(){F=!1,lt=null,J=null,Q=null,ut=null,Dt=null,Zt=null,de=null,ge=null}}}const i=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap;let l={},h={},d=new WeakMap,u=[],f=null,g=!1,_=null,m=null,p=null,y=null,v=null,b=null,C=null,T=new Vt(0,0,0),R=0,D=!1,S=null,M=null,I=null,H=null,G=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,z=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(V)[1]),Z=z>=1):V.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Z=z>=2);let U=null,$={};const tt=s.getParameter(s.SCISSOR_BOX),ht=s.getParameter(s.VIEWPORT),At=new he().fromArray(tt),Bt=new he().fromArray(ht);function X(F,lt,J,Q){const ut=new Uint8Array(4),Dt=s.createTexture();s.bindTexture(F,Dt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<J;Zt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(lt+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return Dt}const st={};st[s.TEXTURE_2D]=X(s.TEXTURE_2D,s.TEXTURE_2D,1),st[s.TEXTURE_CUBE_MAP]=X(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[s.TEXTURE_2D_ARRAY]=X(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),st[s.TEXTURE_3D]=X(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),at(s.DEPTH_TEST),r.setFunc(cr),Xt(!1),wt(ya),at(s.CULL_FACE),$t(kn);function at(F){l[F]!==!0&&(s.enable(F),l[F]=!0)}function it(F){l[F]!==!1&&(s.disable(F),l[F]=!1)}function St(F,lt){return h[F]!==lt?(s.bindFramebuffer(F,lt),h[F]=lt,F===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=lt),F===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function Pt(F,lt){let J=u,Q=!1;if(F){J=d.get(lt),J===void 0&&(J=[],d.set(lt,J));const ut=F.textures;if(J.length!==ut.length||J[0]!==s.COLOR_ATTACHMENT0){for(let Dt=0,Zt=ut.length;Dt<Zt;Dt++)J[Dt]=s.COLOR_ATTACHMENT0+Dt;J.length=ut.length,Q=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,Q=!0);Q&&s.drawBuffers(J)}function Ut(F){return f!==F?(s.useProgram(F),f=F,!0):!1}const Kt={[ei]:s.FUNC_ADD,[Nl]:s.FUNC_SUBTRACT,[Fl]:s.FUNC_REVERSE_SUBTRACT};Kt[Ol]=s.MIN,Kt[zl]=s.MAX;const P={[Bl]:s.ZERO,[kl]:s.ONE,[Gl]:s.SRC_COLOR,[co]:s.SRC_ALPHA,[Yl]:s.SRC_ALPHA_SATURATE,[Xl]:s.DST_COLOR,[Vl]:s.DST_ALPHA,[Hl]:s.ONE_MINUS_SRC_COLOR,[lo]:s.ONE_MINUS_SRC_ALPHA,[ql]:s.ONE_MINUS_DST_COLOR,[Wl]:s.ONE_MINUS_DST_ALPHA,[Kl]:s.CONSTANT_COLOR,[Zl]:s.ONE_MINUS_CONSTANT_COLOR,[$l]:s.CONSTANT_ALPHA,[Jl]:s.ONE_MINUS_CONSTANT_ALPHA};function $t(F,lt,J,Q,ut,Dt,Zt,de,ge,Jt){if(F===kn){g===!0&&(it(s.BLEND),g=!1);return}if(g===!1&&(at(s.BLEND),g=!0),F!==Ul){if(F!==_||Jt!==D){if((m!==ei||v!==ei)&&(s.blendEquation(s.FUNC_ADD),m=ei,v=ei),Jt)switch(F){case Oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ye:s.blendFunc(s.ONE,s.ONE);break;case Sa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ye:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Sa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}p=null,y=null,b=null,C=null,T.set(0,0,0),R=0,_=F,D=Jt}return}ut=ut||lt,Dt=Dt||J,Zt=Zt||Q,(lt!==m||ut!==v)&&(s.blendEquationSeparate(Kt[lt],Kt[ut]),m=lt,v=ut),(J!==p||Q!==y||Dt!==b||Zt!==C)&&(s.blendFuncSeparate(P[J],P[Q],P[Dt],P[Zt]),p=J,y=Q,b=Dt,C=Zt),(de.equals(T)===!1||ge!==R)&&(s.blendColor(de.r,de.g,de.b,ge),T.copy(de),R=ge),_=F,D=!1}function kt(F,lt){F.side===Ae?it(s.CULL_FACE):at(s.CULL_FACE);let J=F.side===ke;lt&&(J=!J),Xt(J),F.blending===Oi&&F.transparent===!1?$t(kn):$t(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),i.setMask(F.colorWrite);const Q=F.stencilWrite;o.setTest(Q),Q&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),It(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):it(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(F){S!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),S=F)}function wt(F){F!==Ll?(at(s.CULL_FACE),F!==M&&(F===ya?s.cullFace(s.BACK):F===Il?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):it(s.CULL_FACE),M=F}function se(F){F!==I&&(Z&&s.lineWidth(F),I=F)}function It(F,lt,J){F?(at(s.POLYGON_OFFSET_FILL),(H!==lt||G!==J)&&(s.polygonOffset(lt,J),H=lt,G=J)):it(s.POLYGON_OFFSET_FILL)}function ct(F){F?at(s.SCISSOR_TEST):it(s.SCISSOR_TEST)}function A(F){F===void 0&&(F=s.TEXTURE0+Y-1),U!==F&&(s.activeTexture(F),U=F)}function x(F,lt,J){J===void 0&&(U===null?J=s.TEXTURE0+Y-1:J=U);let Q=$[J];Q===void 0&&(Q={type:void 0,texture:void 0},$[J]=Q),(Q.type!==F||Q.texture!==lt)&&(U!==J&&(s.activeTexture(J),U=J),s.bindTexture(F,lt||st[F]),Q.type=F,Q.texture=lt)}function N(){const F=$[U];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(F){At.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),At.copy(F))}function ot(F){Bt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Bt.copy(F))}function bt(F,lt){let J=c.get(lt);J===void 0&&(J=new WeakMap,c.set(lt,J));let Q=J.get(F);Q===void 0&&(Q=s.getUniformBlockIndex(lt,F.name),J.set(F,Q))}function Ft(F,lt){const Q=c.get(lt).get(F);a.get(lt)!==Q&&(s.uniformBlockBinding(lt,Q,F.__bindingPointIndex),a.set(lt,Q))}function Qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},U=null,$={},h={},d=new WeakMap,u=[],f=null,g=!1,_=null,m=null,p=null,y=null,v=null,b=null,C=null,T=new Vt(0,0,0),R=0,D=!1,S=null,M=null,I=null,H=null,G=null,At.set(0,0,s.canvas.width,s.canvas.height),Bt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:at,disable:it,bindFramebuffer:St,drawBuffers:Pt,useProgram:Ut,setBlending:$t,setMaterial:kt,setFlipSided:Xt,setCullFace:wt,setLineWidth:se,setPolygonOffset:It,setScissorTest:ct,activeTexture:A,bindTexture:x,unbindTexture:N,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:K,texImage3D:pt,updateUBOMapping:bt,uniformBlockBinding:Ft,texStorage2D:Lt,texStorage3D:rt,texSubImage2D:et,texSubImage3D:xt,compressedTexSubImage2D:ft,compressedTexSubImage3D:_t,scissor:mt,viewport:ot,reset:Qt}}function mc(s,t,e,n){const i=zm(n);switch(e){case Hc:return s*t;case Wc:return s*t;case Xc:return s*t*2;case Ko:return s*t/i.components*i.byteLength;case Zo:return s*t/i.components*i.byteLength;case qc:return s*t*2/i.components*i.byteLength;case $o:return s*t*2/i.components*i.byteLength;case Vc:return s*t*3/i.components*i.byteLength;case hn:return s*t*4/i.components*i.byteLength;case Jo:return s*t*4/i.components*i.byteLength;case nr:case ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:case _o:return Math.max(s,16)*Math.max(t,8)/4;case po:case go:return Math.max(s,8)*Math.max(t,8)/2;case vo:case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case wo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case bo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case To:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Co:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Po:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Io:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Do:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case or:case No:case Fo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Yc:case Oo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zo:case Bo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(s){switch(s){case Pn:case Bc:return{byteLength:1,components:1};case vs:case kc:case ys:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case oi:case Xo:case _n:return{byteLength:4,components:1};case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Bm(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return f?new OffscreenCanvas(A,x):fr("canvas")}function _(A,x,N){let j=1;const nt=ct(A);if((nt.width>N||nt.height>N)&&(j=N/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const et=Math.floor(j*nt.width),xt=Math.floor(j*nt.height);d===void 0&&(d=g(et,xt));const ft=x?g(et,xt):d;return ft.width=et,ft.height=xt,ft.getContext("2d").drawImage(A,0,0,et,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+et+"x"+xt+")."),ft}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function m(A){return A.generateMipmaps&&A.minFilter!==Ve&&A.minFilter!==an}function p(A){s.generateMipmap(A)}function y(A,x,N,j,nt=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let et=x;if(x===s.RED&&(N===s.FLOAT&&(et=s.R32F),N===s.HALF_FLOAT&&(et=s.R16F),N===s.UNSIGNED_BYTE&&(et=s.R8)),x===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(et=s.R8UI),N===s.UNSIGNED_SHORT&&(et=s.R16UI),N===s.UNSIGNED_INT&&(et=s.R32UI),N===s.BYTE&&(et=s.R8I),N===s.SHORT&&(et=s.R16I),N===s.INT&&(et=s.R32I)),x===s.RG&&(N===s.FLOAT&&(et=s.RG32F),N===s.HALF_FLOAT&&(et=s.RG16F),N===s.UNSIGNED_BYTE&&(et=s.RG8)),x===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(et=s.RG8UI),N===s.UNSIGNED_SHORT&&(et=s.RG16UI),N===s.UNSIGNED_INT&&(et=s.RG32UI),N===s.BYTE&&(et=s.RG8I),N===s.SHORT&&(et=s.RG16I),N===s.INT&&(et=s.RG32I)),x===s.RGB&&N===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),x===s.RGBA){const xt=nt?lr:oe.getTransfer(j);N===s.FLOAT&&(et=s.RGBA32F),N===s.HALF_FLOAT&&(et=s.RGBA16F),N===s.UNSIGNED_BYTE&&(et=xt===le?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(A,x){let N;return A?x===null||x===oi||x===Vi?N=s.DEPTH24_STENCIL8:x===_n?N=s.DEPTH32F_STENCIL8:x===vs&&(N=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===oi||x===Vi?N=s.DEPTH_COMPONENT24:x===_n?N=s.DEPTH_COMPONENT32F:x===vs&&(N=s.DEPTH_COMPONENT16),N}function b(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ve&&A.minFilter!==an?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function C(A){const x=A.target;x.removeEventListener("dispose",C),R(x),x.isVideoTexture&&h.delete(x)}function T(A){const x=A.target;x.removeEventListener("dispose",T),S(x)}function R(A){const x=n.get(A);if(x.__webglInit===void 0)return;const N=A.source,j=u.get(N);if(j){const nt=j[x.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&D(A),Object.keys(j).length===0&&u.delete(N)}n.remove(A)}function D(A){const x=n.get(A);s.deleteTexture(x.__webglTexture);const N=A.source,j=u.get(N);delete j[x.__cacheKey],o.memory.textures--}function S(A){const x=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let nt=0;nt<x.__webglFramebuffer[j].length;nt++)s.deleteFramebuffer(x.__webglFramebuffer[j][nt]);else s.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)s.deleteFramebuffer(x.__webglFramebuffer[j]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const N=A.textures;for(let j=0,nt=N.length;j<nt;j++){const et=n.get(N[j]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(N[j])}n.remove(A)}let M=0;function I(){M=0}function H(){const A=M;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),M+=1,A}function G(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Y(A,x){const N=n.get(A);if(A.isVideoTexture&&se(A),A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(N,A,x);return}}e.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+x)}function Z(A,x){const N=n.get(A);if(A.version>0&&N.__version!==A.version){Bt(N,A,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+x)}function z(A,x){const N=n.get(A);if(A.version>0&&N.__version!==A.version){Bt(N,A,x);return}e.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+x)}function V(A,x){const N=n.get(A);if(A.version>0&&N.__version!==A.version){X(N,A,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+x)}const U={[Hi]:s.REPEAT,[si]:s.CLAMP_TO_EDGE,[fo]:s.MIRRORED_REPEAT},$={[Ve]:s.NEAREST,[fh]:s.NEAREST_MIPMAP_NEAREST,[bs]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[Rr]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},tt={[_h]:s.NEVER,[wh]:s.ALWAYS,[vh]:s.LESS,[Zc]:s.LEQUAL,[xh]:s.EQUAL,[Sh]:s.GEQUAL,[Mh]:s.GREATER,[yh]:s.NOTEQUAL};function ht(A,x){if(x.type===_n&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===an||x.magFilter===Rr||x.magFilter===bs||x.magFilter===ri||x.minFilter===an||x.minFilter===Rr||x.minFilter===bs||x.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,U[x.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,U[x.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,U[x.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,$[x.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,$[x.minFilter]),x.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,tt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ve||x.minFilter!==bs&&x.minFilter!==ri||x.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function At(A,x){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",C));const j=x.source;let nt=u.get(j);nt===void 0&&(nt={},u.set(j,nt));const et=G(x);if(et!==A.__cacheKey){nt[et]===void 0&&(nt[et]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,N=!0),nt[et].usedTimes++;const xt=nt[A.__cacheKey];xt!==void 0&&(nt[A.__cacheKey].usedTimes--,xt.usedTimes===0&&D(x)),A.__cacheKey=et,A.__webglTexture=nt[et].texture}return N}function Bt(A,x,N){let j=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=s.TEXTURE_3D);const nt=At(A,x),et=x.source;e.bindTexture(j,A.__webglTexture,s.TEXTURE0+N);const xt=n.get(et);if(et.version!==xt.__version||nt===!0){e.activeTexture(s.TEXTURE0+N);const ft=oe.getPrimaries(oe.workingColorSpace),_t=x.colorSpace===Bn?null:oe.getPrimaries(x.colorSpace),Lt=x.colorSpace===Bn||ft===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let rt=_(x.image,!1,i.maxTextureSize);rt=It(x,rt);const K=r.convert(x.format,x.colorSpace),pt=r.convert(x.type);let mt=y(x.internalFormat,K,pt,x.colorSpace,x.isVideoTexture);ht(j,x);let ot;const bt=x.mipmaps,Ft=x.isVideoTexture!==!0,Qt=xt.__version===void 0||nt===!0,F=et.dataReady,lt=b(x,rt);if(x.isDepthTexture)mt=v(x.format===Wi,x.type),Qt&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,mt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,mt,rt.width,rt.height,0,K,pt,null));else if(x.isDataTexture)if(bt.length>0){Ft&&Qt&&e.texStorage2D(s.TEXTURE_2D,lt,mt,bt[0].width,bt[0].height);for(let J=0,Q=bt.length;J<Q;J++)ot=bt[J],Ft?F&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,ot.width,ot.height,K,pt,ot.data):e.texImage2D(s.TEXTURE_2D,J,mt,ot.width,ot.height,0,K,pt,ot.data);x.generateMipmaps=!1}else Ft?(Qt&&e.texStorage2D(s.TEXTURE_2D,lt,mt,rt.width,rt.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,K,pt,rt.data)):e.texImage2D(s.TEXTURE_2D,0,mt,rt.width,rt.height,0,K,pt,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ft&&Qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,mt,bt[0].width,bt[0].height,rt.depth);for(let J=0,Q=bt.length;J<Q;J++)if(ot=bt[J],x.format!==hn)if(K!==null)if(Ft){if(F)if(x.layerUpdates.size>0){const ut=mc(ot.width,ot.height,x.format,x.type);for(const Dt of x.layerUpdates){const Zt=ot.data.subarray(Dt*ut/ot.data.BYTES_PER_ELEMENT,(Dt+1)*ut/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,Dt,ot.width,ot.height,1,K,Zt,0,0)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ot.width,ot.height,rt.depth,K,ot.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,mt,ot.width,ot.height,rt.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ot.width,ot.height,rt.depth,K,pt,ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,mt,ot.width,ot.height,rt.depth,0,K,pt,ot.data)}else{Ft&&Qt&&e.texStorage2D(s.TEXTURE_2D,lt,mt,bt[0].width,bt[0].height);for(let J=0,Q=bt.length;J<Q;J++)ot=bt[J],x.format!==hn?K!==null?Ft?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,ot.width,ot.height,K,ot.data):e.compressedTexImage2D(s.TEXTURE_2D,J,mt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?F&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,ot.width,ot.height,K,pt,ot.data):e.texImage2D(s.TEXTURE_2D,J,mt,ot.width,ot.height,0,K,pt,ot.data)}else if(x.isDataArrayTexture)if(Ft){if(Qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,mt,rt.width,rt.height,rt.depth),F)if(x.layerUpdates.size>0){const J=mc(rt.width,rt.height,x.format,x.type);for(const Q of x.layerUpdates){const ut=rt.data.subarray(Q*J/rt.data.BYTES_PER_ELEMENT,(Q+1)*J/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,K,pt,ut)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,K,pt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,mt,rt.width,rt.height,rt.depth,0,K,pt,rt.data);else if(x.isData3DTexture)Ft?(Qt&&e.texStorage3D(s.TEXTURE_3D,lt,mt,rt.width,rt.height,rt.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,K,pt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,mt,rt.width,rt.height,rt.depth,0,K,pt,rt.data);else if(x.isFramebufferTexture){if(Qt)if(Ft)e.texStorage2D(s.TEXTURE_2D,lt,mt,rt.width,rt.height);else{let J=rt.width,Q=rt.height;for(let ut=0;ut<lt;ut++)e.texImage2D(s.TEXTURE_2D,ut,mt,J,Q,0,K,pt,null),J>>=1,Q>>=1}}else if(bt.length>0){if(Ft&&Qt){const J=ct(bt[0]);e.texStorage2D(s.TEXTURE_2D,lt,mt,J.width,J.height)}for(let J=0,Q=bt.length;J<Q;J++)ot=bt[J],Ft?F&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,K,pt,ot):e.texImage2D(s.TEXTURE_2D,J,mt,K,pt,ot);x.generateMipmaps=!1}else if(Ft){if(Qt){const J=ct(rt);e.texStorage2D(s.TEXTURE_2D,lt,mt,J.width,J.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,K,pt,rt)}else e.texImage2D(s.TEXTURE_2D,0,mt,K,pt,rt);m(x)&&p(j),xt.__version=et.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function X(A,x,N){if(x.image.length!==6)return;const j=At(A,x),nt=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+N);const et=n.get(nt);if(nt.version!==et.__version||j===!0){e.activeTexture(s.TEXTURE0+N);const xt=oe.getPrimaries(oe.workingColorSpace),ft=x.colorSpace===Bn?null:oe.getPrimaries(x.colorSpace),_t=x.colorSpace===Bn||xt===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Lt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,K=[];for(let Q=0;Q<6;Q++)!Lt&&!rt?K[Q]=_(x.image[Q],!0,i.maxCubemapSize):K[Q]=rt?x.image[Q].image:x.image[Q],K[Q]=It(x,K[Q]);const pt=K[0],mt=r.convert(x.format,x.colorSpace),ot=r.convert(x.type),bt=y(x.internalFormat,mt,ot,x.colorSpace),Ft=x.isVideoTexture!==!0,Qt=et.__version===void 0||j===!0,F=nt.dataReady;let lt=b(x,pt);ht(s.TEXTURE_CUBE_MAP,x);let J;if(Lt){Ft&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,bt,pt.width,pt.height);for(let Q=0;Q<6;Q++){J=K[Q].mipmaps;for(let ut=0;ut<J.length;ut++){const Dt=J[ut];x.format!==hn?mt!==null?Ft?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,Dt.width,Dt.height,mt,Dt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,bt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,Dt.width,Dt.height,mt,ot,Dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,bt,Dt.width,Dt.height,0,mt,ot,Dt.data)}}}else{if(J=x.mipmaps,Ft&&Qt){J.length>0&&lt++;const Q=ct(K[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,bt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){Ft?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,K[Q].width,K[Q].height,mt,ot,K[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,bt,K[Q].width,K[Q].height,0,mt,ot,K[Q].data);for(let ut=0;ut<J.length;ut++){const Zt=J[ut].image[Q].image;Ft?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Zt.width,Zt.height,mt,ot,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,bt,Zt.width,Zt.height,0,mt,ot,Zt.data)}}else{Ft?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,mt,ot,K[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,bt,mt,ot,K[Q]);for(let ut=0;ut<J.length;ut++){const Dt=J[ut];Ft?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,mt,ot,Dt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,bt,mt,ot,Dt.image[Q])}}}m(x)&&p(s.TEXTURE_CUBE_MAP),et.__version=nt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function st(A,x,N,j,nt,et){const xt=r.convert(N.format,N.colorSpace),ft=r.convert(N.type),_t=y(N.internalFormat,xt,ft,N.colorSpace);if(!n.get(x).__hasExternalTextures){const rt=Math.max(1,x.width>>et),K=Math.max(1,x.height>>et);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,et,_t,rt,K,x.depth,0,xt,ft,null):e.texImage2D(nt,et,_t,rt,K,0,xt,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),wt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,nt,n.get(N).__webglTexture,0,Xt(x)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,nt,n.get(N).__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(A,x,N){if(s.bindRenderbuffer(s.RENDERBUFFER,A),x.depthBuffer){const j=x.depthTexture,nt=j&&j.isDepthTexture?j.type:null,et=v(x.stencilBuffer,nt),xt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=Xt(x);wt(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,et,x.width,x.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,et,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,et,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,A)}else{const j=x.textures;for(let nt=0;nt<j.length;nt++){const et=j[nt],xt=r.convert(et.format,et.colorSpace),ft=r.convert(et.type),_t=y(et.internalFormat,xt,ft,et.colorSpace),Lt=Xt(x);N&&wt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,_t,x.width,x.height):wt(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,_t,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,_t,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function it(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);const j=n.get(x.depthTexture).__webglTexture,nt=Xt(x);if(x.depthTexture.format===zi)wt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(x.depthTexture.format===Wi)wt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function St(A){const x=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");it(x.__webglFramebuffer,A)}else if(N){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]=s.createRenderbuffer(),at(x.__webglDepthbuffer[j],A,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=s.createRenderbuffer(),at(x.__webglDepthbuffer,A,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(A,x,N){const j=n.get(A);x!==void 0&&st(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&St(A)}function Ut(A){const x=A.texture,N=n.get(A),j=n.get(x);A.addEventListener("dispose",T);const nt=A.textures,et=A.isWebGLCubeRenderTarget===!0,xt=nt.length>1;if(xt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=x.version,o.memory.textures++),et){N.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[ft]=[];for(let _t=0;_t<x.mipmaps.length;_t++)N.__webglFramebuffer[ft][_t]=s.createFramebuffer()}else N.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let ft=0;ft<x.mipmaps.length;ft++)N.__webglFramebuffer[ft]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(xt)for(let ft=0,_t=nt.length;ft<_t;ft++){const Lt=n.get(nt[ft]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&wt(A)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ft=0;ft<nt.length;ft++){const _t=nt[ft];N.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[ft]);const Lt=r.convert(_t.format,_t.colorSpace),rt=r.convert(_t.type),K=y(_t.internalFormat,Lt,rt,_t.colorSpace,A.isXRRenderTarget===!0),pt=Xt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,K,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,N.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),at(N.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),ht(s.TEXTURE_CUBE_MAP,x);for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0)for(let _t=0;_t<x.mipmaps.length;_t++)st(N.__webglFramebuffer[ft][_t],A,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,_t);else st(N.__webglFramebuffer[ft],A,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(x)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let ft=0,_t=nt.length;ft<_t;ft++){const Lt=nt[ft],rt=n.get(Lt);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),ht(s.TEXTURE_2D,Lt),st(N.__webglFramebuffer,A,Lt,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,0),m(Lt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,j.__webglTexture),ht(ft,x),x.mipmaps&&x.mipmaps.length>0)for(let _t=0;_t<x.mipmaps.length;_t++)st(N.__webglFramebuffer[_t],A,x,s.COLOR_ATTACHMENT0,ft,_t);else st(N.__webglFramebuffer,A,x,s.COLOR_ATTACHMENT0,ft,0);m(x)&&p(ft),e.unbindTexture()}A.depthBuffer&&St(A)}function Kt(A){const x=A.textures;for(let N=0,j=x.length;N<j;N++){const nt=x[N];if(m(nt)){const et=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,xt=n.get(nt).__webglTexture;e.bindTexture(et,xt),p(et),e.unbindTexture()}}}const P=[],$t=[];function kt(A){if(A.samples>0){if(wt(A)===!1){const x=A.textures,N=A.width,j=A.height;let nt=s.COLOR_BUFFER_BIT;const et=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(A),ft=x.length>1;if(ft)for(let _t=0;_t<x.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let _t=0;_t<x.length;_t++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);const Lt=n.get(x[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,N,j,0,0,N,j,nt,s.NEAREST),c===!0&&(P.length=0,$t.length=0,P.push(s.COLOR_ATTACHMENT0+_t),A.depthBuffer&&A.resolveDepthBuffer===!1&&(P.push(et),$t.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,$t)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,P))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let _t=0;_t<x.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);const Lt=n.get(x[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const x=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Xt(A){return Math.min(i.maxSamples,A.samples)}function wt(A){const x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function se(A){const x=o.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function It(A,x){const N=A.colorSpace,j=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==Vn&&N!==Bn&&(oe.getTransfer(N)===le?(j!==hn||nt!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=I,this.setTexture2D=Y,this.setTexture2DArray=Z,this.setTexture3D=z,this.setTextureCube=V,this.rebindTextures=Pt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=st,this.useMultisampledRTT=wt}function km(s,t){function e(n,i=Bn){let r;const o=oe.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===qo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return s.BYTE;if(n===kc)return s.SHORT;if(n===vs)return s.UNSIGNED_SHORT;if(n===Xo)return s.INT;if(n===oi)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===ys)return s.HALF_FLOAT;if(n===Hc)return s.ALPHA;if(n===Vc)return s.RGB;if(n===hn)return s.RGBA;if(n===Wc)return s.LUMINANCE;if(n===Xc)return s.LUMINANCE_ALPHA;if(n===zi)return s.DEPTH_COMPONENT;if(n===Wi)return s.DEPTH_STENCIL;if(n===Ko)return s.RED;if(n===Zo)return s.RED_INTEGER;if(n===qc)return s.RG;if(n===$o)return s.RG_INTEGER;if(n===Jo)return s.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===po||n===mo||n===go||n===_o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===xo||n===Mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===xo)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yo||n===So||n===wo||n===bo||n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Io||n===Do||n===Uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Io)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===or||n===No||n===Fo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===or)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Oo||n===zo||n===Bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===or)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Gm extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yt extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hm={type:"move"};class Qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Vm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wm=`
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

}`;class Xm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Fe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new vn({vertexShader:Vm,fragmentShader:Wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new O(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qm extends Ki{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=new Xm,m=e.getContextAttributes();let p=null,y=null;const v=[],b=[],C=new gt;let T=null;const R=new Ge;R.layers.enable(1),R.viewport=new he;const D=new Ge;D.layers.enable(2),D.viewport=new he;const S=[R,D],M=new Gm;M.layers.enable(1),M.layers.enable(2);let I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let st=v[X];return st===void 0&&(st=new Qr,v[X]=st),st.getTargetRaySpace()},this.getControllerGrip=function(X){let st=v[X];return st===void 0&&(st=new Qr,v[X]=st),st.getGripSpace()},this.getHand=function(X){let st=v[X];return st===void 0&&(st=new Qr,v[X]=st),st.getHandSpace()};function G(X){const st=b.indexOf(X.inputSource);if(st===-1)return;const at=v[st];at!==void 0&&(at.update(X.inputSource,X.frame,l||o),at.dispatchEvent({type:X.type,data:X.inputSource}))}function Y(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",Z);for(let X=0;X<v.length;X++){const st=b[X];st!==null&&(b[X]=null,v[X].disconnect(st))}I=null,H=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,y=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ai(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,at=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Wi:zi,at=m.stencil?Vi:oi);const St={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(St),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ai(u.textureWidth,u.textureHeight,{format:hn,type:Pn,depthTexture:new ll(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Bt.setContext(i),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(X){for(let st=0;st<X.removed.length;st++){const at=X.removed[st],it=b.indexOf(at);it>=0&&(b[it]=null,v[it].disconnect(at))}for(let st=0;st<X.added.length;st++){const at=X.added[st];let it=b.indexOf(at);if(it===-1){for(let Pt=0;Pt<v.length;Pt++)if(Pt>=b.length){b.push(at),it=Pt;break}else if(b[Pt]===null){b[Pt]=at,it=Pt;break}if(it===-1)break}const St=v[it];St&&St.connect(at)}}const z=new w,V=new w;function U(X,st,at){z.setFromMatrixPosition(st.matrixWorld),V.setFromMatrixPosition(at.matrixWorld);const it=z.distanceTo(V),St=st.projectionMatrix.elements,Pt=at.projectionMatrix.elements,Ut=St[14]/(St[10]-1),Kt=St[14]/(St[10]+1),P=(St[9]+1)/St[5],$t=(St[9]-1)/St[5],kt=(St[8]-1)/St[0],Xt=(Pt[8]+1)/Pt[0],wt=Ut*kt,se=Ut*Xt,It=it/(-kt+Xt),ct=It*-kt;st.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ct),X.translateZ(It),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();const A=Ut+It,x=Kt+It,N=wt-ct,j=se+(it-ct),nt=P*Kt/x*A,et=$t*Kt/x*A;X.projectionMatrix.makePerspective(N,j,nt,et,A,x),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function $(X,st){st===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(st.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;_.texture!==null&&(X.near=_.depthNear,X.far=_.depthFar),M.near=D.near=R.near=X.near,M.far=D.far=R.far=X.far,(I!==M.near||H!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,H=M.far,R.near=I,R.far=H,D.near=I,D.far=H,R.updateProjectionMatrix(),D.updateProjectionMatrix(),X.updateProjectionMatrix());const st=X.parent,at=M.cameras;$(M,st);for(let it=0;it<at.length;it++)$(at[it],st);at.length===2?U(M,R,D):M.projectionMatrix.copy(R.projectionMatrix),tt(X,M,st)};function tt(X,st,at){at===null?X.matrix.copy(st.matrixWorld):(X.matrix.copy(at.matrixWorld),X.matrix.invert(),X.matrix.multiply(st.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Xi*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ht=null;function At(X,st){if(h=st.getViewerPose(l||o),g=st,h!==null){const at=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let it=!1;at.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let Pt=0;Pt<at.length;Pt++){const Ut=at[Pt];let Kt=null;if(f!==null)Kt=f.getViewport(Ut);else{const $t=d.getViewSubImage(u,Ut);Kt=$t.viewport,Pt===0&&(t.setRenderTargetTextures(y,$t.colorTexture,u.ignoreDepthValues?void 0:$t.depthStencilTexture),t.setRenderTarget(y))}let P=S[Pt];P===void 0&&(P=new Ge,P.layers.enable(Pt),P.viewport=new he,S[Pt]=P),P.matrix.fromArray(Ut.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Ut.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Pt===0&&(M.matrix.copy(P.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(P)}const St=i.enabledFeatures;if(St&&St.includes("depth-sensing")){const Pt=d.getDepthInformation(at[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,i.renderState)}}for(let at=0;at<v.length;at++){const it=b[at],St=v[at];it!==null&&St!==void 0&&St.update(it,st,l||o)}ht&&ht(X,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Bt=new al;Bt.setAnimationLoop(At),this.setAnimationLoop=function(X){ht=X},this.dispose=function(){}}}const $n=new Ue,Ym=new Wt;function Km(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),v=y.envMap,b=y.envMapRotation;v&&(m.envMap.value=v,$n.copy(b),$n.x*=-1,$n.y*=-1,$n.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),m.envMapRotation.value.setFromMatrix4(Ym.makeRotationFromEuler($n)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zm(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const b=v.program;n.uniformBlockBinding(y,b)}function l(y,v){let b=i[y.id];b===void 0&&(g(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",m));const C=v.program;n.updateUBOMapping(y,C);const T=t.render.frame;r[y.id]!==T&&(u(y),r[y.id]=T)}function h(y){const v=d();y.__bindingPointIndex=v;const b=s.createBuffer(),C=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,C,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const v=i[y.id],b=y.uniforms,C=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,R=b.length;T<R;T++){const D=Array.isArray(b[T])?b[T]:[b[T]];for(let S=0,M=D.length;S<M;S++){const I=D[S];if(f(I,T,S,C)===!0){const H=I.__offset,G=Array.isArray(I.value)?I.value:[I.value];let Y=0;for(let Z=0;Z<G.length;Z++){const z=G[Z],V=_(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,H+Y,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,Y),Y+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,b,C){const T=y.value,R=v+"_"+b;if(C[R]===void 0)return typeof T=="number"||typeof T=="boolean"?C[R]=T:C[R]=T.clone(),!0;{const D=C[R];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return C[R]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(y){const v=y.uniforms;let b=0;const C=16;for(let R=0,D=v.length;R<D;R++){const S=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,I=S.length;M<I;M++){const H=S[M],G=Array.isArray(H.value)?H.value:[H.value];for(let Y=0,Z=G.length;Y<Z;Y++){const z=G[Y],V=_(z),U=b%C;U!==0&&C-U<V.boundary&&(b+=C-U),H.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=V.storage}}}const T=b%C;return T>0&&(b+=C-T),y.__size=b,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class $m{constructor(t={}){const{canvas:e=kh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Gn,this.toneMappingExposure=1;const v=this;let b=!1,C=0,T=0,R=null,D=-1,S=null;const M=new he,I=new he;let H=null;const G=new Vt(0);let Y=0,Z=e.width,z=e.height,V=1,U=null,$=null;const tt=new he(0,0,Z,z),ht=new he(0,0,Z,z);let At=!1;const Bt=new ea;let X=!1,st=!1;const at=new Wt,it=new w,St=new he,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function Kt(){return R===null?V:1}let P=n;function $t(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wo}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",Q,!1),e.addEventListener("webglcontextcreationerror",ut,!1),P===null){const B="webgl2";if(P=$t(B,E),P===null)throw $t(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let kt,Xt,wt,se,It,ct,A,x,N,j,nt,et,xt,ft,_t,Lt,rt,K,pt,mt,ot,bt,Ft,Qt;function F(){kt=new ip(P),kt.init(),bt=new km(P,kt),Xt=new Jf(P,kt,t,bt),wt=new Om(P),se=new op(P),It=new wm,ct=new Bm(P,kt,wt,It,Xt,bt,se),A=new Qf(v),x=new np(v),N=new du(P),Ft=new Zf(P,N),j=new sp(P,N,se,Ft),nt=new cp(P,j,N,se),pt=new ap(P,Xt,ct),Lt=new jf(It),et=new Sm(v,A,x,kt,Xt,Ft,Lt),xt=new Km(v,It),ft=new Em,_t=new Lm(kt),K=new Kf(v,A,x,wt,nt,u,c),rt=new Fm(v,nt,Xt),Qt=new Zm(P,se,Xt,wt),mt=new $f(P,kt,se),ot=new rp(P,kt,se),se.programs=et.programs,v.capabilities=Xt,v.extensions=kt,v.properties=It,v.renderLists=ft,v.shadowMap=rt,v.state=wt,v.info=se}F();const lt=new qm(v,P);this.xr=lt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(Z,z,!1))},this.getSize=function(E){return E.set(Z,z)},this.setSize=function(E,B,W=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,z=B,e.width=Math.floor(E*V),e.height=Math.floor(B*V),W===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Z*V,z*V).floor()},this.setDrawingBufferSize=function(E,B,W){Z=E,z=B,V=W,e.width=Math.floor(E*W),e.height=Math.floor(B*W),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(M)},this.getViewport=function(E){return E.copy(tt)},this.setViewport=function(E,B,W,q){E.isVector4?tt.set(E.x,E.y,E.z,E.w):tt.set(E,B,W,q),wt.viewport(M.copy(tt).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(ht)},this.setScissor=function(E,B,W,q){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,B,W,q),wt.scissor(I.copy(ht).multiplyScalar(V).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(E){wt.setScissorTest(At=E)},this.setOpaqueSort=function(E){U=E},this.setTransparentSort=function(E){$=E},this.getClearColor=function(E){return E.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor.apply(K,arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha.apply(K,arguments)},this.clear=function(E=!0,B=!0,W=!0){let q=0;if(E){let k=!1;if(R!==null){const dt=R.texture.format;k=dt===Jo||dt===$o||dt===Zo}if(k){const dt=R.texture.type,Mt=dt===Pn||dt===oi||dt===vs||dt===Vi||dt===qo||dt===Yo,Et=K.getClearColor(),Tt=K.getClearAlpha(),Ot=Et.r,zt=Et.g,Nt=Et.b;Mt?(f[0]=Ot,f[1]=zt,f[2]=Nt,f[3]=Tt,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=Ot,g[1]=zt,g[2]=Nt,g[3]=Tt,P.clearBufferiv(P.COLOR,0,g))}else q|=P.COLOR_BUFFER_BIT}B&&(q|=P.DEPTH_BUFFER_BIT),W&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),ft.dispose(),_t.dispose(),It.dispose(),A.dispose(),x.dispose(),nt.dispose(),Ft.dispose(),Qt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",pn),lt.removeEventListener("sessionend",pa),Wn.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Q(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const E=se.autoReset,B=rt.enabled,W=rt.autoUpdate,q=rt.needsUpdate,k=rt.type;F(),se.autoReset=E,rt.enabled=B,rt.autoUpdate=W,rt.needsUpdate=q,rt.type=k}function ut(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dt(E){const B=E.target;B.removeEventListener("dispose",Dt),Zt(B)}function Zt(E){de(E),It.remove(E)}function de(E){const B=It.get(E).programs;B!==void 0&&(B.forEach(function(W){et.releaseProgram(W)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,W,q,k,dt){B===null&&(B=Pt);const Mt=k.isMesh&&k.matrixWorld.determinant()<0,Et=El(E,B,W,q,k);wt.setMaterial(q,Mt);let Tt=W.index,Ot=1;if(q.wireframe===!0){if(Tt=j.getWireframeAttribute(W),Tt===void 0)return;Ot=2}const zt=W.drawRange,Nt=W.attributes.position;let te=zt.start*Ot,fe=(zt.start+zt.count)*Ot;dt!==null&&(te=Math.max(te,dt.start*Ot),fe=Math.min(fe,(dt.start+dt.count)*Ot)),Tt!==null?(te=Math.max(te,0),fe=Math.min(fe,Tt.count)):Nt!=null&&(te=Math.max(te,0),fe=Math.min(fe,Nt.count));const pe=fe-te;if(pe<0||pe===1/0)return;Ft.setup(k,q,Et,W,Tt);let Xe,ee=mt;if(Tt!==null&&(Xe=N.get(Tt),ee=ot,ee.setIndex(Xe)),k.isMesh)q.wireframe===!0?(wt.setLineWidth(q.wireframeLinewidth*Kt()),ee.setMode(P.LINES)):ee.setMode(P.TRIANGLES);else if(k.isLine){let Rt=q.linewidth;Rt===void 0&&(Rt=1),wt.setLineWidth(Rt*Kt()),k.isLineSegments?ee.setMode(P.LINES):k.isLineLoop?ee.setMode(P.LINE_LOOP):ee.setMode(P.LINE_STRIP)}else k.isPoints?ee.setMode(P.POINTS):k.isSprite&&ee.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ee.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ee.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Rt=k._multiDrawStarts,Re=k._multiDrawCounts,ne=k._multiDrawCount,en=Tt?N.get(Tt).bytesPerElement:1,di=It.get(q).currentProgram.getUniforms();for(let qe=0;qe<ne;qe++)di.setValue(P,"_gl_DrawID",qe),ee.render(Rt[qe]/en,Re[qe])}else if(k.isInstancedMesh)ee.renderInstances(te,pe,k.count);else if(W.isInstancedBufferGeometry){const Rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Re=Math.min(W.instanceCount,Rt);ee.renderInstances(te,pe,Re)}else ee.render(te,pe)};function ge(E,B,W){E.transparent===!0&&E.side===Ae&&E.forceSinglePass===!1?(E.side=ke,E.needsUpdate=!0,ws(E,B,W),E.side=Hn,E.needsUpdate=!0,ws(E,B,W),E.side=Ae):ws(E,B,W)}this.compile=function(E,B,W=null){W===null&&(W=E),m=_t.get(W),m.init(B),y.push(m),W.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),E!==W&&E.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();const q=new Set;return E.traverse(function(k){const dt=k.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){const Et=dt[Mt];ge(Et,W,k),q.add(Et)}else ge(dt,W,k),q.add(dt)}),y.pop(),m=null,q},this.compileAsync=function(E,B,W=null){const q=this.compile(E,B,W);return new Promise(k=>{function dt(){if(q.forEach(function(Mt){It.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){k(E);return}setTimeout(dt,10)}kt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Jt=null;function We(E){Jt&&Jt(E)}function pn(){Wn.stop()}function pa(){Wn.start()}const Wn=new al;Wn.setAnimationLoop(We),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(E){Jt=E,lt.setAnimationLoop(E),E===null?Wn.stop():Wn.start()},lt.addEventListener("sessionstart",pn),lt.addEventListener("sessionend",pa),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(B),B=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,B,R),m=_t.get(E,y.length),m.init(B),y.push(m),at.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Bt.setFromProjectionMatrix(at),st=this.localClippingEnabled,X=Lt.init(this.clippingPlanes,st),_=ft.get(E,p.length),_.init(),p.push(_),lt.enabled===!0&&lt.isPresenting===!0){const dt=v.xr.getDepthSensingMesh();dt!==null&&br(dt,B,-1/0,v.sortObjects)}br(E,B,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(U,$),Ut=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ut&&K.addToRenderList(_,E),this.info.render.frame++,X===!0&&Lt.beginShadows();const W=m.state.shadowsArray;rt.render(W,E,B),X===!0&&Lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=_.opaque,k=_.transmissive;if(m.setupLights(),B.isArrayCamera){const dt=B.cameras;if(k.length>0)for(let Mt=0,Et=dt.length;Mt<Et;Mt++){const Tt=dt[Mt];ga(q,k,E,Tt)}Ut&&K.render(E);for(let Mt=0,Et=dt.length;Mt<Et;Mt++){const Tt=dt[Mt];ma(_,E,Tt,Tt.viewport)}}else k.length>0&&ga(q,k,E,B),Ut&&K.render(E),ma(_,E,B);R!==null&&(ct.updateMultisampleRenderTarget(R),ct.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,B),Ft.resetDefaultState(),D=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],X===!0&&Lt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function br(E,B,W,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Bt.intersectsSprite(E)){q&&St.setFromMatrixPosition(E.matrixWorld).applyMatrix4(at);const Mt=nt.update(E),Et=E.material;Et.visible&&_.push(E,Mt,Et,W,St.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Bt.intersectsObject(E))){const Mt=nt.update(E),Et=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),St.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),St.copy(Mt.boundingSphere.center)),St.applyMatrix4(E.matrixWorld).applyMatrix4(at)),Array.isArray(Et)){const Tt=Mt.groups;for(let Ot=0,zt=Tt.length;Ot<zt;Ot++){const Nt=Tt[Ot],te=Et[Nt.materialIndex];te&&te.visible&&_.push(E,Mt,te,W,St.z,Nt)}}else Et.visible&&_.push(E,Mt,Et,W,St.z,null)}}const dt=E.children;for(let Mt=0,Et=dt.length;Mt<Et;Mt++)br(dt[Mt],B,W,q)}function ma(E,B,W,q){const k=E.opaque,dt=E.transmissive,Mt=E.transparent;m.setupLightsView(W),X===!0&&Lt.setGlobalState(v.clippingPlanes,W),q&&wt.viewport(M.copy(q)),k.length>0&&Ss(k,B,W),dt.length>0&&Ss(dt,B,W),Mt.length>0&&Ss(Mt,B,W),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ga(E,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new ai(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?ys:Pn,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const dt=m.state.transmissionRenderTarget[q.id],Mt=q.viewport||M;dt.setSize(Mt.z,Mt.w);const Et=v.getRenderTarget();v.setRenderTarget(dt),v.getClearColor(G),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),Ut?K.render(W):v.clear();const Tt=v.toneMapping;v.toneMapping=Gn;const Ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),X===!0&&Lt.setGlobalState(v.clippingPlanes,q),Ss(E,W,q),ct.updateMultisampleRenderTarget(dt),ct.updateRenderTargetMipmap(dt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Nt=0,te=B.length;Nt<te;Nt++){const fe=B[Nt],pe=fe.object,Xe=fe.geometry,ee=fe.material,Rt=fe.group;if(ee.side===Ae&&pe.layers.test(q.layers)){const Re=ee.side;ee.side=ke,ee.needsUpdate=!0,_a(pe,W,q,Xe,ee,Rt),ee.side=Re,ee.needsUpdate=!0,zt=!0}}zt===!0&&(ct.updateMultisampleRenderTarget(dt),ct.updateRenderTargetMipmap(dt))}v.setRenderTarget(Et),v.setClearColor(G,Y),Ot!==void 0&&(q.viewport=Ot),v.toneMapping=Tt}function Ss(E,B,W){const q=B.isScene===!0?B.overrideMaterial:null;for(let k=0,dt=E.length;k<dt;k++){const Mt=E[k],Et=Mt.object,Tt=Mt.geometry,Ot=q===null?Mt.material:q,zt=Mt.group;Et.layers.test(W.layers)&&_a(Et,B,W,Tt,Ot,zt)}}function _a(E,B,W,q,k,dt){E.onBeforeRender(v,B,W,q,k,dt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.transparent===!0&&k.side===Ae&&k.forceSinglePass===!1?(k.side=ke,k.needsUpdate=!0,v.renderBufferDirect(W,B,q,k,E,dt),k.side=Hn,k.needsUpdate=!0,v.renderBufferDirect(W,B,q,k,E,dt),k.side=Ae):v.renderBufferDirect(W,B,q,k,E,dt),E.onAfterRender(v,B,W,q,k,dt)}function ws(E,B,W){B.isScene!==!0&&(B=Pt);const q=It.get(E),k=m.state.lights,dt=m.state.shadowsArray,Mt=k.state.version,Et=et.getParameters(E,k.state,dt,B,W),Tt=et.getProgramCacheKey(Et);let Ot=q.programs;q.environment=E.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(E.isMeshStandardMaterial?x:A).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",Dt),Ot=new Map,q.programs=Ot);let zt=Ot.get(Tt);if(zt!==void 0){if(q.currentProgram===zt&&q.lightsStateVersion===Mt)return xa(E,Et),zt}else Et.uniforms=et.getUniforms(E),E.onBeforeCompile(Et,v),zt=et.acquireProgram(Et,Tt),Ot.set(Tt,zt),q.uniforms=Et.uniforms;const Nt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=Lt.uniform),xa(E,Et),q.needsLights=Al(E),q.lightsStateVersion=Mt,q.needsLights&&(Nt.ambientLightColor.value=k.state.ambient,Nt.lightProbe.value=k.state.probe,Nt.directionalLights.value=k.state.directional,Nt.directionalLightShadows.value=k.state.directionalShadow,Nt.spotLights.value=k.state.spot,Nt.spotLightShadows.value=k.state.spotShadow,Nt.rectAreaLights.value=k.state.rectArea,Nt.ltc_1.value=k.state.rectAreaLTC1,Nt.ltc_2.value=k.state.rectAreaLTC2,Nt.pointLights.value=k.state.point,Nt.pointLightShadows.value=k.state.pointShadow,Nt.hemisphereLights.value=k.state.hemi,Nt.directionalShadowMap.value=k.state.directionalShadowMap,Nt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Nt.spotShadowMap.value=k.state.spotShadowMap,Nt.spotLightMatrix.value=k.state.spotLightMatrix,Nt.spotLightMap.value=k.state.spotLightMap,Nt.pointShadowMap.value=k.state.pointShadowMap,Nt.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=zt,q.uniformsList=null,zt}function va(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ar.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function xa(E,B){const W=It.get(E);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function El(E,B,W,q,k){B.isScene!==!0&&(B=Pt),ct.resetTextureUnits();const dt=B.fog,Mt=q.isMeshStandardMaterial?B.environment:null,Et=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Vn,Tt=(q.isMeshStandardMaterial?x:A).get(q.envMap||Mt),Ot=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,fe=!!W.morphAttributes.color;let pe=Gn;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pe=v.toneMapping);const Xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=Xe!==void 0?Xe.length:0,Rt=It.get(q),Re=m.state.lights;if(X===!0&&(st===!0||E!==S)){const Je=E===S&&q.id===D;Lt.setState(q,E,Je)}let ne=!1;q.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Re.state.version||Rt.outputColorSpace!==Et||k.isBatchedMesh&&Rt.batching===!1||!k.isBatchedMesh&&Rt.batching===!0||k.isBatchedMesh&&Rt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Rt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Rt.instancing===!1||!k.isInstancedMesh&&Rt.instancing===!0||k.isSkinnedMesh&&Rt.skinning===!1||!k.isSkinnedMesh&&Rt.skinning===!0||k.isInstancedMesh&&Rt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Rt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Rt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Rt.instancingMorph===!1&&k.morphTexture!==null||Rt.envMap!==Tt||q.fog===!0&&Rt.fog!==dt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Lt.numPlanes||Rt.numIntersection!==Lt.numIntersection)||Rt.vertexAlphas!==Ot||Rt.vertexTangents!==zt||Rt.morphTargets!==Nt||Rt.morphNormals!==te||Rt.morphColors!==fe||Rt.toneMapping!==pe||Rt.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Rt.__version=q.version);let en=Rt.currentProgram;ne===!0&&(en=ws(q,B,k));let di=!1,qe=!1,Er=!1;const ve=en.getUniforms(),Ln=Rt.uniforms;if(wt.useProgram(en.program)&&(di=!0,qe=!0,Er=!0),q.id!==D&&(D=q.id,qe=!0),di||S!==E){ve.setValue(P,"projectionMatrix",E.projectionMatrix),ve.setValue(P,"viewMatrix",E.matrixWorldInverse);const Je=ve.map.cameraPosition;Je!==void 0&&Je.setValue(P,it.setFromMatrixPosition(E.matrixWorld)),Xt.logarithmicDepthBuffer&&ve.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ve.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,qe=!0,Er=!0)}if(k.isSkinnedMesh){ve.setOptional(P,k,"bindMatrix"),ve.setOptional(P,k,"bindMatrixInverse");const Je=k.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),ve.setValue(P,"boneTexture",Je.boneTexture,ct))}k.isBatchedMesh&&(ve.setOptional(P,k,"batchingTexture"),ve.setValue(P,"batchingTexture",k._matricesTexture,ct),ve.setOptional(P,k,"batchingIdTexture"),ve.setValue(P,"batchingIdTexture",k._indirectTexture,ct),ve.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&ve.setValue(P,"batchingColorTexture",k._colorsTexture,ct));const Tr=W.morphAttributes;if((Tr.position!==void 0||Tr.normal!==void 0||Tr.color!==void 0)&&pt.update(k,W,en),(qe||Rt.receiveShadow!==k.receiveShadow)&&(Rt.receiveShadow=k.receiveShadow,ve.setValue(P,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ln.envMap.value=Tt,Ln.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Ln.envMapIntensity.value=B.environmentIntensity),qe&&(ve.setValue(P,"toneMappingExposure",v.toneMappingExposure),Rt.needsLights&&Tl(Ln,Er),dt&&q.fog===!0&&xt.refreshFogUniforms(Ln,dt),xt.refreshMaterialUniforms(Ln,q,V,z,m.state.transmissionRenderTarget[E.id]),ar.upload(P,va(Rt),Ln,ct)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ar.upload(P,va(Rt),Ln,ct),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ve.setValue(P,"center",k.center),ve.setValue(P,"modelViewMatrix",k.modelViewMatrix),ve.setValue(P,"normalMatrix",k.normalMatrix),ve.setValue(P,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Je=q.uniformsGroups;for(let Ar=0,Rl=Je.length;Ar<Rl;Ar++){const Ma=Je[Ar];Qt.update(Ma,en),Qt.bind(Ma,en)}}return en}function Tl(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Al(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,B,W){It.get(E.texture).__webglTexture=B,It.get(E.depthTexture).__webglTexture=W;const q=It.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const W=It.get(E);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,W=0){R=E,C=B,T=W;let q=!0,k=null,dt=!1,Mt=!1;if(E){const Tt=It.get(E);Tt.__useDefaultFramebuffer!==void 0?(wt.bindFramebuffer(P.FRAMEBUFFER,null),q=!1):Tt.__webglFramebuffer===void 0?ct.setupRenderTarget(E):Tt.__hasExternalTextures&&ct.rebindTextures(E,It.get(E.texture).__webglTexture,It.get(E.depthTexture).__webglTexture);const Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Mt=!0);const zt=It.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?k=zt[B][W]:k=zt[B],dt=!0):E.samples>0&&ct.useMultisampledRTT(E)===!1?k=It.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[W]:k=zt,M.copy(E.viewport),I.copy(E.scissor),H=E.scissorTest}else M.copy(tt).multiplyScalar(V).floor(),I.copy(ht).multiplyScalar(V).floor(),H=At;if(wt.bindFramebuffer(P.FRAMEBUFFER,k)&&q&&wt.drawBuffers(E,k),wt.viewport(M),wt.scissor(I),wt.setScissorTest(H),dt){const Tt=It.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Tt.__webglTexture,W)}else if(Mt){const Tt=It.get(E.texture),Ot=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tt.__webglTexture,W||0,Ot)}D=-1},this.readRenderTargetPixels=function(E,B,W,q,k,dt,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et){wt.bindFramebuffer(P.FRAMEBUFFER,Et);try{const Tt=E.texture,Ot=Tt.format,zt=Tt.type;if(!Xt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&W>=0&&W<=E.height-k&&P.readPixels(B,W,q,k,bt.convert(Ot),bt.convert(zt),dt)}finally{const Tt=R!==null?It.get(R).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,B,W,q,k,dt,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et){wt.bindFramebuffer(P.FRAMEBUFFER,Et);try{const Tt=E.texture,Ot=Tt.format,zt=Tt.type;if(!Xt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-q&&W>=0&&W<=E.height-k){const Nt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.bufferData(P.PIXEL_PACK_BUFFER,dt.byteLength,P.STREAM_READ),P.readPixels(B,W,q,k,bt.convert(Ot),bt.convert(zt),0),P.flush();const te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);await Gh(P,te,4);try{P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,dt)}finally{P.deleteBuffer(Nt),P.deleteSync(te)}return dt}}finally{const Tt=R!==null?It.get(R).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,Tt)}}},this.copyFramebufferToTexture=function(E,B=null,W=0){E.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-W),k=Math.floor(E.image.width*q),dt=Math.floor(E.image.height*q),Mt=B!==null?B.x:0,Et=B!==null?B.y:0;ct.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,Mt,Et,k,dt),wt.unbindTexture()},this.copyTextureToTexture=function(E,B,W=null,q=null,k=0){E.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],B=arguments[2],k=arguments[3]||0,W=null);let dt,Mt,Et,Tt,Ot,zt;W!==null?(dt=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Et=W.min.x,Tt=W.min.y):(dt=E.image.width,Mt=E.image.height,Et=0,Tt=0),q!==null?(Ot=q.x,zt=q.y):(Ot=0,zt=0);const Nt=bt.convert(B.format),te=bt.convert(B.type);ct.setTexture2D(B,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const fe=P.getParameter(P.UNPACK_ROW_LENGTH),pe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Xe=P.getParameter(P.UNPACK_SKIP_PIXELS),ee=P.getParameter(P.UNPACK_SKIP_ROWS),Rt=P.getParameter(P.UNPACK_SKIP_IMAGES),Re=E.isCompressedTexture?E.mipmaps[k]:E.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Re.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Re.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Et),P.pixelStorei(P.UNPACK_SKIP_ROWS,Tt),E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,Ot,zt,dt,Mt,Nt,te,Re.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,Ot,zt,Re.width,Re.height,Nt,Re.data):P.texSubImage2D(P.TEXTURE_2D,k,Ot,zt,dt,Mt,Nt,te,Re),P.pixelStorei(P.UNPACK_ROW_LENGTH,fe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xe),P.pixelStorei(P.UNPACK_SKIP_ROWS,ee),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rt),k===0&&B.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),wt.unbindTexture()},this.copyTextureToTexture3D=function(E,B,W=null,q=null,k=0){E.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,E=arguments[2],B=arguments[3],k=arguments[4]||0);let dt,Mt,Et,Tt,Ot,zt,Nt,te,fe;const pe=E.isCompressedTexture?E.mipmaps[k]:E.image;W!==null?(dt=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Et=W.max.z-W.min.z,Tt=W.min.x,Ot=W.min.y,zt=W.min.z):(dt=pe.width,Mt=pe.height,Et=pe.depth,Tt=0,Ot=0,zt=0),q!==null?(Nt=q.x,te=q.y,fe=q.z):(Nt=0,te=0,fe=0);const Xe=bt.convert(B.format),ee=bt.convert(B.type);let Rt;if(B.isData3DTexture)ct.setTexture3D(B,0),Rt=P.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)ct.setTexture2DArray(B,0),Rt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const Re=P.getParameter(P.UNPACK_ROW_LENGTH),ne=P.getParameter(P.UNPACK_IMAGE_HEIGHT),en=P.getParameter(P.UNPACK_SKIP_PIXELS),di=P.getParameter(P.UNPACK_SKIP_ROWS),qe=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,pe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Tt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ot),P.pixelStorei(P.UNPACK_SKIP_IMAGES,zt),E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Rt,k,Nt,te,fe,dt,Mt,Et,Xe,ee,pe.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Rt,k,Nt,te,fe,dt,Mt,Et,Xe,pe.data):P.texSubImage3D(Rt,k,Nt,te,fe,dt,Mt,Et,Xe,ee,pe),P.pixelStorei(P.UNPACK_ROW_LENGTH,Re),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ne),P.pixelStorei(P.UNPACK_SKIP_PIXELS,en),P.pixelStorei(P.UNPACK_SKIP_ROWS,di),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qe),k===0&&B.generateMipmaps&&P.generateMipmap(Rt),wt.unbindTexture()},this.initRenderTarget=function(E){It.get(E).__webglFramebuffer===void 0&&ct.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ct.setTextureCube(E,0):E.isData3DTexture?ct.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ct.setTexture2DArray(E,0):ct.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){C=0,T=0,R=null,wt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===jo?"display-p3":"srgb",e.unpackColorSpace=oe.workingColorSpace===gr?"display-p3":"srgb"}}class ia{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new ia(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jm extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ue,this.environmentIntensity=1,this.environmentRotation=new Ue,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ko,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return ta("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new w;class pr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new pr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ci extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Pi;const es=new w,Li=new w,Ii=new w,Di=new gt,ns=new gt,pl=new Wt,qs=new w,is=new w,Ys=new w,gc=new gt,to=new gt,_c=new gt;class Yi extends me{constructor(t=new ci){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jm(e,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new pr(n,3,0,!1)),Pi.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=Pi,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Li.setFromMatrixScale(this.matrixWorld),pl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ii.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Li.multiplyScalar(-Ii.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Ks(qs.set(-.5,-.5,0),Ii,o,Li,i,r),Ks(is.set(.5,-.5,0),Ii,o,Li,i,r),Ks(Ys.set(.5,.5,0),Ii,o,Li,i,r),gc.set(0,0),to.set(1,0),_c.set(1,1);let a=t.ray.intersectTriangle(qs,is,Ys,!1,es);if(a===null&&(Ks(is.set(-.5,.5,0),Ii,o,Li,i,r),to.set(0,1),a=t.ray.intersectTriangle(qs,Ys,is,!1,es),a===null))return;const c=t.ray.origin.distanceTo(es);c<t.near||c>t.far||e.push({distance:c,point:es.clone(),uv:ln.getInterpolation(es,qs,is,Ys,gc,to,_c,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ks(s,t,e,n,i,r){Di.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ns.x=r*Di.x-i*Di.y,ns.y=i*Di.x+r*Di.y):ns.copy(Di),s.copy(t),s.x+=ns.x,s.y+=ns.y,s.applyMatrix4(pl)}class Qm extends Fe{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Ve,h=Ve,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vc extends Oe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ui=new Wt,xc=new Wt,Zs=[],Mc=new li,t0=new Wt,ss=new O,rs=new Zi;class e0 extends O{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,t0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ui),Mc.copy(t.boundingBox).applyMatrix4(Ui),this.boundingBox.union(Mc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ui),rs.copy(t.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),t.ray.intersectsSphere(rs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ui),xc.multiplyMatrices(n,Ui),ss.matrixWorld=xc,ss.raycast(t,Zs);for(let o=0,a=Zs.length;o<a;o++){const c=Zs[o];c.instanceId=r,c.object=this,e.push(c)}Zs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qm(new Float32Array(i*this.count),i,this.count,Ko,_n));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class vr extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yc=new Wt,Ho=new Qc,$s=new Zi,Js=new w;class sa extends me{constructor(t=new _e,e=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(i),$s.radius+=r,t.ray.intersectsSphere($s)===!1)return;yc.copy(i).invert(),Ho.copy(t.ray).applyMatrix4(yc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,_=f;g<_;g++){const m=l.getX(g);Js.fromBufferAttribute(d,m),Sc(Js,m,c,i,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)Js.fromBufferAttribute(d,g),Sc(Js,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Sc(s,t,e,n,i,r,o){const a=Ho.distanceSqToPoint(s);if(a<e){const c=new w;Ho.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}class ui extends Fe{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new gt:new w);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new w,i=[],r=[],o=[],a=new w,c=new Wt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new w)}r[0]=new w,o[0]=new w;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Te(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Te(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ra extends Mn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class n0 extends ra{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function oa(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const js=new w,eo=new oa,no=new oa,io=new oa;class aa extends Mn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new w){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(js.subVectors(i[0],i[1]).add(i[0]),l=js);const d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(js.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=js),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),eo.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,m),no.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,m),io.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(eo.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),no.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),io.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(eo.calc(c),no.calc(c),io.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new w().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wc(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function i0(s,t){const e=1-s;return e*e*t}function s0(s,t){return 2*(1-s)*s*t}function r0(s,t){return s*s*t}function ms(s,t,e,n){return i0(s,t)+s0(s,e)+r0(s,n)}function o0(s,t){const e=1-s;return e*e*e*t}function a0(s,t){const e=1-s;return 3*e*e*s*t}function c0(s,t){return 3*(1-s)*s*s*t}function l0(s,t){return s*s*s*t}function gs(s,t,e,n,i){return o0(s,t)+a0(s,e)+c0(s,n)+l0(s,i)}class ml extends Mn{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gs(t,i.x,r.x,o.x,a.x),gs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class h0 extends Mn{constructor(t=new w,e=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new w){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gs(t,i.x,r.x,o.x,a.x),gs(t,i.y,r.y,o.y,a.y),gs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gl extends Mn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class u0 extends Mn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _l extends Mn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ms(t,i.x,r.x,o.x),ms(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vl extends Mn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ms(t,i.x,r.x,o.x),ms(t,i.y,r.y,o.y),ms(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xl extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(wc(a,c.x,l.x,h.x,d.x),wc(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new gt().fromArray(i))}return this}}var Vo=Object.freeze({__proto__:null,ArcCurve:n0,CatmullRomCurve3:aa,CubicBezierCurve:ml,CubicBezierCurve3:h0,EllipseCurve:ra,LineCurve:gl,LineCurve3:u0,QuadraticBezierCurve:_l,QuadraticBezierCurve3:vl,SplineCurve:xl});class d0 extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Vo[i.type]().fromJSON(i))}return this}}class f0 extends d0{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new gl(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new _l(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new ml(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new xl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new ra(t,e,n,i,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xr extends _e{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Te(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new w,u=new gt,f=new w,g=new w,_=new w;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){const v=n+y*h*i,b=Math.sin(v),C=Math.cos(v);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*b,d.y=t[T].y,d.z=t[T].x*C,o.push(d.x,d.y,d.z),u.x=y/e,u.y=T/(t.length-1),a.push(u.x,u.y);const R=c[3*T+0]*b,D=c[3*T+1],S=c[3*T+0]*C;l.push(R,D,S)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){const b=v+y*t.length,C=b,T=b+t.length,R=b+t.length+1,D=b+1;r.push(C,T,D),r.push(R,D,T)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.points,t.segments,t.phiStart,t.phiLength)}}class ii extends xr{constructor(t=1,e=1,n=4,i=8){const r=new f0;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new ii(t.radius,t.length,t.capSegments,t.radialSegments)}}class un extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new w,h=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ct extends _e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(f,2));function y(){const b=new w,C=new w;let T=0;const R=(e-t)/n;for(let D=0;D<=r;D++){const S=[],M=D/r,I=M*(e-t)+t;for(let H=0;H<=i;H++){const G=H/i,Y=G*c+a,Z=Math.sin(Y),z=Math.cos(Y);C.x=I*Z,C.y=-M*n+m,C.z=I*z,d.push(C.x,C.y,C.z),b.set(Z,R,z).normalize(),u.push(b.x,b.y,b.z),f.push(G,1-M),S.push(g++)}_.push(S)}for(let D=0;D<i;D++)for(let S=0;S<r;S++){const M=_[S][D],I=_[S+1][D],H=_[S+1][D+1],G=_[S][D+1];h.push(M,I,G),h.push(I,H,G),T+=6}l.addGroup(p,T,0),p+=T}function v(b){const C=g,T=new gt,R=new w;let D=0;const S=b===!0?t:e,M=b===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;const I=g;for(let H=0;H<=i;H++){const Y=H/i*c+a,Z=Math.cos(Y),z=Math.sin(Y);R.x=S*z,R.y=m*M,R.z=S*Z,d.push(R.x,R.y,R.z),u.push(0,M,0),T.x=Z*.5+.5,T.y=z*.5*M+.5,f.push(T.x,T.y),g++}for(let H=0;H<i;H++){const G=C+H,Y=I+H;b===!0?h.push(Y,Y+1,G):h.push(Y+1,Y,G),D+=3}l.addGroup(p,D,b===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ct(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xs extends Ct{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new xs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ca extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new w,b=new w,C=new w;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],b),f(e[T+2],C),c(v,b,C,y)}function c(y,v,b,C){const T=C+1,R=[];for(let D=0;D<=T;D++){R[D]=[];const S=y.clone().lerp(b,D/T),M=v.clone().lerp(b,D/T),I=T-D;for(let H=0;H<=I;H++)H===0&&D===T?R[D][H]=S:R[D][H]=S.clone().lerp(M,H/I)}for(let D=0;D<T;D++)for(let S=0;S<2*(T-D)-1;S++){const M=Math.floor(S/2);S%2===0?(u(R[D][M+1]),u(R[D+1][M]),u(R[D][M])):(u(R[D][M+1]),u(R[D+1][M+1]),u(R[D+1][M]))}}function l(y){const v=new w;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){const y=new w;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];const b=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(b,1-C)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){const v=o[y+0],b=o[y+2],C=o[y+4],T=Math.max(v,b,C),R=Math.min(v,b,C);T>.9&&R<.1&&(v<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,v){const b=y*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function g(){const y=new w,v=new w,b=new w,C=new w,T=new gt,R=new gt,D=new gt;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),D.set(o[M+4],o[M+5]),C.copy(y).add(v).add(b).divideScalar(3);const I=m(C);_(T,M+0,y,I),_(R,M+2,v,I),_(D,M+4,b,I)}}function _(y,v,b,C){C<0&&y.x===1&&(o[v]=y.x-1),b.x===0&&b.z===0&&(o[v]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ca(t.vertices,t.indices,t.radius,t.details)}}class la extends ca{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new la(t.radius,t.detail)}}class ha extends _e{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/i,f=new w,g=new gt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const y=p+m,v=y,b=y+n+1,C=y+n+2,T=y+1;a.push(v,b,T),a.push(b,C,T)}}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ha(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Me extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new w,u=new w,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],v=p/n;let b=0;p===0&&o===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){const T=C/e;d.x=-t*Math.cos(i+T*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(i+T*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(T+b,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const v=h[p][y+1],b=h[p][y],C=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&f.push(v,b,T),(p!==n-1||c<Math.PI)&&f.push(b,C,T)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ne extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new w,d=new w,u=new w;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mr extends _e{constructor(t=new vl(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new w,c=new w,l=new gt;let h=new w;const d=[],u=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(f,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),y(),p()}function m(v){h=t.getPointAt(v/e,h);const b=o.normals[v],C=o.binormals[v];for(let T=0;T<=i;T++){const R=T/i*Math.PI*2,D=Math.sin(R),S=-Math.cos(R);c.x=S*b.x+D*C.x,c.y=S*b.y+D*C.y,c.z=S*b.z+D*C.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let b=1;b<=i;b++){const C=(i+1)*(v-1)+(b-1),T=(i+1)*v+(b-1),R=(i+1)*v+b,D=(i+1)*(v-1)+b;g.push(C,T,D),g.push(T,R,D)}}function y(){for(let v=0;v<=e;v++)for(let b=0;b<=i;b++)l.x=v/e,l.y=b/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Mr(new Vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class yt extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yr extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class p0 extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const so=new Wt,bc=new w,Ec=new w;class ua{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(bc),Ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ec),e.updateMatrixWorld(),so.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(so),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(so)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class m0 extends ua{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Xi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ml extends yr{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new m0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Tc=new Wt,os=new w,ro=new w;class g0 extends ua{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),os.setFromMatrixPosition(t.matrixWorld),n.position.copy(os),ro.copy(n.position),ro.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ro),n.updateMatrixWorld(),i.makeTranslation(-os.x,-os.y,-os.z),Tc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc)}}class yl extends yr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new g0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _0 extends ua{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ac extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new _0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);const Ee={size:220,waterLevel:-.6,dockZ:-92,fogDensity:.0105},Jn={radius:.55,walkSpeed:6.2,sprintSpeed:10.4,crouchSpeed:3.1,eyeHeight:1.55,crouchEyeHeight:.95},on={radius:13,disableTime:6,cooldown:12,startCharges:2,maxCharges:4},Rc={range:4.3,holdTime:3},Tn={max:100,suspiciousAt:60,decayPerSec:14,decayPerSecHunt:9,huntLoseSightTime:4,captureRange:2.3},as=[{name:"渗透",nameEn:"INFILTRATION",droneSpeedMul:1,searchSpeedMul:1,snowRate:.45,fogDensity:.0095},{name:"警觉",nameEn:"FIRST BLOOD",droneSpeedMul:1.12,searchSpeedMul:1.5,snowRate:.7,fogDensity:.0108},{name:"封锁",nameEn:"LOCKDOWN",droneSpeedMul:1.3,searchSpeedMul:1.75,snowRate:.95,fogDensity:.0125},{name:"撤离",nameEn:"EXTRACTION",droneSpeedMul:1.35,searchSpeedMul:1.9,snowRate:1,fogDensity:.0115}];function ue(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");return[e,n]}function fn(s,t=1){const e=new ui(s);return e.wrapS=e.wrapT=Hi,e.repeat.set(t,t),e.colorSpace=Pe,e.anisotropy=4,e}function $e(s,t,e,n,i){for(let r=0;r<t*e/14;r++){const o=Math.floor(Math.random()*70);s.fillStyle=i?`rgba(${200+o},${210+o},${225+o},${n})`:`rgba(${o},${o},${o+10},${n})`,s.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*2,1+Math.random()*2)}}function v0(){const[s,t]=ue(512,512),e=t.createLinearGradient(0,0,512,512);e.addColorStop(0,"#7d90aa"),e.addColorStop(.5,"#7487a2"),e.addColorStop(1,"#798ca7"),t.fillStyle=e,t.fillRect(0,0,512,512),$e(t,512,512,.1,!0),$e(t,512,512,.06,!1),t.strokeStyle="rgba(90,104,124,0.35)",t.lineWidth=9;for(let n=0;n<5;n++){t.beginPath();const i=Math.random()*512;t.moveTo(0,i),t.bezierCurveTo(170,i+40-Math.random()*80,340,i+40-Math.random()*80,512,i),t.stroke()}t.fillStyle="rgba(235,245,255,0.5)";for(let n=0;n<60;n++)t.fillRect(Math.random()*512,Math.random()*512,2,1);return fn(s,1)}function x0(){const[s,t]=ue(256,256);return t.fillStyle="#2b323c",t.fillRect(0,0,256,256),$e(t,256,256,.12,!1),$e(t,256,256,.05,!0),t.fillStyle="rgba(216,180,60,0.55)",t.fillRect(120,0,8,256),fn(s,1)}function M0(){const[s,t]=ue(256,256),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#0a2233"),e.addColorStop(1,"#0d2f42"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let n=0;n<260;n++){t.strokeStyle=`rgba(120,180,210,${.04+Math.random()*.09})`,t.lineWidth=1,t.beginPath();const i=Math.random()*256;t.moveTo(Math.random()*256,i),t.lineTo(Math.random()*256+30,i+(Math.random()-.5)*4),t.stroke()}return fn(s,8)}function y0(){const[s,t]=ue(256,256);t.fillStyle="#5d6672",t.fillRect(0,0,256,256);for(let e=0;e<256;e+=32)t.fillStyle="rgba(0,0,0,0.22)",t.fillRect(0,e,256,3);for(let e=0;e<256;e+=64)t.fillStyle="rgba(0,0,0,0.15)",t.fillRect(e,0,2,256);return t.fillStyle="rgba(220,232,246,0.55)",t.fillRect(0,232,256,24),$e(t,256,256,.09,!1),fn(s,1)}function _s(){const[s,t]=ue(128,128);t.fillStyle="#3a4250",t.fillRect(0,0,128,128);for(let e=0;e<128;e+=2)t.fillStyle=`rgba(255,255,255,${Math.random()*.05})`,t.fillRect(0,e,128,1);return $e(t,128,128,.08,!1),fn(s,1)}function dn(){const[s,t]=ue(64,64),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new ui(s);return n.colorSpace=Pe,n}function S0(){const[s,t]=ue(64,96);t.clearRect(0,0,64,96);const e="rgba(52,66,88,1)",n="rgba(0,0,0,0)";t.fillStyle=e,t.beginPath(),t.ellipse(32,30,19,26,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(32,76,15,15,0,0,Math.PI*2),t.fill(),t.fillStyle=n,t.globalCompositeOperation="destination-out";for(let r=14;r<52;r+=9)t.fillRect(15,r,34,3);for(let r=68;r<86;r+=8)t.fillRect(20,r,24,3);t.globalCompositeOperation="source-over";const i=new ui(s);return i.colorSpace=Pe,i}function xn(s){const t=new ui(s);return t.wrapS=t.wrapT=Hi,t.anisotropy=4,t}function w0(s,t,e){const[r,o]=ue(512,128),[a,c]=ue(512,128),[l,h]=ue(512,128);o.fillStyle=s,o.fillRect(0,0,512,128),c.fillStyle="#808080",c.fillRect(0,0,512,128),h.fillStyle="#8c8c8c",h.fillRect(0,0,512,128);for(let u=0;u<512;u+=16){const f=o.createLinearGradient(u,0,u+16,0);f.addColorStop(0,"rgba(0,0,0,0.30)"),f.addColorStop(.18,"rgba(0,0,0,0.22)"),f.addColorStop(.3,"rgba(255,255,255,0.20)"),f.addColorStop(.55,"rgba(255,255,255,0.14)"),f.addColorStop(.72,"rgba(0,0,0,0.10)"),f.addColorStop(.88,"rgba(0,0,0,0.26)"),f.addColorStop(1,"rgba(0,0,0,0.30)"),o.fillStyle=f,o.fillRect(u,0,16,128);const g=c.createLinearGradient(u,0,u+16,0);g.addColorStop(0,"#303030"),g.addColorStop(.22,"#d8d8d8"),g.addColorStop(.55,"#e8e8e8"),g.addColorStop(.82,"#383838"),g.addColorStop(1,"#303030"),c.fillStyle=g,c.fillRect(u,0,16,128)}o.fillStyle="rgba(0,0,0,0.32)",o.fillRect(0,0,512,8),o.fillRect(0,118,512,10),o.fillStyle="rgba(255,255,255,0.12)",o.fillRect(0,8,512,2),o.fillRect(0,116,512,2),c.fillStyle="#f5f5f5",c.fillRect(0,0,512,7),c.fillRect(0,120,512,8);for(let u=8;u<512;u+=24)o.fillStyle="rgba(20,20,20,0.5)",o.beginPath(),o.arc(u,4,1.6,0,Math.PI*2),o.fill();for(let u=0;u<48;u++){const f=Math.random()*512,g=Math.random()<.65,_=g?4:116,m=12+Math.random()*(g?70:32),p=2+Math.random()*7,y=o.createLinearGradient(0,_,0,g?_+m:_-m);y.addColorStop(0,t),y.addColorStop(.5,t),y.addColorStop(1,"rgba(0,0,0,0)"),o.save(),o.globalAlpha=.25+Math.random()*.45,o.fillStyle=y,o.fillRect(f,g?_:_-m,p,m),o.restore(),h.fillStyle=`rgba(235,235,235,${.4+Math.random()*.3})`,h.fillRect(f,g?_:_-m*.7,p,m*.7)}for(let u=0;u<60;u++){const f=Math.random()*512,g=Math.random()*128;o.fillStyle=u%3===0?"rgba(210,215,220,0.25)":"rgba(60,32,18,0.28)",o.fillRect(f,g,2+Math.random()*6,1+Math.random()*3)}o.fillStyle="rgba(232,238,244,0.78)",o.font="bold 24px monospace",o.fillText("FROSTLINE",34,46),o.font="bold 20px monospace",o.fillText(e,36,72),o.fillRect(34,78,112,2),o.font="11px monospace",o.fillStyle="rgba(232,238,244,0.6)",o.fillText("MAX GROSS 30,480 KG",330,44),o.fillText("TARE        2,250 KG",330,59),o.fillText("NET        28,230 KG",330,74),o.fillStyle="rgba(230,190,40,0.8)",o.fillRect(468,90,14,14),o.fillStyle="rgba(226,238,250,0.9)",o.fillRect(0,0,512,4);for(let u=0;u<70;u++){const f=Math.random()*512;o.fillStyle=`rgba(222,236,250,${.3+Math.random()*.5})`,o.fillRect(f,3,2+Math.random()*4,2+Math.random()*5)}const d=o.createLinearGradient(0,92,0,128);return d.addColorStop(0,"rgba(15,20,26,0)"),d.addColorStop(1,"rgba(15,20,26,0.4)"),o.fillStyle=d,o.fillRect(0,92,512,36),$e(o,512,128,.09,!1),$e(h,512,128,.2,!0),{map:fn(r,1),bumpMap:xn(a),roughnessMap:xn(l)}}function b0(s,t,e){const[r,o]=ue(256,256),[a,c]=ue(256,256),[l,h]=ue(256,256);o.fillStyle=s,o.fillRect(0,0,256,256),c.fillStyle="#b0b0b0",c.fillRect(0,0,256,256),h.fillStyle="#8c8c8c",h.fillRect(0,0,256,256);for(let d=18;d<242;d+=22){const u=o.createLinearGradient(d,0,d+14,0);u.addColorStop(0,"rgba(0,0,0,0.3)"),u.addColorStop(.45,"rgba(255,255,255,0.1)"),u.addColorStop(1,"rgba(0,0,0,0.28)"),o.fillStyle=u,o.fillRect(d,18,14,220),c.fillStyle="#8a8a8a",c.fillRect(d,18,12,220)}o.strokeStyle="rgba(0,0,0,0.45)",o.lineWidth=12,o.strokeRect(6,6,244,244),o.strokeStyle="rgba(255,255,255,0.12)",o.lineWidth=2,o.strokeRect(13,13,230,230),o.fillStyle="rgba(8,10,14,0.95)",o.fillRect(256/2-3,10,6,236),c.fillStyle="#101010",c.fillRect(256/2-3,10,6,236);for(const d of[48,98,158,208]){o.fillStyle="#9aa6b2",o.fillRect(d-3,14,6,228),o.fillStyle="rgba(255,255,255,0.45)",o.fillRect(d-2,14,2,228),c.fillStyle="#ffffff",c.fillRect(d-4,14,8,228);for(const u of[18,52,204,236])o.fillStyle="#4a545e",o.fillRect(d-8,u-4,16,8);o.save(),o.translate(d,256*.62),o.rotate(d<256/2?.35:-.35),o.fillStyle="#b8c4ce",o.fillRect(-4,0,8,32),o.fillStyle="#333c44",o.fillRect(-8,24,16,6),o.restore()}for(const d of[12,236])for(const u of[34,92,150,208])o.fillStyle="#303840",o.fillRect(d,u,8,18),o.fillStyle="#8d99a5",o.fillRect(d+2,u+2,4,14);for(let d=0;d<22;d++){const u=Math.random()*256,f=o.createLinearGradient(0,0,0,60);f.addColorStop(0,t),f.addColorStop(1,"rgba(0,0,0,0)"),o.globalAlpha=.35,o.fillStyle=f,o.fillRect(u,0,3+Math.random()*5,60)}return o.globalAlpha=1,o.fillStyle="rgba(235,240,245,0.75)",o.font="bold 15px monospace",o.fillText(e,26,42),o.font="10px monospace",o.fillText("22G1  MAX 30480KG",150,42),o.fillStyle="rgba(235,190,30,0.9)",o.fillRect(256/2-16,168,10,24),$e(o,256,256,.1,!1),{map:fn(r,1),bumpMap:xn(a),roughnessMap:xn(l)}}function Cc(s){const[e,n]=ue(256,256),[i,r]=ue(256,256),[o,a]=ue(256,256);n.fillStyle=s,n.fillRect(0,0,256,256),r.fillStyle="#909090",r.fillRect(0,0,256,256),a.fillStyle="#c4c4c4",a.fillRect(0,0,256,256);for(let c=0;c<256;c+=32){const l=n.createLinearGradient(0,c,0,c+32);l.addColorStop(0,"rgba(0,0,0,0.26)"),l.addColorStop(.22,"rgba(255,255,255,0.08)"),l.addColorStop(.55,"rgba(255,255,255,0.04)"),l.addColorStop(.92,"rgba(0,0,0,0.14)"),l.addColorStop(1,"rgba(0,0,0,0.30)"),n.fillStyle=l,n.fillRect(0,c,256,32);const h=r.createLinearGradient(0,c,0,c+32);h.addColorStop(0,"#303030"),h.addColorStop(.3,"#d8d8d8"),h.addColorStop(.7,"#d0d0d0"),h.addColorStop(1,"#303030"),r.fillStyle=h,r.fillRect(0,c,256,32),n.fillStyle="rgba(20,15,10,0.35)";for(let d=0;d<256;d+=5)n.fillRect(d,c+1,2,1)}r.strokeStyle="rgba(255,255,255,0.10)",r.lineWidth=1;for(let c=0;c<256;c+=8)r.beginPath(),r.moveTo(c,0),r.lineTo(c,256),r.stroke(),r.beginPath(),r.moveTo(0,c),r.lineTo(256,c),r.stroke();return $e(n,256,256,.05,!1),{map:fn(e,1),bumpMap:xn(i),roughnessMap:xn(o)}}function E0(){const[t,e]=ue(128,128),[n,i]=ue(128,128),[r,o]=ue(128,128);e.fillStyle="#1b222b",e.fillRect(0,0,128,128),i.fillStyle="#606060",i.fillRect(0,0,128,128),o.fillStyle="#666666",o.fillRect(0,0,128,128);const a=8;for(let c=0;c<128;c+=a)for(let l=0;l<128;l+=a){const h=(l/a+c/a)%2===0;e.fillStyle=h?"rgba(92,108,126,0.32)":"rgba(10,14,20,0.35)",e.fillRect(l,c,a-1,a-1),i.fillStyle=h?"#c8c8c8":"#505050",i.fillRect(l,c,a-1,a-1)}return $e(e,128,128,.06,!1),{map:fn(t,4),bumpMap:xn(n),roughnessMap:xn(r)}}function da(){const[s,t]=ue(256,64);t.fillStyle="#d9a51c",t.fillRect(0,0,256,64),t.fillStyle="#1b2026";for(let e=-64;e<320;e+=48)t.beginPath(),t.moveTo(e,0),t.lineTo(e+24,0),t.lineTo(e+24-64,64),t.lineTo(e-64,64),t.closePath(),t.fill();return $e(t,256,64,.16,!1),t.fillStyle="rgba(15,20,28,0.25)",t.fillRect(0,52,256,12),fn(s,1)}function Sr(s){const[e,n]=ue(256,256),[i,r]=ue(256,256),[o,a]=ue(256,256);n.fillStyle=s,n.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256),a.fillStyle="#909090",a.fillRect(0,0,256,256);for(let c=0;c<256;c+=64){n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(0,c,256,2),r.fillStyle="#303030",r.fillRect(0,c,256,2);for(let l=6;l<256;l+=16)n.fillStyle="rgba(255,255,255,0.18)",n.beginPath(),n.arc(l,c+6,2,0,Math.PI*2),n.fill(),r.fillStyle="#e0e0e0",r.beginPath(),r.arc(l,c+6,2,0,Math.PI*2),r.fill()}for(let c=0;c<256;c+=128)n.fillStyle="rgba(0,0,0,0.25)",n.fillRect(c,0,2,256),r.fillStyle="#383838",r.fillRect(c,0,2,256);for(let c=0;c<40;c++){const l=Math.random()*256,h=Math.random()*256;n.fillStyle=`rgba(110,62,32,${.12+Math.random()*.25})`,n.fillRect(l,h,3+Math.random()*12,2+Math.random()*6),a.fillStyle="rgba(230,230,230,0.5)",a.fillRect(l,h,10,6)}for(let c=0;c<30;c++){const l=Math.random()*256,h=Math.random()*256;n.strokeStyle="rgba(210,220,230,0.18)",n.lineWidth=1,n.beginPath(),n.moveTo(l,h),n.lineTo(l+6+Math.random()*20,h+(Math.random()-.5)*8),n.stroke()}return $e(n,256,256,.1,!1),{map:fn(e,1),bumpMap:xn(i),roughnessMap:xn(o)}}function Sl(){const[s,t]=ue(512,320);t.fillStyle="#04181c",t.fillRect(0,0,512,320),t.strokeStyle="rgba(40,220,200,0.12)",t.lineWidth=1;for(let r=0;r<512;r+=32)t.beginPath(),t.moveTo(r,0),t.lineTo(r,320),t.stroke();for(let r=0;r<320;r+=32)t.beginPath(),t.moveTo(0,r),t.lineTo(512,r),t.stroke();t.fillStyle="rgba(50,255,210,0.22)",t.fillRect(12,12,488,36),t.fillStyle="#63ffdf",t.font="bold 20px monospace",t.fillText("UPLINK // RELAY-NODE  SEC-04",24,37),t.strokeStyle="#35e8c8",t.lineWidth=2;for(const r of[24,48,72,94])t.beginPath(),t.arc(116,178,r,0,Math.PI*2),t.stroke();t.beginPath(),t.moveTo(22,178),t.lineTo(210,178),t.moveTo(116,84),t.lineTo(116,272),t.stroke();const e=t.createRadialGradient(116,178,4,116,178,95);e.addColorStop(0,"rgba(80,255,210,0.45)"),e.addColorStop(1,"rgba(80,255,210,0.05)"),t.fillStyle=e,t.beginPath(),t.moveTo(116,178),t.arc(116,178,92,-.9,.3),t.closePath(),t.fill(),t.fillStyle="#ff6b4a";for(const[r,o]of[[146,140],[72,205],[160,210]])t.beginPath(),t.arc(r,o,5,0,Math.PI*2),t.fill();t.fillStyle="rgba(99,255,223,0.8)",["0x4F2A  DECRYPT_HANDSHAKE","SIG  98.4%  ENC: AES-X","RELAY BUS ...... ONLINE","BYPASSING FIREWALL","TRACE COUNTER  04/99"].forEach((r,o)=>{t.font="15px monospace",t.fillText(r,244,84+o*26)}),t.strokeStyle="#5affdc",t.lineWidth=2,t.beginPath();for(let r=244;r<492;r+=4){const o=240+Math.sin(r*.12)*12*Math.sin(r*.03);r===244?t.moveTo(r,o):t.lineTo(r,o)}t.stroke();for(let r=0;r<24;r++)t.fillStyle=r<18?"#43ffd2":"rgba(67,255,210,0.2)",t.fillRect(24+r*19.5,292,15,12);const i=new ui(s);return i.colorSpace=Pe,i.anisotropy=4,i}function T0(){const[t,e]=ue(256,256),n=e.createRadialGradient(256/2,256/2,4,256/2,256/2,256/2);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(255,255,255,0.5)"),n.addColorStop(.82,"rgba(255,255,255,0.16)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle="rgba(255,255,255,0.42)",e.lineWidth=2;for(const r of[56,92])e.beginPath(),e.arc(256/2,256/2,r,0,Math.PI*2),e.stroke();e.lineWidth=4,e.setLineDash([18,14]),e.beginPath(),e.arc(256/2,256/2,112,0,Math.PI*2),e.stroke();const i=new ui(t);return i.colorSpace=Pe,i}class A0{constructor(t,e){L(this,"group",new Yt);L(this,"snow");L(this,"moonLight");L(this,"water");L(this,"waterGeo");L(this,"starMat");L(this,"skyMat");L(this,"time",0);t.fog=new ia(726308,Ee.fogDensity),t.background=new Vt(528414);const n=new Me(900,24,16),i=new vn({side:ke,depthWrite:!1,uniforms:{top:{value:new Vt(264727)},mid:{value:new Vt(859701)},horizon:{value:new Vt(2310239)},uTime:{value:0}},vertexShader:`
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform vec3 top; uniform vec3 mid; uniform vec3 horizon;
        uniform float uTime;
        varying vec3 vPos;
        void main() {
          vec3 n = normalize(vPos);
          float h = n.y;
          vec3 c = h > 0.25 ? mix(mid, top, smoothstep(0.25, 0.9, h))
                            : mix(horizon, mid, smoothstep(-0.05, 0.25, h));
          // soft aurora curtains over the northern harbor horizon
          float az = atan(n.x, -n.z); // 0 looking north
          float curtain = exp(-pow((az + 0.35) / 1.25, 2.0)) * smoothstep(0.03, 0.18, h) * (1.0 - smoothstep(0.28, 0.58, h));
          float wave = 0.5 + 0.5 * sin(az * 9.0 + uTime * 0.12 + sin(az * 4.0 - uTime * 0.07) * 1.6);
          float rays = 0.65 + 0.35 * sin(az * 46.0 + sin(az * 13.0 + uTime * 0.2) * 3.0);
          vec3 auroraCol = mix(vec3(0.08, 0.65, 0.48), vec3(0.16, 0.34, 0.72), smoothstep(0.15, 0.45, h));
          c += auroraCol * curtain * (0.35 + 0.65 * wave) * rays * 0.22;
          gl_FragColor = vec4(c, 1.0);
        }`});this.skyMat=i;const r=new O(n,i);this.group.add(r);const o=700,a=new Float32Array(o*3);for(let m=0;m<o;m++){const p=Math.random()*Math.PI*2,y=Math.acos(1-Math.random()*.75),v=850;a[m*3]=v*Math.sin(y)*Math.cos(p),a[m*3+1]=v*Math.cos(y),a[m*3+2]=v*Math.sin(y)*Math.sin(p)}const c=new _e;c.setAttribute("position",new Oe(a,3)),this.starMat=new vr({color:13624063,size:1.6,sizeAttenuation:!1,map:dn(),transparent:!0,opacity:.85,depthWrite:!1}),this.group.add(new sa(c,this.starMat));const l=new p0(7048900,2306118,1.08);this.group.add(l),this.moonLight=new Ac(11849983,1.95),this.moonLight.position.set(60,90,40),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(2048,2048);const h=this.moonLight.shadow.camera;h.left=-120,h.right=120,h.top=120,h.bottom=-120,h.near=10,h.far=260,this.moonLight.shadow.bias=-4e-4,this.group.add(this.moonLight),this.group.add(this.moonLight.target);const d=new Ac(6543615,.72);d.position.set(-70,38,-85),this.group.add(d);const u=v0();u.repeat.set(28,20);const f=Ee.size*2.4-(Ee.size*1.2+Ee.dockZ),g=new O(new He(Ee.size*2.4,f),new yt({map:u,color:8820917,roughness:.9,metalness:.02}));g.rotation.x=-Math.PI/2,g.position.z=(Ee.size*1.2+Ee.dockZ)/2,g.receiveShadow=!0,this.group.add(g),this.waterGeo=new He(Ee.size*2.4,180,48,20);const _=new yt({map:M0(),roughness:.35,metalness:.55,color:10470621,transparent:!0,opacity:.96});this.water=new O(this.waterGeo,_),this.water.rotation.x=-Math.PI/2,this.water.position.set(0,Ee.waterLevel,Ee.dockZ-91),this.water.receiveShadow=!0,this.group.add(this.water),this.snow=new R0,this.group.add(this.snow.points),t.add(this.group)}update(t,e){this.time+=t,this.skyMat.uniforms.uTime.value=this.time;const n=this.waterGeo.attributes.position;for(let i=0;i<n.count;i++){const r=n.getX(i),o=n.getY(i);n.setZ(i,Math.sin(r*.08+this.time*.9)*.35+Math.cos(o*.11+this.time*.6)*.3)}n.needsUpdate=!0,(this.time*60|0)%6===0&&this.waterGeo.computeVertexNormals(),this.starMat.opacity=.7+Math.sin(this.time*1.7)*.15,this.snow.update(t,e)}setFogDensity(t){const e=this.group.parent.fog;e.density=t}}class R0{constructor(){L(this,"points");L(this,"count",2600);L(this,"velocities");L(this,"box",90);L(this,"intensity",.45);L(this,"mat");const t=new _e,e=new Float32Array(this.count*3);this.velocities=new Float32Array(this.count*3);for(let n=0;n<this.count;n++)e[n*3]=(Math.random()-.5)*this.box,e[n*3+1]=Math.random()*40,e[n*3+2]=(Math.random()-.5)*this.box,this.velocities[n*3]=(Math.random()-.5)*1.4,this.velocities[n*3+1]=-(2.2+Math.random()*3.4),this.velocities[n*3+2]=(Math.random()-.5)*1.4;t.setAttribute("position",new Oe(e,3)),this.mat=new vr({color:15266559,size:.32,map:dn(),transparent:!0,opacity:.75,depthWrite:!1,blending:ye}),this.points=new sa(t,this.mat),this.points.frustumCulled=!1}setIntensity(t){this.intensity=t,this.mat.opacity=.35+t*.5}update(t,e){const n=this.points.geometry.attributes.position,i=this.box/2;for(let r=0;r<this.count;r++){let o=n.getX(r)+this.velocities[r*3]*t,a=n.getY(r)+this.velocities[r*3+1]*t*(.6+this.intensity*.7),c=n.getZ(r)+this.velocities[r*3+2]*t;o-e.x>i?o-=this.box:o-e.x<-i&&(o+=this.box),c-e.z>i?c-=this.box:c-e.z<-i&&(c+=this.box),a<0&&(a=40),n.setXYZ(r,o,a,c)}n.needsUpdate=!0}}function fa(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new _e;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=s[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=Pc(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);const g=Pc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Pc(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Oe(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const _=h.getComponent(u,g);a.setComponent(u+d,g,_)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const cs=new w;function Qe(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;cs.copy(t),cs[n]=0,cs.normalize();const l=.5*o/(o+a),h=1-cs.angleTo(s)/c;return Math.sign(cs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Le extends ie{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new w,c=new w,l=new w(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new w,_=.5/i;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=Qe(g,c,"z","y",r,n),u[p+1]=1-Qe(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-Qe(g,c,"z","y",r,n),u[p+1]=1-Qe(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-Qe(g,c,"x","z",r,t),u[p+1]=Qe(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-Qe(g,c,"x","z",r,t),u[p+1]=1-Qe(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-Qe(g,c,"x","y",r,t),u[p+1]=1-Qe(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=Qe(g,c,"x","y",r,t),u[p+1]=1-Qe(g,c,"y","x",r,e);break}}}const Lc=new ie(1,1,1),C0=new Ct(1,1,1,8),P0=new w(0,1,0);class gn{constructor(){L(this,"buckets",new Map)}add(t,e,n,i,r=!0,o=!0){let a=this.buckets.get(t);a||(a={mat:e,geos:[],cast:r,receive:o},this.buckets.set(t,a));const c=(n.index,n.clone());for(const l of Object.keys(c.attributes))l!=="position"&&l!=="normal"&&l!=="uv"&&c.deleteAttribute(l);i&&c.applyMatrix4(i),a.geos.push(c)}box(t,e,n,i,r,o,a,c,l=0,h=0,d=0,u=!0){const f=new Wt().compose(new w(o,a,c),new Ze().setFromEuler(new Ue(l,h,d)),new w(n,i,r));this.add(t,e,Lc,f,u,!0)}strut(t,e,n,i,r,o=!1,a=!0){const c=new w().subVectors(i,n),l=c.length();if(l<1e-4)return;const h=new w().addVectors(n,i).multiplyScalar(.5),d=new Ze().setFromUnitVectors(P0,c.normalize()),u=o?new w(r,l,r):new w(r,l,r),f=new Wt().compose(h,d,u);this.add(t,e,o?C0:Lc,f,a,!0)}build(t,e=""){const n=[];let i=0;for(const[,r]of this.buckets){const o=fa(r.geos,!1);if(r.geos.forEach(c=>c.dispose()),!o)continue;o.computeBoundingSphere();const a=new O(o,r.mat);a.castShadow=r.cast,a.receiveShadow=r.receive,a.name=`${e}${i++}`,t.add(a),n.push(a)}return this.buckets.clear(),n}}function L0(s,t,e=28){const n=Math.tan(t)*s,i=new xs(n,s,e,12,!0);return i.translate(0,-s/2,0),i.rotateX(-Math.PI/2),i}function I0(s,t){return new vn({transparent:!0,depthWrite:!1,blending:ye,side:Ae,uniforms:{uColor:{value:new Vt(s)},uOpacity:{value:t},uBoost:{value:1.35},uLength:{value:20},uTime:{value:0}},vertexShader:`
      varying vec3 vLocal;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        vLocal = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormalV = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uBoost;
      uniform float uLength;
      uniform float uTime;
      varying vec3 vLocal;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        float t = clamp(vLocal.z / max(uLength, 0.001), 0.0, 1.0);
        float axial = pow(1.0 - t, 1.35) * smoothstep(0.0, 0.05, t);
        // feather silhouette edges so there is no hard triangle outline
        float facing = abs(dot(normalize(vNormalV), normalize(vViewDir)));
        float core = pow(facing, 1.35);
        float dust = 0.88 + 0.12 * sin(t * 26.0 - uTime * 2.4);
        float a = uOpacity * axial * (0.38 + 0.62 * core) * dust;
        gl_FragColor = vec4(uColor * uBoost, a);
      }
    `})}function Ms(s,t,e,n,i=28){const r=I0(e,n);return r.uniforms.uLength.value=s,{mesh:new O(L0(s,t,i),r),mat:r}}function wl(s,t,e,n){let i=e;if(t.y<-1e-4&&(i=Math.min(i,(.06-s.y)/t.y)),n)for(const r of n){if(r.height<1.5)continue;let o=0,a=i,c=!0;const l=[r.minX,-10,r.minZ],h=[r.maxX,r.height+.02,r.maxZ],d=[s.x,s.y,s.z],u=[t.x,t.y,t.z];for(let f=0;f<3;f++)if(Math.abs(u[f])<1e-7){if(d[f]<l[f]||d[f]>h[f]){c=!1;break}}else{let g=(l[f]-d[f])/u[f],_=(h[f]-d[f])/u[f];if(g>_&&([g,_]=[_,g]),o=Math.max(o,g),a=Math.min(a,_),o>a){c=!1;break}}c&&o>.2&&o<i&&s.y+t.y*o<=r.height+.1&&(i=o)}return Math.max(1,i)}function tn(s){const t=new Map;for(const e of[...s.children]){if(!e.isMesh)continue;const n=e;if(n.userData.dynamic||Array.isArray(n.material))continue;n.updateMatrix();let i=t.get(n.material);i||(i={geos:[],cast:n.castShadow,receive:n.receiveShadow,meshes:[]},t.set(n.material,i));const r=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();for(const o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&r.deleteAttribute(o);r.applyMatrix4(n.matrix),i.geos.push(r),i.cast=i.cast||n.castShadow,i.receive=i.receive||n.receiveShadow,i.meshes.push(n)}for(const[e,n]of t){if(n.geos.length<2){n.geos.forEach(o=>o.dispose());continue}const i=fa(n.geos,!1);if(n.geos.forEach(o=>o.dispose()),!i)continue;i.computeBoundingSphere();const r=new O(i,e);r.castShadow=n.cast,r.receiveShadow=n.receive;for(const o of n.meshes)s.remove(o),o.geometry.dispose();s.add(r)}}const oo=[["#a63e2c","rgba(72,28,16,1)"],["#2f6e99","rgba(20,38,52,1)"],["#738a42","rgba(48,56,22,1)"],["#bf8b32","rgba(78,52,18,1)"],["#647282","rgba(30,34,42,1)"]];class D0{constructor(t){L(this,"group",new Yt);L(this,"colliders",[]);L(this,"containerRects",[]);L(this,"boatPos",new w(8,0,Ee.dockZ-7));L(this,"spawnPos",new w(0,0,48));L(this,"dockGateX",8);L(this,"boatBeacon");L(this,"boatBeaconLight");L(this,"boatGroup");L(this,"escaped",!1);L(this,"departing",!1);L(this,"departSpeed",0);L(this,"time",0);L(this,"containerMats",[]);L(this,"frameGeoTemplate",null);L(this,"frameMat",new yt({color:2831166,roughness:.52,metalness:.75}));L(this,"snowMat",new yt({color:15266042,roughness:.9,metalness:.02}));L(this,"containerGeo",null);this.buildGround(),this.buildContainers(),this.buildWarehouse(),this.buildCranes(),this.buildFence(),this.buildFloodlights(),this.buildPierAndBoat(),t.add(this.group)}buildGround(){const t=x0();t.repeat.set(6,2);const e=new O(new He(160,18),new yt({map:t,roughness:.78}));e.rotation.x=-Math.PI/2,e.position.set(0,.02,Ee.dockZ+6),e.receiveShadow=!0,this.group.add(e)}getContainerGeo(){if(this.containerGeo)return this.containerGeo;const t=new ie(12,3,2.8);t.translate(0,1.5,0);const e=[[0,0,.25,.5],[0,0,.25,.5],[.5,0,1,.5],[.25,0,.5,.5],[0,.5,1,1],[0,.5,1,1]],n=t.attributes.uv;for(let i=0;i<6;i++){const[r,o,a,c]=e[i];for(let l=0;l<4;l++){const h=i*4+l,d=n.getX(h),u=n.getY(h);n.setXY(h,r+d*(a-r),o+u*(c-o))}}return n.needsUpdate=!0,this.containerGeo=t,t}getContainerMats(t){if(this.containerMats[t])return this.containerMats[t];const[e,n]=oo[t],i=`FR-${4820+t*137}`,r=w0(e,n,i),o=b0(e,n,i),a=(u,f,g)=>{const _=document.createElement("canvas");_.width=1024,_.height=512;const m=_.getContext("2d");m.drawImage(u,0,0,1024,256),m.drawImage(f,0,256,256,256),m.fillStyle=g?e:"#808080",m.fillRect(512,256,512,256);for(let y=512;y<1024;y+=20)m.fillStyle=g?"rgba(0,0,0,0.22)":"#484848",m.fillRect(y,256,5,256),m.fillStyle=g?"rgba(255,255,255,0.09)":"#c8c8c8",m.fillRect(y+5,256,4,256);m.fillStyle=g?"#181e26":"#404040",m.fillRect(256,256,256,256);const p=new ui(_);return p.wrapS=p.wrapT=Hi,p.anisotropy=4,g&&(p.colorSpace=Pe),p},c=a(r.map.image,o.map.image,!0),l=a(r.bumpMap.image,o.bumpMap.image,!1),h=a(r.roughnessMap.image,o.roughnessMap.image,!1),d=new yt({map:c,bumpMap:l,bumpScale:.04,roughnessMap:h,roughness:.68,metalness:.08});return this.containerMats[t]=d,d}getFrameTemplate(){if(this.frameGeoTemplate)return this.frameGeoTemplate;const t=[],e=(n,i,r,o,a,c)=>{const l=new ie(n,i,r);l.translate(o,a,c),t.push(l)};for(const n of[-1,1])for(const i of[-1,1]){for(const r of[.14,2.86])e(.36,.28,.28,n*5.92,r,i*1.3);e(.22,2.7,.22,n*5.9,1.5,i*1.3)}for(const n of[-1,1])e(11.8,.16,.16,0,.08,n*1.36),e(11.8,.16,.16,0,2.92,n*1.36);for(const n of[-1,1])e(.16,.16,2.7,n*5.92,.08,0),e(.16,.16,2.7,n*5.92,2.92,0);return this.frameGeoTemplate=fa(t,!1),t.forEach(n=>n.dispose()),this.frameGeoTemplate}buildContainers(){const t=[],e=[{z:44,xs:[-58,-42,-26,-10,6,22,42,58],skip:[3,4]},{z:36,xs:[-50,-34,-18,14,30,54],skip:[]},{z:18,xs:[-62,-46,-14,2,26,50,62],skip:[2]},{z:10,xs:[-30,18,38,58],skip:[]},{z:-12,xs:[-56,-40,-24,8,24,44,60],skip:[3]},{z:-22,xs:[-14,2,40],skip:[]},{z:-44,xs:[-58,-26,-10,22,38,58],skip:[1]},{z:-54,xs:[-42,6,46],skip:[]},{z:-70,xs:[-54,-34,-14,26,50],skip:[]}];for(const _ of e)_.xs.forEach((m,p)=>{_.skip?.includes(p)||t.push({x:m,z:_.z,rot:0,stacked:Math.random()<.35})});const n=[[-34,27],[14,30],[-6,3],[34,-2],[-48,-18],[20,-33],[-20,-52],[32,-62],[-38,-62],[56,30]];for(const[_,m]of n)t.push({x:_,z:m,rot:Math.PI/2,stacked:!1});const i=new ie(12.12,.2,2.9),r=new Me(.55,10,8),o=oo.map(()=>[]),a=[],c=[],l=[],h=[];t.forEach((_,m)=>{const p=(m*7+Math.floor(Math.random()*5))%oo.length,y=(D,S=0,M=!1)=>{const I=new Wt().compose(new w(_.x,D,_.z),new Ze().setFromEuler(new Ue(0,_.rot+S,0)),new w(1,1,1));if(o[p].push(I),a.push(I),M)for(let H=0;H<10;H++){const G=-5.2+H*1.15+(Math.random()-.5)*.3,Y=.25+Math.random()*.45,Z=Math.cos(_.rot),z=Math.sin(_.rot),V=1.48;h.push(new Wt().compose(new w(_.x+G*Z+V*z,D+3-Y*.5,_.z-G*z+V*Z),new Ze().setFromEuler(new Ue(Math.PI,0,0)),new w(.028,Y,.028)))}};y(0,0,!_.stacked);let v=3;_.stacked&&(y(3,(Math.random()-.5)*.06,!0),v=6);const b=new Wt().compose(new w(_.x,v+.08,_.z),new Ze().setFromEuler(new Ue(0,_.rot,0)),new w(1,1,1));c.push(b);for(let D=0;D<3;D++){const S=(Math.random()-.5)*10,M=(Math.random()-.5)*1.7,I=Math.cos(_.rot),H=Math.sin(_.rot),G=new Wt().compose(new w(_.x+S*I+M*H,v+.16,_.z-S*H+M*I),new Ze().setFromEuler(new Ue(0,_.rot,0)),new w(1+Math.random()*1.8,.26+Math.random()*.16,.7+Math.random()*.6));l.push(G)}const C=_.rot===0?12:2.8,T=_.rot===0?2.8:12,R=_.stacked?6:3;this.colliders.push({minX:_.x-C/2,maxX:_.x+C/2,minZ:_.z-T/2,maxZ:_.z+T/2,height:R}),this.containerRects.push({x:_.x,z:_.z,w:C,d:T})});const d=(_,m,p,y=!0,v=!0)=>{if(!p.length)return;const b=new e0(_,m,p.length);p.forEach((C,T)=>b.setMatrixAt(T,C)),b.instanceMatrix.needsUpdate=!0,b.castShadow=y,b.receiveShadow=!0,b.frustumCulled=v,this.group.add(b)},u=this.getContainerGeo();o.forEach((_,m)=>d(u,this.getContainerMats(m),_,!0,!0)),d(this.getFrameTemplate(),this.frameMat,a,!0,!1),d(i,this.snowMat,c,!1,!0),d(r,this.snowMat,l,!1,!0);const f=new xs(1,1,5),g=new yt({color:15135743,emissive:7184336,emissiveIntensity:.55,roughness:.2,metalness:.05,transparent:!0,opacity:.85});d(f,g,h,!1,!1)}buildWarehouse(){const t=y0();t.repeat.set(4,1.5);const e=new yt({map:t,roughness:.9}),n=new O(new ie(22,9,34),e);n.position.set(-64,4.5,0),n.castShadow=!0,n.receiveShadow=!0,this.group.add(n);const i=new O(new Ct(12.5,12.5,22.6,3,1),new yt({color:3752526,roughness:.85}));i.rotation.z=Math.PI/2,i.rotation.y=Math.PI/4,i.scale.set(1,1,.5),i.position.set(-64,9.6,0),i.castShadow=!0,this.group.add(i);const r=new O(new He(6,5),new yt({color:2240576,emissive:3824250,emissiveIntensity:.7}));r.position.set(-52.9,2.5,0),r.rotation.y=Math.PI/2,this.group.add(r);const o=new yt({map:_s(),roughness:.5,metalness:.7}),a=new gn;for(const c of[-10,-3,4,11])a.box("steel",o,1.4,1.2,1.4,-64,12.4,c),a.box("snowCap",this.snowMat,1.5,.12,1.5,-64,13.05,c,0,0,0,!1);a.box("steel",o,2.6,.22,26,-51.8,5.6,0);for(let c=-12;c<=12;c+=4)a.strut("steel",o,new w(-53,6.6,c),new w(-50.7,5.65,c),.08,!1);a.build(this.group,"wh_"),this.colliders.push({minX:-75,maxX:-53,minZ:-17,maxZ:17,height:9})}buildCranes(){const t=Sr("#c95328"),e=new yt({map:t.map,bumpMap:t.bumpMap,bumpScale:.02,roughnessMap:t.roughnessMap,roughness:.48,metalness:.55}),n=new yt({map:_s(),roughness:.45,metalness:.8}),i=new yt({color:12109524,roughness:.25,metalness:.95}),r=new yt({map:da(),roughness:.6,metalness:.2}),o=new yt({color:6055538,roughness:.9}),a=new yt({color:14279404,roughness:.45,metalness:.3}),c=new yt({color:1715258,emissive:16766362,emissiveIntensity:.85,roughness:.12,metalness:.6}),l=new yt({color:1448996,roughness:.4,metalness:.85}),h=new yt({color:14856234,roughness:.5,metalness:.45}),d=dn();for(const[u,f]of[-58,14].entries()){const g=new Yt,_=new gn,m=46,p=6;for(const U of[-1,1]){const $=U*p;_.box("dark",n,122,.22,.22,0,.11,$,0,0,0,!1);for(let tt=-60;tt<=60;tt+=3)_.box("concrete",o,.8,.08,1.1,tt,.04,$,0,0,0,!1)}for(const U of[-1,1]){for(const $ of[-1,1]){const tt=U*m,ht=$*p;_.box("dark",n,4.4,.85,1.6,tt,.78,ht),_.box("hazard",r,4.46,.22,1.66,tt,1,ht,0,0,0,!1);for(const at of[-1.5,-.5,.5,1.5]){const it=new w(tt+at,.45,ht),St=new Ct(.42,.42,.22,14);St.rotateX(Math.PI/2),St.translate(it.x,it.y,it.z),_.add("chrome",i,St),St.dispose()}const At=U*(m-2.2),Bt=at=>qt.lerp(.85,.58,at/23),X=(at,it,St)=>{const Pt=qt.lerp(tt,At,(St-1.2)/21.8);return new w(Pt+at*Bt(St),St,ht+it*.72)},st=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let at=0;at<4;at++){const[it,St]=st[at],[Pt,Ut]=st[(at+1)%4];_.strut("paint",e,X(it,St,1.2),X(it,St,22.6),.22,!1);for(let Kt=0;Kt<7;Kt++){const P=1.4+Kt*3,$t=P+3;_.strut("paint",e,X(it,St,P),X(Pt,Ut,P),.11,!1),_.strut("paint",e,X(it,St,P),X(Pt,Ut,$t),.09,!1)}}_.strut("dark",n,new w(tt-.95,1.3,ht),new w(At-.75,22,ht),.09,!0,!1)}for(const $ of[4.2,21.4])_.box("paint",e,1.2,1,13,U*(m-$/22.6*2.2),$,0);for(const $ of[-1,1])_.strut("paint",e,new w(U*(m-.5),16,$*5.8),new w(U*(m-1.6),21.2,$*2.5),.24,!1)}const y=[-3.6,3.6],v=58;for(const U of y){_.box("paint",e,v*2,1.7,1.35,0,23.2,U),_.box("paint",e,v*2,.45,.5,0,26.4,U);for(let $=-v;$<v;$+=5.8){_.strut("paint",e,new w($,23.8,U),new w($,26.3,U),.18,!1);const tt=Math.min($+5.8,v),ht=Math.round(($+v)/5.8)%2===0;_.strut("paint",e,new w(ht?$:tt,ht?23.9:26.2,U),new w(ht?tt:$,ht?26.2:23.9,U),.16,!1)}_.box("chrome",i,v*2-4,.14,.16,0,24.1,U,0,0,0,!1)}for(let U=-54;U<=54;U+=12)_.box("paint",e,.7,.7,7.4,U,23.2,0);for(const U of[-1,1])_.box("hazard",r,1.2,1.8,7.6,U*(v-.4),23.3,0);const b=4.95;_.box("dark",n,v*2-4,.08,1.2,0,22.45,b,0,0,0,!1);for(let U=-v+2;U<=v-2;U+=3)_.box("chrome",i,.05,1.1,.05,U,23,b+.55,0,0,0,!1);for(const U of[22.95,23.5])_.box("chrome",i,v*2-4,.05,.05,0,U,b+.55,0,0,0,!1);const C=-28,T=new Yt;T.position.set(C,19.4,5.4);const R=new O(new Le(3.2,2.6,2.5,3,.14),a);R.castShadow=!0,T.add(R);const D=new O(new Le(3.5,.18,2.8,2,.06),n);D.position.y=1.38,T.add(D);const S=new O(new He(2.8,1.6),c);S.position.set(0,-.1,1.26),T.add(S);const M=new O(new He(2,1.5),c);M.position.set(-1.61,-.05,0),M.rotation.y=-Math.PI/2,T.add(M);const I=M.clone();I.position.x=1.61,I.rotation.y=Math.PI/2,T.add(I);for(const U of[-.7,0,.7]){const $=new O(new ie(.06,1.7,.05),n);$.position.set(U,-.1,1.28),T.add($)}for(const U of[-1.2,1.2])_.strut("dark",n,new w(C+U,20.7,5),new w(C+U,22.5,4.1),.14,!1);tn(T),g.add(T);const H=u===0?-12:17,G=u===0?11.5:12.8,Y=new Yt;Y.position.set(H,24.6,0);const Z=new O(new Le(5.6,1,7.6,2,.12),n);Z.castShadow=!0,Y.add(Z);for(const U of[-1.8,1.8]){const $=new O(new Ct(.65,.65,3.6,18),e);$.rotation.z=Math.PI/2,$.position.set(0,.8,U),Y.add($);for(let tt=-4;tt<=4;tt++){const ht=new O(new Ne(.66,.025,6,20),n);ht.rotation.y=Math.PI/2,ht.position.set(tt*.36,.8,U),Y.add(ht)}}tn(Y),g.add(Y);for(const U of[-2.4,2.4])for(const $ of[-1.25,1.25]){const tt=23.9-G,ht=new O(new Ct(.045,.045,tt,6),l);ht.position.set(H+U*.8,G+tt/2+.2,$),g.add(ht)}const z=new Yt;z.position.set(H,G,0);const V=new O(new Le(11.8,.6,2.2,2,.08),h);V.castShadow=!0,z.add(V);for(const U of[-1,1]){const $=new O(new Le(.7,.85,2.6,2,.08),h);$.position.set(U*5.65,-.05,0),z.add($);for(const tt of[-1,1]){const ht=new O(new ie(.12,1.1,.75),h);ht.position.set(U*6.05,-.75,tt*1.2),ht.rotation.z=U*.32,z.add(ht);const At=new O(new Ct(.09,.09,.35,8),i);At.position.set(U*5.65,-.55,tt*1.05),z.add(At)}}if(tn(z),g.add(z),u===1){const U=this.getContainerGeo().clone();U.translate(0,-1.5,0);const $=new O(U,this.getContainerMats(1));$.position.set(H,G-1.95,0),$.castShadow=!0,g.add($);const tt=new O(new ie(12.05,.14,2.85),this.snowMat);tt.position.set(H,G-.42,0),g.add(tt)}_.build(g,`crane${u}_`);for(const U of[-v+.5,v-.5]){const $=new O(new Me(.32,10,10),new ce({color:16722490}));$.position.set(U,27,0),g.add($);const tt=new Yi(new ci({map:d,color:16722490,transparent:!0,opacity:.8,blending:ye,depthWrite:!1}));tt.scale.setScalar(4.2),tt.position.copy($.position),g.add(tt)}g.position.z=f,this.group.add(g);for(const U of[-46,46])for(const $ of[-6,6])this.colliders.push({minX:U-1.1,maxX:U+1.1,minZ:f+$-1.1,maxZ:f+$+1.1,height:22})}}buildFence(){const t=new yt({color:3292490,roughness:.65,metalness:.6}),e=new gn,n=(o,a,c,l)=>{const h=Math.hypot(c-o,l-a),d=-Math.atan2(l-a,c-o);e.box("fence",t,h,2.6,.14,(o+c)/2,1.6,(a+l)/2,0,d,0,!1);const u=Math.floor(h/6);for(let f=0;f<=u;f++){const g=f/Math.max(u,1);e.box("fence",t,.2,3.4,.2,o+(c-o)*g,1.7,a+(l-a)*g,0,0,0,!1)}},i=76,r=Ee.dockZ+12;n(-i,60,i,60),n(-i,60,-i,r),n(i,60,i,r),n(-i,r,this.dockGateX-6,r),n(this.dockGateX+6,r,i,r),e.build(this.group,"fence_")}buildFloodlights(){const t=new yt({map:_s(),roughness:.55,metalness:.65}),e=new yt({color:2305336,roughness:.4,metalness:.7}),n=new yt({color:16767392,emissive:16764808,emissiveIntensity:2.4,roughness:.2}),i=dn(),r=[[-20,46],[30,-20],[-44,-36],[14,-66]];for(const[o,a]of r){const c=new Yt,l=new gn;l.strut("pole",t,new w(0,0,0),new w(0,11,0),.24,!0),l.box("pole",t,3.6,.16,.24,0,10.8,0),l.box("pole",t,.9,.5,.9,0,.25,0);const h=new gn;for(const u of[-1.35,-.45,.45,1.35]){l.box("housing",e,.72,.52,.45,u,11.15,.12,.35,0,0);const f=new He(.62,.42),g=new Wt().compose(new w(u,11.08,.36),new Ze().setFromEuler(new Ue(-.35,0,0)),new w(1,1,1));h.add("lens",n,f,g,!1,!1),f.dispose()}l.build(c,"fl_"),h.build(c,"flLens_");for(const u of[-.9,.9]){const f=new Yi(new ci({map:i,color:16768160,transparent:!0,opacity:.6,blending:ye,depthWrite:!1}));f.scale.setScalar(4),f.position.set(u,11.05,.45),c.add(f)}const d=new O(new un(8,28),new ce({map:i,color:16767392,transparent:!0,opacity:.14,blending:ye,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.set(0,.06,-2),c.add(d),c.position.set(o,0,a),this.group.add(c),this.colliders.push({minX:o-.3,maxX:o+.3,minZ:a-.3,maxZ:a+.3,height:11})}}buildPierAndBoat(){const t=new yt({color:4865326,roughness:.85}),e=new O(new ie(10,1,22),t);e.position.set(this.dockGateX,.2,Ee.dockZ-5),e.castShadow=!0,e.receiveShadow=!0,this.group.add(e);const n=new yt({color:2041390,roughness:.5,metalness:.7});for(const u of[-4,4]){const f=new O(new Ct(.3,.36,.9),n);f.position.set(this.dockGateX+u,1.1,Ee.dockZ-14),this.group.add(f)}const i=new Yt,r=new yt({color:2570314,roughness:.55,metalness:.35}),o=new O(new Ct(2.6,1.6,9,8,1),r);o.rotation.z=Math.PI/2,o.rotation.y=Math.PI/2,o.scale.set(1,1,.62),o.castShadow=!0,i.add(o);const a=new O(new xs(1.62,3.4,8),r);a.rotation.x=-Math.PI/2,a.scale.set(1,.62,1),a.position.set(0,0,-6.2),i.add(a);const c=new O(new ie(2.6,1.9,3),new yt({color:14542574,roughness:.6}));c.position.set(0,1.7,.8),c.castShadow=!0,i.add(c);const l=new yt({color:1054752,emissive:7321599,emissiveIntensity:.9}),h=new O(new ie(2.65,.7,2.2),l);h.position.set(0,2,.6),i.add(h);const d=new O(new Ct(.08,.08,2.6),r);d.position.set(0,3.6,.8),i.add(d),this.boatBeacon=new O(new Me(.3,10,10),new ce({color:16720435})),this.boatBeacon.position.set(0,5,.8),i.add(this.boatBeacon),this.boatBeaconLight=new yl(16720435,8,26),this.boatBeaconLight.position.copy(this.boatBeacon.position),i.add(this.boatBeaconLight),i.position.set(this.boatPos.x,.35,this.boatPos.z),i.rotation.y=0,this.boatGroup=i,this.group.add(i)}get deckPos(){return new w(this.boatGroup.position.x,this.boatGroup.position.y+1.35,this.boatGroup.position.z-1.6)}get sternPos(){return new w(this.boatGroup.position.x,.1,this.boatGroup.position.z+4.6)}beginDeparture(){this.departing=!0,this.departSpeed=0}setExtractionReady(){this.escaped=!1,this.boatBeacon.material.color.set(3407735),this.boatBeaconLight.color.set(3407735)}reset(){this.escaped=!1,this.departing=!1,this.departSpeed=0,this.boatGroup.position.set(this.boatPos.x,.35,this.boatPos.z),this.boatGroup.rotation.set(0,0,0),this.boatBeacon.material.color.set(16720435),this.boatBeaconLight.color.set(16720435)}update(t){this.time+=t,this.boatGroup.position.y=.35+Math.sin(this.time*1.3)*.14,this.boatGroup.rotation.z=Math.sin(this.time*.9)*.03;const e=.6+Math.sin(this.time*4)*.4;this.boatBeaconLight.intensity=6+e*6;const n=.85+e*.3;this.boatBeacon.scale.setScalar(n),this.departing&&(this.departSpeed=Math.min(17,this.departSpeed+4.5*t),this.boatGroup.position.z-=this.departSpeed*t,this.boatGroup.position.x+=Math.sin(this.time*.5)*.25*t*this.departSpeed*.1,this.boatGroup.rotation.z=Math.sin(this.time*.9)*.03+this.departSpeed*.004,this.boatGroup.rotation.x=-this.departSpeed*.006)}}const U0=[[-46,-52],[54,-30],[4,-18]],Ce=22;class N0{constructor(t,e){L(this,"group",new Yt);L(this,"towers",[]);L(this,"visuals",[]);L(this,"time",0);L(this,"consoleTex",Sl());const n=Sr("#8a99ab"),i=new yt({map:n.map,bumpMap:n.bumpMap,bumpScale:.02,roughnessMap:n.roughnessMap,roughness:.42,metalness:.78}),r=new yt({map:_s(),color:8030360,roughness:.48,metalness:.8}),o=new yt({color:14016232,roughness:.36,metalness:.35,side:Ae}),a=new yt({color:12832475,roughness:.4,metalness:.45}),c=new yt({color:7174277,roughness:.92,metalness:.05}),l=new yt({map:da(),roughness:.62,metalness:.15}),h=new yt({color:2503232,roughness:.38,metalness:.65}),d=new yt({color:1383202,roughness:.8,metalness:.2}),u=[];for(let g=0;g<=8;g++){const _=g/8*1;u.push(new gt(_,_*_*.32))}const f=new xr(u,24);U0.forEach(([g,_],m)=>{const p=new Yt,y=new gn;y.box("concrete",c,4.2,.5,4.2,0,.25,0);for(const K of[-1,1])y.box("hazard",l,4.24,.18,.05,0,.36,K*2.11,0,0,0,!1),y.box("hazard",l,.05,.18,4.24,K*2.11,.36,0,0,0,0,!1);const v=K=>qt.lerp(1.22,.56,K/Ce),b=[[-1,-1],[1,-1],[1,1],[-1,1]],C=(K,pt)=>{const[mt,ot]=b[K],bt=v(pt);return new w(mt*bt,pt,ot*bt)};for(let K=0;K<4;K++){const pt=C(K,.5);y.box("darkSteel",r,.48,.12,.48,pt.x,.54,pt.z);for(const mt of[-.17,.17])y.box("chrome",a,.06,.14,.06,pt.x+mt,.64,pt.z+.16,0,0,0,!1)}for(let K=0;K<4;K++)y.strut("metal",i,C(K,.5),C(K,Ce),.17,!0);const T=9;for(let K=0;K<T;K++){const pt=.6+K/T*(Ce-.6),mt=.6+(K+1)/T*(Ce-.6);for(let ot=0;ot<4;ot++){const bt=(ot+1)%4;y.strut("metal",i,C(ot,pt),C(bt,pt),.095,!1),y.strut("darkSteel",r,C(ot,pt),C(bt,mt),.065,!1),y.strut("darkSteel",r,C(bt,pt),C(ot,mt),.065,!1);const Ft=C(ot,pt);y.box("metal",i,.24,.24,.24,Ft.x,Ft.y,Ft.z,0,0,0,!1)}}for(let K=.8;K<Ce-.5;K+=.42){const pt=v(K)*.5;y.box("darkSteel",r,pt*2,.03,.03,0,K,-v(K)*.45,0,0,0,!1)}for(const K of[-.22,.22])y.strut("cable",d,new w(K,.5,.35),new w(K*.6,Ce-1,.18),.06,!0,!1);const R=Ce-6.2;for(let K=0;K<3;K++){const pt=m*.8+K/3*Math.PI*2,mt=Math.cos(pt)*1.15,ot=Math.sin(pt)*1.15;y.box("darkSteel",r,.08,2.4,.08,mt,R,ot),y.box("panel",a,.48,1.9,.2,Math.cos(pt)*1.38,R+.25,Math.sin(pt)*1.38,0,-pt+Math.PI/2,0),y.box("darkSteel",r,.42,.06,.22,Math.cos(pt)*1.3,R+1.22,Math.sin(pt)*1.3,0,-pt+Math.PI/2,0,!1)}const D=m*1.7+1.2;y.box("darkSteel",r,.7,.12,.12,Math.cos(D)*.9,R-2.4,Math.sin(D)*.9,0,-D,0),y.build(p,"towerMast_");const S=new Yt;S.position.set(Math.cos(D)*1.5,R-2.4,Math.sin(D)*1.5),S.rotation.y=-D+Math.PI/2;const M=new O(new Ct(.48,.48,.34,24),a);M.rotation.z=Math.PI/2,M.castShadow=!0,S.add(M);const I=new O(new Ct(.42,.46,.06,24),o);I.rotation.z=Math.PI/2,I.position.x=.2,S.add(I),p.add(S);const H=(K,pt,mt,ot)=>{const bt=new Yt;bt.position.copy(K);const Ft=new w(Math.cos(mt)*Math.sin(pt),Math.sin(mt),Math.cos(mt)*Math.cos(pt));bt.quaternion.setFromUnitVectors(new w(0,1,0),Ft);const Qt=new O(f,o);Qt.scale.setScalar(ot),Qt.castShadow=!0,bt.add(Qt);const F=new O(new Ne(ot,.025*ot,6,24),i);F.rotation.x=Math.PI/2,F.position.y=.32*ot,bt.add(F);for(let Dt=0;Dt<3;Dt++){const Zt=Dt/3*Math.PI*2,de=new w(Math.cos(Zt)*ot*.92,.29*ot,Math.sin(Zt)*ot*.92),ge=new w(0,ot*.95,0),Jt=de.distanceTo(ge),We=new O(new Ct(.016*ot,.016*ot,Jt,6),r);We.position.lerpVectors(de,ge,.5),We.quaternion.setFromUnitVectors(new w(0,1,0),ge.clone().sub(de).normalize()),bt.add(We)}const lt=new O(new Ct(.06*ot,.11*ot,.26*ot,12),r);lt.position.y=ot*.9,bt.add(lt),tn(bt),p.add(bt);const J=new w(0,K.y-.5,0),Q=J.distanceTo(K),ut=new O(new Ct(.06,.06,Q,8),r);ut.position.lerpVectors(J,K,.5),ut.quaternion.setFromUnitVectors(new w(0,1,0),K.clone().sub(J).normalize()),p.add(ut)};H(new w(.7,Ce-2.6,.5),.6+m*1.9,.28,1.55),H(new w(-.8,Ce-4.5,-.4),-2.1+m*1.3,.12,1.05);const G=[];for(const K of[Math.PI*.25,Math.PI*1.25]){const pt=new yt({color:1708050,emissive:16729139,emissiveIntensity:2.6,roughness:.4}),mt=new Yt;for(let ot=0;ot<7;ot++){const bt=1.4+ot*2.6,Ft=bt+2.15,Qt=v(bt)*.82,F=v(Ft)*.82,lt=new w(Math.cos(K)*Qt,bt,Math.sin(K)*Qt),J=new w(Math.cos(K)*F,Ft,Math.sin(K)*F),Q=new O(new Ct(.045,.045,lt.distanceTo(J),6),pt);Q.position.lerpVectors(lt,J,.5),Q.quaternion.setFromUnitVectors(new w(0,1,0),J.clone().sub(lt).normalize()),mt.add(Q)}tn(mt),p.add(mt),G.push(pt)}const Y=new O(new Ct(.025,.06,2.4,8),i);Y.position.y=Ce+1.2,p.add(Y);const Z=new O(new Ct(.26,.32,.22,16),r);Z.position.y=Ce+.15,p.add(Z);const z=new O(new Me(.34,16,14),new ce({color:16720435}));z.position.y=Ce+.45,p.add(z);const V=new gn;for(let K=0;K<4;K++){const pt=K/4*Math.PI*2,mt=new Ct(.018,.018,.75,6),ot=new Wt().makeTranslation(Math.cos(pt)*.38,Ce+.45,Math.sin(pt)*.38);V.add("m",i,mt,ot),mt.dispose()}V.build(p,"cage_");const U=new Yi(new ci({map:dn(),color:16724804,transparent:!0,opacity:.85,blending:ye,depthWrite:!1}));U.scale.setScalar(4.5),U.position.y=Ce+.45,p.add(U);const $=new yl(16720435,28,46,1.6);$.position.y=Ce+.5,p.add($);const tt=new Yt;tt.position.set(2.1,.5,0),tt.rotation.y=Math.PI/2,tn(tt),p.add(tt);const ht=new O(new Le(1.55,.52,1.15,2,.04),c);ht.position.set(0,-.25,0),tt.add(ht);const At=new O(new Le(1.2,.72,.7,2,.04),h);At.position.set(0,.36,-.04),At.castShadow=!0,tt.add(At);const Bt=new O(new ie(1.21,.14,.02),l);Bt.position.set(0,.09,.32),tt.add(Bt);const X=new Yt;X.position.set(0,.92,.02),X.rotation.x=.32,tt.add(X);const st=new O(new Le(1.48,.24,1.05,3,.05),h);st.castShadow=!0,X.add(st);const at=new w(0,.86,.51).normalize(),it=new w(0,at.z,-at.y).normalize(),St=new Ze().setFromRotationMatrix(new Wt().makeBasis(new w(1,0,0),it,at)),Pt=new w(0,.44,-.24),Ut=new O(new Le(1.22,.88,.07,2,.025),d);Ut.position.copy(Pt),Ut.quaternion.copy(St),X.add(Ut);const Kt=new yt({color:660504,map:this.consoleTex,emissive:16777215,emissiveMap:this.consoleTex,emissiveIntensity:1.35,roughness:.2}),P=new O(new He(1.06,.72),Kt);P.position.copy(Pt).addScaledVector(at,.038),P.quaternion.copy(St),X.add(P);const $t=new O(new ie(1.26,.035,.24),h);$t.position.copy(Pt).addScaledVector(it,.45).addScaledVector(at,.07),$t.quaternion.copy(St),$t.rotateX(.28),X.add($t);for(let K=0;K<3;K++)for(let pt=0;pt<10;pt++){const mt=new O(new ie(.07,.025,.06),pt===9?d:a);mt.position.set(-.45+pt*.085,.135,.24+K*.075),X.add(mt)}const kt=new O(new Me(.065,12,10),d);kt.position.set(.52,.14,.3),X.add(kt),[3407786,3407786,16763187,16729156,4513279].forEach((K,pt)=>{const mt=new O(new Me(.022,8,8),new ce({color:K}));mt.position.set(-.36+pt*.11,.13,.08),X.add(mt)});const wt=new O(new Ct(.085,.085,.04,14),F0());wt.position.set(.56,.13,.08),X.add(wt);const se=new O(new Ct(.055,.06,.06,14),new yt({color:14232363,roughness:.35}));se.position.set(.56,.17,.08),X.add(se);const It=new O(new Le(.08,.26,.09,2,.025),d);It.position.set(-.8,.05,.12),X.add(It),tn(X);const ct=new gn;for(let K=0;K<3;K++){const pt=new aa([new w(2.05-K*.1,1.2,.42-K*.12),new w(1.5-K*.08,.75,.5-K*.12),new w(.6,.58,.3-K*.08)]),mt=new O(new Mr(pt,14,.035,6,!1),d);mt.updateMatrix(),ct.add("c",d,mt.geometry,mt.matrix),mt.geometry.dispose()}ct.build(p,"cables_");const A=new Yi(new ci({map:dn(),color:3735508,transparent:!0,opacity:.32,blending:ye,depthWrite:!1}));A.scale.set(4.2,3,1),A.position.set(2.45,1.7,0),p.add(A);const x=new ce({map:dn(),color:3735508,transparent:!0,opacity:.22,blending:ye,depthWrite:!1}),N=new O(new un(3.4,24),x);N.rotation.x=-Math.PI/2,N.position.set(3.3,.53,0),p.add(N);const j=new Yt;j.position.set(2.1,2.5,0),j.visible=!1;const nt=new ce({color:4587477,transparent:!0,opacity:.75,blending:ye,depthWrite:!1,side:Ae}),et=new O(new Ne(.95,.018,8,48),nt);et.rotation.x=Math.PI/2;const xt=new O(new Ne(1.2,.014,8,6),nt);xt.rotation.x=Math.PI/2,xt.position.y=.25,j.add(et,xt);const ft=new O(new Ct(.95,.95,1.6,24,1,!0),new ce({color:2817992,transparent:!0,opacity:.06,blending:ye,depthWrite:!1,side:Ae}));ft.position.y=-.6,j.add(ft),p.add(j);const _t=new Yt,Lt=Ms(65,.042,16729139,.22,20);Lt.mesh.rotation.x=-Math.PI/2,Lt.mesh.position.y=.6;const rt=Ms(65,.016,16746615,.28,12);rt.mesh.rotation.x=-Math.PI/2,rt.mesh.position.y=.6,_t.add(Lt.mesh,rt.mesh),_t.position.y=Ce+.5,p.add(_t),p.position.set(g,0,_),this.group.add(p),this.visuals.push({beacon:z,beaconGlow:U,beaconLight:$,strips:G,shaft:_t,shaftMats:[Lt.mat,rt.mat],consoleScreen:Kt,consoleGlow:A.material,spillMat:x,holo:j,holoMat:nt,mast:p}),this.towers.push({id:m,pos:new w(g,0,_),disabled:!1,hackProgress:0}),e.push({minX:g-1.35,maxX:g+2.85,minZ:_-1.25,maxZ:_+1.25,height:Ce})}),t.add(this.group)}get remaining(){return this.towers.filter(t=>!t.disabled).length}consoleWorldPos(t,e=new w){const n=this.towers[t];return e.set(n.pos.x+2.15,1.48,n.pos.z)}disable(t){const e=this.towers[t];if(e.disabled)return;e.disabled=!0,e.hackProgress=1;const n=this.visuals[t];n.beacon.material.color.set(2236962),n.beaconGlow.visible=!1,n.beaconLight.intensity=0;for(const i of n.strips)i.emissive.set(1118481),i.emissiveIntensity=0;n.shaft.visible=!1,n.consoleScreen.emissive.set(3407820),n.consoleScreen.emissiveIntensity=.25,n.consoleGlow.color.set(6750122),n.spillMat.color.set(6750122),n.holo.visible=!1}resetAll(){this.towers.forEach((t,e)=>{t.disabled=!1,t.hackProgress=0;const n=this.visuals[e];n.beacon.material.color.set(16720435),n.beaconGlow.visible=!0;for(const i of n.strips)i.emissive.set(16729139),i.emissiveIntensity=2.6;n.shaft.visible=!0,n.consoleScreen.emissive.set(16777215),n.consoleScreen.emissiveIntensity=1.35,n.consoleGlow.color.set(3735508),n.spillMat.color.set(3735508),n.holo.visible=!1})}update(t){this.time+=t,this.towers.forEach((e,n)=>{const i=this.visuals[n];if(e.disabled)return;const r=Math.sin(this.time*3.2+n*2.1)>0?1:.18;i.beaconLight.intensity=24*r,i.beacon.material.color.setRGB(1.1*r+.08,.14*r,.2*r),i.beaconGlow.material.opacity=.25+.65*r;for(const a of i.shaftMats)a.uniforms.uOpacity.value=(a===i.shaftMats[0]?.2:.26)*(.85+Math.sin(this.time*1.4+n)*.15),a.uniforms.uTime.value=this.time;const o=e.hackProgress>.005;if(i.holo.visible=o,o){i.holo.rotation.y+=t*(1.8+e.hackProgress*4),i.holo.children[1].rotation.z-=t*3.5;const a=.85+e.hackProgress*.3+Math.sin(this.time*12)*.02;i.holo.scale.set(a,1+e.hackProgress*.6,a),i.holoMat.opacity=.4+.45*e.hackProgress,i.holoMat.color.setHSL(.45-e.hackProgress*.1,1,.62),i.consoleScreen.emissiveIntensity=1.5+e.hackProgress*1.4+Math.sin(this.time*25)*.25,i.consoleGlow.opacity=.35+e.hackProgress*.45,i.spillMat.opacity=.22+e.hackProgress*.3}else i.consoleScreen.emissiveIntensity=1.35,i.consoleGlow.opacity=.3,i.spillMat.opacity=.22})}}function F0(){return new yt({color:14723624,roughness:.5})}const ae=.92;class O0{constructor(t){L(this,"group",new Yt);L(this,"pos",new w);L(this,"vel",new w);L(this,"heading",0);L(this,"stance","stand");L(this,"sprinting",!1);L(this,"moving",!1);L(this,"speedNorm",0);L(this,"hacking",!1);L(this,"upper");L(this,"headG");L(this,"legL");L(this,"legR");L(this,"shinL");L(this,"shinR");L(this,"armL");L(this,"armR");L(this,"foreL");L(this,"foreR");L(this,"packLedMat");L(this,"wristMat");L(this,"headlamp");L(this,"antennaTip");L(this,"handAnchor",new me);L(this,"blinkT",0);L(this,"walkCycle",0);L(this,"hackBlend",0);L(this,"stepCallback",null);L(this,"lastStepPhase",0);this.pos.copy(t),this.buildModel(),this.group.position.copy(this.pos)}onStep(t){this.stepCallback=t}get eyeHeight(){return this.stance==="crouch"?Jn.crouchEyeHeight:Jn.eyeHeight}handWorldPos(t){return this.handAnchor.getWorldPosition(t)}buildModel(){const t=Cc("#d45c28"),e=new yt({map:t.map,bumpMap:t.bumpMap,bumpScale:.016,roughnessMap:t.roughnessMap,roughness:.78,metalness:.04}),n=Cc("#9a3e18"),i=new yt({map:n.map,bumpMap:n.bumpMap,bumpScale:.014,roughness:.82,metalness:.04}),r=new yt({color:2502717,roughness:.86,metalness:.05}),o=new yt({color:1581097,roughness:.82,metalness:.12}),a=new yt({color:2239543,roughness:.38,metalness:.35}),c=new yt({color:3951449,roughness:.88,metalness:.06}),l=new yt({color:10135736,roughness:.28,metalness:.9}),h=new yt({color:13936772,roughness:.65}),d=new yt({color:14735816,roughness:1,flatShading:!0}),u=new yt({color:727586,emissive:6221567,emissiveIntensity:2.4,roughness:.12,metalness:.6}),f=new yt({color:10217727,emissive:2795720,emissiveIntensity:.6,roughness:.05,metalness:.95}),g=(ct,A,x,N=.04)=>new Le(ct,A,x,2,Math.min(N,ct*.45,A*.45,x*.45));this.upper=new Yt,this.upper.position.y=ae,this.group.add(this.upper);const _=new O(g(.54,.24,.38,.08),r);_.position.y=.94-ae,_.castShadow=!0,this.upper.add(_);const m=new O(new Ct(.31,.31,.09,16),o);m.scale.set(1.02,1,.78),m.position.y=.98-ae,this.upper.add(m);const p=new O(g(.11,.07,.04,.01),l);p.position.set(0,.98-ae,.245),this.upper.add(p);for(const[ct,A,x]of[[-.28,.1,.86],[.28,.08,.86],[.18,-.22,.86],[-.18,-.22,.86]]){const N=new O(g(.13,.17,.1,.03),c);N.position.set(ct,x-ae,A),N.rotation.y=Math.atan2(ct,A),this.upper.add(N)}const y=new O(g(.66,.62,.44,.13),e);y.position.y=1.2-ae,y.castShadow=!0,y.receiveShadow=!0,this.upper.add(y);const v=new O(new Ct(.34,.37,.2,18),i);v.scale.set(1.05,1,.75),v.position.y=.94-ae,this.upper.add(v);const b=new O(g(.08,.56,.05,.015),i);b.position.set(0,1.2-ae,.235),this.upper.add(b);const C=new O(g(.025,.06,.015,.005),l);C.position.set(.03,1.36-ae,.265),this.upper.add(C);const T=new O(new Ct(.22,.26,.16,16),i);T.position.y=1.5-ae,this.upper.add(T);const R=new O(g(.52,.38,.12,.04),o);R.position.set(0,1.2-ae,.24),this.upper.add(R);for(let ct=-1;ct<=1;ct++){const A=new O(g(.12,.2,.07,.02),c);A.position.set(ct*.145,1.12-ae,.31),this.upper.add(A);const x=new O(new ie(.1,.025,.075),o);x.position.set(ct*.145,1.22-ae,.31),this.upper.add(x)}const D=new O(g(.11,.17,.08,.02),a);D.position.set(-.27,1.34-ae,.25),this.upper.add(D);const S=new O(new Ct(.008,.012,.22,6),o);S.position.set(-.3,1.52-ae,.25),this.upper.add(S);const M=new aa([new w(-.25,1.4-ae,.29),new w(-.36,1.48-ae,.31),new w(-.33,1.58-ae,.2),new w(-.24,1.56-ae,.1)]),I=new O(new Mr(M,16,.012,6,!1),o);this.upper.add(I),this.wristMat=new yt({color:1058860,emissive:3995092,emissiveMap:Sl(),emissiveIntensity:.9,roughness:.3});const H=new O(new ie(.11,.025,.015),this.wristMat);H.position.set(.15,1.37-ae,.265),this.upper.add(H);for(const ct of[-1,1]){const A=new O(g(.085,.5,.05,.015),o);A.position.set(ct*.19,1.3-ae,.22),A.rotation.x=.14,this.upper.add(A);const x=new O(g(.085,.48,.05,.015),o);x.position.set(ct*.19,1.3-ae,-.23),x.rotation.x=-.14,this.upper.add(x);const N=new Yt;N.position.set(ct*.43,1.4-ae,0),this.upper.add(N);const j=new O(g(.24,.2,.3,.08),i);j.position.set(ct*.02,-.02,0),j.castShadow=!0,N.add(j);const nt=new O(g(.22,.07,.26,.03),a);nt.position.set(ct*.03,.08,0),N.add(nt);const et=new O(new ii(.105,.24,6,12),e);et.position.y=-.19,et.castShadow=!0,N.add(et);const xt=new Yt;xt.position.y=-.36,N.add(xt);const ft=new O(g(.15,.12,.14,.04),a);ft.position.set(0,0,-.04),xt.add(ft);const _t=new O(new ii(.092,.22,6,12),e);_t.position.y=-.15,_t.castShadow=!0,xt.add(_t);const Lt=new O(new Ct(.095,.095,.035,12),l);Lt.position.y=-.25,xt.add(Lt);const rt=new O(new Me(.095,10,10),a);rt.scale.set(.95,1.2,1.1),rt.position.set(0,-.34,.01),xt.add(rt);const K=new O(new ii(.03,.05,4,6),a);if(K.position.set(-ct*.08,-.32,.05),K.rotation.z=ct*.5,xt.add(K),ct===1){const pt=new O(g(.09,.05,.12,.015),a);pt.position.set(0,-.22,.09),xt.add(pt);const mt=new O(new He(.065,.085),this.wristMat);mt.rotation.x=-Math.PI/2,mt.position.set(0,-.192,.09),xt.add(mt),this.handAnchor.position.set(0,-.36,.06),xt.add(this.handAnchor),this.foreR=xt,this.armR=N}else this.foreL=xt,this.armL=N}this.headG=new Yt,this.headG.position.y=1.67-ae,this.upper.add(this.headG);const G=new O(new Me(.225,16,14),r);G.scale.set(.94,1.06,1),G.castShadow=!0,this.headG.add(G);const Y=new O(new Me(.185,12,10),h);Y.position.set(0,.015,.09),Y.scale.set(.82,.6,.65),this.headG.add(Y);const Z=new O(new Me(.21,14,10),c);Z.scale.set(1,.82,1),Z.position.set(0,-.1,.04),this.headG.add(Z);const z=new O(new Me(.3,20,14,0,Math.PI*2,0,Math.PI/1.55),e);z.position.set(0,.02,-.025),z.rotation.x=-.34,z.scale.set(1.02,1.06,1.12),z.castShadow=!0,this.headG.add(z);const V=new O(g(.5,.26,.24,.09),i);V.position.set(0,-.15,-.16),V.rotation.x=.35,this.headG.add(V);const U=-.24,$=new w(0,-.01,.13),tt=new O(new Ne(.23,.045,10,24),d);tt.position.copy($),tt.rotation.x=U,this.headG.add(tt);for(let ct=0;ct<22;ct++){const A=ct/22*Math.PI*2,x=new O(new la(.045+ct%3*.008,0),d),N=Math.cos(A)*.235,j=Math.sin(A)*.235,nt=new w(N,j,0).applyAxisAngle(new w(1,0,0),U);x.position.copy($).add(nt),x.scale.set(1,1,.85),this.headG.add(x)}const ht=new O(g(.34,.12,.1,.035),a);ht.position.set(0,.035,.185),this.headG.add(ht);const At=new O(new Ne(.228,.022,6,24),o);At.rotation.x=Math.PI/2-.08,At.scale.set(1,1,1),At.position.set(0,.04,-.01),At.scale.set(1,1,.9),At.rotation.set(Math.PI/2,0,0),At.scale.set(1,.96,1),this.headG.add(At);for(const ct of[-1,1]){const A=new O(new Ct(.064,.07,.045,16),a);A.rotation.x=Math.PI/2,A.position.set(ct*.085,.035,.235),this.headG.add(A);const x=new O(new Ct(.053,.053,.05,16),u);x.rotation.x=Math.PI/2,x.position.set(ct*.085,.035,.24),this.headG.add(x);const N=new O(new Me(.052,12,8,0,Math.PI*2,0,Math.PI/2),f);N.rotation.x=Math.PI/2,N.position.set(ct*.085,.035,.258),N.scale.set(1,1,.35),this.headG.add(N)}const Bt=new O(g(.13,.1,.06,.02),o);Bt.position.set(0,.165,.235),this.headG.add(Bt);const X=new O(new Ct(.052,.058,.11,14),a);X.rotation.x=Math.PI/2+.32,X.position.set(0,.172,.285),this.headG.add(X);const st=new O(new un(.044,14),new ce({color:16774354}));st.position.set(0,.153,.34),st.rotation.x=-.32,this.headG.add(st),this.headlamp=new Ml(16771515,32,24,.5,.55,1.3),this.headlamp.position.set(0,.15,.35),this.headlamp.target.position.set(0,-.85,6),this.headG.add(this.headlamp),this.headG.add(this.headlamp.target);const at=Ms(7.5,.3,16771515,.06,20);at.mesh.position.set(0,.15,.36),at.mesh.lookAt(at.mesh.position.clone().add(new w(0,-1,6))),this.headG.add(at.mesh);const it=new Yt;it.position.set(0,1.15-ae,-.33),this.upper.add(it);const St=new O(g(.48,.62,.27,.07),c);St.castShadow=!0,it.add(St);const Pt=new O(g(.5,.17,.29,.06),i);Pt.position.y=.3,it.add(Pt);const Ut=new O(g(.42,.035,.23,.015),new yt({color:15134456,roughness:.95}));Ut.position.set(0,.39,-.01),it.add(Ut);for(const ct of[-1,1]){const A=new O(g(.055,.6,.02,.008),o);A.position.set(ct*.15,0,-.145),it.add(A);const x=new O(g(.07,.06,.03,.01),l);if(x.position.set(ct*.15,.12,-.155),it.add(x),ct===-1){const N=new O(new Ct(.065,.065,.32,14),l);N.position.set(-.29,-.05,-.02),it.add(N);const j=new O(new Ct(.05,.05,.05,12),a);j.position.set(-.29,.13,-.02),it.add(j)}else{const N=new O(g(.13,.3,.19,.04),o);N.position.set(.29,-.08,0),it.add(N)}}for(let ct=0;ct<4;ct++){const A=new O(g(.34,.032,.022,.008),o);A.position.set(0,-.2+ct*.11,-.146),it.add(A)}this.packLedMat=new ce({color:5499135});const Kt=new O(new ie(.13,.035,.012),this.packLedMat);Kt.position.set(0,.225,-.152),it.add(Kt);const P=new O(new Ne(.035,.009,6,14),l);P.position.set(.17,.24,-.155),P.scale.set(.7,1.2,1),it.add(P);const $t=new O(new Ct(.095,.095,.56,14),d);$t.rotation.z=Math.PI/2,$t.position.set(0,-.39,-.03),$t.castShadow=!0,it.add($t);for(const ct of[-1,1]){const A=new O(new Ne(.098,.012,6,14),o);A.rotation.y=Math.PI/2,A.position.set(ct*.16,-.39,-.03),it.add(A)}const kt=new O(g(.12,.24,.12,.025),a);kt.position.set(-.26,.16,-.12),it.add(kt);const Xt=new O(new Ct(.009,.018,.82,6),o);Xt.position.set(-.26,.68,-.12),Xt.rotation.z=.08,it.add(Xt),this.antennaTip=new O(new Me(.032,8,8),new ce({color:16733508})),this.antennaTip.position.set(-.293,1.09,-.12),it.add(this.antennaTip);const wt=ct=>{const A=new Yt;A.position.set(ct*.155,.86,0),this.group.add(A);const x=new O(new ii(.12,.22,6,12),r);x.position.y=-.16,x.castShadow=!0,A.add(x);const N=new Yt;N.position.y=-.36,A.add(N);const j=new O(g(.16,.15,.11,.04),a);j.position.set(0,.01,.1),N.add(j);const nt=new O(new ii(.105,.2,6,12),r);nt.position.y=-.15,nt.castShadow=!0,N.add(nt);const et=new O(new Ct(.112,.115,.05,12),o);et.position.y=-.24,N.add(et);const xt=new O(g(.19,.15,.31,.05),c);xt.position.set(0,-.29,.045),xt.castShadow=!0,N.add(xt);const ft=new O(g(.185,.09,.1,.035),a);ft.position.set(0,-.32,.16),N.add(ft);const _t=new O(g(.205,.055,.34,.018),o);_t.position.set(0,-.375,.045),N.add(_t);for(let Lt=0;Lt<3;Lt++){const rt=new O(new ie(.19,.018,.03),a);rt.position.set(0,-.405,-.06+Lt*.09),N.add(rt)}return{hip:A,shin:N}},se=wt(-1),It=wt(1);this.legL=se.hip,this.shinL=se.shin,this.legR=It.hip,this.shinR=It.shin,this.antennaTip.userData.dynamic=!0;for(const ct of[this.upper,this.headG,it,this.armL,this.armR,this.foreL,this.foreR,this.legL,this.legR,this.shinL,this.shinR])tn(ct)}update(t,e,n,i,r){e.pressed("KeyC")&&(this.stance=this.stance==="stand"?"crouch":"stand"),this.sprinting=e.down("ShiftLeft")&&this.stance==="stand";let o=0,a=0;e.down("KeyW")&&(a-=1),e.down("KeyS")&&(a+=1),e.down("KeyA")&&(o-=1),e.down("KeyD")&&(o+=1);const c=o!==0||a!==0,l=c?this.stance==="crouch"?Jn.crouchSpeed:this.sprinting?Jn.sprintSpeed:Jn.walkSpeed:0;let h=new w;c&&(h.set(o,0,a).normalize(),h.applyMatrix4(new Wt().makeRotationY(n)));const d=h.multiplyScalar(l),u=1-Math.exp(-34*t/6);this.vel.x+=(d.x-this.vel.x)*u,this.vel.z+=(d.z-this.vel.z)*u,this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,this.resolveCollisions(i),this.pos.x=qt.clamp(this.pos.x,-r,r),this.pos.z=qt.clamp(this.pos.z,-r-20,r);const f=Math.hypot(this.vel.x,this.vel.z);if(this.moving=f>.4,this.speedNorm=qt.clamp(f/Jn.sprintSpeed,0,1),this.moving){let M=Math.atan2(this.vel.x,this.vel.z)-this.heading;for(;M>Math.PI;)M-=Math.PI*2;for(;M<-Math.PI;)M+=Math.PI*2;this.heading+=M*(1-Math.exp(-12*t))}this.walkCycle+=t*(4+this.speedNorm*9);const g=this.moving?.35+this.speedNorm*.55:0,_=this.stance==="crouch"?1:0;this.hackBlend=qt.damp(this.hackBlend,this.hacking?1:0,8,t);const m=Math.sin(this.walkCycle),p=-m,y=m*g-_*.45,v=p*g-_*.45;this.legL.rotation.x=y*(1-this.hackBlend*.7)+this.hackBlend*-.1,this.legR.rotation.x=v*(1-this.hackBlend*.7)+this.hackBlend*.12,this.shinL.rotation.x=Math.max(0,-m)*g*.7+_*.7,this.shinR.rotation.x=Math.max(0,-p)*g*.7+_*.7;const b=-m*g*.75,C=-p*g*.75,T=-.08+(this.moving?0:Math.sin(this.blinkT*1.8)*.025);this.armL.rotation.x=qt.lerp(T+b,-.72,this.hackBlend),this.armR.rotation.x=qt.lerp(T+C,-1.22,this.hackBlend),this.armL.rotation.z=qt.lerp(-.1,-.22,this.hackBlend),this.armR.rotation.z=qt.lerp(.1,.14,this.hackBlend),this.foreL.rotation.x=qt.lerp(-.22-Math.max(0,b)*.4,-.55,this.hackBlend),this.foreR.rotation.x=qt.lerp(-.3-Math.max(0,C)*.5,-.18,this.hackBlend);const R=this.moving?Math.abs(Math.sin(this.walkCycle))*.045*this.speedNorm:0;this.group.position.set(this.pos.x,this.pos.y,this.pos.z),this.group.rotation.y=this.heading,this.upper.position.y=ae-_*.28+R,this.upper.rotation.x=(this.stance==="crouch"?.38:this.speedNorm*.14)+this.hackBlend*.12,this.headG.rotation.x=qt.lerp(0,.24,this.hackBlend),this.wristMat.emissiveIntensity=.9+this.hackBlend*(1.6+Math.sin(this.blinkT*16)*.5),this.blinkT+=t,this.antennaTip.visible=this.blinkT%1.4<.2;const D=.65+.35*Math.sin(this.blinkT*3.5);if(this.packLedMat.color.setRGB(.32*D,.91*D,D),this.moving&&this.stepCallback){const S=Math.sin(this.walkCycle);this.lastStepPhase>0&&S<=0&&this.stepCallback(this.stance==="crouch"?.25:this.sprinting?1:.55),this.lastStepPhase=S}return this.moving}resolveCollisions(t){const e=Jn.radius;for(const n of t){const i=qt.clamp(this.pos.x,n.minX,n.maxX),r=qt.clamp(this.pos.z,n.minZ,n.maxZ),o=this.pos.x-i,a=this.pos.z-r,c=o*o+a*a;if(!(c>=e*e))if(c>1e-9){const l=Math.sqrt(c),h=(e-l)/l;this.pos.x+=o*h,this.pos.z+=a*h}else{const l=this.pos.x-n.minX+e,h=n.maxX-this.pos.x+e,d=this.pos.z-n.minZ+e,u=n.maxZ-this.pos.z+e,f=Math.min(l,h,d,u);f===l?this.pos.x=n.minX-e:f===h?this.pos.x=n.maxX+e:f===d?this.pos.z=n.minZ-e:this.pos.z=n.maxZ+e}}}}const ls=17,Qs=.46,hs=.56,z0=1;class B0{constructor(t){L(this,"group",new Yt);L(this,"state","patrol");L(this,"disabledTimer",0);L(this,"lastKnown",new w);L(this,"waypoints");L(this,"wpIndex",0);L(this,"baseSpeed",5.2);L(this,"speedMul",1);L(this,"rotors",[]);L(this,"eyeMat");L(this,"irisMat");L(this,"eyeGlow");L(this,"cone");L(this,"coneMat");L(this,"gimbal");L(this,"bodyTilt",new Yt);L(this,"strobe");L(this,"strobeGlow");L(this,"navGlows",[]);L(this,"groundPool");L(this,"groundPoolMat");L(this,"axis",new w(0,-Math.sin(hs),Math.cos(hs)).normalize());L(this,"heading",0);L(this,"initialHeading",0);L(this,"desiredHeading",0);L(this,"altitude");L(this,"bobPhase",Math.random()*Math.PI*2);L(this,"suspicion",0);L(this,"spark",0);if(this.altitude=t.altitude,this.waypoints=t.waypoints.map(([z,V])=>new w(z,t.altitude,V)),this.group.position.copy(this.waypoints[0]),this.waypoints[1]){const z=this.waypoints[1].x-this.waypoints[0].x,V=this.waypoints[1].z-this.waypoints[0].z;this.heading=this.desiredHeading=this.initialHeading=Math.atan2(z,V),this.group.rotation.y=this.heading}this.group.add(this.bodyTilt);const e=E0(),n=new yt({map:e.map,bumpMap:e.bumpMap,bumpScale:.012,roughness:.36,metalness:.45}),i=Sr("#44576e"),r=new yt({map:i.map,bumpMap:i.bumpMap,bumpScale:.015,roughnessMap:i.roughnessMap,roughness:.42,metalness:.62}),o=new yt({color:14714410,roughness:.4,metalness:.35}),a=new yt({color:12109526,roughness:.22,metalness:.95}),c=new yt({color:1844272,roughness:.5,metalness:.7}),l=new yt({color:1317668,roughness:.65,metalness:.5,side:Ae}),h=(z,V,U=.7)=>{const $=new Yi(new ci({map:dn(),color:z,transparent:!0,opacity:U,blending:ye,depthWrite:!1}));return $.scale.setScalar(V),$},d=new Le(1.32,.48,1.66,2,.16);d.translate(0,0,0);const u=new O(d,n);u.castShadow=!0,this.bodyTilt.add(u);const f=new O(new Le(.98,.24,1.34,2,.09),r);f.position.set(0,.29,-.05),f.castShadow=!0,this.bodyTilt.add(f);for(let z=0;z<6;z++){const V=new O(new ie(.56,.07,.03),c);V.position.set(0,.44,-.32+z*.1),this.bodyTilt.add(V)}for(const z of[-1,1]){const V=new O(new ie(.025,.07,.92),o);V.position.set(z*.5,.29,-.02),this.bodyTilt.add(V)}const g=new O(new Le(.92,.12,.52,3,.04),r);g.position.set(0,-.05,.92),g.rotation.x=.42,this.bodyTilt.add(g);const _=new O(new Ct(.012,.022,.65,6),c);_.position.set(-.28,.68,-.62),_.rotation.x=-.25,this.bodyTilt.add(_);const m=new yt({map:i.map,roughness:.42,metalness:.6,side:Ae}),p=new ce({color:16724804}),y=new ce({color:4521864}),v=new ce({color:9348284,transparent:!0,opacity:.12,depthWrite:!1,side:Ae}),b=new un(.6,28);b.rotateX(-Math.PI/2);const C=[[-1.24,-1.24],[1.24,-1.24],[-1.24,1.24],[1.24,1.24]];for(const[z,V]of C){const U=new w(Math.sign(z)*.45,.05,Math.sign(V)*.5),$=new w(z,.08,V),tt=new w().addVectors(U,$).multiplyScalar(.5),ht=U.distanceTo($),At=Math.atan2(z,V),Bt=new O(new Le(.18,.14,ht,2,.05),n);Bt.position.copy(tt),Bt.rotation.y=At,Bt.castShadow=!0,this.bodyTilt.add(Bt);const X=new O(new ie(.2,.16,.22),o);X.position.lerpVectors(U,$,.72),X.rotation.y=At,this.bodyTilt.add(X);const st=new O(new Ct(.15,.15,.18,12),a);st.position.set(z*.88,.08,V*.88),this.bodyTilt.add(st);const at=.1,it=new Ct(.7,.67,.22,24,1,!0),St=new O(it,m);St.position.set(z,at,V),St.castShadow=!0,this.bodyTilt.add(St);const Pt=new O(new Ct(.63,.63,.2,24,1,!0),l);Pt.position.set(z,at,V),this.bodyTilt.add(Pt);const Ut=new O(new Ne(.665,.03,6,20),o);Ut.rotation.x=Math.PI/2,Ut.position.set(z,at+.11,V),this.bodyTilt.add(Ut);const Kt=new O(new Ne(.675,.02,5,20),a);Kt.rotation.x=Math.PI/2,Kt.position.set(z,at-.11,V),this.bodyTilt.add(Kt);for(let x=0;x<3;x++){const N=new O(new ie(1.26,.025,.06),c);N.position.set(z,at-.06,V),N.rotation.y=x/3*Math.PI,this.bodyTilt.add(N)}const P=new O(new Ct(.13,.16,.2,16),a);P.position.set(z,at+.2,V),this.bodyTilt.add(P);const $t=new O(new Ct(.1,.13,.05,16),o);$t.position.set(z,at+.32,V),this.bodyTilt.add($t);const kt=new Yt;kt.position.set(z,at+.06,V);const Xt=new Ct(.09,.11,.08,12);Xt.translate(0,0,0);const wt=new gn;wt.add("chrome",a,Xt),Xt.dispose();for(let x=0;x<3;x++){const N=x/3*Math.PI*2;wt.box("blade",c,.52,.016,.115,Math.cos(N)*.3,0,-Math.sin(N)*.3,0,N,0)}wt.build(kt),this.bodyTilt.add(kt),this.rotors.push(kt);const se=new O(b,v);se.position.set(z,at+.06,V),this.bodyTilt.add(se);const It=z<0?p:y,ct=new O(new Me(.065,8,8),It);ct.position.set(z+Math.sign(z)*.69,at+.02,V),this.bodyTilt.add(ct);const A=h(z<0?16724804:4521864,.9,.85);A.position.copy(ct.position),this.bodyTilt.add(A),this.navGlows.push(A)}for(const z of[-1,1]){const V=new O(new Ct(.032,.032,1.8,8),a);V.rotation.x=Math.PI/2,V.position.set(z*.62,-.78,-.05),this.bodyTilt.add(V);const U=new O(new Ct(.03,.02,.3,8),a);U.position.set(z*.62,-.7,.9),U.rotation.x=Math.PI/2+.6,this.bodyTilt.add(U);for(const $ of[-.52,.48]){const tt=new O(new Ct(.026,.026,.52,6),c);tt.position.set(z*.54,-.5,$),tt.rotation.z=z*.24,this.bodyTilt.add(tt)}}tn(this.bodyTilt);const T=new Yt;T.position.set(0,-.34,.42),this.group.add(T);const R=new O(new ie(.62,.06,.16),c);R.position.y=-.12,T.add(R);for(const z of[-1,1]){const V=new O(new ie(.05,.32,.14),a);V.position.set(z*.3,-.26,0),T.add(V)}this.gimbal=new Yt,this.gimbal.position.set(0,-.3,0),this.gimbal.rotation.x=hs,T.add(this.gimbal);const D=new O(new Me(.27,20,16),new yt({color:2635079,roughness:.22,metalness:.8}));D.castShadow=!0,this.gimbal.add(D);const S=new O(new Ct(.19,.21,.09,24),a);S.rotation.x=Math.PI/2,S.position.set(0,0,.23),this.gimbal.add(S);const M=new O(new Ct(.155,.155,.04,24),c);M.rotation.x=Math.PI/2,M.position.set(0,0,.275),this.gimbal.add(M),this.eyeMat=new ce({color:16765056});const I=new O(new un(.125,24),this.eyeMat);I.position.set(0,0,.297),this.gimbal.add(I),this.irisMat=new ce({color:16770736});const H=new O(new Ne(.135,.012,8,28),this.irisMat);H.position.set(0,0,.3),this.gimbal.add(H),this.eyeGlow=h(16762987,2.4,.75),this.eyeGlow.position.set(0,0,.36),this.gimbal.add(this.eyeGlow),this.strobe=new O(new Me(.075,10,10),new ce({color:16777215})),this.strobe.position.set(0,-.32,-.72),this.group.add(this.strobe),this.strobeGlow=h(14676735,1.6,.9),this.strobeGlow.position.copy(this.strobe.position),this.group.add(this.strobeGlow);const{mesh:G,mat:Y}=Ms(z0,Qs,16764784,.44,32);G.position.set(0,0,.3),this.gimbal.add(G),this.cone=G,this.coneMat=Y,tn(this.gimbal),this.groundPoolMat=new ce({map:T0(),color:16764784,transparent:!0,opacity:.45,blending:ye,depthWrite:!1,side:Ae});const Z=new un(1,32);Z.rotateX(-Math.PI/2),this.groundPool=new O(Z,this.groundPoolMat),this.groundPool.position.y=.08,this.groundPool.visible=!1}get sensorPos(){return this.group.position}get groundPoolMesh(){return this.groundPool}visibilityOf(t){if(this.state==="disabled")return 0;const e=t.clone().sub(this.group.position),n=e.length();if(n>ls)return 0;e.normalize();const i=this.axis.clone().applyAxisAngle(new w(0,1,0),this.heading),r=e.dot(i),o=Math.acos(qt.clamp(r,-1,1));if(o>Qs)return 0;const a=1-o/Qs,c=1-n/ls;return .35+.65*a*(.4+.6*c)}hitByEMP(t){if(this.state!=="disabled"){this.state="disabled",this.disabledTimer=t,this.spark=1,this.eyeMat.color.set(2236962),this.irisMat.color.set(2236962),this.eyeGlow.visible=!1,this.cone.visible=!1,this.groundPool.visible=!1;for(const e of this.navGlows)e.visible=!1}}setAlertVisual(t){this.state!=="disabled"&&(t==="hunt"?(this.eyeMat.color.set(16723486),this.irisMat.color.set(16756896),this.setConeColor(16724770,.85),this.glowColor(16724770,.95,.45)):t==="suspicious"?(this.eyeMat.color.set(16757552),this.irisMat.color.set(16769690),this.setConeColor(16757552,.74),this.glowColor(16757552,.85,.4)):(this.eyeMat.color.set(16765562),this.irisMat.color.set(16773324),this.setConeColor(16764784,.78),this.glowColor(16765056,.8,.5)))}setConeColor(t,e){this.coneMat.uniforms.uColor.value.set(t),this.coneMat.uniforms.uOpacity.value=e}glowColor(t,e,n){this.eyeGlow.material.color.set(t),this.eyeGlow.material.opacity=e,this.groundPoolMat.color.set(t),this.groundPoolMat.opacity=n}update(t,e,n,i,r){const o=this.state==="disabled"?2:38;for(const m of this.rotors)m.rotation.y+=o*t;const a=this.state!=="disabled"&&(e*1.7+this.bobPhase)%1<.12;if(this.strobe.visible=a,this.strobeGlow.visible=a,this.state==="disabled"){this.disabledTimer-=t;const m=.85;if(this.group.position.y=Math.max(m,this.group.position.y-9*t),this.bodyTilt.rotation.z=qt.damp(this.bodyTilt.rotation.z,.45,4,t),this.bodyTilt.rotation.x=qt.damp(this.bodyTilt.rotation.x,.3,4,t),this.gimbal.rotation.x=qt.damp(this.gimbal.rotation.x,.2,3,t),this.spark=Math.random()<t*8?1:0,this.disabledTimer<=0){this.state="patrol",this.eyeGlow.visible=!0,this.cone.visible=!0,this.gimbal.rotation.x=hs,this.bodyTilt.rotation.set(0,0,0);for(const p of this.navGlows)p.visible=!0;this.setAlertVisual("calm")}return}const c=Math.sin(e*2.1+this.bobPhase)*.22,l=this.altitude+c;if(this.group.position.y=qt.damp(this.group.position.y,l,3,t),this.state==="hunt"){i&&this.lastKnown.copy(n);const m=this.lastKnown.clone().sub(this.group.position);m.y=0;const p=m.length(),y=this.baseSpeed*1.6*this.speedMul;p>1.2&&(m.normalize().multiplyScalar(Math.min(y*t,p)),this.group.position.add(m),this.desiredHeading=Math.atan2(m.x,m.z))}else if(this.state==="suspicious"){this.suspicion-=t;const m=this.lastKnown.clone().sub(this.group.position);m.lengthSq()>.5&&(this.desiredHeading=Math.atan2(m.x,m.z)),this.suspicion<=0&&(this.state="patrol")}else{const p=this.waypoints[this.wpIndex].clone().sub(this.group.position);p.y=0;const y=p.length(),v=this.baseSpeed*this.speedMul;y<1.5?this.wpIndex=(this.wpIndex+1)%this.waypoints.length:(p.normalize().multiplyScalar(Math.min(v*t,y)),this.group.position.add(p),this.desiredHeading=Math.atan2(p.x,p.z))}let h=this.desiredHeading-this.heading;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;this.heading+=h*(1-Math.exp(-6*t)),this.group.rotation.y=this.heading,this.bodyTilt.rotation.z=qt.damp(this.bodyTilt.rotation.z,-h*.65,5,t),this.bodyTilt.rotation.x=qt.damp(this.bodyTilt.rotation.x,this.state==="hunt"?.14:.05,5,t),this.group.updateMatrixWorld(!0);const d=new w;this.cone.getWorldPosition(d);const u=this.axis.clone().applyAxisAngle(new w(0,1,0),this.heading),f=wl(d,u,ls,r);this.cone.scale.setScalar(qt.clamp(f,1,ls));const g=d.clone().addScaledVector(u,f);this.groundPool.visible=!0,this.groundPool.position.set(g.x,g.y+.06,g.z);const _=Math.max(1.2,Math.tan(Qs)*Math.min(f,ls));this.groundPool.scale.set(_,1,_*1.1),this.groundPool.rotation.y=this.heading}investigate(t,e=3.5){this.state==="disabled"||this.state==="hunt"||(this.state="suspicious",this.lastKnown.copy(t),this.suspicion=e)}reset(){this.group.position.copy(this.waypoints[0]),this.wpIndex=0,this.state="patrol",this.disabledTimer=0,this.suspicion=0,this.spark=0,this.heading=this.desiredHeading=this.initialHeading,this.group.rotation.set(0,this.heading,0),this.bodyTilt.rotation.set(0,0,0),this.gimbal.rotation.x=hs,this.eyeGlow.visible=!0,this.cone.visible=!0;for(const t of this.navGlows)t.visible=!0;this.setAlertVisual("calm")}}const k0=[{altitude:5.4,waypoints:[[-6,27],[8,24],[6,16],[-6,20]]},{altitude:7.5,waypoints:[[34,36],[54,20],[54,-24],[34,-38]]},{altitude:6.5,waypoints:[[0,22],[-14,-4],[12,-34],[22,-4]]},{altitude:8,waypoints:[[-28,-68],[28,-68],[28,-48],[-28,-48]]}];class G0{constructor(t){L(this,"drones",[]);L(this,"activeCount",2);for(const e of k0){const n=new B0(e);this.drones.push(n),t.add(n.group),t.add(n.groundPoolMesh)}this.setActive(2)}setActive(t){this.activeCount=t,this.drones.forEach((e,n)=>{e.group.visible=n<t,e.groundPoolMesh.visible=!1})}get active(){return this.drones.slice(0,this.activeCount)}resetAll(){for(const t of this.drones)t.reset();this.setActive(2)}}function Ic(s,t,e,n,i){for(const r of i){if(r.height<2.5)continue;const o=e-s,a=n-t;let c=0,l=1,h=!0;for(const[d,u,f,g]of[[s,o,r.minX,r.maxX],[t,a,r.minZ,r.maxZ]])if(Math.abs(u)<1e-9){if(d<f||d>g){h=!1;break}}else{let _=(f-d)/u,m=(g-d)/u;if(_>m&&([_,m]=[m,_]),c=Math.max(c,_),l=Math.min(l,m),c>l){h=!1;break}}if(h&&c<1&&l>0)return!0}return!1}const tr=32,us=.115,zn=.42,Ni=9,H0=1,V0=[{x:-20,z:18,baseYaw:1.7,arc:1.1,period:11,activeFromPhase:0},{x:26,z:6,baseYaw:-1.25,arc:1.2,period:13,activeFromPhase:0},{x:-6,z:-62,baseYaw:Math.PI*.15,arc:Math.PI*1.1,period:9,activeFromPhase:2}];class W0{constructor(t){L(this,"group",new Yt);L(this,"spec");L(this,"enabled",!0);L(this,"disabledTimer",0);L(this,"speedMul",1);L(this,"spark",0);L(this,"t",0);L(this,"head");L(this,"optics");L(this,"spot");L(this,"cone");L(this,"coneMat");L(this,"lampMat");L(this,"flare");L(this,"pool");L(this,"poolMat");L(this,"yaw",0);this.spec=t,this.t=0;const e=new yt({map:_s(),roughness:.45,metalness:.75}),n=Sr("#4b5868"),i=new yt({map:n.map,bumpMap:n.bumpMap,bumpScale:.02,roughness:.38,metalness:.65}),r=new yt({color:12964576,roughness:.2,metalness:.95}),o=new yt({color:1778477,roughness:.5,metalness:.7}),a=new yt({map:da(),roughness:.6,metalness:.2}),c=new yt({color:6845054,roughness:.9}),l=new gn;l.box("concrete",c,2.2,.42,2.2,0,.21,0),l.box("hazard",a,2.24,.16,2.24,0,.34,0,0,0,0,!1);for(const C of[-.85,.85])for(const T of[-.85,.85])l.box("chrome",r,.14,.16,.14,C,.48,T);l.strut("pole",e,new w(0,.4,0),new w(0,Ni,0),.3,!0);for(let C=0;C<3;C++){const T=C/3*Math.PI*2+.5,R=new w(Math.cos(T)*1.35,.42,Math.sin(T)*1.35),D=new w(Math.cos(T)*.2,Ni*.55,Math.sin(T)*.2);l.strut("pole",e,R,D,.11,!0),l.box("dark",o,.32,.08,.32,R.x,.44,R.z)}for(let C=1;C<=4;C++)l.strut("pole",e,new w(-.32,C*2,-.32),new w(.32,C*2,-.32),.06,!1);for(let C=1;C<Ni-.4;C+=.38)l.box("dark",o,.42,.035,.035,0,C,-.34,0,0,0,!1);l.strut("dark",o,new w(.34,.45,.1),new w(.31,Ni,.1),.05,!0,!1),l.box("dark",o,.42,.6,.3,.46,1.5,.1),l.build(this.group,"slMast_"),this.head=new Yt,this.head.position.y=Ni+.12,tn(this.head),this.group.add(this.head);const h=new O(new Ct(.56,.62,.22,24),r);this.head.add(h);const d=new O(new Le(1.5,.14,1.2,2,.04),o);d.position.y=.16,this.head.add(d);for(const C of[-1,1]){const T=new O(new Le(.14,.95,.3,2,.04),i);T.position.set(C*.82,.62,0),T.castShadow=!0,this.head.add(T);const R=new O(new Ct(.17,.17,.16,16),r);R.rotation.z=Math.PI/2,R.position.set(C*.88,1,0),this.head.add(R)}this.optics=new Yt,this.optics.position.set(0,1,0),this.optics.rotation.x=zn,this.head.add(this.optics);const u=new O(new Ct(.66,.74,1.32,28),i);u.rotation.x=Math.PI/2,u.castShadow=!0,this.optics.add(u);for(let C=0;C<6;C++){const T=new O(new Ne(.69,.025,8,28),o);T.position.z=-.62+C*.08,this.optics.add(T)}const f=new O(new Ct(.58,.66,.12,24),o);f.rotation.x=Math.PI/2,f.position.z=-.7,this.optics.add(f);const g=new O(new Ne(.16,.025,8,16,Math.PI),r);g.position.set(0,.7,-.25),this.optics.add(g);const _=new O(new Ne(.67,.06,12,32),r);_.position.z=.67,this.optics.add(_),this.lampMat=new ce({color:16774358});const m=new O(new un(.62,28),this.lampMat);m.position.z=.668,this.optics.add(m);const p=new O(new un(.34,20),new ce({color:16777215}));p.position.z=.675,this.optics.add(p),this.spot=new Ml(16773320,520,tr+14,us+.04,.45,1.35),this.spot.position.set(0,0,.75),this.spot.target.position.set(0,0,24),this.optics.add(this.spot),this.optics.add(this.spot.target);const{mesh:y,mat:v}=Ms(H0,us,16771256,.56,32);y.position.z=.68,this.optics.add(y),this.cone=y,this.coneMat=v,this.flare=new Yi(new ci({map:dn(),color:16773324,transparent:!0,opacity:.95,blending:ye,depthWrite:!1})),this.flare.scale.setScalar(5.2),this.flare.position.set(0,0,.9),this.optics.add(this.flare),this.poolMat=new ce({map:dn(),color:16771515,transparent:!0,opacity:.58,blending:ye,depthWrite:!1});const b=new un(1,28);b.rotateX(-Math.PI/2),this.pool=new O(b,this.poolMat),this.pool.position.set(t.x,.09,t.z),tn(this.optics),this.group.position.set(t.x,0,t.z),this.update(0)}get active(){return this.enabled&&this.disabledTimer<=0}radarInfo(){return{x:this.spec.x,z:this.spec.z,yaw:this.yaw,active:this.active}}beamAxis(){const t=new w(0,-Math.sin(zn),Math.cos(zn));return t.applyAxisAngle(new w(0,1,0),this.yaw),t.normalize()}beamOrigin(){const t=new w(0,1,.72);return t.y=Ni+.12+1-Math.sin(zn)*.72,t.z=Math.cos(zn)*.72,t.applyAxisAngle(new w(0,1,0),this.yaw),t.add(new w(this.spec.x,0,this.spec.z))}visibilityOf(t){if(!this.active)return 0;const e=this.beamOrigin(),n=t.clone().sub(e);if(n.length()>tr)return 0;n.normalize();const r=n.dot(this.beamAxis()),o=Math.acos(qt.clamp(r,-1,1));return o>us?0:1-o/us}setLampOn(t){this.lampMat.color.set(t?16774358:2764598),this.flare.visible=t,this.spot.intensity=t?520:0,this.spot.visible=t,this.cone.visible=t,this.pool.visible=t}hitByEMP(t){this.disabledTimer>0||(this.disabledTimer=t,this.spark=1,this.setLampOn(!1),this.head.rotation.x=.18,this.optics.rotation.x=zn+.35)}reset(){this.disabledTimer=0,this.spark=0,this.t=0,this.head.rotation.set(0,0,0),this.optics.rotation.x=zn,this.setLampOn(this.enabled)}update(t,e){if(this.disabledTimer>0){this.disabledTimer-=t,this.spark=Math.random()<t*8?1:0,this.disabledTimer<=0&&(this.head.rotation.x=0,this.optics.rotation.x=zn,this.setLampOn(this.enabled));return}if(!this.enabled){this.setLampOn(!1);return}this.t+=t*this.speedMul;const n=Math.sin(this.t/this.spec.period*Math.PI*2);this.yaw=this.spec.baseYaw+n*this.spec.arc*.5,this.head.rotation.y=this.yaw;const i=.92+Math.sin(this.t*5.3)*.08;this.coneMat.uniforms.uOpacity.value=.62*i,this.coneMat.uniforms.uTime.value=this.t;const r=this.beamAxis(),o=this.beamOrigin(),a=wl(o,r,tr,e),c=Math.tan(us+.04)*a;this.pool.visible=!0;const l=o.clone().addScaledVector(r,a);this.pool.position.set(l.x,l.y+.07,l.z),this.pool.scale.set(c,1,c*1.45),this.pool.rotation.y=Math.atan2(r.x,r.z),this.poolMat.opacity=.58*i,this.cone.scale.setScalar(qt.clamp(a,1,tr+4))}}class X0{constructor(t){L(this,"keys",new Set);L(this,"pressedThisFrame",new Set);L(this,"mouseDX",0);L(this,"mouseDY",0);L(this,"wheel",0);L(this,"dragging",!1);window.addEventListener("keydown",e=>{e.repeat||(this.keys.add(e.code),this.pressedThisFrame.add(e.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault())}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("mousedown",e=>{(e.button===0||e.button===2)&&(this.dragging=!0)}),window.addEventListener("mouseup",()=>{this.dragging=!1}),window.addEventListener("mousemove",e=>{(this.dragging||document.pointerLockElement===t)&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("wheel",e=>{this.wheel+=e.deltaY,e.preventDefault()},{passive:!1}),t.addEventListener("dblclick",()=>t.requestPointerLock?.())}down(t){return this.keys.has(t)}pressed(t){return this.pressedThisFrame.has(t)}flush(){this.pressedThisFrame.clear(),this.mouseDX=0,this.mouseDY=0,this.wheel=0}}const jn=3.3;class q0{constructor(t){L(this,"camera");L(this,"yaw",0);L(this,"pitch",.15);L(this,"dist",9.5);L(this,"targetDist",9.5);L(this,"clearDist",9.5);L(this,"shake",0);L(this,"baseFov",62);L(this,"smoothPos",new w);L(this,"smoothLook",new w);L(this,"initialized",!1);L(this,"hackWeight",0);L(this,"avoidYaw",0);this.camera=new Ge(this.baseFov,t,.1,1200)}addShake(t){this.shake=Math.min(this.shake+t,.8)}snapNext(){this.initialized=!1}marchClear(t,e,n,i){if(!i)return n;const r=48;for(let o=1;o<=r;o++){const a=o/r*n,c=t.x+e.x*a,l=t.y+e.y*a,h=t.z+e.z*a;if(l<.2)return Math.max(0,a-.35);for(const d of i)if(!(l>d.height)&&c>d.minX-.35&&c<d.maxX+.35&&h>d.minZ-.35&&h<d.maxZ+.35)return Math.max(0,a-.45)}return n}update(t,e,n,i,r,o){this.yaw-=e.mouseDX*.0042,this.pitch=qt.clamp(this.pitch+e.mouseDY*.0032,-.12,1.15),e.down("KeyQ")&&(this.yaw+=t*2.2),this.targetDist=qt.clamp(this.targetDist+e.wheel*.008,5.5,16),this.dist=qt.damp(this.dist,this.targetDist,8,t),this.hackWeight=qt.damp(this.hackWeight,o?1:0,o?4.5:3.2,t);const a=new w(n.x,n.y+1.55,n.z),c=Math.cos(this.pitch),l=Math.sin(this.pitch),h=S=>new w(Math.sin(S)*c,l,Math.cos(S)*c);let d=0;if(r&&this.dist>jn){const S=[0,-.32,.32,-.65,.65,-1.05,1.05,-1.55,1.55,-2.2,2.2,-2.8,2.8,Math.PI];for(const M of S){const I=h(this.yaw+M);if(this.marchClear(a,I,this.dist,r)>=Math.min(this.dist,5.2)){d=M;break}}}this.avoidYaw=qt.damp(this.avoidYaw,d,5,t);const u=this.yaw+this.avoidYaw,f=h(u);let g=this.marchClear(a,f,this.dist,r);g=Math.max(jn,g),this.clearDist=g<this.clearDist?g:qt.damp(this.clearDist,g,3.5,t),g=Math.max(jn,Math.min(g,this.clearDist));const _=1-qt.clamp((g-jn)/(this.dist-jn),0,1),m=new w(Math.cos(u),0,-Math.sin(u)),p=_*1.15,y=_*1.9,v=a.clone().addScaledVector(f,g).addScaledVector(m,p);v.y=Math.max(v.y+y,1.35);const b=new w(n.x,n.y+1.55,n.z).addScaledVector(m,-p*.35);let C=v,T=b;if(this.hackWeight>.002&&o){const S=new w(n.x-o.towerPos.x,0,n.z-o.towerPos.z).normalize(),M=new w(-S.z,0,S.x),I=this.camera.position.clone().sub(n);M.dot(I)<0&&M.negate();const H=n.clone().lerp(o.consolePos,.45),G=n.clone().setY(n.y+1.35).lerp(o.consolePos,.5);let Y=H.clone().addScaledVector(S,2.9).addScaledVector(M,4.6).add(new w(0,3,0));t:for(const[z,V]of[[4.6,3],[4.2,4.8],[3.8,6.8],[4.5,9.2],[5.5,11.5]]){const U=H.clone().addScaledVector(S,2.9).addScaledVector(M,z).add(new w(0,V,0)),$=U.clone().sub(G),tt=$.length();if(this.marchClear(G,$.normalize(),tt,r)>=tt-.3){Y=U;break t}}const Z=qt.smoothstep(this.hackWeight,0,1);C=v.clone().lerp(Y,Z),T=b.clone().lerp(G,Z)}const R=C.clone().sub(a);if(R.length()<jn*.85&&(R.setLength(jn*.85),C=a.clone().add(R)),!this.initialized)this.smoothPos.copy(C),this.smoothLook.copy(T),this.clearDist=g,this.initialized=!0;else{const S=1-Math.exp(-11*t);this.smoothPos.lerp(C,S),this.smoothLook.lerp(T,1-Math.exp(-12*t))}this.shake>.001&&(this.smoothPos.x+=(Math.random()-.5)*this.shake,this.smoothPos.y+=(Math.random()-.5)*this.shake*.6,this.smoothPos.z+=(Math.random()-.5)*this.shake,this.shake*=Math.exp(-7*t)),this.camera.position.copy(this.smoothPos),this.camera.lookAt(this.smoothLook);const D=i?this.baseFov+7:this.baseFov;this.camera.fov=qt.damp(this.camera.fov,D,5,t),this.camera.updateProjectionMatrix()}orbitTitle(t,e,n,i){const r=i*.06+1.95;this.camera.position.set(t.x+Math.cos(r)*e,n,t.z+Math.sin(r)*e),this.camera.lookAt(t.x,7,t.z-4),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.initialized=!1}resize(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}class Y0{constructor(t){L(this,"scene");L(this,"rings",[]);L(this,"sparkPoints");L(this,"sparkData",[]);L(this,"maxSparks",400);L(this,"sparkGeo");this.scene=t,this.sparkGeo=new _e,this.sparkGeo.setAttribute("position",new Oe(new Float32Array(this.maxSparks*3),3)),this.sparkPoints=new sa(this.sparkGeo,new vr({color:10475775,size:.28,map:dn(),transparent:!0,opacity:.95,depthWrite:!1,blending:ye})),this.sparkPoints.frustumCulled=!1,t.add(this.sparkPoints);for(let e=0;e<this.maxSparks;e++)this.sparkData.push({pos:new w(0,-100,0),vel:new w,life:0})}shockwave(t,e,n=6741503){const i=new ha(.9,1,48),r=new ce({color:n,transparent:!0,opacity:.9,side:Ae,blending:ye,depthWrite:!1}),o=new O(i,r);o.rotation.x=-Math.PI/2,o.position.set(t.x,.25,t.z),this.scene.add(o),this.rings.push({mesh:o,t:0,dur:.85,maxR:e}),this.burst(t,60,10475775,9)}burst(t,e,n=10475775,i=6){let r=0;for(const o of this.sparkData)if(!(o.life>0)&&(o.pos.copy(t),o.vel.set(Math.random()-.5,Math.random()*.9+.2,Math.random()-.5).normalize().multiplyScalar(i*(.4+Math.random()*.8)),o.life=.5+Math.random()*.7,++r>=e))break}update(t){for(let n=this.rings.length-1;n>=0;n--){const i=this.rings[n];i.t+=t;const r=i.t/i.dur;if(r>=1){this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.rings.splice(n,1);continue}const o=1+(i.maxR-1)*(1-Math.pow(1-r,2.2));i.mesh.scale.setScalar(o),i.mesh.material.opacity=.9*(1-r)}const e=this.sparkGeo.attributes.position;this.sparkData.forEach((n,i)=>{n.life>0&&(n.life-=t,n.vel.y-=14*t,n.pos.addScaledVector(n.vel,t),n.pos.y<.05&&(n.pos.y=.05,n.vel.y*=-.35,n.vel.x*=.7,n.vel.z*=.7)),e.setXYZ(i,n.pos.x,n.life>0?n.pos.y:-100,n.pos.z)}),e.needsUpdate=!0}}const er=140,ao=18;class K0{constructor(t){L(this,"meshes",[]);L(this,"mats",[]);L(this,"life",[]);L(this,"next",0);L(this,"side",1);const e=new He(.3,.52);e.rotateX(-Math.PI/2);const n=S0();for(let i=0;i<er;i++){const r=new ce({map:n,transparent:!0,opacity:0,depthWrite:!1}),o=new O(e,r);o.visible=!1,o.renderOrder=2,t.add(o),this.meshes.push(o),this.mats.push(r),this.life.push(0)}}step(t,e,n){if(t.y>.5)return;this.side*=-1;const i=this.next;this.next=(this.next+1)%er;const r=this.meshes[i],o=Math.cos(e),a=-Math.sin(e),c=.19*this.side;r.position.set(t.x+o*c+(Math.random()-.5)*.04,.02+Math.random()*.012,t.z+a*c+(Math.random()-.5)*.04),r.rotation.y=e+Math.PI+(Math.random()-.5)*.14,r.visible=!0,this.life[i]=ao,this.mats[i].opacity=n?.62:.42}update(t){for(let e=0;e<er;e++)if(!(this.life[e]<=0)){if(this.life[e]-=t,this.life[e]<=0)this.life[e]=0,this.meshes[e].visible=!1,this.mats[e].opacity=0;else if(this.life[e]<ao*.4){const n=this.mats[e].opacity;this.mats[e].opacity=Math.min(n,this.life[e]/(ao*.4)*.62)}}}reset(){for(let t=0;t<er;t++)this.life[t]=0,this.meshes[t].visible=!1,this.mats[t].opacity=0}}class Z0{constructor(t){L(this,"meter",0);L(this,"level","calm");L(this,"huntLosTimer",0);L(this,"events");L(this,"anyLOS",!1);this.events=t}reset(){this.meter=0,this.level="calm",this.huntLosTimer=0,this.anyLOS=!1}update(t,e,n,i,r,o){const a=e.pos.clone();a.y+=e.eyeHeight;let c=0,l=!1;for(const u of n){if(!u.group.visible||u.state==="disabled")continue;const f=u.visibilityOf(a);f>0&&!Ic(u.group.position.x,u.group.position.z,e.pos.x,e.pos.z,r)&&(c+=f*34,l=!0,u.lastKnown.copy(e.pos));const g=Math.hypot(u.group.position.x-e.pos.x,u.group.position.z-e.pos.z);g<4&&u.group.position.y<e.pos.y+7&&(c+=55,l=!0),u.state==="hunt"&&this.level==="hunt"&&g<Tn.captureRange&&this.events.onCaptured()}for(const u of i){if(!u.active)continue;const f=u.visibilityOf(a);f>0&&!Ic(u.spec.x,u.spec.z,e.pos.x,e.pos.z,r)&&(c+=f*46,l=!0)}const h=e.stance==="crouch"?.45:1,d=e.sprinting?1.6:1;if(this.anyLOS=l,c>0?this.meter=Math.min(Tn.max,this.meter+c*h*d*t):this.meter=Math.max(0,this.meter-(this.level==="hunt"?Tn.decayPerSecHunt:Tn.decayPerSec)*t),this.level!=="hunt")if(this.meter>=Tn.max){this.level="hunt",this.huntLosTimer=0;for(const u of n)!u.group.visible||u.state==="disabled"||(u.state="hunt",u.lastKnown.copy(e.pos));this.events.onHuntStart()}else if(this.meter>=Tn.suspiciousAt&&this.level==="calm"){this.level="suspicious";let u=null,f=1/0;for(const g of n){if(!g.group.visible||g.state==="disabled")continue;const _=g.group.position.distanceTo(e.pos);_<f&&(f=_,u=g)}u?.investigate(e.pos,4.5),this.events.onSuspicious()}else this.meter<Tn.suspiciousAt*.6&&this.level==="suspicious"&&(this.level="calm");else if(l){this.huntLosTimer=0;for(const u of n)u.state==="hunt"&&u.lastKnown.copy(e.pos)}else if(this.huntLosTimer+=t,this.huntLosTimer>=Tn.huntLoseSightTime){this.level="suspicious",this.meter=Tn.suspiciousAt*.8;for(const u of n)u.state==="hunt"&&u.investigate(e.pos,5);this.events.onHuntEnd()}for(const u of n)u.group.visible&&(u.setAlertVisual(this.level),u.speedMul=o)}}class $0{constructor(){L(this,"ctx",null);L(this,"master");L(this,"windGain");L(this,"windFilter");L(this,"humGain");L(this,"humOsc");L(this,"alarmOsc",null);L(this,"alarmGain",null);L(this,"hackOsc",null);L(this,"hackGain",null);L(this,"muted",!1);L(this,"started",!1)}start(){if(this.started)return;try{this.ctx=new AudioContext}catch{return}const t=this.ctx;this.started=!0,this.master=t.createGain(),this.master.gain.value=.55,this.master.connect(t.destination);const e=this.makeNoise(4),n=t.createBufferSource();n.buffer=e,n.loop=!0,this.windFilter=t.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=480,this.windFilter.Q.value=.6,this.windGain=t.createGain(),this.windGain.gain.value=.16,n.connect(this.windFilter).connect(this.windGain).connect(this.master),n.start();const i=t.createOscillator();i.frequency.value=.13;const r=t.createGain();r.gain.value=220,i.connect(r).connect(this.windFilter.frequency),i.start(),this.humOsc=t.createOscillator(),this.humOsc.type="sawtooth",this.humOsc.frequency.value=88;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=420,this.humGain=t.createGain(),this.humGain.gain.value=0,this.humOsc.connect(o).connect(this.humGain).connect(this.master),this.humOsc.start()}makeNoise(t){const e=this.ctx,n=e.createBuffer(1,e.sampleRate*t,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;return n}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.55)}updateAmbience(t,e){if(!this.started||this.muted)return;const n=this.ctx.currentTime;this.windGain.gain.setTargetAtTime(.1+t*.14,n,.5);const i=Math.max(0,1-e/26);this.humGain.gain.setTargetAtTime(i*i*.055,n,.2),this.humOsc.frequency.setTargetAtTime(84+i*30,n,.3)}blip(t,e,n,i,r){if(!this.started||this.muted)return;const o=this.ctx,a=o.createOscillator();a.type=n,a.frequency.value=t,r&&a.frequency.exponentialRampToValueAtTime(r,o.currentTime+e);const c=o.createGain();c.gain.setValueAtTime(i,o.currentTime),c.gain.exponentialRampToValueAtTime(1e-4,o.currentTime+e),a.connect(c).connect(this.master),a.start(),a.stop(o.currentTime+e+.02)}footstep(t){if(!this.started||this.muted)return;const e=this.ctx,n=e.createBufferSource();n.buffer=this.makeNoise(.09);const i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=300+Math.random()*250;const r=e.createGain();r.gain.setValueAtTime(.12*t,e.currentTime),r.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.09),n.connect(i).connect(r).connect(this.master),n.start()}emp(){if(!this.started||this.muted)return;this.blip(880,.7,"sawtooth",.35,40),this.blip(120,.9,"sine",.5,30);const t=this.ctx,e=t.createBufferSource();e.buffer=this.makeNoise(.5);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=900;const i=t.createGain();i.gain.setValueAtTime(.25,t.currentTime),i.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.5),e.connect(n).connect(i).connect(this.master),e.start()}hackTick(t){this.blip(420+t*500,.08,"square",.07)}powerDown(){this.blip(520,1.4,"sawtooth",.3,45),this.blip(260,1.2,"triangle",.25,30)}towerDownChord(){[220,277,330].forEach((t,e)=>setTimeout(()=>this.blip(t,.5,"triangle",.22),e*90))}suspiciousPing(){this.blip(660,.16,"sine",.16)}setAlarm(t){if(this.started){if(t&&!this.alarmOsc){const e=this.ctx;this.alarmOsc=e.createOscillator(),this.alarmOsc.type="square",this.alarmOsc.frequency.value=520;const n=e.createOscillator();n.frequency.value=2.2;const i=e.createGain();i.gain.value=160,n.connect(i).connect(this.alarmOsc.frequency),n.start(),this.alarmGain=e.createGain(),this.alarmGain.gain.value=this.muted?0:.05,this.alarmOsc.connect(this.alarmGain).connect(this.master),this.alarmOsc.start(),this.alarmOsc.onended=()=>n.stop()}else if(!t&&this.alarmOsc){this.alarmGain.gain.setTargetAtTime(0,this.ctx.currentTime,.1);const e=this.alarmOsc;setTimeout(()=>{try{e.stop()}catch{}},300),this.alarmOsc=null,this.alarmGain=null}}}hackLoop(t,e){if(this.started){if(t&&!this.hackOsc){const n=this.ctx;this.hackOsc=n.createOscillator(),this.hackOsc.type="sine",this.hackGain=n.createGain(),this.hackGain.gain.value=this.muted?0:.05,this.hackOsc.connect(this.hackGain).connect(this.master),this.hackOsc.start()}else if(!t&&this.hackOsc){const n=this.hackOsc;this.hackGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05),setTimeout(()=>{try{n.stop()}catch{}},200),this.hackOsc=null,this.hackGain=null}t&&this.hackOsc&&this.hackOsc.frequency.setTargetAtTime(300+e*480,this.ctx.currentTime,.05)}}victory(){[262,330,392,523,659].forEach((t,e)=>setTimeout(()=>this.blip(t,.6,"triangle",.28),e*130))}defeat(){[330,262,196,131].forEach((t,e)=>setTimeout(()=>this.blip(t,.7,"sawtooth",.22),e*170))}uiClick(){this.blip(700,.07,"square",.08)}}const J0=`
#ui .hud-card {
  position: absolute; padding: 10px 14px; border-radius: 10px;
  background: rgba(8, 14, 24, 0.62); border: 1px solid rgba(120, 180, 255, 0.22);
  color: #dfeaf6; backdrop-filter: blur(4px);
  font-size: 14px; line-height: 1.45; text-shadow: 0 1px 2px rgba(0,0,0,0.7);
}
#objective { top: 16px; left: 16px; max-width: 300px; }
#objective .obj-title { font-size: 11px; letter-spacing: 2px; color: #7fb4e8; text-transform: uppercase; }
#objective .obj-text { font-size: 16px; font-weight: 600; margin-top: 2px; }
#objective .obj-sub { color: #9db4cc; font-size: 12px; margin-top: 3px; }
#radar-card { top: 16px; right: 16px; padding: 8px; }
#radar { display: block; width: 168px; height: 168px; border-radius: 6px; }
#detect-wrap {
  position: absolute; top: 18px; left: 50%; transform: translateX(-50%);
  width: 240px; text-align: center;
}
#detect-eye { font-size: 20px; filter: drop-shadow(0 0 6px rgba(255,200,80,0.8)); transition: transform 0.15s; }
#detect-bar-bg {
  margin-top: 4px; height: 6px; border-radius: 3px;
  background: rgba(10, 16, 26, 0.7); border: 1px solid rgba(140,190,255,0.25); overflow: hidden;
}
#detect-bar { height: 100%; width: 0%; border-radius: 3px; background: #ffd24d; transition: width 0.1s linear, background 0.2s; }
#emp-card { bottom: 16px; left: 16px; min-width: 190px; }
#emp-card .emp-title { font-size: 11px; letter-spacing: 2px; color: #7fb4e8; }
#emp-charges { font-size: 18px; letter-spacing: 3px; margin: 2px 0; }
#emp-cd-bg { height: 5px; border-radius: 3px; background: rgba(10,16,26,0.7); overflow: hidden; }
#emp-cd { height: 100%; width: 100%; background: #4dd2ff; transition: width 0.1s linear; }
#stance-card { bottom: 16px; right: 16px; text-align: right; font-size: 13px; color: #9db4cc; }
#stance-card b { color: #dfeaf6; }
#hack-prompt {
  position: absolute; bottom: 22%; left: 50%; transform: translateX(-50%);
  padding: 10px 22px; border-radius: 10px; background: rgba(8,14,24,0.72);
  border: 1px solid rgba(80,255,200,0.4); color: #c9f5e3; font-size: 15px; text-align: center;
}
#hack-bar-bg { margin-top: 6px; height: 7px; border-radius: 4px; background: rgba(6,20,16,0.8); overflow: hidden; }
#hack-bar { height: 100%; width: 0%; background: linear-gradient(90deg, #2fe8b0, #8affdd); }
#alert-banner {
  position: absolute; top: 84px; left: 50%; transform: translateX(-50%);
  padding: 8px 26px; border-radius: 8px; font-size: 18px; font-weight: 700; letter-spacing: 2px;
  background: rgba(120, 12, 16, 0.72); border: 1px solid rgba(255,90,90,0.6); color: #ffd9d9;
  animation: pulse 0.8s infinite;
}
@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.55; } }
#toast {
  position: absolute; top: 128px; left: 50%; transform: translateX(-50%);
  padding: 8px 20px; border-radius: 8px; background: rgba(10, 26, 44, 0.8);
  border: 1px solid rgba(110, 190, 255, 0.45); color: #cfe6ff; font-size: 15px;
  opacity: 0; transition: opacity 0.3s;
}
#mute-btn {
  position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%);
  pointer-events: auto; cursor: pointer; user-select: none;
  padding: 6px 14px; border-radius: 8px; font-size: 13px;
  background: rgba(8,14,24,0.62); border: 1px solid rgba(120,180,255,0.22); color: #9db4cc;
}
#mute-btn:hover { color: #fff; border-color: rgba(120,180,255,0.6); }
#fade {
  position: absolute; inset: 0; background: #000; opacity: 0;
  pointer-events: none; transition: opacity 0.9s ease;
}
#ui.hud-hidden .hud-card, #ui.hud-hidden #detect-wrap, #ui.hud-hidden #mute-btn,
#ui.hud-hidden #hack-prompt, #ui.hud-hidden #alert-banner, #ui.hud-hidden #toast { display: none !important; }
`;class j0{constructor(t){L(this,"root");L(this,"objText");L(this,"objSub");L(this,"detectEye");L(this,"detectBar");L(this,"empCharges");L(this,"empCd");L(this,"stanceEl");L(this,"hackPrompt");L(this,"hackBar");L(this,"banner");L(this,"toastEl");L(this,"fadeEl");L(this,"muteBtn");L(this,"radarCtx");L(this,"staticLayer",null);L(this,"toastTimer",0);L(this,"onMuteToggle",null);this.root=t;const e=document.createElement("style");e.textContent=J0,document.head.appendChild(e),t.insertAdjacentHTML("beforeend",`
      <div id="objective" class="hud-card">
        <div class="obj-title">Objective · 当前目标</div>
        <div class="obj-text">关闭信号中继塔</div>
        <div class="obj-sub">0 / 3</div>
      </div>
      <div id="radar-card" class="hud-card"><canvas id="radar" width="168" height="168"></canvas></div>
      <div id="detect-wrap">
        <div id="detect-eye">👁</div>
        <div id="detect-bar-bg"><div id="detect-bar"></div></div>
      </div>
      <div id="emp-card" class="hud-card">
        <div class="emp-title">EMP 电磁脉冲 [SPACE]</div>
        <div id="emp-charges">◆◆</div>
        <div id="emp-cd-bg"><div id="emp-cd"></div></div>
      </div>
      <div id="stance-card" class="hud-card">姿态 <b>站立</b> · [C] 蹲伏</div>
      <div id="hack-prompt" style="display:none">
        按住 <b>E</b> 关闭中继塔
        <div id="hack-bar-bg"><div id="hack-bar"></div></div>
      </div>
      <div id="alert-banner" style="display:none">⚠ 已被发现 — 寻找掩体！</div>
      <div id="toast"></div>
      <div id="mute-btn">🔊 声音 [M]</div>
      <div id="fade"></div>
    `),this.objText=t.querySelector("#objective .obj-text"),this.objSub=t.querySelector("#objective .obj-sub"),this.detectEye=t.querySelector("#detect-eye"),this.detectBar=t.querySelector("#detect-bar"),this.empCharges=t.querySelector("#emp-charges"),this.empCd=t.querySelector("#emp-cd"),this.stanceEl=t.querySelector("#stance-card b"),this.hackPrompt=t.querySelector("#hack-prompt"),this.hackBar=t.querySelector("#hack-bar"),this.banner=t.querySelector("#alert-banner"),this.toastEl=t.querySelector("#toast"),this.fadeEl=t.querySelector("#fade"),this.muteBtn=t.querySelector("#mute-btn"),this.radarCtx=t.querySelector("#radar").getContext("2d"),this.muteBtn.addEventListener("click",()=>this.onMuteToggle?.())}setHudVisible(t){this.root.classList.toggle("hud-hidden",!t)}setObjective(t,e){this.objText.textContent=t,this.objSub.textContent=e}setDetection(t,e){this.detectBar.style.width=`${Math.min(100,t)}%`;const n=e==="hunt"?"#ff4d4d":e==="suspicious"?"#ff9f2d":"#ffd24d";this.detectBar.style.background=n,this.detectEye.style.transform=e==="hunt"?"scale(1.35)":e==="suspicious"?"scale(1.15)":"scale(1)",this.detectEye.style.filter=`drop-shadow(0 0 6px ${n})`,this.banner.style.display=e==="hunt"?"block":"none"}setEMP(t,e,n){this.empCharges.textContent="◆".repeat(t)+"◇".repeat(Math.max(0,e-t)),this.empCharges.style.color=t>0?"#4dd2ff":"#5a6b7d",this.empCd.style.width=`${(1-n)*100}%`}setStance(t){this.stanceEl.textContent=t}setHackPrompt(t){this.hackPrompt.style.display=t===null?"none":"block",t!==null&&(this.hackBar.style.width=`${t*100}%`)}toast(t,e=3200){this.toastEl.textContent=t,this.toastEl.style.opacity="1",this.toastTimer=e/1e3}setMuted(t){this.muteBtn.textContent=t?"🔇 已静音 [M]":"🔊 声音 [M]"}setFade(t){this.fadeEl.style.opacity=String(qt.clamp(t,0,1))}update(t){this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&(this.toastEl.style.opacity="0"))}drawRadar(t,e,n,i,r,o,a,c){const l=this.radarCtx,h=168,d=h/170,u=g=>h/2+g*d,f=g=>h/2+g*d;if(!this.staticLayer){this.staticLayer=document.createElement("canvas"),this.staticLayer.width=this.staticLayer.height=h;const g=this.staticLayer.getContext("2d");g.fillStyle="rgba(8, 15, 26, 0.92)",g.fillRect(0,0,h,h),g.fillStyle="rgba(90, 130, 175, 0.55)";for(const _ of t)g.fillRect(u(_.x-_.w/2),f(_.z-_.d/2),_.w*d,_.d*d);g.fillStyle="rgba(40, 90, 130, 0.5)",g.fillRect(0,0,h,f(-92))}l.clearRect(0,0,h,h),l.drawImage(this.staticLayer,0,0);for(const g of i){const _=g.radarInfo();_.active&&(l.fillStyle="rgba(255, 238, 180, 0.75)",l.beginPath(),l.arc(u(_.x),f(_.z),2.5,0,Math.PI*2),l.fill(),l.strokeStyle="rgba(255, 238, 180, 0.55)",l.lineWidth=2,l.beginPath(),l.moveTo(u(_.x),f(_.z)),l.lineTo(u(_.x+Math.sin(_.yaw)*14),f(_.z+Math.cos(_.yaw)*14)),l.stroke(),l.lineWidth=1)}for(const g of e)l.fillStyle=g.disabled?"#3a4a55":"#ff5544",l.beginPath(),l.arc(u(g.pos.x),f(g.pos.z),4,0,Math.PI*2),l.fill(),g.disabled||(l.strokeStyle="rgba(255, 85, 68, 0.5)",l.beginPath(),l.arc(u(g.pos.x),f(g.pos.z),7+Math.sin(performance.now()/300)*1.5,0,Math.PI*2),l.stroke());for(const g of n){if(!g.group.visible)continue;const _=g.group.position,m=g.state==="disabled";if(l.fillStyle=m?"#4a5a66":g.state==="hunt"?"#ff4d4d":"#ffc44d",l.beginPath(),l.arc(u(_.x),f(_.z),3,0,Math.PI*2),l.fill(),!m){const p=g.group.rotation.y;l.strokeStyle="rgba(255, 196, 77, 0.7)",l.beginPath(),l.moveTo(u(_.x),f(_.z)),l.lineTo(u(_.x+Math.sin(p)*8),f(_.z+Math.cos(p)*8)),l.stroke()}}l.fillStyle=c?"#33ff77":"#ff4455",l.fillRect(u(a.x)-3,f(a.z)-3,6,6),l.fillStyle="#6fe3ff",l.beginPath(),l.arc(u(r.x),f(r.z),3.5,0,Math.PI*2),l.fill(),l.strokeStyle="#6fe3ff",l.beginPath(),l.moveTo(u(r.x),f(r.z)),l.lineTo(u(r.x+Math.sin(o)*9),f(r.z+Math.cos(o)*9)),l.stroke()}}const Q0=`
#ui .screen {
  position: absolute; inset: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 14px;
  pointer-events: auto; text-align: center;
  background: radial-gradient(ellipse at center, rgba(6,10,20,0.25) 0%, rgba(4,7,14,0.82) 100%);
  color: #e6f0fb;
}
#ui .screen h1 {
  margin: 0; font-size: 56px; letter-spacing: 10px; font-weight: 800;
  color: #dceaff; text-shadow: 0 0 24px rgba(90,160,255,0.65), 0 2px 4px #000;
}
#ui .screen h1 .accent { color: #6fd7ff; }
#ui .screen h2 { margin: 0; font-size: 20px; letter-spacing: 4px; color: #8fb8e8; font-weight: 500; }
#ui .screen .tagline { color: #9db4cc; font-size: 15px; max-width: 520px; line-height: 1.6; }
#ui .controls-grid {
  display: grid; grid-template-columns: auto auto; gap: 5px 18px;
  padding: 14px 22px; border-radius: 12px; font-size: 14px;
  background: rgba(8,14,24,0.6); border: 1px solid rgba(120,180,255,0.2);
  color: #b9cadd; text-align: left;
}
#ui .controls-grid b { color: #6fd7ff; font-family: monospace; }
#ui .btn {
  margin-top: 8px; padding: 13px 54px; font-size: 19px; font-weight: 700; letter-spacing: 4px;
  color: #06121f; background: linear-gradient(180deg, #7fdcff, #3da9e8);
  border: none; border-radius: 10px; cursor: pointer;
  box-shadow: 0 0 22px rgba(80,190,255,0.5);
  transition: transform 0.12s, box-shadow 0.12s;
}
#ui .btn:hover { transform: scale(1.05); box-shadow: 0 0 32px rgba(120,220,255,0.8); }
#ui .stats { display: flex; gap: 26px; margin-top: 6px; }
#ui .stat { display: flex; flex-direction: column; gap: 2px; }
#ui .stat .v { font-size: 26px; font-weight: 700; color: #8fe3ff; }
#ui .stat .k { font-size: 12px; letter-spacing: 2px; color: #7d95b2; }
#ui .win-title { color: #7dffb8 !important; text-shadow: 0 0 24px rgba(60,255,150,0.6), 0 2px 4px #000 !important; }
#ui .lose-title { color: #ff8f7d !important; text-shadow: 0 0 24px rgba(255,80,60,0.6), 0 2px 4px #000 !important; }
#ui .hint { color: #6d8299; font-size: 13px; }
`;class tg{constructor(t){L(this,"root");L(this,"el",null);L(this,"onStart",null);L(this,"onRestart",null);L(this,"onResume",null);this.root=t;const e=document.createElement("style");e.textContent=Q0,document.head.appendChild(e)}show(t){return this.hide(),this.el=document.createElement("div"),this.el.className="screen",this.el.innerHTML=t,this.root.appendChild(this.el),this.el}hide(){this.el?.remove(),this.el=null}get visible(){return this.el!==null}title(){this.show(`
      <h1>FROST <span class="accent">RELAY</span></h1>
      <h2>冰霜中继 · 雪夜港口潜行</h2>
      <div class="tagline">
        潜入被暴雪封锁的工业港口。借助集装箱掩体避开巡逻无人机与探照灯，
        用电磁脉冲瘫痪安保系统，关闭 <b style="color:#ff7d6d">3 座信号中继塔</b>，
        然后赶往码头，登船撤离。
      </div>
      <div class="controls-grid">
        <span><b>W A S D</b></span><span>移动（Shift 冲刺 / C 蹲伏）</span>
        <span><b>鼠标拖拽 / Q</b></span><span>环绕视角 · 滚轮缩放</span>
        <span><b>E（按住）</b></span><span>关闭中继塔控制台</span>
        <span><b>SPACE</b></span><span>EMP 电磁脉冲（瘫痪无人机/探照灯）</span>
        <span><b>Esc</b></span><span>暂停 · <b>M</b> 静音</span>
      </div>
      <button class="btn" id="start-btn">开始行动</button>
      <div class="hint">双击画面可锁定鼠标视角</div>
    `).querySelector("#start-btn").addEventListener("click",()=>this.onStart?.())}pause(){const t=this.show(`
      <h1 style="font-size:40px">已暂停</h1>
      <div class="tagline">按 Esc 或点击按钮继续行动</div>
      <button class="btn" id="resume-btn">继续</button>
      <button class="btn" id="restart-btn" style="background:linear-gradient(180deg,#9db4cc,#5a718c)">重新开始</button>
    `);t.querySelector("#resume-btn").addEventListener("click",()=>this.onResume?.()),t.querySelector("#restart-btn").addEventListener("click",()=>this.onRestart?.())}victory(t){this.show(`
      <h1 class="win-title">撤离成功</h1>
      <h2>EXTRACTION COMPLETE</h2>
      <div class="tagline">你关闭了全部中继塔，在暴风雪中登上了撤离艇。港口的警报在你身后渐渐远去。</div>
      ${this.statsHtml(t)}
      <button class="btn" id="restart-btn">再次潜入 [R]</button>
    `).querySelector("#restart-btn").addEventListener("click",()=>this.onRestart?.())}defeat(t){this.show(`
      <h1 class="lose-title">行动失败</h1>
      <h2>SIGNAL LOST · 被无人机捕获</h2>
      <div class="tagline">巡逻无人机锁定了你的位置。下次多利用集装箱阴影，或用 EMP 先瘫痪追踪者。</div>
      ${this.statsHtml(t)}
      <button class="btn" id="restart-btn">重新尝试 [R]</button>
    `).querySelector("#restart-btn").addEventListener("click",()=>this.onRestart?.())}statsHtml(t){const e=Math.floor(t.timeSec/60),n=Math.floor(t.timeSec%60).toString().padStart(2,"0");return`
      <div class="stats">
        <div class="stat"><span class="v">${e}:${n}</span><span class="k">用时</span></div>
        <div class="stat"><span class="v">${t.towersDown}/3</span><span class="k">中继塔</span></div>
        <div class="stat"><span class="v">${t.empsUsed}</span><span class="k">EMP 使用</span></div>
        <div class="stat"><span class="v">${t.timesSpotted}</span><span class="k">被发现</span></div>
      </div>`}}class eg{constructor(t,e){L(this,"state","title");L(this,"phase",0);L(this,"scene",new Jm);L(this,"renderer");L(this,"softwareGL",!1);L(this,"frameCount",0);L(this,"env");L(this,"port");L(this,"towers");L(this,"player");L(this,"fleet");L(this,"searchlights");L(this,"rig");L(this,"input");L(this,"fx");L(this,"footprints");L(this,"detection");L(this,"sound",new $0);L(this,"hud");L(this,"screens");L(this,"empCharges",on.startCharges);L(this,"empCooldown",0);L(this,"runTime",0);L(this,"empsUsed",0);L(this,"timesSpotted",0);L(this,"titleTime",0);L(this,"extraction",!1);L(this,"departT",0);L(this,"departFrom",new w);L(this,"wakeAcc",0);L(this,"hackTarget",-1);L(this,"hackTickAcc",0);L(this,"hackTether");L(this,"hackTetherMat");L(this,"hackFocus",null);L(this,"upAxis",new w(0,1,0));L(this,"nearestDroneDist",999);const n=document.createElement("canvas"),i=n.getContext("webgl2")||n.getContext("webgl");let r=!1;if(i){const a=i.getExtension("WEBGL_debug_renderer_info"),c=String(a?i.getParameter(a.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER));r=/swiftshader|llvmpipe|software|softpipe/i.test(c),i.getExtension("WEBGL_lose_context")?.loseContext()}this.softwareGL=r,this.renderer=new $m({antialias:!r,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(r?.75:Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=r?Dl:Nc,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.toneMapping=Oc,this.renderer.toneMappingExposure=1.22,this.renderer.outputColorSpace=Pe,t.appendChild(this.renderer.domElement),this.env=new A0(this.scene,this.renderer),this.softwareGL&&this.env.moonLight.shadow.mapSize.set(1024,1024),this.port=new D0(this.scene),this.towers=new N0(this.scene,this.port.colliders),this.player=new O0(this.port.spawnPos),this.player.heading=Math.PI,this.scene.add(this.player.group),this.fleet=new G0(this.scene),this.searchlights=V0.map(a=>{const c=new W0(a);return c.enabled=a.activeFromPhase<=0,this.scene.add(c.group),this.scene.add(c.pool),this.port.colliders.push({minX:a.x-.4,maxX:a.x+.4,minZ:a.z-.4,maxZ:a.z+.4,height:9}),c}),this.rig=new q0(window.innerWidth/window.innerHeight),this.input=new X0(this.renderer.domElement),this.fx=new Y0(this.scene),this.footprints=new K0(this.scene),this.hackTetherMat=new ce({color:6094815,transparent:!0,opacity:.85,blending:ye,depthWrite:!1});const o=new Ct(.035,.035,1,8);o.translate(0,.5,0),this.hackTether=new O(o,this.hackTetherMat),this.hackTether.frustumCulled=!1,this.hackTether.visible=!1,this.scene.add(this.hackTether),this.detection=new Z0({onSuspicious:()=>{this.sound.suspiciousPing(),this.hud.toast("⚠ 无人机产生了怀疑 — 保持隐蔽",2200)},onHuntStart:()=>{this.timesSpotted++,this.sound.setAlarm(!0),this.rig.addShake(.5)},onHuntEnd:()=>{this.sound.setAlarm(!1),this.hud.toast("已摆脱追踪",1800)},onCaptured:()=>this.gameOver()}),this.player.onStep(a=>{this.sound.footstep(a),this.footprints.step(this.player.pos,this.player.heading,a>=.5)}),this.hud=new j0(e),this.screens=new tg(e),this.screens.onStart=()=>this.startGame(),this.screens.onRestart=()=>this.restart(),this.screens.onResume=()=>this.togglePause(),this.hud.onMuteToggle=()=>this.toggleMute(),this.hud.setHudVisible(!1),this.screens.title(),window.addEventListener("resize",()=>this.onResize())}startGame(){this.sound.start(),this.sound.uiClick(),this.rig.yaw=0,this.rig.pitch=.15,this.rig.snapNext(),this.screens.hide(),this.hud.setHudVisible(!0),this.state="playing",this.hud.toast(`阶段 I · ${as[0].name} — 关闭 3 座中继塔`,3600)}restart(){this.player.pos.copy(this.port.spawnPos),this.player.vel.set(0,0,0),this.player.heading=Math.PI,this.player.stance="stand",this.player.group.rotation.set(0,Math.PI,0),this.fleet.resetAll(),this.searchlights.forEach(t=>t.reset()),this.towers.resetAll(),this.port.reset(),this.detection.reset(),this.sound.setAlarm(!1),this.sound.hackLoop(!1,0),this.footprints.reset(),this.rig.snapNext(),this.phase=0,this.extraction=!1,this.runTime=0,this.empsUsed=0,this.timesSpotted=0,this.empCharges=on.startCharges,this.empCooldown=0,this.hackTarget=-1,this.player.hacking=!1,this.hackTether.visible=!1,this.hackFocus=null,this.applyPhase(0,!1),this.fleet.setActive(2),this.screens.hide(),this.hud.setHudVisible(!0),this.hud.setFade(0),this.state="playing",this.sound.uiClick(),this.hud.toast(`阶段 I · ${as[0].name} — 关闭 3 座中继塔`,3200)}togglePause(){this.state==="playing"?(this.state="paused",this.screens.pause(),this.sound.setAlarm(!1)):this.state==="paused"&&(this.state="playing",this.screens.hide(),this.detection.level==="hunt"&&this.sound.setAlarm(!0))}toggleMute(){this.sound.setMuted(!this.sound.muted),this.hud.setMuted(this.sound.muted)}gameOver(){this.state==="playing"&&(this.state="defeat",this.player.hacking=!1,this.hackTether.visible=!1,this.hackFocus=null,this.sound.setAlarm(!1),this.sound.hackLoop(!1,0),this.sound.defeat(),this.rig.addShake(.8),this.screens.defeat(this.stats()))}win(){this.state==="playing"&&(this.state="departing",this.player.hacking=!1,this.hackTether.visible=!1,this.hackFocus=null,this.departT=0,this.wakeAcc=0,this.departFrom.copy(this.player.pos),this.port.beginDeparture(),this.sound.setAlarm(!1),this.sound.hackLoop(!1,0),this.hud.setHackPrompt(null),this.sound.victory())}updateDeparture(t){this.departT+=t;const e=this.departT,n=this.port.deckPos;if(e<1){const l=1-Math.exp(-6*e);this.player.pos.lerpVectors(this.departFrom,n,l)}else this.player.pos.copy(n);this.player.group.position.copy(this.player.pos),this.player.group.rotation.y=Math.PI,this.port.departSpeed>3&&(this.wakeAcc+=t,this.wakeAcc>.14&&(this.wakeAcc=0,this.fx.burst(this.port.sternPos,6,12575999,3.5)));const i=13+e*1.6,r=5.5+e*.7,o=Math.sin(e*.35)*3,a=new w(this.port.deckPos.x+9+o,r,this.port.deckPos.z+i),c=this.rig.camera;c.position.lerp(a,1-Math.exp(-2.2*t)),c.lookAt(this.port.deckPos.x,this.port.deckPos.y+1,this.port.deckPos.z-4),e>4.4&&this.hud.setFade(Math.min(1,(e-4.4)/.9)),e>5.4&&(this.state="victory",this.screens.victory(this.stats()),this.hud.setFade(0))}stats(){return{timeSec:this.runTime,towersDown:3-this.towers.remaining,empsUsed:this.empsUsed,timesSpotted:this.timesSpotted,alertPeak:this.detection.level}}applyPhase(t,e=!0){this.phase=t;const n=as[t];this.env.setFogDensity(n.fogDensity),this.env.snow.setIntensity(n.snowRate);for(const i of this.searchlights)i.speedMul=n.searchSpeedMul,i.enabled=i.spec.activeFromPhase<=t;if(e){const i=["",`阶段 II · ${n.name} — 增援无人机上线，探照灯加速`,`阶段 III · ${n.name} — 暴雪加强，无人机提速`,"全部中继塔已关闭 — 前往码头登船撤离！"];this.hud.toast(i[t],3800)}}onTowerDown(){const t=3-this.towers.remaining;if(this.sound.powerDown(),this.sound.towerDownChord(),this.fx.burst(this.towers.towers[this.hackTarget].pos.clone().setY(18),80,10475775,12),this.empCharges=Math.min(on.maxCharges,this.empCharges+1),t>=3){this.extraction=!0,this.port.setExtractionReady(),this.applyPhase(3);const e=this.fleet.active;e.forEach((n,i)=>{if(n.state==="disabled")return;n.state="hunt";const r=i/Math.max(1,e.length)*Math.PI*2+.7;n.lastKnown.set(this.port.boatPos.x+Math.cos(r)*17,0,this.port.boatPos.z+15+Math.sin(r)*9)})}else this.applyPhase(t),this.fleet.setActive(2+t)}update(t){const e=Math.min(t,.05);if(this.state==="title"){this.titleTime+=e,this.rig.orbitTitle(new w(2,0,6),34,12.5,this.titleTime),this.idleWorld(e),this.input.flush(),this.render();return}if(this.state==="paused"||this.state==="victory"||this.state==="defeat"){this.state==="paused"&&this.input.pressed("Escape")&&this.togglePause(),(this.state==="victory"||this.state==="defeat")&&this.input.pressed("KeyR")&&this.restart(),this.input.flush(),this.render();return}if(this.state==="departing"){this.updateDeparture(e),this.idleWorld(e),this.input.flush(),this.render();return}if(this.runTime+=e,this.input.pressed("Escape")){this.togglePause(),this.input.flush();return}this.input.pressed("KeyM")&&this.toggleMute(),this.player.update(e,this.input,this.rig.yaw,this.port.colliders,76),this.constrainToLand(e),this.empCooldown=Math.max(0,this.empCooldown-e),this.input.pressed("Space")&&this.empCharges>0&&this.empCooldown<=0&&this.fireEMP(),this.updateHack(e),this.nearestDroneDist=999;for(const i of this.fleet.active){i.update(e,this.runTime,this.player.pos,this.detection.anyLOS,this.port.colliders);const r=i.group.position.distanceTo(this.player.pos);r<this.nearestDroneDist&&(this.nearestDroneDist=r),i.spark>0&&(i.spark=0,this.fx.burst(i.group.position,14,10475775,5))}for(const i of this.searchlights)i.update(e,this.port.colliders),i.spark>0&&(i.spark=0,this.fx.burst(new w(i.spec.x,9.3,i.spec.z),12,16771488,5));const n=as[this.phase].droneSpeedMul;this.detection.update(e,this.player,this.fleet.active,this.searchlights,this.port.colliders,n),this.extraction&&this.player.pos.distanceTo(this.port.boatPos)<4.2&&this.win(),this.idleWorld(e),this.rig.update(e,this.input,this.player.pos,this.player.sprinting,this.port.colliders,this.hackFocus),this.sound.updateAmbience(as[this.phase].snowRate,this.nearestDroneDist),this.updateHUD(e),this.input.flush(),this.render()}idleWorld(t){if(this.env.update(t,this.rig.camera.position),this.port.update(t),this.towers.update(t),this.fx.update(t),this.state!=="playing"){for(const e of this.fleet.active)e.update(t,performance.now()/1e3,this.player.pos,!1,this.port.colliders);for(const e of this.searchlights)e.update(t,this.port.colliders)}}fireEMP(){this.empCharges--,this.empsUsed++,this.empCooldown=on.cooldown;const t=this.player.pos.clone();this.fx.shockwave(t,on.radius),this.sound.emp(),this.rig.addShake(.45);for(const e of this.fleet.active)e.group.position.distanceTo(t)<on.radius&&e.hitByEMP(on.disableTime);for(const e of this.searchlights)Math.hypot(e.spec.x-t.x,e.spec.z-t.z)<on.radius&&e.hitByEMP(on.disableTime)}updateHack(t){let e=-1,n=Rc.range;if(this.towers.towers.forEach((o,a)=>{if(o.disabled)return;const c=o.pos.distanceTo(this.player.pos);c<n&&(n=c,e=a)}),e===-1){this.hackTarget!==-1&&this.sound.hackLoop(!1,0),this.hackTarget=-1,this.player.hacking=!1,this.hackTether.visible=!1,this.hackFocus=null,this.hud.setHackPrompt(null);for(const o of this.towers.towers)o.disabled||(o.hackProgress=Math.max(0,o.hackProgress-t*.5));return}this.hackTarget=e;const i=this.towers.towers[e],r=this.input.down("KeyE");if(this.player.hacking=r,r){i.hackProgress+=t/Rc.holdTime,this.sound.hackLoop(!0,i.hackProgress),this.hackTickAcc+=t,this.hackTickAcc>.16&&(this.hackTickAcc=0,this.sound.hackTick(i.hackProgress)),this.detection.meter=Math.min(99,this.detection.meter+t*3);const o=this.towers.consoleWorldPos(e);let c=Math.atan2(o.x-this.player.pos.x,o.z-this.player.pos.z)-this.player.heading;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.player.heading+=c*(1-Math.exp(-10*t)),this.player.group.rotation.y=this.player.heading,this.player.group.updateMatrixWorld(!0);const l=this.player.handWorldPos(new w),h=o.clone().sub(l),d=Math.max(.1,h.length());if(this.hackTether.position.copy(l),this.hackTether.quaternion.setFromUnitVectors(this.upAxis,h.normalize()),this.hackTether.scale.set(1+Math.sin(this.runTime*30)*.25,d,1+Math.sin(this.runTime*30)*.25),this.hackTether.visible=!0,this.hackTetherMat.opacity=.65+Math.sin(this.runTime*22)*.25,Math.random()<t*7&&this.fx.burst(o,2,6094815,1.4),this.hackFocus={consolePos:o,towerPos:i.pos.clone()},i.hackProgress>=1){this.sound.hackLoop(!1,0),this.player.hacking=!1,this.hackTether.visible=!1,this.hackFocus=null,this.towers.disable(e),this.onTowerDown(),this.hud.setHackPrompt(null);return}}else this.sound.hackLoop(!1,0),i.hackProgress=Math.max(0,i.hackProgress-t*.4),this.hackTether.visible=!1,this.hackFocus=null;this.hud.setHackPrompt(i.hackProgress)}constrainToLand(t){const e=this.player.pos,i=Math.abs(e.x-this.port.dockGateX)<5.2&&e.z<Ee.dockZ+4;e.z<Ee.dockZ+6&&!i&&(e.z=Ee.dockZ+6);const r=i?.72:0;e.y=qt.damp(e.y,r,8,t)}updateHUD(t){this.hud.update(t);const e=3-this.towers.remaining;this.extraction?this.hud.setObjective("前往码头，登船撤离！","跟随绿色信标 → 东北方向码头"):this.hud.setObjective("关闭信号中继塔",`${e} / 3 · 跟随红色光柱`),this.hud.setDetection(this.detection.meter,this.detection.level),this.hud.setEMP(this.empCharges,on.maxCharges,this.empCooldown/on.cooldown),this.hud.setStance(this.player.stance==="crouch"?"蹲伏":this.player.sprinting?"冲刺":"站立"),this.hud.drawRadar(this.port.containerRects,this.towers.towers,this.fleet.active,this.searchlights.filter(n=>n.enabled),this.player.pos,this.player.heading,this.port.boatPos,this.extraction)}render(){this.frameCount++,(!this.softwareGL||this.frameCount%4===1)&&(this.renderer.shadowMap.needsUpdate=!0),this.renderer.render(this.scene,this.rig.camera)}onResize(){this.renderer.setSize(window.innerWidth,window.innerHeight),this.rig.resize(window.innerWidth/window.innerHeight)}debugSnapshot(){return{state:this.state,phase:this.phase,playerPos:{x:this.player.pos.x,y:this.player.pos.y,z:this.player.pos.z},towersRemaining:this.towers.remaining,detection:this.detection.meter,alertLevel:this.detection.level,empCharges:this.empCharges,cameraPos:{x:this.rig.camera.position.x,y:this.rig.camera.position.y,z:this.rig.camera.position.z},camToPlayerDist:this.rig.camera.position.distanceTo(this.player.group.position),hackProgress:this.hackTarget>=0?this.towers.towers[this.hackTarget].hackProgress:0,hacking:this.player.hacking}}debugTeleport(t,e){this.player.pos.set(t,0,e),this.player.vel.set(0,0,0),this.rig.snapNext()}debugTeleportToHack(t){const e=this.towers.towers[t];this.player.pos.set(e.pos.x+3.55,0,e.pos.z),this.player.vel.set(0,0,0),this.player.heading=-Math.PI/2,this.player.group.position.copy(this.player.pos),this.player.group.rotation.y=this.player.heading,this.rig.yaw=1.15,this.rig.snapNext()}}const ng=document.getElementById("app"),ig=document.getElementById("ui"),wr=new eg(ng,ig);let Dc=performance.now();function bl(s){const t=(s-Dc)/1e3;Dc=s,wr.update(t),requestAnimationFrame(bl)}requestAnimationFrame(bl);window.__game=wr;window.__debug=()=>wr.debugSnapshot();window.__teleport=(s,t)=>wr.debugTeleport(s,t);
