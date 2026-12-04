import{U as Zn,c as md,N as Jn,S as tn,C as Ke,R as gd,e as Dt,w as Tt,V as wn,l as Pr,M as Mn,F as fl,W as Ir,a as Qn,b as Ft,L as hi,H as bi,D as Rn,B as bn,d as $i,f as ce,p as vd,g as Ca,h as qi,i as pt,j as ta,O as Mr,P as Xi,k as Cn,m as cn,n as La,o as Dr,q as xd,r as It,E as _d,A as bd,s as xs,t as Kt,u as ci,v as Wi,x as Yi,y as Pa,z as Ii,G as Md,I as Sd,J as Zi,K as pn,Q as as,T as ei,X as di,Y as us,Z as en,_ as Hn,$ as Ed,a0 as zi,a1 as Ur,a2 as Td,a3 as wd,a4 as fa,a5 as yd,a6 as Ad,a7 as Rd,a8 as Cd,a9 as Ld,aa as Pd,ab as Id,ac as Dd,ad as Ud,ae as Nd,af as kd,ag as Od,ah as Fd,ai as Bd,aj as Gd,ak as hl,al as Di,am as Za,an as Ma,ao as pl,ap as li,aq as Hd,ar as zd,as as Sr,at as Vd,au as Er,av as Wd,aw as Xd,ax as Kd,ay as xt,az as jd,aA as $d,aB as qd,aC as wa,aD as Yd,aE as Sa,aF as pi,aG as Zd,aH as ml,aI as gl,aJ as vl,aK as ss,aL as xl,aM as _l,aN as bl,aO as xi,aP as Jd,aQ as Qd,aR as eu,aS as tu,aT as Ml,aU as nu,aV as iu,aW as au,aX as _s,aY as bs,aZ as Ms,a_ as Ss,a$ as Nr,b0 as kr,b1 as Or,b2 as Fr,b3 as Br,b4 as Gr,b5 as Hr,b6 as zr,b7 as Vr,b8 as er,b9 as Wr,ba as Xr,bb as Kr,bc as jr,bd as $r,be as qr,bf as Yr,bg as Zr,bh as Jr,bi as Qr,bj as eo,bk as to,bl as no,bm as io,bn as ao,bo as so,bp as ro,bq as oo,br as co,bs as lo,bt as tr,bu as uo,bv as su,bw as ru,bx as ou,by as cu,bz as lu,bA as du,bB as uu,bC as fu,bD as fo,bE as hu,bF as ya,bG as pu,bH as ho,bI as po,bJ as nr,bK as Sl,bL as mu,bM as mo,bN as gu,bO as El,bP as ir,bQ as Tl,bR as vu,bS as wl,bT as Tr,bU as yl,bV as Al,bW as Rl,bX as Cl,bY as Ll,bZ as go,b_ as Pl,b$ as Es,c0 as Ts,c1 as xu,c2 as _u,c3 as vo,c4 as Tn,c5 as bu,c6 as Mu,c7 as Su,c8 as Eu,c9 as Tu,ca as wu,cb as rs,cc as yu,cd as Au,ce as Ru,cf as kn,cg as ln,ch as Ai,ci as Il,cj as Dl,ck as Ul,cl as yn,cm as Da,cn as wr,co as Cu,cp as ar,cq as Nl,cr as Lu,cs as qn,ct as Pu,cu as Iu,cv as kl,cw as Ki,cx as Ua,cy as fi,cz as Du,cA as sr,cB as rr,cC as Uu,cD as zn,cE as Nn,cF as Nu,cG as hn,cH as mi,cI as ku,cJ as Ou,cK as Pt,cL as Fu,cM as Aa,cN as Ol,cO as ti,cP as Bu,cQ as Fl,cR as Gu,cS as Hu,cT as zu,cU as Vu,cV as ws,cW as Wu,cX as Xu,cY as Ku,cZ as ju,c_ as $u,c$ as qu,d0 as Yu,d1 as Zu,d2 as Bl,d3 as Ju,d4 as xo,d5 as _o,d6 as bo,d7 as Qu,d8 as ef,d9 as tf,da as nf,db as af,dc as sf,dd as rf,de as Mo,df as of,dg as it,dh as cf}from"./index-DWwwMQDi.js";import{progress as Je}from"./progress-Cm9tSuzz.js";let Ei=null;function So(){try{(!Ei||!Ei.isConnected)&&(Ei=document.createElement("div"),Ei.setAttribute("aria-hidden","true"),Ei.style.cssText="position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-right:env(safe-area-inset-right,0px);padding-bottom:env(safe-area-inset-bottom,0px);padding-left:env(safe-area-inset-left,0px);",document.body.appendChild(Ei));const n=getComputedStyle(Ei);return{top:parseFloat(n.paddingTop)||0,right:parseFloat(n.paddingRight)||0,bottom:parseFloat(n.paddingBottom)||0,left:parseFloat(n.paddingLeft)||0}}catch{return{top:0,right:0,bottom:0,left:0}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gl(){let n=null,e=!1,t=null,i=null;function s(a,r){t(a,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function lf(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,d),o.onUploadCallback();let g;if(l instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=n.SHORT;else if(l instanceof Uint32Array)g=n.UNSIGNED_INT;else if(l instanceof Int32Array)g=n.INT;else if(l instanceof Int8Array)g=n.BYTE;else if(l instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const d=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,d);else{u.sort((g,x)=>g.start-x.start);let f=0;for(let g=1;g<u.length;g++){const x=u[f],E=u[g];E.start<=x.start+x.count+1?x.count=Math.max(x.count,E.start+E.count-x.start):(++f,u[f]=E)}u.length=f+1;for(let g=0,x=u.length;g<x;g++){const E=u[g];n.bufferSubData(l,E.start*d.BYTES_PER_ELEMENT,d,E.start,E.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uf=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gf=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xf=`#ifdef USE_BATCHING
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
#endif`,_f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Df=`#define PI 3.141592653589793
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
} // validated`,Uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nf=`vec3 transformedNormal = objectNormal;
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
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zf=`#ifdef USE_GRADIENTMAP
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
}`,Jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,th=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,nh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,ih=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ah=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,ch=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lh=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,uh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fh=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,hh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ph=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_h=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bh=`#if defined( USE_POINTS_UV )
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
#endif`,Mh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Th=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yh=`#ifdef USE_MORPHTARGETS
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
#endif`,Ah=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ch=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ph=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ih=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dh=`#ifdef USE_NORMALMAP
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
#endif`,Uh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Oh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$h=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,qh=`float getShadowMask() {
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
}`,Yh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zh=`#ifdef USE_SKINNING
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
#endif`,Jh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qh=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,xp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,yp=`#define LAMBERT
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
}`,Ap=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Ip=`#define PHONG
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
}`,Dp=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Up=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,Op=`#define TOON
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
}`,Fp=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,zp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:df,alphahash_pars_fragment:uf,alphamap_fragment:ff,alphamap_pars_fragment:hf,alphatest_fragment:pf,alphatest_pars_fragment:mf,aomap_fragment:gf,aomap_pars_fragment:vf,batching_pars_vertex:xf,batching_vertex:_f,begin_vertex:bf,beginnormal_vertex:Mf,bsdfs:Sf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:yf,clipping_planes_pars_vertex:Af,clipping_planes_vertex:Rf,color_fragment:Cf,color_pars_fragment:Lf,color_pars_vertex:Pf,color_vertex:If,common:Df,cube_uv_reflection_fragment:Uf,defaultnormal_vertex:Nf,displacementmap_pars_vertex:kf,displacementmap_vertex:Of,emissivemap_fragment:Ff,emissivemap_pars_fragment:Bf,colorspace_fragment:Gf,colorspace_pars_fragment:Hf,envmap_fragment:zf,envmap_common_pars_fragment:Vf,envmap_pars_fragment:Wf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:nh,envmap_vertex:Kf,fog_vertex:jf,fog_pars_vertex:$f,fog_fragment:qf,fog_pars_fragment:Yf,gradientmap_pars_fragment:Zf,lightmap_pars_fragment:Jf,lights_lambert_fragment:Qf,lights_lambert_pars_fragment:eh,lights_pars_begin:th,lights_toon_fragment:ih,lights_toon_pars_fragment:ah,lights_phong_fragment:sh,lights_phong_pars_fragment:rh,lights_physical_fragment:oh,lights_physical_pars_fragment:ch,lights_fragment_begin:lh,lights_fragment_maps:dh,lights_fragment_end:uh,lightprobes_pars_fragment:fh,logdepthbuf_fragment:hh,logdepthbuf_pars_fragment:ph,logdepthbuf_pars_vertex:mh,logdepthbuf_vertex:gh,map_fragment:vh,map_pars_fragment:xh,map_particle_fragment:_h,map_particle_pars_fragment:bh,metalnessmap_fragment:Mh,metalnessmap_pars_fragment:Sh,morphinstance_vertex:Eh,morphcolor_vertex:Th,morphnormal_vertex:wh,morphtarget_pars_vertex:yh,morphtarget_vertex:Ah,normal_fragment_begin:Rh,normal_fragment_maps:Ch,normal_pars_fragment:Lh,normal_pars_vertex:Ph,normal_vertex:Ih,normalmap_pars_fragment:Dh,clearcoat_normal_fragment_begin:Uh,clearcoat_normal_fragment_maps:Nh,clearcoat_pars_fragment:kh,iridescence_pars_fragment:Oh,opaque_fragment:Fh,packing:Bh,premultiplied_alpha_fragment:Gh,project_vertex:Hh,dithering_fragment:zh,dithering_pars_fragment:Vh,roughnessmap_fragment:Wh,roughnessmap_pars_fragment:Xh,shadowmap_pars_fragment:Kh,shadowmap_pars_vertex:jh,shadowmap_vertex:$h,shadowmask_pars_fragment:qh,skinbase_vertex:Yh,skinning_pars_vertex:Zh,skinning_vertex:Jh,skinnormal_vertex:Qh,specularmap_fragment:ep,specularmap_pars_fragment:tp,tonemapping_fragment:np,tonemapping_pars_fragment:ip,transmission_fragment:ap,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:op,uv_vertex:cp,worldpos_vertex:lp,background_vert:dp,background_frag:up,backgroundCube_vert:fp,backgroundCube_frag:hp,cube_vert:pp,cube_frag:mp,depth_vert:gp,depth_frag:vp,distance_vert:xp,distance_frag:_p,equirect_vert:bp,equirect_frag:Mp,linedashed_vert:Sp,linedashed_frag:Ep,meshbasic_vert:Tp,meshbasic_frag:wp,meshlambert_vert:yp,meshlambert_frag:Ap,meshmatcap_vert:Rp,meshmatcap_frag:Cp,meshnormal_vert:Lp,meshnormal_frag:Pp,meshphong_vert:Ip,meshphong_frag:Dp,meshphysical_vert:Up,meshphysical_frag:Np,meshtoon_vert:kp,meshtoon_frag:Op,points_vert:Fp,points_frag:Bp,shadow_vert:Gp,shadow_frag:Hp,sprite_vert:zp,sprite_frag:Vp},we={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ce},probesMax:{value:new ce},probesResolution:{value:new ce}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Yn={basic:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Tn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Tn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ke(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Tn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Tn([we.points,we.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Tn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Tn([we.common,we.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Tn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Tn([we.sprite,we.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Tn([we.common,we.displacementmap,{referencePosition:{value:new ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Tn([we.lights,we.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Yn.physical={uniforms:Tn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Fa={r:0,b:0,g:0},Wp=new Mn,Hl=new xt;Hl.set(-1,0,0,0,1,0,0,0,1);function Xp(n,e,t,i,s,a){const r=new Ke(0);let o=s===!0?0:1,c,l,d=null,u=0,f=null;function g(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){const M=w.backgroundBlurriness>0;A=e.get(A,M)}return A}function x(w){let A=!1;const M=g(w);M===null?m(r,o):M&&M.isColor&&(m(M,1),A=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(w,A){const M=g(A);M&&(M.isCubeTexture||M.mapping===us)?(l===void 0&&(l=new pt(new Cn(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:ir(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,b,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hl),l.material.toneMapped=Ft.getTransfer(M.colorSpace)!==It,(d!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new pt(new xi(2,2),new ei({name:"BackgroundMaterial",uniforms:ir(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(M.colorSpace)!==It,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,A){w.getRGB(Fa,El(n)),t.buffers.color.setClear(Fa.r,Fa.g,Fa.b,A,a)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,A=1){r.set(w),o=A,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,m(r,o)},render:x,addToRenderList:E,dispose:h}}function Kp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let a=s,r=!1;function o(k,G,ne,te,j){let ee=!1;const W=u(k,te,ne,G);a!==W&&(a=W,l(a.object)),ee=g(k,te,ne,j),ee&&x(k,te,ne,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(ee||r)&&(r=!1,M(k,G,ne,te),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function d(k){return n.deleteVertexArray(k)}function u(k,G,ne,te){const j=te.wireframe===!0;let ee=i[G.id];ee===void 0&&(ee={},i[G.id]=ee);const W=k.isInstancedMesh===!0?k.id:0;let re=ee[W];re===void 0&&(re={},ee[W]=re);let pe=re[ne.id];pe===void 0&&(pe={},re[ne.id]=pe);let oe=pe[j];return oe===void 0&&(oe=f(c()),pe[j]=oe),oe}function f(k){const G=[],ne=[],te=[];for(let j=0;j<t;j++)G[j]=0,ne[j]=0,te[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:ne,attributeDivisors:te,object:k,attributes:{},index:null}}function g(k,G,ne,te){const j=a.attributes,ee=G.attributes;let W=0;const re=ne.getAttributes();for(const pe in re)if(re[pe].location>=0){const ke=j[pe];let Fe=ee[pe];if(Fe===void 0&&(pe==="instanceMatrix"&&k.instanceMatrix&&(Fe=k.instanceMatrix),pe==="instanceColor"&&k.instanceColor&&(Fe=k.instanceColor)),ke===void 0||ke.attribute!==Fe||Fe&&ke.data!==Fe.data)return!0;W++}return a.attributesNum!==W||a.index!==te}function x(k,G,ne,te){const j={},ee=G.attributes;let W=0;const re=ne.getAttributes();for(const pe in re)if(re[pe].location>=0){let ke=ee[pe];ke===void 0&&(pe==="instanceMatrix"&&k.instanceMatrix&&(ke=k.instanceMatrix),pe==="instanceColor"&&k.instanceColor&&(ke=k.instanceColor));const Fe={};Fe.attribute=ke,ke&&ke.data&&(Fe.data=ke.data),j[pe]=Fe,W++}a.attributes=j,a.attributesNum=W,a.index=te}function E(){const k=a.newAttributes;for(let G=0,ne=k.length;G<ne;G++)k[G]=0}function m(k){h(k,0)}function h(k,G){const ne=a.newAttributes,te=a.enabledAttributes,j=a.attributeDivisors;ne[k]=1,te[k]===0&&(n.enableVertexAttribArray(k),te[k]=1),j[k]!==G&&(n.vertexAttribDivisor(k,G),j[k]=G)}function w(){const k=a.newAttributes,G=a.enabledAttributes;for(let ne=0,te=G.length;ne<te;ne++)G[ne]!==k[ne]&&(n.disableVertexAttribArray(ne),G[ne]=0)}function A(k,G,ne,te,j,ee,W){W===!0?n.vertexAttribIPointer(k,G,ne,j,ee):n.vertexAttribPointer(k,G,ne,te,j,ee)}function M(k,G,ne,te){E();const j=te.attributes,ee=ne.getAttributes(),W=G.defaultAttributeValues;for(const re in ee){const pe=ee[re];if(pe.location>=0){let oe=j[re];if(oe===void 0&&(re==="instanceMatrix"&&k.instanceMatrix&&(oe=k.instanceMatrix),re==="instanceColor"&&k.instanceColor&&(oe=k.instanceColor)),oe!==void 0){const ke=oe.normalized,Fe=oe.itemSize,ut=e.get(oe);if(ut===void 0)continue;const gt=ut.buffer,Oe=ut.type,Z=ut.bytesPerElement,ge=Oe===n.INT||Oe===n.UNSIGNED_INT||oe.gpuType===Ml;if(oe.isInterleavedBufferAttribute){const ie=oe.data,je=ie.stride,qe=oe.offset;if(ie.isInstancedInterleavedBuffer){for(let Be=0;Be<pe.locationSize;Be++)h(pe.location+Be,ie.meshPerAttribute);k.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Be=0;Be<pe.locationSize;Be++)m(pe.location+Be);n.bindBuffer(n.ARRAY_BUFFER,gt);for(let Be=0;Be<pe.locationSize;Be++)A(pe.location+Be,Fe/pe.locationSize,Oe,ke,je*Z,(qe+Fe/pe.locationSize*Be)*Z,ge)}else{if(oe.isInstancedBufferAttribute){for(let ie=0;ie<pe.locationSize;ie++)h(pe.location+ie,oe.meshPerAttribute);k.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ie=0;ie<pe.locationSize;ie++)m(pe.location+ie);n.bindBuffer(n.ARRAY_BUFFER,gt);for(let ie=0;ie<pe.locationSize;ie++)A(pe.location+ie,Fe/pe.locationSize,Oe,ke,Fe*Z,Fe/pe.locationSize*ie*Z,ge)}}else if(W!==void 0){const ke=W[re];if(ke!==void 0)switch(ke.length){case 2:n.vertexAttrib2fv(pe.location,ke);break;case 3:n.vertexAttrib3fv(pe.location,ke);break;case 4:n.vertexAttrib4fv(pe.location,ke);break;default:n.vertexAttrib1fv(pe.location,ke)}}}}w()}function R(){y();for(const k in i){const G=i[k];for(const ne in G){const te=G[ne];for(const j in te){const ee=te[j];for(const W in ee)d(ee[W].object),delete ee[W];delete te[j]}}delete i[k]}}function b(k){if(i[k.id]===void 0)return;const G=i[k.id];for(const ne in G){const te=G[ne];for(const j in te){const ee=te[j];for(const W in ee)d(ee[W].object),delete ee[W];delete te[j]}}delete i[k.id]}function P(k){for(const G in i){const ne=i[G];for(const te in ne){const j=ne[te];if(j[k.id]===void 0)continue;const ee=j[k.id];for(const W in ee)d(ee[W].object),delete ee[W];delete j[k.id]}}}function _(k){for(const G in i){const ne=i[G],te=k.isInstancedMesh===!0?k.id:0,j=ne[te];if(j!==void 0){for(const ee in j){const W=j[ee];for(const re in W)d(W[re].object),delete W[re];delete j[ee]}delete ne[te],Object.keys(ne).length===0&&delete i[G]}}}function y(){D(),r=!0,a!==s&&(a=s,l(a.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:P,initAttributes:E,enableAttribute:m,disableUnusedAttributes:w}}function jp(n,e,t){let i;function s(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let f=0;for(let g=0;g<d;g++)f+=l[g];t.update(f,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function $p(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==ci&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const _=P===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Zn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==pi&&!_)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Tt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:M,maxSamples:R,samples:b}}function qp(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new jd,o=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const g=u.length!==0||f||i!==0||s;return s=f,i=u.length,g},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,g){const x=u.clippingPlanes,E=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!s||x===null||x.length===0||a&&!m)a?d(null):l();else{const w=a?0:i,A=w*4;let M=h.clippingState||null;c.value=M,M=d(x,f,A,g);for(let R=0;R!==A;++R)M[R]=t[R];h.clippingState=M,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,f,g,x){const E=u!==null?u.length:0;let m=null;if(E!==0){if(m=c.value,x!==!0||m===null){const h=g+E*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let A=0,M=g;A!==E;++A,M+=4)r.copy(u[A]).applyMatrix4(w,o),r.normal.toArray(m,M),m[M+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,m}}const gi=4,Eo=[.125,.215,.35,.446,.526,.582],Ri=20,Yp=256,ha=new Mr,To=new Ke;let ys=null,As=0,Rs=0,Cs=!1;const Zp=new ce;class or{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=Zp}=a;ys=this._renderer.getRenderTarget(),As=this._renderer.getActiveCubeFace(),Rs=this._renderer.getActiveMipmapLevel(),Cs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ao(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ys,As,Rs),this._renderer.xr.enabled=Cs,e.scissorTest=!1,ki(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ca||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ys=this._renderer.getRenderTarget(),As=this._renderer.getActiveCubeFace(),Rs=this._renderer.getActiveMipmapLevel(),Cs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:bi,format:ci,colorSpace:Hn,depthBuffer:!1},s=wo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wo(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jp(a)),this._blurMaterial=em(a,e,t),this._ggxMaterial=Qp(a,e,t)}return s}_compileMaterial(e){const t=new pt(new ta,e);this._renderer.compile(t,ha)}_sceneToCubeUV(e,t,i,s,a){const c=new Xi(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,g=u.toneMapping;u.getClearColor(To),u.toneMapping=Jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pt(new Cn,new cn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1})));const E=this._backgroundBox,m=E.material;let h=!1;const w=e.background;w?w.isColor&&(m.color.copy(w),e.background=null,h=!0):(m.color.copy(To),h=!0);for(let A=0;A<6;A++){const M=A%3;M===0?(c.up.set(0,l[A],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+d[A],a.y,a.z)):M===1?(c.up.set(0,0,l[A]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+d[A],a.z)):(c.up.set(0,l[A],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+d[A]));const R=this._cubeSize;ki(s,M*R,A>2?R:0,R,R),u.setRenderTarget(s),h&&u.render(E,c),u.render(e,c)}u.toneMapping=g,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ca||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ao()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yo());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;ki(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(r,ha)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;const c=r.uniforms,l=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-d*d),f=0+l*1.25,g=u*f,{_lodMax:x}=this,E=this._sizeLods[i],m=3*E*(i>x-gi?i-x+gi:0),h=4*(this._cubeSize-E);c.envMap.value=e.texture,c.roughness.value=g,c.mipInt.value=x-t,ki(a,m,h,3*E,2*E),s.setRenderTarget(a),s.render(o,ha),c.envMap.value=a.texture,c.roughness.value=0,c.mipInt.value=x-i,ki(e,m,h,3*E,2*E),s.setRenderTarget(e),s.render(o,ha)}_blur(e,t,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",a),this._halfBlur(r,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Dt("blur direction must be either latitudinal or longitudinal!");const d=3,u=this._lodMeshes[s];u.material=l;const f=l.uniforms,g=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*Ri-1),E=a/x,m=isFinite(a)?1+Math.floor(d*E):Ri;m>Ri&&Tt(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const h=[];let w=0;for(let P=0;P<Ri;++P){const _=P/E,y=Math.exp(-_*_/2);h.push(y),P===0?w+=y:P<m&&(w+=2*y)}for(let P=0;P<h.length;P++)h[P]=h[P]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:A}=this;f.dTheta.value=x,f.mipInt.value=A-i;const M=this._sizeLods[s],R=3*M*(s>A-gi?s-A+gi:0),b=4*(this._cubeSize-M);ki(t,R,b,3*M,2*M),c.setRenderTarget(t),c.render(u,ha)}}function Jp(n){const e=[],t=[],i=[];let s=n;const a=n-gi+1+Eo.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let c=1/o;r>n-gi?c=Eo[r-n+gi-1]:r===0&&(c=0),t.push(c);const l=1/(o-2),d=-l,u=1+l,f=[d,d,u,d,u,u,d,d,u,u,d,u],g=6,x=6,E=3,m=2,h=1,w=new Float32Array(E*x*g),A=new Float32Array(m*x*g),M=new Float32Array(h*x*g);for(let b=0;b<g;b++){const P=b%3*2/3-1,_=b>2?0:-1,y=[P,_,0,P+2/3,_,0,P+2/3,_+1,0,P,_,0,P+2/3,_+1,0,P,_+1,0];w.set(y,E*x*b),A.set(f,m*x*b);const D=[b,b,b,b,b,b];M.set(D,h*x*b)}const R=new ta;R.setAttribute("position",new en(w,E)),R.setAttribute("uv",new en(A,m)),R.setAttribute("faceIndex",new en(M,h)),i.push(new pt(R,null)),s>gi&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function wo(n,e,t){const i=new Qn(n,e,t);return i.texture.mapping=us,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ki(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Qp(n,e,t){return new ei({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Yp,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fs(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function em(n,e,t){const i=new Float32Array(Ri),s=new ce(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fs(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function yo(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fs(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ao(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function fs(){return`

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
	`}class zl extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Tl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),a=new ei({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:di});a.uniforms.tEquirect.value=t;const r=new pt(s,a),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=pn),new vu(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}function tm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,g=!1){return f==null?null:g?r(f):a(f)}function a(f){if(f&&f.isTexture){const g=f.mapping;if(g===Es||g===Ts)if(e.has(f)){const x=e.get(f).texture;return o(x,f.mapping)}else{const x=f.image;if(x&&x.height>0){const E=new zl(x.height);return E.fromEquirectangularTexture(n,f),e.set(f,E),f.addEventListener("dispose",l),o(E.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture){const g=f.mapping,x=g===Es||g===Ts,E=g===Ca||g===qi;if(x||E){let m=t.get(f);const h=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new or(n)),m=x?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const w=f.image;return x&&w&&w.height>0||E&&w&&c(w)?(i===null&&(i=new or(n)),m=x?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",d),m.texture):null}}}return f}function o(f,g){return g===Es?f.mapping=Ca:g===Ts&&(f.mapping=qi),f}function c(f){let g=0;const x=6;for(let E=0;E<x;E++)f[E]!==void 0&&g++;return g===x}function l(f){const g=f.target;g.removeEventListener("dispose",l);const x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(f){const g=f.target;g.removeEventListener("dispose",d);const x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function nm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ed("WebGLRenderer: "+i+" extension not supported."),s}}}function im(n,e,t,i){const s={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",r),delete s[f.id];const g=a.get(f);g&&(e.remove(g),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER)}function l(u){const f=[],g=u.index,x=u.attributes.position;let E=0;if(x===void 0)return;if(g!==null){const w=g.array;E=g.version;for(let A=0,M=w.length;A<M;A+=3){const R=w[A+0],b=w[A+1],P=w[A+2];f.push(R,b,b,P,P,R)}}else{const w=x.array;E=x.version;for(let A=0,M=w.length/3-1;A<M;A+=3){const R=A+0,b=A+1,P=A+2;f.push(R,b,b,P,P,R)}}const m=new(x.count>=65535?xu:_u)(f,1);m.version=E;const h=a.get(u);h&&e.remove(h),a.set(u,m)}function d(u){const f=a.get(u);if(f){const g=u.index;g!==null&&f.version<g.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function am(n,e,t){let i;function s(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,f){n.drawElements(i,f,a,u*r),t.update(f,i,1)}function l(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,a,u*r,g),t.update(f,i,g))}function d(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,u,0,g);let E=0;for(let m=0;m<g;m++)E+=f[m];t.update(E,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function sm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Dt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function rm(n,e,t){const i=new WeakMap,s=new wn;function a(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let y=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let A=0;g===!0&&(A=1),x===!0&&(A=2),E===!0&&(A=3);let M=o.attributes.position.count*A,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const b=new Float32Array(M*R*4*u),P=new Sl(b,M,R,u);P.type=pi,P.needsUpdate=!0;const _=A*4;for(let D=0;D<u;D++){const k=m[D],G=h[D],ne=w[D],te=M*R*4*D;for(let j=0;j<k.count;j++){const ee=j*_;g===!0&&(s.fromBufferAttribute(k,j),b[te+ee+0]=s.x,b[te+ee+1]=s.y,b[te+ee+2]=s.z,b[te+ee+3]=0),x===!0&&(s.fromBufferAttribute(G,j),b[te+ee+4]=s.x,b[te+ee+5]=s.y,b[te+ee+6]=s.z,b[te+ee+7]=0),E===!0&&(s.fromBufferAttribute(ne,j),b[te+ee+8]=s.x,b[te+ee+9]=s.y,b[te+ee+10]=s.z,b[te+ee+11]=ne.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new Kt(M,R)},i.set(o,f),o.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let E=0;E<l.length;E++)g+=l[E];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function om(n,e,t,i,s){let a=new WeakMap;function r(l){const d=s.render.frame,u=l.geometry,f=e.get(l,u);if(a.get(f)!==d&&(e.update(f),a.set(f,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const g=l.skeleton;a.get(g)!==d&&(g.update(),a.set(g,d))}return f}function o(){a=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const cm={[Ll]:"LINEAR_TONE_MAPPING",[Cl]:"REINHARD_TONE_MAPPING",[Rl]:"CINEON_TONE_MAPPING",[Al]:"ACES_FILMIC_TONE_MAPPING",[yl]:"AGX_TONE_MAPPING",[Tr]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function lm(n,e,t,i,s,a){const r=new Qn(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,depthTexture:s?new La(e,t):void 0}),o=new Qn(e,t,{type:bi,depthBuffer:!1,stencilBuffer:!1}),c=new ta;c.setAttribute("position",new Dr([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Dr([0,2,0,0,2,0],2));const l=new xd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pt(c,l),u=new Mr(-1,1,1,-1,0,1);let f=null,g=null,x=!1,E,m=null,h=[],w=!1;this.setSize=function(A,M){r.setSize(A,M),o.setSize(A,M);for(let R=0;R<h.length;R++){const b=h[R];b.setSize&&b.setSize(A,M)}},this.setEffects=function(A){h=A,w=h.length>0&&h[0].isRenderPass===!0;const M=r.width,R=r.height;for(let b=0;b<h.length;b++){const P=h[b];P.setSize&&P.setSize(M,R)}},this.begin=function(A,M){if(x||A.toneMapping===Jn&&h.length===0)return!1;if(m=M,M!==null){const R=M.width,b=M.height;(r.width!==R||r.height!==b)&&this.setSize(R,b)}return w===!1&&A.setRenderTarget(r),E=A.toneMapping,A.toneMapping=Jn,!0},this.hasRenderPass=function(){return w},this.end=function(A,M){A.toneMapping=E,x=!0;let R=r,b=o;for(let P=0;P<h.length;P++){const _=h[P];if(_.enabled!==!1&&(_.render(A,b,R,M),_.needsSwap!==!1)){const y=R;R=b,b=y}}if(f!==A.outputColorSpace||g!==A.toneMapping){f=A.outputColorSpace,g=A.toneMapping,l.defines={},Ft.getTransfer(f)===It&&(l.defines.SRGB_TRANSFER="");const P=cm[g];P&&(l.defines[P]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(m),A.render(d,u),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),o.dispose(),c.dispose(),l.dispose()}}const Vl=new rs,cr=new La(1,1),Wl=new Sl,Xl=new Mu,Kl=new Tl,Ro=[],Co=[],Lo=new Float32Array(16),Po=new Float32Array(9),Io=new Float32Array(4);function na(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=Ro[s];if(a===void 0&&(a=new Float32Array(s),Ro[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hs(n,e){let t=Co[e];t===void 0&&(t=new Int32Array(e),Co[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function um(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function pm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Io.set(i),n.uniformMatrix2fv(this.addr,!1,Io),Yt(t,i)}}function mm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Po.set(i),n.uniformMatrix3fv(this.addr,!1,Po),Yt(t,i)}}function gm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Lo.set(i),n.uniformMatrix4fv(this.addr,!1,Lo),Yt(t,i)}}function vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function _m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function bm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function Mm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Em(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function Tm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function wm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(cr.compareFunction=t.isReversedDepthBuffer()?Sr:Er,a=cr):a=Vl,t.setTexture2D(e||a,s)}function ym(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xl,s)}function Am(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Kl,s)}function Rm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wl,s)}function Cm(n){switch(n){case 5126:return dm;case 35664:return um;case 35665:return fm;case 35666:return hm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return vm;case 35667:case 35671:return xm;case 35668:case 35672:return _m;case 35669:case 35673:return bm;case 5125:return Mm;case 36294:return Sm;case 36295:return Em;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Rm}}function Lm(n,e){n.uniform1fv(this.addr,e)}function Pm(n,e){const t=na(e,this.size,2);n.uniform2fv(this.addr,t)}function Im(n,e){const t=na(e,this.size,3);n.uniform3fv(this.addr,t)}function Dm(n,e){const t=na(e,this.size,4);n.uniform4fv(this.addr,t)}function Um(n,e){const t=na(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Nm(n,e){const t=na(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function km(n,e){const t=na(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Om(n,e){n.uniform1iv(this.addr,e)}function Fm(n,e){n.uniform2iv(this.addr,e)}function Bm(n,e){n.uniform3iv(this.addr,e)}function Gm(n,e){n.uniform4iv(this.addr,e)}function Hm(n,e){n.uniform1uiv(this.addr,e)}function zm(n,e){n.uniform2uiv(this.addr,e)}function Vm(n,e){n.uniform3uiv(this.addr,e)}function Wm(n,e){n.uniform4uiv(this.addr,e)}function Xm(n,e,t){const i=this.cache,s=e.length,a=hs(t,s);qt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=cr:r=Vl;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function Km(n,e,t){const i=this.cache,s=e.length,a=hs(t,s);qt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Xl,a[r])}function jm(n,e,t){const i=this.cache,s=e.length,a=hs(t,s);qt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Kl,a[r])}function $m(n,e,t){const i=this.cache,s=e.length,a=hs(t,s);qt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Wl,a[r])}function qm(n){switch(n){case 5126:return Lm;case 35664:return Pm;case 35665:return Im;case 35666:return Dm;case 35674:return Um;case 35675:return Nm;case 35676:return km;case 5124:case 35670:return Om;case 35667:case 35671:return Fm;case 35668:case 35672:return Bm;case 35669:case 35673:return Gm;case 5125:return Hm;case 36294:return zm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return $m}}class Ym{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cm(t.type)}}class Zm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qm(t.type)}}class Jm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const Ls=/(\w+)(\])?(\[|\.)?/g;function Do(n,e){n.seq.push(e),n.map[e.id]=e}function Qm(n,e,t){const i=n.name,s=i.length;for(Ls.lastIndex=0;;){const a=Ls.exec(i),r=Ls.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Do(t,l===void 0?new Ym(o,n,e):new Zm(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Jm(o),Do(t,u)),t=u}}}class Ja{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);Qm(o,c,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Uo(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const e0=37297;let t0=0;function n0(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const No=new xt;function i0(n){Ft._getMatrix(No,Ft.workingColorSpace,n);const e=`mat3( ${No.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case Pl:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ko(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+n0(n.getShaderSource(e),o)}else return a}function a0(n,e){const t=i0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const s0={[Ll]:"Linear",[Cl]:"Reinhard",[Rl]:"Cineon",[Al]:"ACESFilmic",[yl]:"AgX",[Tr]:"Neutral",[wl]:"Custom"};function r0(n,e){const t=s0[e];return t===void 0?(Tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ba=new ce;function o0(){Ft.getLuminanceCoefficients(Ba);const n=Ba.x.toFixed(4),e=Ba.y.toFixed(4),t=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function l0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Ea(n){return n!==""}function Oo(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fo(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function lr(n){return n.replace(u0,h0)}const f0=new Map;function h0(n,e){let t=rt[e];if(t===void 0){const i=f0.get(e);if(i!==void 0)t=rt[i],Tt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return lr(t)}const p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bo(n){return n.replace(p0,m0)}function m0(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Go(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const g0={[wa]:"SHADOWMAP_TYPE_PCF",[Sa]:"SHADOWMAP_TYPE_VSM"};function v0(n){return g0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const x0={[Ca]:"ENVMAP_TYPE_CUBE",[qi]:"ENVMAP_TYPE_CUBE",[us]:"ENVMAP_TYPE_CUBE_UV"};function _0(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":x0[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const b0={[qi]:"ENVMAP_MODE_REFRACTION"};function M0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":b0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const S0={[wu]:"ENVMAP_BLENDING_MULTIPLY",[Tu]:"ENVMAP_BLENDING_MIX",[Eu]:"ENVMAP_BLENDING_ADD"};function E0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S0[n.combine]||"ENVMAP_BLENDING_NONE"}function T0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function w0(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=v0(t),l=_0(t),d=M0(t),u=E0(t),f=T0(t),g=c0(t),x=l0(a),E=s.createProgram();let m,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ea).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ea).join(`
`),h.length>0&&(h+=`
`)):(m=[Go(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),h=[Go(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Jn?r0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,a0("linearToOutputTexel",t.outputColorSpace),o0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),r=lr(r),r=Oo(r,t),r=Fo(r,t),o=lr(o),o=Oo(o,t),o=Fo(o,t),r=Bo(r),o=Bo(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const A=w+m+r,M=w+h+o,R=Uo(s,s.VERTEX_SHADER,A),b=Uo(s,s.FRAGMENT_SHADER,M);s.attachShader(E,R),s.attachShader(E,b),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function P(k){if(n.debug.checkShaderErrors){const G=s.getProgramInfoLog(E)||"",ne=s.getShaderInfoLog(R)||"",te=s.getShaderInfoLog(b)||"",j=G.trim(),ee=ne.trim(),W=te.trim();let re=!0,pe=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(re=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,E,R,b);else{const oe=ko(s,R,"vertex"),ke=ko(s,b,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+j+`
`+oe+`
`+ke)}else j!==""?Tt("WebGLProgram: Program Info Log:",j):(ee===""||W==="")&&(pe=!1);pe&&(k.diagnostics={runnable:re,programLog:j,vertexShader:{log:ee,prefix:m},fragmentShader:{log:W,prefix:h}})}s.deleteShader(R),s.deleteShader(b),_=new Ja(s,E),y=d0(s,E)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(E,e0)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t0++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=R,this.fragmentShader=b,this}let y0=0;class A0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new R0(e),t.set(e,i)),i}}class R0{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}}function C0(n){return n===Zi||n===er||n===tr}function L0(n,e,t,i,s,a){const r=new bu,o=new A0,c=new Set,l=[],d=new Map,u=i.logarithmicDepthBuffer;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function E(_,y,D,k,G,ne){const te=k.fog,j=G.geometry,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?k.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,re=e.get(_.envMap||ee,W),pe=re&&re.mapping===us?re.image.height:null,oe=g[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&Tt("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const ke=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Fe=ke!==void 0?ke.length:0;let ut=0;j.morphAttributes.position!==void 0&&(ut=1),j.morphAttributes.normal!==void 0&&(ut=2),j.morphAttributes.color!==void 0&&(ut=3);let gt,Oe,Z,ge;if(oe){const Se=Yn[oe];gt=Se.vertexShader,Oe=Se.fragmentShader}else{gt=_.vertexShader,Oe=_.fragmentShader;const Se=o.getVertexShaderStage(_),Ot=o.getFragmentShaderStage(_);o.update(_,Se,Ot),Z=Se.id,ge=Ot.id}const ie=n.getRenderTarget(),je=n.state.buffers.depth.getReversed(),qe=G.isInstancedMesh===!0,Be=G.isBatchedMesh===!0,Ut=!!_.map,ot=!!_.matcap,Mt=!!re,mt=!!_.aoMap,ft=!!_.lightMap,Ht=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,yt=!!_.displacementMap,At=!!_.emissiveMap,Nt=!!_.metalnessMap,Rt=!!_.roughnessMap,C=_.anisotropy>0,kt=_.clearcoat>0,tt=_.dispersion>0,T=_.iridescence>0,p=_.sheen>0,N=_.transmission>0,H=C&&!!_.anisotropyMap,X=kt&&!!_.clearcoatMap,de=kt&&!!_.clearcoatNormalMap,me=kt&&!!_.clearcoatRoughnessMap,$=T&&!!_.iridescenceMap,Y=T&&!!_.iridescenceThicknessMap,le=p&&!!_.sheenColorMap,Ie=p&&!!_.sheenRoughnessMap,xe=!!_.specularMap,fe=!!_.specularColorMap,He=!!_.specularIntensityMap,Ue=N&&!!_.transmissionMap,Ye=N&&!!_.thicknessMap,L=!!_.gradientMap,ue=!!_.alphaMap,J=_.alphaTest>0,_e=!!_.alphaHash,ye=!!_.extensions;let ae=Jn;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ae=n.toneMapping);const Re={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:gt,fragmentShader:Oe,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Be,batchingColor:Be&&G._colorsTexture!==null,instancing:qe,instancingColor:qe&&G.instanceColor!==null,instancingMorph:qe&&G.morphTexture!==null,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ut,matcap:ot,envMap:Mt,envMapMode:Mt&&re.mapping,envMapCubeUVHeight:pe,aoMap:mt,lightMap:ft,bumpMap:Ht,normalMap:vt,displacementMap:yt,emissiveMap:At,normalMapObjectSpace:vt&&_.normalMapType===gu,normalMapTangentSpace:vt&&_.normalMapType===mo,packedNormalMap:vt&&_.normalMapType===mo&&C0(_.normalMap.format),metalnessMap:Nt,roughnessMap:Rt,anisotropy:C,anisotropyMap:H,clearcoat:kt,clearcoatMap:X,clearcoatNormalMap:de,clearcoatRoughnessMap:me,dispersion:tt,iridescence:T,iridescenceMap:$,iridescenceThicknessMap:Y,sheen:p,sheenColorMap:le,sheenRoughnessMap:Ie,specularMap:xe,specularColorMap:fe,specularIntensityMap:He,transmission:N,transmissionMap:Ue,thicknessMap:Ye,gradientMap:L,opaque:_.transparent===!1&&_.blending===ya&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:J,alphaHash:_e,combine:_.combine,mapUv:Ut&&x(_.map.channel),aoMapUv:mt&&x(_.aoMap.channel),lightMapUv:ft&&x(_.lightMap.channel),bumpMapUv:Ht&&x(_.bumpMap.channel),normalMapUv:vt&&x(_.normalMap.channel),displacementMapUv:yt&&x(_.displacementMap.channel),emissiveMapUv:At&&x(_.emissiveMap.channel),metalnessMapUv:Nt&&x(_.metalnessMap.channel),roughnessMapUv:Rt&&x(_.roughnessMap.channel),anisotropyMapUv:H&&x(_.anisotropyMap.channel),clearcoatMapUv:X&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(_.sheenRoughnessMap.channel),specularMapUv:xe&&x(_.specularMap.channel),specularColorMapUv:fe&&x(_.specularColorMap.channel),specularIntensityMapUv:He&&x(_.specularIntensityMap.channel),transmissionMapUv:Ue&&x(_.transmissionMap.channel),thicknessMapUv:Ye&&x(_.thicknessMap.channel),alphaMapUv:ue&&x(_.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(vt||C),vertexNormals:!!j.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!j.attributes.uv&&(Ut||ue),fog:!!te,useFog:_.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||j.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:je,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:ut,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:ne.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ut&&_.map.isVideoTexture===!0&&Ft.getTransfer(_.map.colorSpace)===It,decodeVideoTextureEmissive:At&&_.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(_.emissiveMap.colorSpace)===It,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Rn,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ye&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&_.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function m(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)y.push(D),y.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(h(y,_),w(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function h(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function w(_,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function A(_){const y=g[_.type];let D;if(y){const k=Yn[y];D=mu.clone(k.uniforms)}else D=_.uniforms;return D}function M(_,y){let D=d.get(y);return D!==void 0?++D.usedTimes:(D=new w0(n,y,_,s),l.push(D),d.set(y,D)),D}function R(_){if(--_.usedTimes===0){const y=l.indexOf(_);l[y]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function P(){o.dispose()}return{getParameters:E,getProgramCacheKey:m,getUniforms:A,acquireProgram:M,releaseProgram:R,releaseShaderCache:b,programs:l,dispose:P}}function P0(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,c){n.get(r)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function I0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ho(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zo(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,x,E,m,h){let w=n[e];return w===void 0?(w={id:f.id,object:f,geometry:g,material:x,materialVariant:r(f),groupOrder:E,renderOrder:f.renderOrder,z:m,group:h},n[e]=w):(w.id=f.id,w.object=f,w.geometry=g,w.material=x,w.materialVariant=r(f),w.groupOrder=E,w.renderOrder=f.renderOrder,w.z=m,w.group=h),e++,w}function c(f,g,x,E,m,h){const w=o(f,g,x,E,m,h);x.transmission>0?i.push(w):x.transparent===!0?s.push(w):t.push(w)}function l(f,g,x,E,m,h){const w=o(f,g,x,E,m,h);x.transmission>0?i.unshift(w):x.transparent===!0?s.unshift(w):t.unshift(w)}function d(f,g,x){t.length>1&&t.sort(f||I0),i.length>1&&i.sort(g||Ho),s.length>1&&s.sort(g||Ho),x&&(t.reverse(),i.reverse(),s.reverse())}function u(){for(let f=e,g=n.length;f<g;f++){const x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:c,unshift:l,finish:u,sort:d}}function D0(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new zo,n.set(i,[r])):s>=a.length?(r=new zo,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function U0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ce,color:new Ke};break;case"SpotLight":t={position:new ce,direction:new ce,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ce,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ce,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new ce,halfWidth:new ce,halfHeight:new ce};break}return n[e.id]=t,t}}}function N0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let k0=0;function O0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function F0(n){const e=new U0,t=N0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ce);const s=new ce,a=new Mn,r=new Mn;function o(l){let d=0,u=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let g=0,x=0,E=0,m=0,h=0,w=0,A=0,M=0,R=0,b=0,P=0;l.sort(O0);for(let y=0,D=l.length;y<D;y++){const k=l[y],G=k.color,ne=k.intensity,te=k.distance;let j=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Zi?j=k.shadow.map.texture:j=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)d+=G.r*ne,u+=G.g*ne,f+=G.b*ne;else if(k.isLightProbe){for(let ee=0;ee<9;ee++)i.probe[ee].addScaledVector(k.sh.coefficients[ee],ne);P++}else if(k.isDirectionalLight){const ee=e.get(k);if(ee.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const W=k.shadow,re=t.get(k);re.shadowIntensity=W.intensity,re.shadowBias=W.bias,re.shadowNormalBias=W.normalBias,re.shadowRadius=W.radius,re.shadowMapSize=W.mapSize,i.directionalShadow[g]=re,i.directionalShadowMap[g]=j,i.directionalShadowMatrix[g]=k.shadow.matrix,w++}i.directional[g]=ee,g++}else if(k.isSpotLight){const ee=e.get(k);ee.position.setFromMatrixPosition(k.matrixWorld),ee.color.copy(G).multiplyScalar(ne),ee.distance=te,ee.coneCos=Math.cos(k.angle),ee.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ee.decay=k.decay,i.spot[E]=ee;const W=k.shadow;if(k.map&&(i.spotLightMap[R]=k.map,R++,W.updateMatrices(k),k.castShadow&&b++),i.spotLightMatrix[E]=W.matrix,k.castShadow){const re=t.get(k);re.shadowIntensity=W.intensity,re.shadowBias=W.bias,re.shadowNormalBias=W.normalBias,re.shadowRadius=W.radius,re.shadowMapSize=W.mapSize,i.spotShadow[E]=re,i.spotShadowMap[E]=j,M++}E++}else if(k.isRectAreaLight){const ee=e.get(k);ee.color.copy(G).multiplyScalar(ne),ee.halfWidth.set(k.width*.5,0,0),ee.halfHeight.set(0,k.height*.5,0),i.rectArea[m]=ee,m++}else if(k.isPointLight){const ee=e.get(k);if(ee.color.copy(k.color).multiplyScalar(k.intensity),ee.distance=k.distance,ee.decay=k.decay,k.castShadow){const W=k.shadow,re=t.get(k);re.shadowIntensity=W.intensity,re.shadowBias=W.bias,re.shadowNormalBias=W.normalBias,re.shadowRadius=W.radius,re.shadowMapSize=W.mapSize,re.shadowCameraNear=W.camera.near,re.shadowCameraFar=W.camera.far,i.pointShadow[x]=re,i.pointShadowMap[x]=j,i.pointShadowMatrix[x]=k.shadow.matrix,A++}i.point[x]=ee,x++}else if(k.isHemisphereLight){const ee=e.get(k);ee.skyColor.copy(k.color).multiplyScalar(ne),ee.groundColor.copy(k.groundColor).multiplyScalar(ne),i.hemi[h]=ee,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;const _=i.hash;(_.directionalLength!==g||_.pointLength!==x||_.spotLength!==E||_.rectAreaLength!==m||_.hemiLength!==h||_.numDirectionalShadows!==w||_.numPointShadows!==A||_.numSpotShadows!==M||_.numSpotMaps!==R||_.numLightProbes!==P)&&(i.directional.length=g,i.spot.length=E,i.rectArea.length=m,i.point.length=x,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=M+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=P,_.directionalLength=g,_.pointLength=x,_.spotLength=E,_.rectAreaLength=m,_.hemiLength=h,_.numDirectionalShadows=w,_.numPointShadows=A,_.numSpotShadows=M,_.numSpotMaps=R,_.numLightProbes=P,i.version=k0++)}function c(l,d){let u=0,f=0,g=0,x=0,E=0;const m=d.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){const A=l[h];if(A.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(A.isSpotLight){const M=i.spot[g];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(A.isRectAreaLight){const M=i.rectArea[x];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),r.identity(),a.copy(A.matrixWorld),a.premultiply(m),r.extractRotation(a),M.halfWidth.set(A.width*.5,0,0),M.halfHeight.set(0,A.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),x++}else if(A.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),f++}else if(A.isHemisphereLight){const M=i.hemi[E];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(m),E++}}}return{setup:o,setupView:c,state:i}}function Vo(n){const e=new F0(n),t=[],i=[],s=[];function a(f){u.camera=f,t.length=0,i.length=0,s.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function c(f){s.push(f)}function l(){e.setup(t)}function d(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:d,pushLight:r,pushShadow:o,pushLightProbeGrid:c}}function B0(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Vo(n),e.set(s,[o])):a>=r.length?(o=new Vo(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const G0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,z0=[new ce(1,0,0),new ce(-1,0,0),new ce(0,1,0),new ce(0,-1,0),new ce(0,0,1),new ce(0,0,-1)],V0=[new ce(0,-1,0),new ce(0,-1,0),new ce(0,0,1),new ce(0,0,-1),new ce(0,-1,0),new ce(0,-1,0)],Wo=new Mn,pa=new ce,Ps=new ce;function W0(n,e,t){let i=new fl;const s=new Kt,a=new Kt,r=new wn,o=new $d,c=new qd,l={},d=t.maxTextureSize,u={[$i]:bn,[bn]:$i,[Rn]:Rn},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:G0,fragmentShader:H0}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const x=new ta;x.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new pt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let h=this.type;this.render=function(b,P,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Yd&&(Tt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=wa);const y=n.getRenderTarget(),D=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),G=n.state;G.setBlending(di),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const ne=h!==this.type;ne&&P.traverse(function(te){te.material&&(Array.isArray(te.material)?te.material.forEach(j=>j.needsUpdate=!0):te.material.needsUpdate=!0)});for(let te=0,j=b.length;te<j;te++){const ee=b[te],W=ee.shadow;if(W===void 0){Tt("WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const re=W.getFrameExtents();s.multiply(re),a.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/re.x),s.x=a.x*re.x,W.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/re.y),s.y=a.y*re.y,W.mapSize.y=a.y));const pe=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=pe,W.map===null||ne===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Sa){if(ee.isPointLight){Tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Qn(s.x,s.y,{format:Zi,type:bi,minFilter:pn,magFilter:pn,generateMipmaps:!1}),W.map.texture.name=ee.name+".shadowMap",W.map.depthTexture=new La(s.x,s.y,pi),W.map.depthTexture.name=ee.name+".shadowMapDepth",W.map.depthTexture.format=Yi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=li,W.map.depthTexture.magFilter=li}else ee.isPointLight?(W.map=new zl(s.x),W.map.depthTexture=new Zd(s.x,Ii)):(W.map=new Qn(s.x,s.y),W.map.depthTexture=new La(s.x,s.y,Ii)),W.map.depthTexture.name=ee.name+".shadowMap",W.map.depthTexture.format=Yi,this.type===wa?(W.map.depthTexture.compareFunction=pe?Sr:Er,W.map.depthTexture.minFilter=pn,W.map.depthTexture.magFilter=pn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=li,W.map.depthTexture.magFilter=li);W.camera.updateProjectionMatrix()}const oe=W.map.isWebGLCubeRenderTarget?6:1;for(let ke=0;ke<oe;ke++){if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,ke),n.clear();else{ke===0&&(n.setRenderTarget(W.map),n.clear());const Fe=W.getViewport(ke);r.set(a.x*Fe.x,a.y*Fe.y,a.x*Fe.z,a.y*Fe.w),G.viewport(r)}if(ee.isPointLight){const Fe=W.camera,ut=W.matrix,gt=ee.distance||Fe.far;gt!==Fe.far&&(Fe.far=gt,Fe.updateProjectionMatrix()),pa.setFromMatrixPosition(ee.matrixWorld),Fe.position.copy(pa),Ps.copy(Fe.position),Ps.add(z0[ke]),Fe.up.copy(V0[ke]),Fe.lookAt(Ps),Fe.updateMatrixWorld(),ut.makeTranslation(-pa.x,-pa.y,-pa.z),Wo.multiplyMatrices(Fe.projectionMatrix,Fe.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Wo,Fe.coordinateSystem,Fe.reversedDepth)}else W.updateMatrices(ee);i=W.getFrustum(),M(P,_,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Sa&&w(W,_),W.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(y,D,k)};function w(b,P){const _=e.update(E);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Qn(s.x,s.y,{format:Zi,type:bi})),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(P,null,_,f,E,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value=b.mapSize,g.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(P,null,_,g,E,null)}function A(b,P,_,y){let D=null;const k=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)D=k;else if(D=_.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const G=D.uuid,ne=P.uuid;let te=l[G];te===void 0&&(te={},l[G]=te);let j=te[ne];j===void 0&&(j=D.clone(),te[ne]=j,P.addEventListener("dispose",R)),D=j}if(D.visible=P.visible,D.wireframe=P.wireframe,y===Sa?D.side=P.shadowSide!==null?P.shadowSide:P.side:D.side=P.shadowSide!==null?P.shadowSide:u[P.side],D.alphaMap=P.alphaMap,D.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,D.map=P.map,D.clipShadows=P.clipShadows,D.clippingPlanes=P.clippingPlanes,D.clipIntersection=P.clipIntersection,D.displacementMap=P.displacementMap,D.displacementScale=P.displacementScale,D.displacementBias=P.displacementBias,D.wireframeLinewidth=P.wireframeLinewidth,D.linewidth=P.linewidth,_.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const G=n.properties.get(D);G.light=_}return D}function M(b,P,_,y,D){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Sa)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);const ne=e.update(b),te=b.material;if(Array.isArray(te)){const j=ne.groups;for(let ee=0,W=j.length;ee<W;ee++){const re=j[ee],pe=te[re.materialIndex];if(pe&&pe.visible){const oe=A(b,pe,y,D);b.onBeforeShadow(n,b,P,_,ne,oe,re),n.renderBufferDirect(_,null,ne,oe,b,re),b.onAfterShadow(n,b,P,_,ne,oe,re)}}}else if(te.visible){const j=A(b,te,y,D);b.onBeforeShadow(n,b,P,_,ne,j,null),n.renderBufferDirect(_,null,ne,j,b,null),b.onAfterShadow(n,b,P,_,ne,j,null)}}const G=b.children;for(let ne=0,te=G.length;ne<te;ne++)M(G[ne],P,_,y,D)}function R(b){b.target.removeEventListener("dispose",R);for(const _ in l){const y=l[_],D=b.target.uuid;D in y&&(y[D].dispose(),delete y[D])}}}function X0(n,e){function t(){let L=!1;const ue=new wn;let J=null;const _e=new wn(0,0,0,0);return{setMask:function(ye){J!==ye&&!L&&(n.colorMask(ye,ye,ye,ye),J=ye)},setLocked:function(ye){L=ye},setClear:function(ye,ae,Re,Se,Ot){Ot===!0&&(ye*=Se,ae*=Se,Re*=Se),ue.set(ye,ae,Re,Se),_e.equals(ue)===!1&&(n.clearColor(ye,ae,Re,Se),_e.copy(ue))},reset:function(){L=!1,J=null,_e.set(-1,0,0,0)}}}function i(){let L=!1,ue=!1,J=null,_e=null,ye=null;return{setReversed:function(ae){if(ue!==ae){const Re=e.get("EXT_clip_control");ae?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ue=ae;const Se=ye;ye=null,this.setClear(Se)}},getReversed:function(){return ue},setTest:function(ae){ae?ie(n.DEPTH_TEST):je(n.DEPTH_TEST)},setMask:function(ae){J!==ae&&!L&&(n.depthMask(ae),J=ae)},setFunc:function(ae){if(ue&&(ae=yu[ae]),_e!==ae){switch(ae){case uu:n.depthFunc(n.NEVER);break;case du:n.depthFunc(n.ALWAYS);break;case lu:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case cu:n.depthFunc(n.EQUAL);break;case ou:n.depthFunc(n.GEQUAL);break;case ru:n.depthFunc(n.GREATER);break;case su:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=ae}},setLocked:function(ae){L=ae},setClear:function(ae){ye!==ae&&(ye=ae,ue&&(ae=1-ae),n.clearDepth(ae))},reset:function(){L=!1,J=null,_e=null,ye=null,ue=!1}}}function s(){let L=!1,ue=null,J=null,_e=null,ye=null,ae=null,Re=null,Se=null,Ot=null;return{setTest:function(St){L||(St?ie(n.STENCIL_TEST):je(n.STENCIL_TEST))},setMask:function(St){ue!==St&&!L&&(n.stencilMask(St),ue=St)},setFunc:function(St,dn,Sn){(J!==St||_e!==dn||ye!==Sn)&&(n.stencilFunc(St,dn,Sn),J=St,_e=dn,ye=Sn)},setOp:function(St,dn,Sn){(ae!==St||Re!==dn||Se!==Sn)&&(n.stencilOp(St,dn,Sn),ae=St,Re=dn,Se=Sn)},setLocked:function(St){L=St},setClear:function(St){Ot!==St&&(n.clearStencil(St),Ot=St)},reset:function(){L=!1,ue=null,J=null,_e=null,ye=null,ae=null,Re=null,Se=null,Ot=null}}}const a=new t,r=new i,o=new s,c=new WeakMap,l=new WeakMap;let d={},u={},f={},g=new WeakMap,x=[],E=null,m=!1,h=null,w=null,A=null,M=null,R=null,b=null,P=null,_=new Ke(0,0,0),y=0,D=!1,k=null,G=null,ne=null,te=null,j=null;const ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,re=0;const pe=n.getParameter(n.VERSION);pe.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(pe)[1]),W=re>=1):pe.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),W=re>=2);let oe=null,ke={};const Fe=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),gt=new wn().fromArray(Fe),Oe=new wn().fromArray(ut);function Z(L,ue,J,_e){const ye=new Uint8Array(4),ae=n.createTexture();n.bindTexture(L,ae),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<J;Re++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(ue+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return ae}const ge={};ge[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),r.setFunc(Ur),Ht(!1),vt(fo),ie(n.CULL_FACE),mt(di);function ie(L){d[L]!==!0&&(n.enable(L),d[L]=!0)}function je(L){d[L]!==!1&&(n.disable(L),d[L]=!1)}function qe(L,ue){return f[L]!==ue?(n.bindFramebuffer(L,ue),f[L]=ue,L===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ue),L===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Be(L,ue){let J=x,_e=!1;if(L){J=g.get(ue),J===void 0&&(J=[],g.set(ue,J));const ye=L.textures;if(J.length!==ye.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Re=ye.length;ae<Re;ae++)J[ae]=n.COLOR_ATTACHMENT0+ae;J.length=ye.length,_e=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,_e=!0);_e&&n.drawBuffers(J)}function Ut(L){return E!==L?(n.useProgram(L),E=L,!0):!1}const ot={[fa]:n.FUNC_ADD,[wd]:n.FUNC_SUBTRACT,[Td]:n.FUNC_REVERSE_SUBTRACT};ot[Au]=n.MIN,ot[Ru]=n.MAX;const Mt={[Gd]:n.ZERO,[Bd]:n.ONE,[Fd]:n.SRC_COLOR,[Od]:n.SRC_ALPHA,[kd]:n.SRC_ALPHA_SATURATE,[Nd]:n.DST_COLOR,[Ud]:n.DST_ALPHA,[Dd]:n.ONE_MINUS_SRC_COLOR,[Id]:n.ONE_MINUS_SRC_ALPHA,[Pd]:n.ONE_MINUS_DST_COLOR,[Ld]:n.ONE_MINUS_DST_ALPHA,[Cd]:n.CONSTANT_COLOR,[Rd]:n.ONE_MINUS_CONSTANT_COLOR,[Ad]:n.CONSTANT_ALPHA,[yd]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(L,ue,J,_e,ye,ae,Re,Se,Ot,St){if(L===di){m===!0&&(je(n.BLEND),m=!1);return}if(m===!1&&(ie(n.BLEND),m=!0),L!==pu){if(L!==h||St!==D){if((w!==fa||R!==fa)&&(n.blendEquation(n.FUNC_ADD),w=fa,R=fa),St)switch(L){case ya:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nr:n.blendFunc(n.ONE,n.ONE);break;case po:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ho:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",L);break}else switch(L){case ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case po:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ho:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",L);break}A=null,M=null,b=null,P=null,_.set(0,0,0),y=0,h=L,D=St}return}ye=ye||ue,ae=ae||J,Re=Re||_e,(ue!==w||ye!==R)&&(n.blendEquationSeparate(ot[ue],ot[ye]),w=ue,R=ye),(J!==A||_e!==M||ae!==b||Re!==P)&&(n.blendFuncSeparate(Mt[J],Mt[_e],Mt[ae],Mt[Re]),A=J,M=_e,b=ae,P=Re),(Se.equals(_)===!1||Ot!==y)&&(n.blendColor(Se.r,Se.g,Se.b,Ot),_.copy(Se),y=Ot),h=L,D=!1}function ft(L,ue){L.side===Rn?je(n.CULL_FACE):ie(n.CULL_FACE);let J=L.side===bn;ue&&(J=!J),Ht(J),L.blending===ya&&L.transparent===!1?mt(di):mt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);const _e=L.stencilWrite;o.setTest(_e),_e&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),At(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):je(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(L){k!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),k=L)}function vt(L){L!==fu?(ie(n.CULL_FACE),L!==G&&(L===fo?n.cullFace(n.BACK):L===hu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):je(n.CULL_FACE),G=L}function yt(L){L!==ne&&(W&&n.lineWidth(L),ne=L)}function At(L,ue,J){L?(ie(n.POLYGON_OFFSET_FILL),(te!==ue||j!==J)&&(te=ue,j=J,r.getReversed()&&(ue=-ue),n.polygonOffset(ue,J))):je(n.POLYGON_OFFSET_FILL)}function Nt(L){L?ie(n.SCISSOR_TEST):je(n.SCISSOR_TEST)}function Rt(L){L===void 0&&(L=n.TEXTURE0+ee-1),oe!==L&&(n.activeTexture(L),oe=L)}function C(L,ue,J){J===void 0&&(oe===null?J=n.TEXTURE0+ee-1:J=oe);let _e=ke[J];_e===void 0&&(_e={type:void 0,texture:void 0},ke[J]=_e),(_e.type!==L||_e.texture!==ue)&&(oe!==J&&(n.activeTexture(J),oe=J),n.bindTexture(L,ue||ge[L]),_e.type=L,_e.texture=ue)}function kt(){const L=ke[oe];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function tt(){try{n.compressedTexImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function T(){try{n.compressedTexImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function p(){try{n.texSubImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function N(){try{n.texSubImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function X(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function de(){try{n.texStorage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function me(){try{n.texStorage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function $(){try{n.texImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function Y(){try{n.texImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function le(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function Ie(L,ue){u[L]!==ue&&(n.pixelStorei(L,ue),u[L]=ue)}function xe(L){gt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),gt.copy(L))}function fe(L){Oe.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Oe.copy(L))}function He(L,ue){let J=l.get(ue);J===void 0&&(J=new WeakMap,l.set(ue,J));let _e=J.get(L);_e===void 0&&(_e=n.getUniformBlockIndex(ue,L.name),J.set(L,_e))}function Ue(L,ue){const _e=l.get(ue).get(L);c.get(ue)!==_e&&(n.uniformBlockBinding(ue,_e,L.__bindingPointIndex),c.set(ue,_e))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},u={},oe=null,ke={},f={},g=new WeakMap,x=[],E=null,m=!1,h=null,w=null,A=null,M=null,R=null,b=null,P=null,_=new Ke(0,0,0),y=0,D=!1,k=null,G=null,ne=null,te=null,j=null,gt.set(0,0,n.canvas.width,n.canvas.height),Oe.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ie,disable:je,bindFramebuffer:qe,drawBuffers:Be,useProgram:Ut,setBlending:mt,setMaterial:ft,setFlipSided:Ht,setCullFace:vt,setLineWidth:yt,setPolygonOffset:At,setScissorTest:Nt,activeTexture:Rt,bindTexture:C,unbindTexture:kt,compressedTexImage2D:tt,compressedTexImage3D:T,texImage2D:$,texImage3D:Y,pixelStorei:Ie,getParameter:le,updateUBOMapping:He,uniformBlockBinding:Ue,texStorage2D:de,texStorage3D:me,texSubImage2D:p,texSubImage3D:N,compressedTexSubImage2D:H,compressedTexSubImage3D:X,scissor:xe,viewport:fe,reset:Ye}}function K0(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,d=new WeakMap,u=new Set;let f;const g=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(T,p){return x?new OffscreenCanvas(T,p):Su("canvas")}function m(T,p,N){let H=1;const X=tt(T);if((X.width>N||X.height>N)&&(H=N/Math.max(X.width,X.height)),H<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const de=Math.floor(H*X.width),me=Math.floor(H*X.height);f===void 0&&(f=E(de,me));const $=p?E(de,me):f;return $.width=de,$.height=me,$.getContext("2d").drawImage(T,0,0,de,me),Tt("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+de+"x"+me+")."),$}else return"data"in T&&Tt("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),T;return T}function h(T){return T.generateMipmaps}function w(T){n.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,p,N,H,X,de=!1){if(T!==null){if(n[T]!==void 0)return n[T];Tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let me;H&&(me=e.get("EXT_texture_norm16"),me||Tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=p;if(p===n.RED&&(N===n.FLOAT&&($=n.R32F),N===n.HALF_FLOAT&&($=n.R16F),N===n.UNSIGNED_BYTE&&($=n.R8),N===n.UNSIGNED_SHORT&&me&&($=me.R16_EXT),N===n.SHORT&&me&&($=me.R16_SNORM_EXT)),p===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&($=n.R8UI),N===n.UNSIGNED_SHORT&&($=n.R16UI),N===n.UNSIGNED_INT&&($=n.R32UI),N===n.BYTE&&($=n.R8I),N===n.SHORT&&($=n.R16I),N===n.INT&&($=n.R32I)),p===n.RG&&(N===n.FLOAT&&($=n.RG32F),N===n.HALF_FLOAT&&($=n.RG16F),N===n.UNSIGNED_BYTE&&($=n.RG8),N===n.UNSIGNED_SHORT&&me&&($=me.RG16_EXT),N===n.SHORT&&me&&($=me.RG16_SNORM_EXT)),p===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&($=n.RG8UI),N===n.UNSIGNED_SHORT&&($=n.RG16UI),N===n.UNSIGNED_INT&&($=n.RG32UI),N===n.BYTE&&($=n.RG8I),N===n.SHORT&&($=n.RG16I),N===n.INT&&($=n.RG32I)),p===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&($=n.RGB8UI),N===n.UNSIGNED_SHORT&&($=n.RGB16UI),N===n.UNSIGNED_INT&&($=n.RGB32UI),N===n.BYTE&&($=n.RGB8I),N===n.SHORT&&($=n.RGB16I),N===n.INT&&($=n.RGB32I)),p===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&($=n.RGBA8UI),N===n.UNSIGNED_SHORT&&($=n.RGBA16UI),N===n.UNSIGNED_INT&&($=n.RGBA32UI),N===n.BYTE&&($=n.RGBA8I),N===n.SHORT&&($=n.RGBA16I),N===n.INT&&($=n.RGBA32I)),p===n.RGB&&(N===n.UNSIGNED_SHORT&&me&&($=me.RGB16_EXT),N===n.SHORT&&me&&($=me.RGB16_SNORM_EXT),N===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),p===n.RGBA){const Y=de?Pl:Ft.getTransfer(X);N===n.FLOAT&&($=n.RGBA32F),N===n.HALF_FLOAT&&($=n.RGBA16F),N===n.UNSIGNED_BYTE&&($=Y===It?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT&&me&&($=me.RGBA16_EXT),N===n.SHORT&&me&&($=me.RGBA16_SNORM_EXT),N===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function R(T,p){let N;return T?p===null||p===Ii||p===Pa?N=n.DEPTH24_STENCIL8:p===pi?N=n.DEPTH32F_STENCIL8:p===ss&&(N=n.DEPTH24_STENCIL8,Tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):p===null||p===Ii||p===Pa?N=n.DEPTH_COMPONENT24:p===pi?N=n.DEPTH_COMPONENT32F:p===ss&&(N=n.DEPTH_COMPONENT16),N}function b(T,p){return h(T)===!0||T.isFramebufferTexture&&T.minFilter!==li&&T.minFilter!==pn?Math.log2(Math.max(p.width,p.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?p.mipmaps.length:1}function P(T){const p=T.target;p.removeEventListener("dispose",P),y(p),p.isVideoTexture&&d.delete(p),p.isHTMLTexture&&u.delete(p)}function _(T){const p=T.target;p.removeEventListener("dispose",_),k(p)}function y(T){const p=i.get(T);if(p.__webglInit===void 0)return;const N=T.source,H=g.get(N);if(H){const X=H[p.__cacheKey];X.usedTimes--,X.usedTimes===0&&D(T),Object.keys(H).length===0&&g.delete(N)}i.remove(T)}function D(T){const p=i.get(T);n.deleteTexture(p.__webglTexture);const N=T.source,H=g.get(N);delete H[p.__cacheKey],r.memory.textures--}function k(T){const p=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(p.__webglFramebuffer[H]))for(let X=0;X<p.__webglFramebuffer[H].length;X++)n.deleteFramebuffer(p.__webglFramebuffer[H][X]);else n.deleteFramebuffer(p.__webglFramebuffer[H]);p.__webglDepthbuffer&&n.deleteRenderbuffer(p.__webglDepthbuffer[H])}else{if(Array.isArray(p.__webglFramebuffer))for(let H=0;H<p.__webglFramebuffer.length;H++)n.deleteFramebuffer(p.__webglFramebuffer[H]);else n.deleteFramebuffer(p.__webglFramebuffer);if(p.__webglDepthbuffer&&n.deleteRenderbuffer(p.__webglDepthbuffer),p.__webglMultisampledFramebuffer&&n.deleteFramebuffer(p.__webglMultisampledFramebuffer),p.__webglColorRenderbuffer)for(let H=0;H<p.__webglColorRenderbuffer.length;H++)p.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(p.__webglColorRenderbuffer[H]);p.__webglDepthRenderbuffer&&n.deleteRenderbuffer(p.__webglDepthRenderbuffer)}const N=T.textures;for(let H=0,X=N.length;H<X;H++){const de=i.get(N[H]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),r.memory.textures--),i.remove(N[H])}i.remove(T)}let G=0;function ne(){G=0}function te(){return G}function j(T){G=T}function ee(){const T=G;return T>=s.maxTextures&&Tt("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),G+=1,T}function W(T){const p=[];return p.push(T.wrapS),p.push(T.wrapT),p.push(T.wrapR||0),p.push(T.magFilter),p.push(T.minFilter),p.push(T.anisotropy),p.push(T.internalFormat),p.push(T.format),p.push(T.type),p.push(T.generateMipmaps),p.push(T.premultiplyAlpha),p.push(T.flipY),p.push(T.unpackAlignment),p.push(T.colorSpace),p.join()}function re(T,p){const N=i.get(T);if(T.isVideoTexture&&C(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){const H=T.image;if(H===null)Tt("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Tt("WebGLRenderer: Texture marked for update but image is incomplete");else{je(N,T,p);return}}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+p)}function pe(T,p){const N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){je(N,T,p);return}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+p)}function oe(T,p){const N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){je(N,T,p);return}t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+p)}function ke(T,p){const N=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&N.__version!==T.version){qe(N,T,p);return}t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+p)}const Fe={[Di]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[hl]:n.MIRRORED_REPEAT},ut={[li]:n.NEAREST,[pl]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Za]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},gt={[Kd]:n.NEVER,[Xd]:n.ALWAYS,[Wd]:n.LESS,[Er]:n.LEQUAL,[Vd]:n.EQUAL,[Sr]:n.GEQUAL,[zd]:n.GREATER,[Hd]:n.NOTEQUAL};function Oe(T,p){if(p.type===pi&&e.has("OES_texture_float_linear")===!1&&(p.magFilter===pn||p.magFilter===Za||p.magFilter===Ma||p.magFilter===hi||p.minFilter===pn||p.minFilter===Za||p.minFilter===Ma||p.minFilter===hi)&&Tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Fe[p.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Fe[p.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Fe[p.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ut[p.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ut[p.minFilter]),p.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,gt[p.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(p.magFilter===li||p.minFilter!==Ma&&p.minFilter!==hi||p.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(p.anisotropy>1||i.get(p).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(p.anisotropy,s.getMaxAnisotropy())),i.get(p).__currentAnisotropy=p.anisotropy}}}function Z(T,p){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,p.addEventListener("dispose",P));const H=p.source;let X=g.get(H);X===void 0&&(X={},g.set(H,X));const de=W(p);if(de!==T.__cacheKey){X[de]===void 0&&(X[de]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,N=!0),X[de].usedTimes++;const me=X[T.__cacheKey];me!==void 0&&(X[T.__cacheKey].usedTimes--,me.usedTimes===0&&D(p)),T.__cacheKey=de,T.__webglTexture=X[de].texture}return N}function ge(T,p,N){return Math.floor(Math.floor(T/N)/p)}function ie(T,p,N,H){const de=T.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,p.width,p.height,N,H,p.data);else{de.sort((Ie,xe)=>Ie.start-xe.start);let me=0;for(let Ie=1;Ie<de.length;Ie++){const xe=de[me],fe=de[Ie],He=xe.start+xe.count,Ue=ge(fe.start,p.width,4),Ye=ge(xe.start,p.width,4);fe.start<=He+1&&Ue===Ye&&ge(fe.start+fe.count-1,p.width,4)===Ue?xe.count=Math.max(xe.count,fe.start+fe.count-xe.start):(++me,de[me]=fe)}de.length=me+1;const $=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,p.width);for(let Ie=0,xe=de.length;Ie<xe;Ie++){const fe=de[Ie],He=Math.floor(fe.start/4),Ue=Math.ceil(fe.count/4),Ye=He%p.width,L=Math.floor(He/p.width),ue=Ue,J=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,Ye,L,ue,J,N,H,p.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function je(T,p,N){let H=n.TEXTURE_2D;(p.isDataArrayTexture||p.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),p.isData3DTexture&&(H=n.TEXTURE_3D);const X=Z(T,p),de=p.source;t.bindTexture(H,T.__webglTexture,n.TEXTURE0+N);const me=i.get(de);if(de.version!==me.__version||X===!0){if(t.activeTexture(n.TEXTURE0+N),(typeof ImageBitmap<"u"&&p.image instanceof ImageBitmap)===!1){const J=Ft.getPrimaries(Ft.workingColorSpace),_e=p.colorSpace===zi?null:Ft.getPrimaries(p.colorSpace),ye=p.colorSpace===zi||J===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,p.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,p.unpackAlignment);let Y=m(p.image,!1,s.maxTextureSize);Y=kt(p,Y);const le=a.convert(p.format,p.colorSpace),Ie=a.convert(p.type);let xe=M(p.internalFormat,le,Ie,p.normalized,p.colorSpace,p.isVideoTexture);Oe(H,p);let fe;const He=p.mipmaps,Ue=p.isVideoTexture!==!0,Ye=me.__version===void 0||X===!0,L=de.dataReady,ue=b(p,Y);if(p.isDepthTexture)xe=R(p.format===Wi,p.type),Ye&&(Ue?t.texStorage2D(n.TEXTURE_2D,1,xe,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,xe,Y.width,Y.height,0,le,Ie,null));else if(p.isDataTexture)if(He.length>0){Ue&&Ye&&t.texStorage2D(n.TEXTURE_2D,ue,xe,He[0].width,He[0].height);for(let J=0,_e=He.length;J<_e;J++)fe=He[J],Ue?L&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,fe.width,fe.height,le,Ie,fe.data):t.texImage2D(n.TEXTURE_2D,J,xe,fe.width,fe.height,0,le,Ie,fe.data);p.generateMipmaps=!1}else Ue?(Ye&&t.texStorage2D(n.TEXTURE_2D,ue,xe,Y.width,Y.height),L&&ie(p,Y,le,Ie)):t.texImage2D(n.TEXTURE_2D,0,xe,Y.width,Y.height,0,le,Ie,Y.data);else if(p.isCompressedTexture)if(p.isCompressedArrayTexture){Ue&&Ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,xe,He[0].width,He[0].height,Y.depth);for(let J=0,_e=He.length;J<_e;J++)if(fe=He[J],p.format!==ci)if(le!==null)if(Ue){if(L)if(p.layerUpdates.size>0){const ye=go(fe.width,fe.height,p.format,p.type);for(const ae of p.layerUpdates){const Re=fe.data.subarray(ae*ye/fe.data.BYTES_PER_ELEMENT,(ae+1)*ye/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,ae,fe.width,fe.height,1,le,Re)}p.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,fe.width,fe.height,Y.depth,le,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,xe,fe.width,fe.height,Y.depth,0,fe.data,0,0);else Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,fe.width,fe.height,Y.depth,le,Ie,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,xe,fe.width,fe.height,Y.depth,0,le,Ie,fe.data)}else{Ue&&Ye&&t.texStorage2D(n.TEXTURE_2D,ue,xe,He[0].width,He[0].height);for(let J=0,_e=He.length;J<_e;J++)fe=He[J],p.format!==ci?le!==null?Ue?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,fe.width,fe.height,le,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,J,xe,fe.width,fe.height,0,fe.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?L&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,fe.width,fe.height,le,Ie,fe.data):t.texImage2D(n.TEXTURE_2D,J,xe,fe.width,fe.height,0,le,Ie,fe.data)}else if(p.isDataArrayTexture)if(Ue){if(Ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,xe,Y.width,Y.height,Y.depth),L)if(p.layerUpdates.size>0){const J=go(Y.width,Y.height,p.format,p.type);for(const _e of p.layerUpdates){const ye=Y.data.subarray(_e*J/Y.data.BYTES_PER_ELEMENT,(_e+1)*J/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,Y.width,Y.height,1,le,Ie,ye)}p.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,le,Ie,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,Y.width,Y.height,Y.depth,0,le,Ie,Y.data);else if(p.isData3DTexture)Ue?(Ye&&t.texStorage3D(n.TEXTURE_3D,ue,xe,Y.width,Y.height,Y.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,le,Ie,Y.data)):t.texImage3D(n.TEXTURE_3D,0,xe,Y.width,Y.height,Y.depth,0,le,Ie,Y.data);else if(p.isFramebufferTexture){if(Ye)if(Ue)t.texStorage2D(n.TEXTURE_2D,ue,xe,Y.width,Y.height);else{let J=Y.width,_e=Y.height;for(let ye=0;ye<ue;ye++)t.texImage2D(n.TEXTURE_2D,ye,xe,J,_e,0,le,Ie,null),J>>=1,_e>>=1}}else if(p.isHTMLTexture){if("texElementImage2D"in n){const J=n.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),Y.parentNode!==J){J.appendChild(Y),u.add(p),J.onpaint=_e=>{const ye=_e.changedElements;for(const ae of u)ye.includes(ae.image)&&(ae.needsUpdate=!0)},J.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{const ye=n.RGBA,ae=n.RGBA,Re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ye,ae,Re,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(He.length>0){if(Ue&&Ye){const J=tt(He[0]);t.texStorage2D(n.TEXTURE_2D,ue,xe,J.width,J.height)}for(let J=0,_e=He.length;J<_e;J++)fe=He[J],Ue?L&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,le,Ie,fe):t.texImage2D(n.TEXTURE_2D,J,xe,le,Ie,fe);p.generateMipmaps=!1}else if(Ue){if(Ye){const J=tt(Y);t.texStorage2D(n.TEXTURE_2D,ue,xe,J.width,J.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Ie,Y)}else t.texImage2D(n.TEXTURE_2D,0,xe,le,Ie,Y);h(p)&&w(H),me.__version=de.version,p.onUpdate&&p.onUpdate(p)}T.__version=p.version}function qe(T,p,N){if(p.image.length!==6)return;const H=Z(T,p),X=p.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+N);const de=i.get(X);if(X.version!==de.__version||H===!0){t.activeTexture(n.TEXTURE0+N);const me=Ft.getPrimaries(Ft.workingColorSpace),$=p.colorSpace===zi?null:Ft.getPrimaries(p.colorSpace),Y=p.colorSpace===zi||me===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,p.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,p.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const le=p.isCompressedTexture||p.image[0].isCompressedTexture,Ie=p.image[0]&&p.image[0].isDataTexture,xe=[];for(let ae=0;ae<6;ae++)!le&&!Ie?xe[ae]=m(p.image[ae],!0,s.maxCubemapSize):xe[ae]=Ie?p.image[ae].image:p.image[ae],xe[ae]=kt(p,xe[ae]);const fe=xe[0],He=a.convert(p.format,p.colorSpace),Ue=a.convert(p.type),Ye=M(p.internalFormat,He,Ue,p.normalized,p.colorSpace),L=p.isVideoTexture!==!0,ue=de.__version===void 0||H===!0,J=X.dataReady;let _e=b(p,fe);Oe(n.TEXTURE_CUBE_MAP,p);let ye;if(le){L&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Ye,fe.width,fe.height);for(let ae=0;ae<6;ae++){ye=xe[ae].mipmaps;for(let Re=0;Re<ye.length;Re++){const Se=ye[Re];p.format!==ci?He!==null?L?J&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,0,0,Se.width,Se.height,He,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,Ye,Se.width,Se.height,0,Se.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,0,0,Se.width,Se.height,He,Ue,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,Ye,Se.width,Se.height,0,He,Ue,Se.data)}}}else{if(ye=p.mipmaps,L&&ue){ye.length>0&&_e++;const ae=tt(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Ye,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Ie){L?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,xe[ae].width,xe[ae].height,He,Ue,xe[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ye,xe[ae].width,xe[ae].height,0,He,Ue,xe[ae].data);for(let Re=0;Re<ye.length;Re++){const Ot=ye[Re].image[ae].image;L?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,0,0,Ot.width,Ot.height,He,Ue,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,Ye,Ot.width,Ot.height,0,He,Ue,Ot.data)}}else{L?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,He,Ue,xe[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ye,He,Ue,xe[ae]);for(let Re=0;Re<ye.length;Re++){const Se=ye[Re];L?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,0,0,He,Ue,Se.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,Ye,He,Ue,Se.image[ae])}}}h(p)&&w(n.TEXTURE_CUBE_MAP),de.__version=X.version,p.onUpdate&&p.onUpdate(p)}T.__version=p.version}function Be(T,p,N,H,X,de){const me=a.convert(N.format,N.colorSpace),$=a.convert(N.type),Y=M(N.internalFormat,me,$,N.normalized,N.colorSpace),le=i.get(p),Ie=i.get(N);if(Ie.__renderTarget=p,!le.__hasExternalTextures){const xe=Math.max(1,p.width>>de),fe=Math.max(1,p.height>>de);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,de,Y,xe,fe,p.depth,0,me,$,null):t.texImage2D(X,de,Y,xe,fe,0,me,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Rt(p)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,X,Ie.__webglTexture,0,Nt(p)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,X,Ie.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(T,p,N){if(n.bindRenderbuffer(n.RENDERBUFFER,T),p.depthBuffer){const H=p.depthTexture,X=H&&H.isDepthTexture?H.type:null,de=R(p.stencilBuffer,X),me=p.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Rt(p)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(p),de,p.width,p.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(p),de,p.width,p.height):n.renderbufferStorage(n.RENDERBUFFER,de,p.width,p.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,T)}else{const H=p.textures;for(let X=0;X<H.length;X++){const de=H[X],me=a.convert(de.format,de.colorSpace),$=a.convert(de.type),Y=M(de.internalFormat,me,$,de.normalized,de.colorSpace);Rt(p)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(p),Y,p.width,p.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(p),Y,p.width,p.height):n.renderbufferStorage(n.RENDERBUFFER,Y,p.width,p.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(T,p,N){const H=p.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(p.depthTexture&&p.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const X=i.get(p.depthTexture);if(X.__renderTarget=p,(!X.__webglTexture||p.depthTexture.image.width!==p.width||p.depthTexture.image.height!==p.height)&&(p.depthTexture.image.width=p.width,p.depthTexture.image.height=p.height,p.depthTexture.needsUpdate=!0),H){if(X.__webglInit===void 0&&(X.__webglInit=!0,p.depthTexture.addEventListener("dispose",P)),X.__webglTexture===void 0){X.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,p.depthTexture);const le=a.convert(p.depthTexture.format),Ie=a.convert(p.depthTexture.type);let xe;p.depthTexture.format===Yi?xe=n.DEPTH_COMPONENT24:p.depthTexture.format===Wi&&(xe=n.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,xe,p.width,p.height,0,le,Ie,null)}}else re(p.depthTexture,0);const de=X.__webglTexture,me=Nt(p),$=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+N:n.TEXTURE_2D,Y=p.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(p.depthTexture.format===Yi)Rt(p)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,de,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,de,0);else if(p.depthTexture.format===Wi)Rt(p)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,de,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(T){const p=i.get(T),N=T.isWebGLCubeRenderTarget===!0;if(p.__boundDepthTexture!==T.depthTexture){const H=T.depthTexture;if(p.__depthDisposeCallback&&p.__depthDisposeCallback(),H){const X=()=>{delete p.__boundDepthTexture,delete p.__depthDisposeCallback,H.removeEventListener("dispose",X)};H.addEventListener("dispose",X),p.__depthDisposeCallback=X}p.__boundDepthTexture=H}if(T.depthTexture&&!p.__autoAllocateDepthBuffer)if(N)for(let H=0;H<6;H++)ot(p.__webglFramebuffer[H],T,H);else{const H=T.texture.mipmaps;H&&H.length>0?ot(p.__webglFramebuffer[0],T,0):ot(p.__webglFramebuffer,T,0)}else if(N){p.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,p.__webglFramebuffer[H]),p.__webglDepthbuffer[H]===void 0)p.__webglDepthbuffer[H]=n.createRenderbuffer(),Ut(p.__webglDepthbuffer[H],T,!1);else{const X=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=p.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,de)}}else{const H=T.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,p.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,p.__webglFramebuffer),p.__webglDepthbuffer===void 0)p.__webglDepthbuffer=n.createRenderbuffer(),Ut(p.__webglDepthbuffer,T,!1);else{const X=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=p.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,de)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(T,p,N){const H=i.get(T);p!==void 0&&Be(H.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Mt(T)}function ft(T){const p=T.texture,N=i.get(T),H=i.get(p);T.addEventListener("dispose",_);const X=T.textures,de=T.isWebGLCubeRenderTarget===!0,me=X.length>1;if(me||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=p.version,r.memory.textures++),de){N.__webglFramebuffer=[];for(let $=0;$<6;$++)if(p.mipmaps&&p.mipmaps.length>0){N.__webglFramebuffer[$]=[];for(let Y=0;Y<p.mipmaps.length;Y++)N.__webglFramebuffer[$][Y]=n.createFramebuffer()}else N.__webglFramebuffer[$]=n.createFramebuffer()}else{if(p.mipmaps&&p.mipmaps.length>0){N.__webglFramebuffer=[];for(let $=0;$<p.mipmaps.length;$++)N.__webglFramebuffer[$]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(me)for(let $=0,Y=X.length;$<Y;$++){const le=i.get(X[$]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),r.memory.textures++)}if(T.samples>0&&Rt(T)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let $=0;$<X.length;$++){const Y=X[$];N.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[$]);const le=a.convert(Y.format,Y.colorSpace),Ie=a.convert(Y.type),xe=M(Y.internalFormat,le,Ie,Y.normalized,Y.colorSpace,T.isXRRenderTarget===!0),fe=Nt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,xe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,N.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(N.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,p);for(let $=0;$<6;$++)if(p.mipmaps&&p.mipmaps.length>0)for(let Y=0;Y<p.mipmaps.length;Y++)Be(N.__webglFramebuffer[$][Y],T,p,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Y);else Be(N.__webglFramebuffer[$],T,p,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);h(p)&&w(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let $=0,Y=X.length;$<Y;$++){const le=X[$],Ie=i.get(le);let xe=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,Ie.__webglTexture),Oe(xe,le),Be(N.__webglFramebuffer,T,le,n.COLOR_ATTACHMENT0+$,xe,0),h(le)&&w(xe)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,H.__webglTexture),Oe($,p),p.mipmaps&&p.mipmaps.length>0)for(let Y=0;Y<p.mipmaps.length;Y++)Be(N.__webglFramebuffer[Y],T,p,n.COLOR_ATTACHMENT0,$,Y);else Be(N.__webglFramebuffer,T,p,n.COLOR_ATTACHMENT0,$,0);h(p)&&w($),t.unbindTexture()}T.depthBuffer&&Mt(T)}function Ht(T){const p=T.textures;for(let N=0,H=p.length;N<H;N++){const X=p[N];if(h(X)){const de=A(T),me=i.get(X).__webglTexture;t.bindTexture(de,me),w(de),t.unbindTexture()}}}const vt=[],yt=[];function At(T){if(T.samples>0){if(Rt(T)===!1){const p=T.textures,N=T.width,H=T.height;let X=n.COLOR_BUFFER_BIT;const de=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(T),$=p.length>1;if($)for(let le=0;le<p.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);const Y=T.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let le=0;le<p.length;le++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[le]);const Ie=i.get(p[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ie,0)}n.blitFramebuffer(0,0,N,H,0,0,N,H,X,n.NEAREST),c===!0&&(vt.length=0,yt.length=0,vt.push(n.COLOR_ATTACHMENT0+le),T.depthBuffer&&T.resolveDepthBuffer===!1&&(vt.push(de),yt.push(de),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,yt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let le=0;le<p.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,me.__webglColorRenderbuffer[le]);const Ie=i.get(p[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,Ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const p=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[p])}}}function Nt(T){return Math.min(s.maxSamples,T.samples)}function Rt(T){const p=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&p.__useRenderToTexture!==!1}function C(T){const p=r.render.frame;d.get(T)!==p&&(d.set(T,p),T.update())}function kt(T,p){const N=T.colorSpace,H=T.format,X=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==Hn&&N!==zi&&(Ft.getTransfer(N)===It?(H!==ci||X!==Zn)&&Tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",N)),p}function tt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=ne,this.getTextureUnits=te,this.setTextureUnits=j,this.setTexture2D=re,this.setTexture2DArray=pe,this.setTexture3D=oe,this.setTextureCube=ke,this.rebindTextures=mt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function j0(n,e){function t(i,s=zi){let a;const r=Ft.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eu)return n.BYTE;if(i===tu)return n.SHORT;if(i===ss)return n.UNSIGNED_SHORT;if(i===Ml)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===ci)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===au)return n.RED;if(i===vl)return n.RED_INTEGER;if(i===Zi)return n.RG;if(i===gl)return n.RG_INTEGER;if(i===ml)return n.RGBA_INTEGER;if(i===_s||i===bs||i===Ms||i===Ss)if(r===It)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===_s)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ms)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ss)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===_s)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ms)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ss)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nr||i===kr||i===Or||i===Fr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Nr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Or)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Br||i===Gr||i===Hr||i===zr||i===Vr||i===er||i===Wr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Br||i===Gr)return r===It?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Hr)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===zr)return a.COMPRESSED_R11_EAC;if(i===Vr)return a.COMPRESSED_SIGNED_R11_EAC;if(i===er)return a.COMPRESSED_RG11_EAC;if(i===Wr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xr||i===Kr||i===jr||i===$r||i===qr||i===Yr||i===Zr||i===Jr||i===Qr||i===eo||i===to||i===no||i===io||i===ao)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Xr)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kr)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jr)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$r)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qr)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yr)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zr)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jr)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qr)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eo)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===to)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===no)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===io)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ao)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===so||i===ro||i===oo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===so)return r===It?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ro)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===co||i===lo||i===tr||i===uo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===co)return a.COMPRESSED_RED_RGTC1_EXT;if(i===lo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const $0=`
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

}`;class Y0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ei({vertexShader:$0,fragmentShader:q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z0 extends _d{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,d=null,u=null,f=null,g=null,x=null;const E=typeof XRWebGLBinding<"u",m=new Y0,h={},w=t.getContextAttributes();let A=null,M=null;const R=[],b=[],P=new Kt;let _=null;const y=new Xi;y.viewport=new wn;const D=new Xi;D.viewport=new wn;const k=[y,D],G=new bd;let ne=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=R[Z];return ge===void 0&&(ge=new xs,R[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=R[Z];return ge===void 0&&(ge=new xs,R[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=R[Z];return ge===void 0&&(ge=new xs,R[Z]=ge),ge.getHandSpace()};function j(Z){const ge=b.indexOf(Z.inputSource);if(ge===-1)return;const ie=R[ge];ie!==void 0&&(ie.update(Z.inputSource,Z.frame,l||r),ie.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ee(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<R.length;Z++){const ge=b[Z];ge!==null&&(b[Z]=null,R[Z].disconnect(ge))}ne=null,te=null,m.reset();for(const Z in h)delete h[Z];e.setRenderTarget(A),g=null,f=null,u=null,s=null,M=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return u===null&&E&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",W),w.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(P),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,je=null,qe=null;w.depth&&(qe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=w.stencil?Wi:Yi,je=w.stencil?Pa:Ii);const Be={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Qn(f.textureWidth,f.textureHeight,{format:ci,type:Zn,depthTexture:new La(f.textureWidth,f.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ie={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Qn(g.framebufferWidth,g.framebufferHeight,{format:ci,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Z){for(let ge=0;ge<Z.removed.length;ge++){const ie=Z.removed[ge],je=b.indexOf(ie);je>=0&&(b[je]=null,R[je].disconnect(ie))}for(let ge=0;ge<Z.added.length;ge++){const ie=Z.added[ge];let je=b.indexOf(ie);if(je===-1){for(let Be=0;Be<R.length;Be++)if(Be>=b.length){b.push(ie),je=Be;break}else if(b[Be]===null){b[Be]=ie,je=Be;break}if(je===-1)break}const qe=R[je];qe&&qe.connect(ie)}}const re=new ce,pe=new ce;function oe(Z,ge,ie){re.setFromMatrixPosition(ge.matrixWorld),pe.setFromMatrixPosition(ie.matrixWorld);const je=re.distanceTo(pe),qe=ge.projectionMatrix.elements,Be=ie.projectionMatrix.elements,Ut=qe[14]/(qe[10]-1),ot=qe[14]/(qe[10]+1),Mt=(qe[9]+1)/qe[5],mt=(qe[9]-1)/qe[5],ft=(qe[8]-1)/qe[0],Ht=(Be[8]+1)/Be[0],vt=Ut*ft,yt=Ut*Ht,At=je/(-ft+Ht),Nt=At*-ft;if(ge.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Nt),Z.translateZ(At),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),qe[10]===-1)Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{const Rt=Ut+At,C=ot+At,kt=vt-Nt,tt=yt+(je-Nt),T=Mt*ot/C*Rt,p=mt*ot/C*Rt;Z.projectionMatrix.makePerspective(kt,tt,T,p,Rt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ke(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ge=Z.near,ie=Z.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),G.near=D.near=y.near=ge,G.far=D.far=y.far=ie,(ne!==G.near||te!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),ne=G.near,te=G.far),G.layers.mask=Z.layers.mask|6,y.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;const je=Z.parent,qe=G.cameras;ke(G,je);for(let Be=0;Be<qe.length;Be++)ke(qe[Be],je);qe.length===2?oe(G,y,D):G.projectionMatrix.copy(y.projectionMatrix),Fe(Z,G,je)};function Fe(Z,ge,ie){ie===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(ie.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Md*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(Z){return h[Z]};let ut=null;function gt(Z,ge){if(d=ge.getViewerPose(l||r),x=ge,d!==null){const ie=d.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let je=!1;ie.length!==G.cameras.length&&(G.cameras.length=0,je=!0);for(let ot=0;ot<ie.length;ot++){const Mt=ie[ot];let mt=null;if(g!==null)mt=g.getViewport(Mt);else{const Ht=u.getViewSubImage(f,Mt);mt=Ht.viewport,ot===0&&(e.setRenderTargetTextures(M,Ht.colorTexture,Ht.depthStencilTexture),e.setRenderTarget(M))}let ft=k[ot];ft===void 0&&(ft=new Xi,ft.layers.enable(ot),ft.viewport=new wn,k[ot]=ft),ft.matrix.fromArray(Mt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Mt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(mt.x,mt.y,mt.width,mt.height),ot===0&&(G.matrix.copy(ft.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),je===!0&&G.cameras.push(ft)}const qe=s.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){u=i.getBinding();const ot=u.getDepthInformation(ie[0]);ot&&ot.isValid&&ot.texture&&m.init(ot,s.renderState)}if(qe&&qe.includes("camera-access")&&E){e.state.unbindTexture(),u=i.getBinding();for(let ot=0;ot<ie.length;ot++){const Mt=ie[ot].camera;if(Mt){let mt=h[Mt];mt||(mt=new bl,h[Mt]=mt);const ft=u.getCameraImage(Mt);mt.sourceTexture=ft}}}}for(let ie=0;ie<R.length;ie++){const je=b[ie],qe=R[ie];je!==null&&qe!==void 0&&qe.update(je,ge,l||r)}ut&&ut(Z,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),x=null}const Oe=new Gl;Oe.setAnimationLoop(gt),this.setAnimationLoop=function(Z){ut=Z},this.dispose=function(){}}}const J0=new Mn,jl=new xt;jl.set(-1,0,0,0,1,0,0,0,1);function Q0(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,El(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,w,A,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(m,h):h.isMeshLambertMaterial?(a(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(m,h),u(m,h)):h.isMeshPhongMaterial?(a(m,h),d(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(m,h),f(m,h),h.isMeshPhysicalMaterial&&g(m,h,M)):h.isMeshMatcapMaterial?(a(m,h),x(m,h)):h.isMeshDepthMaterial?a(m,h):h.isMeshDistanceMaterial?(a(m,h),E(m,h)):h.isMeshNormalMaterial?a(m,h):h.isLineBasicMaterial?(r(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,w,A):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===bn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===bn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const w=e.get(h),A=w.envMap,M=w.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jl),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function r(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,w,A){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=A*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function g(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===bn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function E(m,h){const w=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eg(n,e,t,i){let s={},a={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,R){const b=R.program;i.uniformBlockBinding(M,b)}function l(M,R){let b=s[M.id];b===void 0&&(m(M),b=d(M),s[M.id]=b,M.addEventListener("dispose",w));const P=R.program;i.updateUBOMapping(M,P);const _=e.render.frame;a[M.id]!==_&&(f(M),a[M.id]=_)}function d(M){const R=u();M.__bindingPointIndex=R;const b=n.createBuffer(),P=M.__size,_=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,b),b}function u(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return Dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const R=s[M.id],b=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let _=0,y=b.length;_<y;_++){const D=b[_];if(Array.isArray(D))for(let k=0,G=D.length;k<G;k++)g(D[k],_,k,P);else g(D,_,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(M,R,b,P){if(E(M,R,b,P)===!0){const _=M.__offset,y=M.value;if(Array.isArray(y)){let D=0;for(let k=0;k<y.length;k++){const G=y[k],ne=h(G);x(G,M.__data,D),typeof G!="number"&&typeof G!="boolean"&&!G.isMatrix3&&!ArrayBuffer.isView(G)&&(D+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,M.__data)}}function x(M,R,b){typeof M=="number"||typeof M=="boolean"?R[0]=M:M.isMatrix3?(R[0]=M.elements[0],R[1]=M.elements[1],R[2]=M.elements[2],R[3]=0,R[4]=M.elements[3],R[5]=M.elements[4],R[6]=M.elements[5],R[7]=0,R[8]=M.elements[6],R[9]=M.elements[7],R[10]=M.elements[8],R[11]=0):ArrayBuffer.isView(M)?R.set(new M.constructor(M.buffer,M.byteOffset,R.length)):M.toArray(R,b)}function E(M,R,b,P){const _=M.value,y=R+"_"+b;if(P[y]===void 0)return typeof _=="number"||typeof _=="boolean"?P[y]=_:ArrayBuffer.isView(_)?P[y]=_.slice():P[y]=_.clone(),!0;{const D=P[y];if(typeof _=="number"||typeof _=="boolean"){if(D!==_)return P[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(D.equals(_)===!1)return D.copy(_),!0}}return!1}function m(M){const R=M.uniforms;let b=0;const P=16;for(let y=0,D=R.length;y<D;y++){const k=Array.isArray(R[y])?R[y]:[R[y]];for(let G=0,ne=k.length;G<ne;G++){const te=k[G],j=Array.isArray(te.value)?te.value:[te.value];for(let ee=0,W=j.length;ee<W;ee++){const re=j[ee],pe=h(re),oe=b%P,ke=oe%pe.boundary,Fe=oe+ke;b+=ke,Fe!==0&&P-Fe<pe.storage&&(b+=P-Fe),te.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=b,b+=pe.storage}}}const _=b%P;return _>0&&(b+=P-_),M.__size=b,M.__cache={},this}function h(M){const R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=48,R.storage=48):M.isMatrix4?(R.boundary=64,R.storage=64):M.isTexture?Tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):Tt("WebGLRenderer: Unsupported uniform value type.",M),R}function w(M){const R=M.target;R.removeEventListener("dispose",w);const b=r.indexOf(R.__bindingPointIndex);r.splice(b,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete a[R.id]}function A(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:c,update:l,dispose:A}}const tg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xn=null;function ng(){return Xn===null&&(Xn=new Sd(tg,16,16,Zi,bi),Xn.name="DFG_LUT",Xn.minFilter=pn,Xn.magFilter=pn,Xn.wrapS=as,Xn.wrapT=as,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}class ig{constructor(e={}){const{canvas:t=md(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:g=Zn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=r;const E=g,m=new Set([ml,gl,vl]),h=new Set([Zn,Ii,ss,Pa,xl,_l]),w=new Uint32Array(4),A=new Int32Array(4),M=new ce;let R=null,b=null;const P=[],_=[];let y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let k=!1,G=null,ne=null,te=null,j=null;this._outputColorSpace=tn;let ee=0,W=0,re=null,pe=-1,oe=null;const ke=new wn,Fe=new wn;let ut=null;const gt=new Ke(0);let Oe=0,Z=t.width,ge=t.height,ie=1,je=null,qe=null;const Be=new wn(0,0,Z,ge),Ut=new wn(0,0,Z,ge);let ot=!1;const Mt=new fl;let mt=!1,ft=!1;const Ht=new Mn,vt=new ce,yt=new wn,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function Rt(){return re===null?ie:1}let C=i;function kt(v,I){return t.getContext(v,I)}try{const v={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gd}`),t.addEventListener("webglcontextlost",Ot,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",dn,!1),C===null){const I="webgl2";if(C=kt(I,v),C===null)throw kt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(v){throw Dt("WebGLRenderer: "+v.message),v}let tt,T,p,N,H,X,de,me,$,Y,le,Ie,xe,fe,He,Ue,Ye,L,ue,J,_e,ye,ae;function Re(){tt=new nm(C),tt.init(),_e=new j0(C,tt),T=new $p(C,tt,e,_e),p=new X0(C,tt),T.reversedDepthBuffer&&f&&p.buffers.depth.setReversed(!0),ne=C.createFramebuffer(),te=C.createFramebuffer(),j=C.createFramebuffer(),N=new sm(C),H=new P0,X=new K0(C,tt,p,H,T,_e,N),de=new tm(D),me=new lf(C),ye=new Kp(C,me),$=new im(C,me,N,ye),Y=new om(C,$,me,ye,N),L=new rm(C,T,X),He=new qp(H),le=new L0(D,de,tt,T,ye,He),Ie=new Q0(D,H),xe=new D0,fe=new B0(tt),Ye=new Xp(D,de,p,Y,x,c),Ue=new W0(D,Y,T),ae=new eg(C,N,T,p),ue=new jp(C,tt,N),J=new am(C,tt,N),N.programs=le.programs,D.capabilities=T,D.extensions=tt,D.properties=H,D.renderLists=xe,D.shadowMap=Ue,D.state=p,D.info=N}Re(),E!==Zn&&(y=new lm(E,t.width,t.height,o,s,a));const Se=new Z0(D,C);this.xr=Se,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const v=tt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=tt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(v){v!==void 0&&(ie=v,this.setSize(Z,ge,!1))},this.getSize=function(v){return v.set(Z,ge)},this.setSize=function(v,I,V=!0){if(Se.isPresenting){Tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=v,ge=I,t.width=Math.floor(v*ie),t.height=Math.floor(I*ie),V===!0&&(t.style.width=v+"px",t.style.height=I+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(Z*ie,ge*ie).floor()},this.setDrawingBufferSize=function(v,I,V){Z=v,ge=I,ie=V,t.width=Math.floor(v*V),t.height=Math.floor(I*V),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(E===Zn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ke)},this.getViewport=function(v){return v.copy(Be)},this.setViewport=function(v,I,V,F){v.isVector4?Be.set(v.x,v.y,v.z,v.w):Be.set(v,I,V,F),p.viewport(ke.copy(Be).multiplyScalar(ie).round())},this.getScissor=function(v){return v.copy(Ut)},this.setScissor=function(v,I,V,F){v.isVector4?Ut.set(v.x,v.y,v.z,v.w):Ut.set(v,I,V,F),p.scissor(Fe.copy(Ut).multiplyScalar(ie).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(v){p.setScissorTest(ot=v)},this.setOpaqueSort=function(v){je=v},this.setTransparentSort=function(v){qe=v},this.getClearColor=function(v){return v.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,V=!0){let F=0;if(v){let B=!1;if(re!==null){const Te=re.texture.format;B=m.has(Te)}if(B){const Te=re.texture.type,Ce=h.has(Te),Me=Ye.getClearColor(),De=Ye.getClearAlpha(),Ge=Me.r,Qe=Me.g,nt=Me.b;Ce?(w[0]=Ge,w[1]=Qe,w[2]=nt,w[3]=De,C.clearBufferuiv(C.COLOR,0,w)):(A[0]=Ge,A[1]=Qe,A[2]=nt,A[3]=De,C.clearBufferiv(C.COLOR,0,A))}else F|=C.COLOR_BUFFER_BIT}I&&(F|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(F|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&C.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Ot,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",dn,!1),Ye.dispose(),xe.dispose(),fe.dispose(),H.dispose(),de.dispose(),Y.dispose(),ye.dispose(),ae.dispose(),le.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",ni),Se.removeEventListener("sessionend",Ln),Vn.stop()};function Ot(v){v.preventDefault(),Pr("WebGLRenderer: Context Lost."),k=!0}function St(){Pr("WebGLRenderer: Context Restored."),k=!1;const v=N.autoReset,I=Ue.enabled,V=Ue.autoUpdate,F=Ue.needsUpdate,B=Ue.type;Re(),N.autoReset=v,Ue.enabled=I,Ue.autoUpdate=V,Ue.needsUpdate=F,Ue.type=B}function dn(v){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Sn(v){const I=v.target;I.removeEventListener("dispose",Sn),Na(I)}function Na(v){aa(v),H.remove(v)}function aa(v){const I=H.get(v).programs;I!==void 0&&(I.forEach(function(V){le.releaseProgram(V)}),v.isShaderMaterial&&le.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,V,F,B,Te){I===null&&(I=At);const Ce=B.isMesh&&B.matrixWorld.determinantAffine()<0,Me=Wn(v,I,V,F,B);p.setMaterial(F,Ce);let De=V.index,Ge=1;if(F.wireframe===!0){if(De=$.getWireframeAttribute(V),De===void 0)return;Ge=2}const Qe=V.drawRange,nt=V.attributes.position;let Ve=Qe.start*Ge,_t=(Qe.start+Qe.count)*Ge;Te!==null&&(Ve=Math.max(Ve,Te.start*Ge),_t=Math.min(_t,(Te.start+Te.count)*Ge)),De!==null?(Ve=Math.max(Ve,0),_t=Math.min(_t,De.count)):nt!=null&&(Ve=Math.max(Ve,0),_t=Math.min(_t,nt.count));const Gt=_t-Ve;if(Gt<0||Gt===1/0)return;ye.setup(B,F,Me,V,De);let Bt,wt=ue;if(De!==null&&(Bt=me.get(De),wt=J,wt.setIndex(Bt)),B.isMesh)F.wireframe===!0?(p.setLineWidth(F.wireframeLinewidth*Rt()),wt.setMode(C.LINES)):wt.setMode(C.TRIANGLES);else if(B.isLine){let Zt=F.linewidth;Zt===void 0&&(Zt=1),p.setLineWidth(Zt*Rt()),B.isLineSegments?wt.setMode(C.LINES):B.isLineLoop?wt.setMode(C.LINE_LOOP):wt.setMode(C.LINE_STRIP)}else B.isPoints?wt.setMode(C.POINTS):B.isSprite&&wt.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))wt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Zt=B._multiDrawStarts,Ae=B._multiDrawCounts,un=B._multiDrawCount,ht=De?me.get(De).bytesPerElement:1,gn=H.get(F).currentProgram.getUniforms();for(let S=0;S<un;S++)gn.setValue(C,"_gl_DrawID",S),wt.render(Zt[S]/ht,Ae[S])}else if(B.isInstancedMesh)wt.renderInstances(Ve,Gt,B.count);else if(V.isInstancedBufferGeometry){const Zt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ae=Math.min(V.instanceCount,Zt);wt.renderInstances(Ve,Gt,Ae)}else wt.render(Ve,Gt)};function sa(v,I,V){v.transparent===!0&&v.side===Rn&&v.forceSinglePass===!1?(v.side=bn,v.needsUpdate=!0,Si(v,I,V),v.side=$i,v.needsUpdate=!0,Si(v,I,V),v.side=Rn):Si(v,I,V)}this.compile=function(v,I,V=null){V===null&&(V=v),b=fe.get(V),b.init(I),_.push(b),V.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),v!==V&&v.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),b.setupLights();const F=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const Te=B.material;if(Te)if(Array.isArray(Te))for(let Ce=0;Ce<Te.length;Ce++){const Me=Te[Ce];sa(Me,V,B),F.add(Me)}else sa(Te,V,B),F.add(Te)}),b=_.pop(),F},this.compileAsync=function(v,I,V=null){const F=this.compile(v,I,V);return new Promise(B=>{function Te(){if(F.forEach(function(Ce){H.get(Ce).currentProgram.isReady()&&F.delete(Ce)}),F.size===0){B(v);return}setTimeout(Te,10)}tt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let jt=null;function ra(v){jt&&jt(v)}function ni(){Vn.stop()}function Ln(){Vn.start()}const Vn=new Gl;Vn.setAnimationLoop(ra),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(v){jt=v,Se.setAnimationLoop(v),v===null?Vn.stop():Vn.start()},Se.addEventListener("sessionstart",ni),Se.addEventListener("sessionend",Ln),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;G!==null&&G.renderStart(v,I);const V=Se.enabled===!0&&Se.isPresenting===!0,F=y!==null&&(re===null||V)&&y.begin(D,re);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(I),I=Se.getCamera()),v.isScene===!0&&v.onBeforeRender(D,v,I,re),b=fe.get(v,_.length),b.init(I),b.state.textureUnits=X.getTextureUnits(),_.push(b),Ht.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Mt.setFromProjectionMatrix(Ht,Ir,I.reversedDepth),ft=this.localClippingEnabled,mt=He.init(this.clippingPlanes,ft),R=xe.get(v,P.length),R.init(),P.push(R),Se.enabled===!0&&Se.isPresenting===!0){const Ce=D.xr.getDepthSensingMesh();Ce!==null&&Mi(Ce,I,-1/0,D.sortObjects)}Mi(v,I,0,D.sortObjects),R.finish(),D.sortObjects===!0&&R.sort(je,qe,I.reversedDepth),Nt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Nt&&Ye.addToRenderList(R,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),mt===!0&&He.beginShadows();const B=b.state.shadowsArray;if(Ue.render(B,v,I),mt===!0&&He.endShadows(),(F&&y.hasRenderPass())===!1){const Ce=R.opaque,Me=R.transmissive;if(b.setupLights(),I.isArrayCamera){const De=I.cameras;if(Me.length>0)for(let Ge=0,Qe=De.length;Ge<Qe;Ge++){const nt=De[Ge];mn(Ce,Me,v,nt)}Nt&&Ye.render(v);for(let Ge=0,Qe=De.length;Ge<Qe;Ge++){const nt=De[Ge];Ui(R,v,nt,nt.viewport)}}else Me.length>0&&mn(Ce,Me,v,I),Nt&&Ye.render(v),Ui(R,v,I)}re!==null&&W===0&&(X.updateMultisampleRenderTarget(re),X.updateRenderTargetMipmap(re)),F&&y.end(D),v.isScene===!0&&v.onAfterRender(D,v,I),ye.resetDefaultState(),pe=-1,oe=null,_.pop(),_.length>0?(b=_[_.length-1],X.setTextureUnits(b.state.textureUnits),mt===!0&&He.setGlobalState(D.clippingPlanes,b.state.camera)):b=null,P.pop(),P.length>0?R=P[P.length-1]:R=null,G!==null&&G.renderEnd()};function Mi(v,I,V,F){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLightProbeGrid)b.pushLightProbeGrid(v);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Mt.intersectsSprite(v)){F&&yt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Ht);const Ce=Y.update(v),Me=v.material;Me.visible&&R.push(v,Ce,Me,V,yt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Mt.intersectsObject(v))){const Ce=Y.update(v),Me=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),yt.copy(v.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),yt.copy(Ce.boundingSphere.center)),yt.applyMatrix4(v.matrixWorld).applyMatrix4(Ht)),Array.isArray(Me)){const De=Ce.groups;for(let Ge=0,Qe=De.length;Ge<Qe;Ge++){const nt=De[Ge],Ve=Me[nt.materialIndex];Ve&&Ve.visible&&R.push(v,Ce,Ve,V,yt.z,nt)}}else Me.visible&&R.push(v,Ce,Me,V,yt.z,null)}}const Te=v.children;for(let Ce=0,Me=Te.length;Ce<Me;Ce++)Mi(Te[Ce],I,V,F)}function Ui(v,I,V,F){const{opaque:B,transmissive:Te,transparent:Ce}=v;b.setupLightsView(V),mt===!0&&He.setGlobalState(D.clippingPlanes,V),F&&p.viewport(ke.copy(F)),B.length>0&&An(B,I,V),Te.length>0&&An(Te,I,V),Ce.length>0&&An(Ce,I,V),p.buffers.depth.setTest(!0),p.buffers.depth.setMask(!0),p.buffers.color.setMask(!0),p.setPolygonOffset(!1)}function mn(v,I,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[F.id]===void 0){const Ve=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[F.id]=new Qn(1,1,{generateMipmaps:!0,type:Ve?bi:Zn,minFilter:hi,samples:Math.max(4,T.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}const Te=b.state.transmissionRenderTarget[F.id],Ce=F.viewport||ke;Te.setSize(Ce.z*D.transmissionResolutionScale,Ce.w*D.transmissionResolutionScale);const Me=D.getRenderTarget(),De=D.getActiveCubeFace(),Ge=D.getActiveMipmapLevel();D.setRenderTarget(Te),D.getClearColor(gt),Oe=D.getClearAlpha(),Oe<1&&D.setClearColor(16777215,.5),D.clear(),Nt&&Ye.render(V);const Qe=D.toneMapping;D.toneMapping=Jn;const nt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),b.setupLightsView(F),mt===!0&&He.setGlobalState(D.clippingPlanes,F),An(v,V,F),X.updateMultisampleRenderTarget(Te),X.updateRenderTargetMipmap(Te),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let _t=0,Gt=I.length;_t<Gt;_t++){const Bt=I[_t],{object:wt,geometry:Zt,material:Ae,group:un}=Bt;if(Ae.side===Rn&&wt.layers.test(F.layers)){const ht=Ae.side;Ae.side=bn,Ae.needsUpdate=!0,oa(wt,V,F,Zt,Ae,un),Ae.side=ht,Ae.needsUpdate=!0,Ve=!0}}Ve===!0&&(X.updateMultisampleRenderTarget(Te),X.updateRenderTargetMipmap(Te))}D.setRenderTarget(Me,De,Ge),D.setClearColor(gt,Oe),nt!==void 0&&(F.viewport=nt),D.toneMapping=Qe}function An(v,I,V){const F=I.isScene===!0?I.overrideMaterial:null;for(let B=0,Te=v.length;B<Te;B++){const Ce=v[B],{object:Me,geometry:De,group:Ge}=Ce;let Qe=Ce.material;Qe.allowOverride===!0&&F!==null&&(Qe=F),Me.layers.test(V.layers)&&oa(Me,I,V,De,Qe,Ge)}}function oa(v,I,V,F,B,Te){v.onBeforeRender(D,I,V,F,B,Te),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(D,I,V,F,v,Te),B.transparent===!0&&B.side===Rn&&B.forceSinglePass===!1?(B.side=bn,B.needsUpdate=!0,D.renderBufferDirect(V,I,F,B,v,Te),B.side=$i,B.needsUpdate=!0,D.renderBufferDirect(V,I,F,B,v,Te),B.side=Rn):D.renderBufferDirect(V,I,F,B,v,Te),v.onAfterRender(D,I,V,F,B,Te)}function Si(v,I,V){I.isScene!==!0&&(I=At);const F=H.get(v),B=b.state.lights,Te=b.state.shadowsArray,Ce=B.state.version,Me=le.getParameters(v,B.state,Te,I,V,b.state.lightProbeGridArray),De=le.getProgramCacheKey(Me);let Ge=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;const Qe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=de.get(v.envMap||F.environment,Qe),F.envMapRotation=F.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Ge===void 0&&(v.addEventListener("dispose",Sn),Ge=new Map,F.programs=Ge);let nt=Ge.get(De);if(nt!==void 0){if(F.currentProgram===nt&&F.lightsStateVersion===Ce)return ca(v,Me),nt}else Me.uniforms=le.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,V,Me),v.onBeforeCompile(Me,D),nt=le.acquireProgram(Me,De),Ge.set(De,nt),F.uniforms=Me.uniforms;const Ve=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ve.clippingPlanes=He.uniform),ca(v,Me),F.needsLights=vs(v),F.lightsStateVersion=Ce,F.needsLights&&(Ve.ambientLightColor.value=B.state.ambient,Ve.lightProbe.value=B.state.probe,Ve.directionalLights.value=B.state.directional,Ve.directionalLightShadows.value=B.state.directionalShadow,Ve.spotLights.value=B.state.spot,Ve.spotLightShadows.value=B.state.spotShadow,Ve.rectAreaLights.value=B.state.rectArea,Ve.ltc_1.value=B.state.rectAreaLTC1,Ve.ltc_2.value=B.state.rectAreaLTC2,Ve.pointLights.value=B.state.point,Ve.pointLightShadows.value=B.state.pointShadow,Ve.hemisphereLights.value=B.state.hemi,Ve.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ve.spotLightMatrix.value=B.state.spotLightMatrix,Ve.spotLightMap.value=B.state.spotLightMap,Ve.pointShadowMatrix.value=B.state.pointShadowMatrix),F.lightProbeGrid=b.state.lightProbeGridArray.length>0,F.currentProgram=nt,F.uniformsList=null,nt}function Ni(v){if(v.uniformsList===null){const I=v.currentProgram.getUniforms();v.uniformsList=Ja.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function ca(v,I){const V=H.get(v);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function gs(v,I){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;M.setFromMatrixPosition(I.matrixWorld);for(let V=0,F=v.length;V<F;V++){const B=v[V];if(B.texture!==null&&B.boundingBox.containsPoint(M))return B}return null}function Wn(v,I,V,F,B){I.isScene!==!0&&(I=At),X.resetTextureUnits();const Te=I.fog,Ce=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,Me=re===null?D.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ft.workingColorSpace,De=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ge=de.get(F.envMap||Ce,De),Qe=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,nt=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ve=!!V.morphAttributes.position,_t=!!V.morphAttributes.normal,Gt=!!V.morphAttributes.color;let Bt=Jn;F.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Bt=D.toneMapping);const wt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Zt=wt!==void 0?wt.length:0,Ae=H.get(F),un=b.state.lights;if(mt===!0&&(ft===!0||v!==oe)){const We=v===oe&&F.id===pe;He.setState(F,v,We)}let ht=!1;F.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==un.state.version||Ae.outputColorSpace!==Me||B.isBatchedMesh&&Ae.batching===!1||!B.isBatchedMesh&&Ae.batching===!0||B.isBatchedMesh&&Ae.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ae.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ae.instancing===!1||!B.isInstancedMesh&&Ae.instancing===!0||B.isSkinnedMesh&&Ae.skinning===!1||!B.isSkinnedMesh&&Ae.skinning===!0||B.isInstancedMesh&&Ae.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ae.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ae.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ae.instancingMorph===!1&&B.morphTexture!==null||Ae.envMap!==Ge||F.fog===!0&&Ae.fog!==Te||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==He.numPlanes||Ae.numIntersection!==He.numIntersection)||Ae.vertexAlphas!==Qe||Ae.vertexTangents!==nt||Ae.morphTargets!==Ve||Ae.morphNormals!==_t||Ae.morphColors!==Gt||Ae.toneMapping!==Bt||Ae.morphTargetsCount!==Zt||!!Ae.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(ht=!0):(ht=!0,Ae.__version=F.version);let gn=Ae.currentProgram;ht===!0&&(gn=Si(F,I,B),G&&F.isNodeMaterial&&G.onUpdateProgram(F,gn,Ae));let S=!1,U=!1,z=!1;const K=gn.getUniforms(),q=Ae.uniforms;if(p.useProgram(gn.program)&&(S=!0,U=!0,z=!0),F.id!==pe&&(pe=F.id,U=!0),Ae.needsLights){const We=gs(b.state.lightProbeGridArray,B);Ae.lightProbeGrid!==We&&(Ae.lightProbeGrid=We,U=!0)}if(S||oe!==v){p.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),K.setValue(C,"projectionMatrix",v.projectionMatrix),K.setValue(C,"viewMatrix",v.matrixWorldInverse);const Le=K.map.cameraPosition;Le!==void 0&&Le.setValue(C,vt.setFromMatrixPosition(v.matrixWorld)),T.logarithmicDepthBuffer&&K.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&K.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),oe!==v&&(oe=v,U=!0,z=!0)}if(Ae.needsLights&&(un.state.directionalShadowMap.length>0&&K.setValue(C,"directionalShadowMap",un.state.directionalShadowMap,X),un.state.spotShadowMap.length>0&&K.setValue(C,"spotShadowMap",un.state.spotShadowMap,X),un.state.pointShadowMap.length>0&&K.setValue(C,"pointShadowMap",un.state.pointShadowMap,X)),B.isSkinnedMesh){K.setOptional(C,B,"bindMatrix"),K.setOptional(C,B,"bindMatrixInverse");const We=B.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),K.setValue(C,"boneTexture",We.boneTexture,X))}B.isBatchedMesh&&(K.setOptional(C,B,"batchingTexture"),K.setValue(C,"batchingTexture",B._matricesTexture,X),K.setOptional(C,B,"batchingIdTexture"),K.setValue(C,"batchingIdTexture",B._indirectTexture,X),K.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&K.setValue(C,"batchingColorTexture",B._colorsTexture,X));const ve=V.morphAttributes;if((ve.position!==void 0||ve.normal!==void 0||ve.color!==void 0)&&L.update(B,V,gn),(U||Ae.receiveShadow!==B.receiveShadow)&&(Ae.receiveShadow=B.receiveShadow,K.setValue(C,"receiveShadow",B.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(q.envMapIntensity.value=I.environmentIntensity),q.dfgLUT!==void 0&&(q.dfgLUT.value=ng()),U){if(K.setValue(C,"toneMappingExposure",D.toneMappingExposure),Ae.needsLights&&la(q,z),Te&&F.fog===!0&&Ie.refreshFogUniforms(q,Te),Ie.refreshMaterialUniforms(q,F,ie,ge,b.state.transmissionRenderTarget[v.id]),Ae.needsLights&&Ae.lightProbeGrid){const We=Ae.lightProbeGrid;q.probesSH.value=We.texture,q.probesMin.value.copy(We.boundingBox.min),q.probesMax.value.copy(We.boundingBox.max),q.probesResolution.value.copy(We.resolution)}Ja.upload(C,Ni(Ae),q,X)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ja.upload(C,Ni(Ae),q,X),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&K.setValue(C,"center",B.center),K.setValue(C,"modelViewMatrix",B.modelViewMatrix),K.setValue(C,"normalMatrix",B.normalMatrix),K.setValue(C,"modelMatrix",B.matrixWorld),F.uniformsGroups!==void 0){const We=F.uniformsGroups;for(let Le=0,vn=We.length;Le<vn;Le++){const En=We[Le];ae.update(En,gn),ae.bind(En,gn)}}return gn}function la(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function vs(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(v,I,V){const F=H.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),H.get(v.texture).__webglTexture=I,H.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){const V=H.get(v);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,V=0){re=v,ee=I,W=V;let F=null,B=!1,Te=!1;if(v){const Me=H.get(v);if(Me.__useDefaultFramebuffer!==void 0){p.bindFramebuffer(C.FRAMEBUFFER,Me.__webglFramebuffer),ke.copy(v.viewport),Fe.copy(v.scissor),ut=v.scissorTest,p.viewport(ke),p.scissor(Fe),p.setScissorTest(ut),pe=-1;return}else if(Me.__webglFramebuffer===void 0)X.setupRenderTarget(v);else if(Me.__hasExternalTextures)X.rebindTextures(v,H.get(v.texture).__webglTexture,H.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Qe=v.depthTexture;if(Me.__boundDepthTexture!==Qe){if(Qe!==null&&H.has(Qe)&&(v.width!==Qe.image.width||v.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(v)}}const De=v.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Te=!0);const Ge=H.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ge[I])?F=Ge[I][V]:F=Ge[I],B=!0):v.samples>0&&X.useMultisampledRTT(v)===!1?F=H.get(v).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[V]:F=Ge,ke.copy(v.viewport),Fe.copy(v.scissor),ut=v.scissorTest}else ke.copy(Be).multiplyScalar(ie).floor(),Fe.copy(Ut).multiplyScalar(ie).floor(),ut=ot;if(V!==0&&(F=ne),p.bindFramebuffer(C.FRAMEBUFFER,F)&&p.drawBuffers(v,F),p.viewport(ke),p.scissor(Fe),p.setScissorTest(ut),B){const Me=H.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+I,Me.__webglTexture,V)}else if(Te){const Me=I;for(let De=0;De<v.textures.length;De++){const Ge=H.get(v.textures[De]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+De,Ge.__webglTexture,V,Me)}}else if(v!==null&&V!==0){const Me=H.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Me.__webglTexture,V)}pe=-1},this.readRenderTargetPixels=function(v,I,V,F,B,Te,Ce,Me=0){if(!(v&&v.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=H.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){p.bindFramebuffer(C.FRAMEBUFFER,De);try{const Ge=v.textures[Me],Qe=Ge.format,nt=Ge.type;if(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Me),!T.textureFormatReadable(Qe)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!T.textureTypeReadable(nt)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-F&&V>=0&&V<=v.height-B&&C.readPixels(I,V,F,B,_e.convert(Qe),_e.convert(nt),Te)}finally{const Ge=re!==null?H.get(re).__webglFramebuffer:null;p.bindFramebuffer(C.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(v,I,V,F,B,Te,Ce,Me=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=H.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(I>=0&&I<=v.width-F&&V>=0&&V<=v.height-B){p.bindFramebuffer(C.FRAMEBUFFER,De);const Ge=v.textures[Me],Qe=Ge.format,nt=Ge.type;if(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Me),!T.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!T.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ve),C.bufferData(C.PIXEL_PACK_BUFFER,Te.byteLength,C.STREAM_READ),C.readPixels(I,V,F,B,_e.convert(Qe),_e.convert(nt),0);const _t=re!==null?H.get(re).__webglFramebuffer:null;p.bindFramebuffer(C.FRAMEBUFFER,_t);const Gt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await vd(C,Gt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ve),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Te),C.deleteBuffer(Ve),C.deleteSync(Gt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,V=0){const F=Math.pow(2,-V),B=Math.floor(v.image.width*F),Te=Math.floor(v.image.height*F),Ce=I!==null?I.x:0,Me=I!==null?I.y:0;X.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,Ce,Me,B,Te),p.unbindTexture()},this.copyTextureToTexture=function(v,I,V=null,F=null,B=0,Te=0){let Ce,Me,De,Ge,Qe,nt,Ve,_t,Gt;const Bt=v.isCompressedTexture?v.mipmaps[Te]:v.image;if(V!==null)Ce=V.max.x-V.min.x,Me=V.max.y-V.min.y,De=V.isBox3?V.max.z-V.min.z:1,Ge=V.min.x,Qe=V.min.y,nt=V.isBox3?V.min.z:0;else{const q=Math.pow(2,-B);Ce=Math.floor(Bt.width*q),Me=Math.floor(Bt.height*q),v.isDataArrayTexture?De=Bt.depth:v.isData3DTexture?De=Math.floor(Bt.depth*q):De=1,Ge=0,Qe=0,nt=0}F!==null?(Ve=F.x,_t=F.y,Gt=F.z):(Ve=0,_t=0,Gt=0);const wt=_e.convert(I.format),Zt=_e.convert(I.type);let Ae;I.isData3DTexture?(X.setTexture3D(I,0),Ae=C.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(X.setTexture2DArray(I,0),Ae=C.TEXTURE_2D_ARRAY):(X.setTexture2D(I,0),Ae=C.TEXTURE_2D),p.activeTexture(C.TEXTURE0),p.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,I.flipY),p.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),p.pixelStorei(C.UNPACK_ALIGNMENT,I.unpackAlignment);const un=p.getParameter(C.UNPACK_ROW_LENGTH),ht=p.getParameter(C.UNPACK_IMAGE_HEIGHT),gn=p.getParameter(C.UNPACK_SKIP_PIXELS),S=p.getParameter(C.UNPACK_SKIP_ROWS),U=p.getParameter(C.UNPACK_SKIP_IMAGES);p.pixelStorei(C.UNPACK_ROW_LENGTH,Bt.width),p.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Bt.height),p.pixelStorei(C.UNPACK_SKIP_PIXELS,Ge),p.pixelStorei(C.UNPACK_SKIP_ROWS,Qe),p.pixelStorei(C.UNPACK_SKIP_IMAGES,nt);const z=v.isDataArrayTexture||v.isData3DTexture,K=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){const q=H.get(v),ve=H.get(I),We=H.get(q.__renderTarget),Le=H.get(ve.__renderTarget);p.bindFramebuffer(C.READ_FRAMEBUFFER,We.__webglFramebuffer),p.bindFramebuffer(C.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let vn=0;vn<De;vn++)z&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,H.get(v).__webglTexture,B,nt+vn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,H.get(I).__webglTexture,Te,Gt+vn)),C.blitFramebuffer(Ge,Qe,Ce,Me,Ve,_t,Ce,Me,C.DEPTH_BUFFER_BIT,C.NEAREST);p.bindFramebuffer(C.READ_FRAMEBUFFER,null),p.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||H.has(v)){const q=H.get(v),ve=H.get(I);p.bindFramebuffer(C.READ_FRAMEBUFFER,te),p.bindFramebuffer(C.DRAW_FRAMEBUFFER,j);for(let We=0;We<De;We++)z?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.__webglTexture,B,nt+We):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,q.__webglTexture,B),K?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.__webglTexture,Te,Gt+We):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ve.__webglTexture,Te),B!==0?C.blitFramebuffer(Ge,Qe,Ce,Me,Ve,_t,Ce,Me,C.COLOR_BUFFER_BIT,C.NEAREST):K?C.copyTexSubImage3D(Ae,Te,Ve,_t,Gt+We,Ge,Qe,Ce,Me):C.copyTexSubImage2D(Ae,Te,Ve,_t,Ge,Qe,Ce,Me);p.bindFramebuffer(C.READ_FRAMEBUFFER,null),p.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else K?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(Ae,Te,Ve,_t,Gt,Ce,Me,De,wt,Zt,Bt.data):I.isCompressedArrayTexture?C.compressedTexSubImage3D(Ae,Te,Ve,_t,Gt,Ce,Me,De,wt,Bt.data):C.texSubImage3D(Ae,Te,Ve,_t,Gt,Ce,Me,De,wt,Zt,Bt):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Te,Ve,_t,Ce,Me,wt,Zt,Bt.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Te,Ve,_t,Bt.width,Bt.height,wt,Bt.data):C.texSubImage2D(C.TEXTURE_2D,Te,Ve,_t,Ce,Me,wt,Zt,Bt);p.pixelStorei(C.UNPACK_ROW_LENGTH,un),p.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht),p.pixelStorei(C.UNPACK_SKIP_PIXELS,gn),p.pixelStorei(C.UNPACK_SKIP_ROWS,S),p.pixelStorei(C.UNPACK_SKIP_IMAGES,U),Te===0&&I.generateMipmaps&&C.generateMipmap(Ae),p.unbindTexture()},this.initRenderTarget=function(v){H.get(v).__webglFramebuffer===void 0&&X.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?X.setTextureCube(v,0):v.isData3DTexture?X.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?X.setTexture2DArray(v,0):X.setTexture2D(v,0),p.unbindTexture()},this.resetState=function(){ee=0,W=0,re=null,p.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}}const ag=3.5,sg=7,Xo=.55,Ko=3.1,rg=2,og=3.5,jo=2.2,cg=.9,$o=.6,Ga=1.8,lg=3,qo=7.5;class dg{constructor(e,t){this.h=t,this.delay=7,this.phase="idle",this.t=0,this.campT=0,this.anchor=new ce(0,-999,0),this.pos=new ce,this.ground=0,this.cloud=new kn,this.cloudMat=new ln({color:3488328,roughness:1,flatShading:!0,transparent:!0,opacity:0}),this.ringMat=new cn({color:2106414,transparent:!0,opacity:0,depthWrite:!1}),this.bolt=new kn,this.boltMat=new cn({color:16774824}),this.glowMat=new cn({color:16769357,transparent:!0,opacity:.45,depthWrite:!1}),this.perch=!1;const i=new Ai(1,1);for(const[a,r,o,c]of[[0,0,0,1.5],[1.4,-.2,.3,1.1],[-1.3,-.1,-.2,1.2],[.3,.5,-.9,1],[-.4,-.3,1,.9]]){const l=new pt(i,this.cloudMat);l.position.set(a,r,o),l.scale.setScalar(c),this.cloud.add(l)}this.cloud.visible=!1,e.add(this.cloud),this.ring=new pt(new Il(Ga*.15,Ga,40),this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.renderOrder=2,this.ring.visible=!1,e.add(this.ring);const s=new Cn(1,1,1);for(let a=0;a<6;a++){const r=new pt(s,this.boltMat),o=new pt(s,this.glowMat);r.add(o),o.scale.set(3,3,1),this.bolt.add(r)}this.bolt.visible=!1,e.add(this.bolt)}info(){return{phase:this.phase,x:this.pos.x,z:this.pos.z}}reset(){this.phase="idle",this.campT=0,this.anchor.set(0,-999,0),this.cloud.visible=this.ring.visible=this.bolt.visible=!1}update(e,t){if(this.t+=e,this.phase==="idle"){const i=this.h.perched?.()??!1;Math.hypot(t.x-this.anchor.x,t.z-this.anchor.z)>(i?sg:ag)?(this.anchor.copy(t),this.campT=0):(this.campT+=e)>=this.delay*(i?Xo:1)&&this.begin(t,i);return}if(this.phase==="gather"){const i=t.x-this.pos.x,s=t.z-this.pos.z,a=Math.hypot(i,s),r=Math.min(a,lg*e);a>.001&&(this.pos.x+=i/a*r,this.pos.z+=s/a*r),this.ground=this.h.impactAt(this.pos.x,this.pos.z);const o=Math.min(1,this.t/jo);this.cloudMat.opacity=.95*o,this.ringMat.color.setHex(2106414),this.ringMat.opacity=.35*o,this.t>=jo&&(this.phase="lock",this.t=0)}else if(this.phase==="lock"){const i=Math.sin(this.t*(10+this.t*30))>0;this.ringMat.color.setHex(i?16769357:16751130),this.ringMat.opacity=.75,this.t>=cg&&this.fire()}else this.phase==="flash"&&(this.bolt.visible=this.t<.18&&Math.floor(this.t*40)%3!==2,this.cloudMat.opacity=.95*Math.max(0,1-this.t/$o),this.ringMat.opacity=.6*Math.max(0,1-this.t/.3),this.t>=$o&&(this.cloud.visible=this.ring.visible=this.bolt.visible=!1,this.phase="idle",this.campT=Math.max(0,this.delay*(this.perch?Xo:1)-(this.perch?rg:og))));this.cloud.position.set(this.pos.x,this.ground+qo+Math.sin(this.t*2)*.15,this.pos.z),this.cloud.rotation.y+=e*.3,this.ring.position.set(this.pos.x,this.ground+.06,this.pos.z)}begin(e,t=!1){this.perch=t,this.ring.scale.setScalar(t?Ko/Ga:1),this.phase="gather",this.t=0,this.pos.copy(e),this.ground=this.h.impactAt(e.x,e.z),this.cloud.visible=this.ring.visible=!0,this.h.gather(e.x,e.z)}fire(){this.phase="flash",this.t=0;const e=this.ground+qo-.8,t=this.bolt.children.length,i=[];for(let s=0;s<=t;s++){const a=s/t,r=s===0||s===t?0:.9;i.push(new ce(this.pos.x+(Math.random()-.5)*r,e+(this.ground-e)*a,this.pos.z+(Math.random()-.5)*r))}this.bolt.children.forEach((s,a)=>{const r=i[a],o=i[a+1];s.position.copy(r).add(o).multiplyScalar(.5),s.lookAt(o),s.scale.set(.16,.16,r.distanceTo(o)+.1)}),this.bolt.visible=!0,this.h.strike(this.pos.x,this.ground,this.pos.z,this.perch?Ko:Ga)}}class ug extends Dl{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Cn;e.deleteAttribute("uv");const t=new ln({side:bn}),i=new ln,s=new Ul(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new pt(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new yn(e,i,6),o=new Da;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const c=new pt(e,Oi(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new pt(e,Oi(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const d=new pt(e,Oi(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const u=new pt(e,Oi(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new pt(e,Oi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const g=new pt(e,Oi(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Oi(n){return new wr({color:0,emissive:16777215,emissiveIntensity:n})}const ma=new ce;function Pn(n,e,t,i,s,a){const r=2*Math.PI*s/4,o=Math.max(a-2*s,0),c=Math.PI/4;ma.copy(e),ma[i]=0,ma.normalize();const l=.5*r/(r+o),d=1-ma.angleTo(n)/c;return Math.sign(ma[t])===1?d*l:o/(r+o)+l+l*(1-d)}class ps extends Cn{constructor(e=1,t=1,i=1,s=2,a=.1){const r=s*2+1;if(a=Math.min(e/2,t/2,i/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:a},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new ce,l=new ce,d=new ce(e,t,i).divideScalar(2).subScalar(a),u=this.attributes.position.array,f=this.attributes.normal.array,g=this.attributes.uv.array,x=u.length/6,E=new ce,m=.5/r;for(let h=0,w=0;h<u.length;h+=3,w+=2)switch(c.fromArray(u,h),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[h+0]=d.x*Math.sign(c.x)+l.x*a,u[h+1]=d.y*Math.sign(c.y)+l.y*a,u[h+2]=d.z*Math.sign(c.z)+l.z*a,f[h+0]=l.x,f[h+1]=l.y,f[h+2]=l.z,Math.floor(h/x)){case 0:E.set(1,0,0),g[w+0]=Pn(E,l,"z","y",a,i),g[w+1]=1-Pn(E,l,"y","z",a,t);break;case 1:E.set(-1,0,0),g[w+0]=1-Pn(E,l,"z","y",a,i),g[w+1]=1-Pn(E,l,"y","z",a,t);break;case 2:E.set(0,1,0),g[w+0]=1-Pn(E,l,"x","z",a,e),g[w+1]=Pn(E,l,"z","x",a,i);break;case 3:E.set(0,-1,0),g[w+0]=1-Pn(E,l,"x","z",a,e),g[w+1]=1-Pn(E,l,"z","x",a,i);break;case 4:E.set(0,0,1),g[w+0]=1-Pn(E,l,"x","y",a,e),g[w+1]=1-Pn(E,l,"y","x",a,t);break;case 5:E.set(0,0,-1),g[w+0]=Pn(E,l,"x","y",a,e),g[w+1]=1-Pn(E,l,"y","x",a,t);break}}static fromJSON(e){return new ps(e.width,e.height,e.depth,e.segments,e.radius)}}function ia(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),a={},r={},o=n[0].morphTargetsRelative,c=new ta;let l=0;for(let d=0;d<n.length;++d){const u=n[d];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.morphAttributes[g])}if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,d),l+=g}}if(t){let d=0;const u=[];for(let f=0;f<n.length;++f){const g=n[f].index;for(let x=0;x<g.count;++x)u.push(g.getX(x)+d);d+=n[f].attributes.position.count}c.setIndex(u)}for(const d in a){const u=Yo(a[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let f=0;f<u;++f){const g=[];for(let E=0;E<r[d].length;++E)g.push(r[d][E][f]);const x=Yo(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(x)}}}return c}function Yo(n){let e,t,i,s=-1,a=0;for(let l=0;l<n.length;++l){const d=n[l];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*t}const r=new e(a),o=new en(r,t,i);let c=0;for(let l=0;l<n.length;++l){const d=n[l];if(d.isInterleavedBufferAttribute){const u=c/t;for(let f=0,g=d.count;f<g;f++)for(let x=0;x<t;x++){const E=d.getComponent(f,x);o.setComponent(f+u,x,E)}}else r.set(d.array,c);c+=d.count*t}return s!==void 0&&(o.gpuType=s),o}function Zo(n,e){if(e===Cu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ar||e===Nl){let t=n.getIndex();if(t===null){const r=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===ar)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=n.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}const $l={skyTop:3114736,skyBottom:15135743,ground:6076508,fog:14478591};function fg(n,e=$l){const t=new URLSearchParams(location.search).get("aa"),i=screen.width*screen.height<=1600*900,s=new ig({antialias:t!==null?t==="1":devicePixelRatio<1.5&&(i||Lu()),alpha:!1,powerPreference:"high-performance"});qn.guess(s),s.debug.checkShaderErrors=!1,s.shadowMap.enabled=qn.preset.shadows,s.shadowMap.type=wa,s.outputColorSpace=tn,s.toneMapping=Tr,s.toneMappingExposure=1,n.appendChild(s.domElement);const a=new Dl;a.fog=new Pu(e.fog,55,230);const r=hg(e.skyTop,e.fog);a.add(r);const c=new or(s).fromScene(new ug,.04).texture;a.environmentIntensity=.45;const l=new Iu(12574975,16773336,.9);a.add(l);const d=x=>{const E=x.name==="high";a.environment=E?c:null,l.intensity=E?.9:1.5};d(qn.preset);const u=new kl(16773596,3);u.position.set(25,45,18),u.castShadow=qn.preset.shadows,u.shadow.mapSize.setScalar(qn.preset.shadowMap||1024);const f=u.shadow.camera;f.left=-18,f.right=18,f.top=18,f.bottom=-18,f.near=1,f.far=140,u.shadow.bias=-4e-4,u.shadow.normalBias=.03,a.add(u,u.target),e.cloudSea&&pg(a),gg(a);const g=u.position.clone();return qn.onChange(x=>{const E=s.shadowMap.enabled,m=a.environment!==null;d(x),s.shadowMap.enabled=x.shadows,u.castShadow=x.shadows,x.shadows&&u.shadow.mapSize.x!==x.shadowMap&&(u.shadow.map?.dispose(),u.shadow.map=null,u.shadow.mapSize.setScalar(x.shadowMap)),(E!==x.shadows||m!==(a.environment!==null))&&a.traverse(h=>{const w=h.material;for(const A of w?Array.isArray(w)?w:[w]:[])A.needsUpdate=!0})}),{renderer:s,scene:a,sun:u,followShadow(x){u.position.copy(x).add(g),u.target.position.copy(x),r.position.copy(x)},setSky(x,E){const m=r.material.uniforms;m.top.value.setHex(x),m.hor.value.setHex(E),a.fog.color.setHex(E)},shadowArea(x,E){u.position.copy(x).add(g),u.target.position.copy(x),r.position.copy(x),f.left=-E,f.right=E,f.top=E,f.bottom=-E,f.updateProjectionMatrix()}}}function hg(n,e){const t=new ei({uniforms:{top:{value:new Ke(n)},hor:{value:new Ke(e)}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:["uniform vec3 top; uniform vec3 hor; varying vec3 vDir;","void main(){ float k = smoothstep(0.0, 0.55, vDir.y); gl_FragColor = vec4(mix(hor, top, pow(k, 0.8)), 1.0);","#include <tonemapping_fragment>","#include <colorspace_fragment>","}"].join(`
`),side:bn,depthWrite:!1,fog:!1}),i=new pt(new Ki(420,32,16),t);return i.renderOrder=1,i.frustumCulled=!1,i}const ql=new wr({color:16777215,emissive:14543359,emissiveIntensity:.55});function Qa(n,e){const t=new yn(new Ai(1,1),ql,e.length),i=new Mn;e.forEach((s,a)=>t.setMatrixAt(a,i.compose(s.p,new Ua,new ce(s.r,s.r*.75,s.r)))),n.add(t)}function pg(n){const e=new pt(new xi(8e3,8e3),ql);e.rotation.x=-Math.PI/2,e.position.y=Yl,n.add(e)}const Yl=-40;function mg(n,e,t=!0){const i=[],s=[],a=[],r=(o,c)=>o+Math.random()*(c-o);for(const o of e){if(t)for(let c=0;c<14;c++)i.push({p:new ce(o.x+r(-140,140),Yl+r(0,4),o.z+r(-20,20)),r:r(9,16)});for(let c=0;c<2;c++){const l=Math.random()<.5?-1:1,d=o.x+l*r(7,18),u=o.y-r(6,14),f=o.z+r(-8,8);for(let g=0;g<3+(Math.random()*2|0);g++)s.push({p:new ce(d+r(-2.5,2.5),u+r(-.6,.6),f+r(-1.5,1.5)),r:r(1.6,2.8)})}if(Math.random()<.5){const c=o.x+r(-90,90),l=o.y+r(30,55),d=o.z+r(-30,30);for(let u=0;u<5;u++)a.push({p:new ce(c+(u-2)*4.5,l+r(0,2),d+r(0,3)),r:r(4,7)})}}i.length&&Qa(n,i),Qa(n,s),a.length&&Qa(n,a)}function gg(n){const e=[];for(let t=0;t<14;t++){const i=Math.random()*Math.PI*2,s=90+Math.random()*90,a=Math.cos(i)*s,r=Math.sin(i)*s-40,o=30+Math.random()*35,c=4+(Math.random()*4|0);for(let l=0;l<c;l++){const d=4+Math.random()*4;e.push({p:new ce(a+(l-c/2)*4.5,o+Math.random()*3-(l===0||l===c-1?1.5:0),r+Math.random()*4),r:d})}}Qa(n,e)}const Jo=new Map,Qo=new Map;function Is(n,e){const t=`${n.x}|${n.y}|${n.z}`;let i=Jo.get(t);if(!i){const a=Math.min(.18,Math.min(n.x,n.y,n.z)*.2);i=new ps(n.x,n.y,n.z,2,a),Jo.set(t,i)}const s=new pt(i,Zl(e));return s.castShadow=s.receiveShadow=!0,s}function Zl(n){let e=Qo.get(n);return e||(e=new ln({color:n,roughness:.32}),Qo.set(n,e)),e}function vg(n){const e=n.attributes.position,t=n.attributes.normal,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){const a=Math.abs(t.getX(s)),r=Math.abs(t.getY(s)),o=Math.abs(t.getZ(s)),c=e.getX(s),l=e.getY(s),d=e.getZ(s);r>=a&&r>=o?(i[s*2]=c,i[s*2+1]=d):a>=o?(i[s*2]=d,i[s*2+1]=l):(i[s*2]=c,i[s*2+1]=l)}n.setAttribute("uv",new en(i,2))}function ec(n,e,t=!1){const i=new Map;for(const s of e){s.updateWorldMatrix(!0,!1);const a=s.geometry.clone().applyMatrix4(s.matrixWorld);t&&!s.userData.ownUV&&vg(a);const r=s.material;i.has(r)||i.set(r,[]),i.get(r).push(a),s.removeFromParent()}for(const[s,a]of i){const r=new pt(ia(a),s);r.castShadow=r.receiveShadow=!0,n.add(r),a.forEach(o=>o.dispose())}}const os={player:{value:new ce(0,-999,0)},cam:{value:new ce}},tc=1.6,xg=.5,nc=new Map;function Jl(n){let e=nc.get(n);return e||(e=n.clone(),e.onBeforeCompile=t=>{t.uniforms.uOccP=os.player,t.uniforms.uOccC=os.cam,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOccW;`).replace("#include <project_vertex>",`#include <project_vertex>
vOccW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOccW;
uniform vec3 uOccP, uOccC;
float occBayer(vec2 p) {
  int x = int(mod(p.x, 4.0)), y = int(mod(p.y, 4.0)), i = x + y * 4;
  int b[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
  return (float(b[i]) + 0.5) / 16.0;
}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{
  vec3 seg = uOccP - uOccC;
  float L = length(seg);
  float s = dot(vOccW - uOccC, seg / L);
  // только то, что ближе к камере, чем игрок (минус 0,8 м — пол под ногами не трогаем)
  if (s > 0.0 && s < L - 0.8) {
    float d = distance(vOccW, uOccC + seg / L * s);
    float k = ${xg.toFixed(2)} * smoothstep(${tc.toFixed(2)}, ${(tc*.55).toFixed(2)}, d);
    if (occBayer(gl_FragCoord.xy) < k) discard;
  }
}`)},e.customProgramCacheKey=()=>"occl",nc.set(n,e),e)}function _g(n,e){os.player.value.set(n.x,n.y+1,n.z),os.cam.value.set(e.x,e.y,e.z)}const bg={grass:4,dirt:3,stone:2.5,planks:1,bark:1.5,leaves:2,wood:1.2,sand:5,sandstone:3,palmbark:1.2,palmleaf:1.6,cactus:1.2};function Mg(n,e){return new Promise(t=>{const i=new Image;i.onload=()=>{const s=document.createElement("canvas");s.width=s.height=16;const a=s.getContext("2d");a.drawImage(i,0,0,16,16);const r=a.getImageData(0,0,16,16).data;let o=0,c=0,l=0;for(let g=0;g<r.length;g+=4)o+=r[g],c+=r[g+1],l+=r[g+2];const d=r.length/4,u=new Ke().setRGB(o/d/255,c/d/255,l/d/255,tn),f=new rs(i);f.colorSpace=tn,f.wrapS=f.wrapT=Di,f.repeat.setScalar(1/bg[n]),f.anisotropy=e,f.needsUpdate=!0,t({tex:f,mean:u})},i.onerror=()=>t(null),i.src=`./assets/tex/${n}.webp?v=mx8p0wag`})}async function Sg(n,e=4){const t=[...new Set(Object.values(n))],i=new Map;await Promise.all(t.map(async s=>{const a=await Mg(s,e);a&&i.set(s,a)}));for(const[s,a]of Object.entries(n)){const r=i.get(a);if(!r)continue;const o=Number(s),c=new Ke(o),l=new Ke(Math.max(.2,c.r/Math.max(.02,r.mean.r)),Math.max(.2,c.g/Math.max(.02,r.mean.g)),Math.max(.2,c.b/Math.max(.02,r.mean.b))),d=Zl(o);for(const u of[d,Jl(d)])u.map=r.tex,u.color.copy(l),u.roughness=.6,u.needsUpdate=!0}}const Ql={skin:16175162,shirt:2060256,pants:3453770,shoes:3453770,sleeve:0,hair:"none",face:"smile"},O=.5,oi=2*O,ga=2*O,es=.6*O,Ra=1.2*O,ed=.24*O,dr=.035,ic=new Map;function vi(n,e){let t=ic.get(n);return t||(t=e(),ic.set(n,t)),t}const bt=(n,e,t,i)=>vi(`b${n}|${e}|${t}|${i}`,()=>new ps(n,e,t,2,i));function Eg(){return vi("cylhead",()=>{const n=es,e=Ra,t=ed,i=[new Kt(0,-e/2)],s=10;for(let a=0;a<=s;a++){const r=-Math.PI/2+a/s*(Math.PI/2);i.push(new Kt(n-t+Math.cos(r)*t,-e/2+t+Math.sin(r)*t))}for(let a=0;a<=s;a++){const r=a/s*(Math.PI/2);i.push(new Kt(n-t+Math.cos(r)*t,e/2-t+Math.sin(r)*t))}return i.push(new Kt(0,e/2)),new Uu(i,48)})}const ac=new Map;function td(n){let e=ac.get(n);if(e)return e;const t=document.createElement("canvas");t.width=t.height=256;const i=t.getContext("2d"),s="#151515";if(i.fillStyle=s,i.strokeStyle=s,i.lineCap="round",i.lineJoin="round",n==="cool")i.beginPath(),i.roundRect(46,84,164,40,14),i.fill(),i.fillStyle="rgba(255,255,255,0.55)",i.fillRect(64,92,30,7);else for(const a of[92,164])i.fillStyle=s,i.beginPath(),i.ellipse(a,100,13,21,0,0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(a-4,92,5,0,Math.PI*2),i.fill();return i.fillStyle=s,i.lineWidth=11,i.beginPath(),n==="grin"||n==="happy"?(i.moveTo(80,146),i.quadraticCurveTo(128,214,176,146),i.closePath(),i.fillStyle=n==="grin"?"#fff":"#7a2430",i.fill(),i.stroke()):(i.arc(128,132,46,.22*Math.PI,.78*Math.PI),i.stroke()),e=new zn(t),e.colorSpace=tn,e.anisotropy=4,ac.set(n,e),e}const sc=new Map;function Tg(n){let e=sc.get(n);return e||(e=new ln({color:n,roughness:.45}),sc.set(n,e)),e}function dt(n,e,t=0,i=0,s=0){const a=new pt(n,Tg(e));return a.position.set(t,i,s),a.castShadow=!0,a}function rc(n,e,t){const i=new kn,s=O*.97,a=Math.max(0,Math.min(oi,t));return a<oi&&i.add(dt(bt(s,oi-a,O,dr),n,0,-(oi-a)/2)),a>0&&i.add(dt(bt(s,a,O,dr),e,0,-oi+a/2)),i}function wg(n){const e=new Map;n.updateMatrixWorld(!0),n.traverse(i=>{const s=i;if(!s.isMesh)return;const a=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();a.applyMatrix4(s.matrix);for(const o of Object.keys(a.attributes))o!=="position"&&o!=="normal"&&a.deleteAttribute(o);const r=s.material;e.has(r)||e.set(r,[]),e.get(r).push(a)});const t=new kn;for(const[i,s]of e){const a=new pt(ia(s),i);a.castShadow=!0,t.add(a)}return t}function yg(n,e,t){const i=new kn,s=Ra/2;switch(n){case"short":i.add(dt(bt(1.36*O,.42*O,1.36*O,.18),e,0,s-.02)),i.add(dt(bt(1.36*O,.7*O,.36*O,.14),e,0,s-.25*O,-.52*O));break;case"spiky":i.add(dt(bt(1.34*O,.36*O,1.34*O,.16),e,0,s-.02));for(let a=0;a<7;a++){const r=a/7*Math.PI*2,o=dt(vi("spike",()=>new Nu(.2*O,.6*O,5)),e,Math.cos(r)*.35*O,s+.3*O,Math.sin(r)*.35*O-.05);o.rotation.set(Math.sin(r)*.5,0,-Math.cos(r)*.5),i.add(o)}break;case"long":i.add(dt(bt(1.4*O,.44*O,1.4*O,.2),e,0,s-.02)),i.add(dt(bt(1.42*O,1.9*O,.42*O,.16),e,0,s-.95*O,-.52*O));for(const a of[-.6,.6])i.add(dt(bt(.24*O,1.1*O,1*O,.1),e,a*O,s-.55*O,-.1*O));break;case"ponytail":i.add(dt(bt(1.4*O,.44*O,1.4*O,.2),e,0,s-.02)),i.add(dt(bt(1.42*O,.8*O,.4*O,.14),e,0,s-.35*O,-.52*O)),i.add(dt(bt(.3*O,.3*O,.3*O,.1),t,0,s+.05*O,-.8*O)),i.add(dt(bt(.42*O,1.3*O,.42*O,.16),e,0,s-.6*O,-.95*O));break;case"pigtails":i.add(dt(bt(1.4*O,.44*O,1.4*O,.2),e,0,s-.02)),i.add(dt(bt(1.42*O,.8*O,.4*O,.14),e,0,s-.35*O,-.52*O));for(const a of[-1,1])i.add(dt(bt(.3*O,.3*O,.3*O,.1),t,a*.78*O,s-.1*O,-.25*O)),i.add(dt(bt(.4*O,1.1*O,.4*O,.16),e,a*.95*O,s-.65*O,-.25*O));break;case"bun":i.add(dt(bt(1.38*O,.42*O,1.38*O,.2),e,0,s-.02)),i.add(dt(bt(1.4*O,.6*O,.38*O,.14),e,0,s-.25*O,-.52*O)),i.add(dt(vi("bun",()=>new Ki(.4*O,16,10)),e,0,s+.45*O,-.15*O)),i.add(dt(bt(.7*O,.14*O,.7*O,.05),t,0,s+.18*O,-.15*O));break;case"bob":i.add(dt(bt(1.44*O,.46*O,1.44*O,.2),e,0,s-.02)),i.add(dt(bt(1.46*O,1*O,.42*O,.16),e,0,s-.45*O,-.52*O));for(const a of[-.62,.62])i.add(dt(bt(.26*O,.95*O,1.1*O,.1),e,a*O,s-.42*O,-.05*O));i.add(dt(bt(1.3*O,.3*O,.2*O,.08),e,0,s-.12*O,.62*O));break;case"bow":i.add(dt(bt(1.4*O,.44*O,1.4*O,.2),e,0,s-.02)),i.add(dt(bt(1.42*O,1.9*O,.42*O,.16),e,0,s-.95*O,-.52*O));for(const a of[-.6,.6])i.add(dt(bt(.24*O,1.1*O,1*O,.1),e,a*O,s-.55*O,-.1*O));for(const a of[-1,1])i.add(dt(bt(.45*O,.4*O,.2*O,.12),t,a*.32*O,s+.28*O,.1*O));i.add(dt(bt(.2*O,.22*O,.22*O,.06),t,0,s+.28*O,.1*O));break;case"cap":i.add(dt(bt(1.4*O,.5*O,1.4*O,.22),t,0,s+.05)),i.add(dt(bt(1.1*O,.08*O,.7*O,.03),t,0,s-.12*O,.85*O));break;case"beanie":i.add(dt(vi("beanie",()=>new Ki(.72*O,24,12,0,Math.PI*2,0,Math.PI/2)),t,0,s-.12*O)),i.add(dt(vi("pom",()=>new Ki(.18*O,12,8)),t,0,s+.62*O));break}return i}const oc=new Map;function Ag(n){let e=oc.get(n);if(e)return e;const t=document.createElement("canvas");t.width=512,t.height=256;const i=t.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,512,256),i.drawImage(td(n).image,0,0,256,256);const s=new zn(t);return s.colorSpace=tn,s.anisotropy=4,e=new ln({map:s,vertexColors:!0,roughness:.45}),oc.set(n,e),e}const Rg=new Du(.8,20),Cg=(()=>{const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,32);return t.addColorStop(0,"rgba(0,0,0,.45)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new cn({map:new zn(n),transparent:!0,depthWrite:!1})})(),ds=class ds{constructor(e=Ql,t=!1){this.root=new kn,this.body=new fi,this.torso=new fi,this.armL=new fi,this.armR=new fi,this.legL=new fi,this.legR=new fi,this.head=new fi,this.state="idle",this.t=Math.random()*10,this.cur={arm:0,leg:0,armUp:0,bob:0,lean:0},this.cheap=t;const i=e.shoes??2829104,s=e.sleeve??.35;this.root.add(this.body);for(const[l,d]of[[this.legL,-.5*O],[this.legR,.5*O]])l.position.set(d,oi,0),l.add(rc(e.pants,i,.32*O)),this.body.add(l);this.torso.position.y=oi,this.body.add(this.torso),this.torso.add(dt(bt(2*O,ga,O,dr),e.shirt,0,ga/2));for(const[l,d]of[[this.armL,-1.5*O],[this.armR,1.5*O]]){l.position.set(d,ga-.25*O,0);const u=rc(e.shirt,e.skin,oi*(1-s));u.position.y=.25*O,l.add(u),this.torso.add(l)}this.head.position.y=ga;const a=.11*O;this.head.add(dt(vi("neck",()=>new Nn(.15*O,.15*O,a+.06,20)),e.skin,0,a/2));const r=a+Ra/2;this.head.add(dt(Eg(),e.skin,0,r));const o=new pt(vi("face",()=>new Nn(es+.003,es+.003,Ra-2*ed+.08,32,1,!0,-.85,1.7)),new ln({map:td(e.face??"smile"),transparent:!0,roughness:.5,depthWrite:!1}));o.position.y=r,o.userData.face=!0,this.head.add(o);const c=wg(yg(e.hair??"none",e.hairColor??3810324,e.hat??14168378));if(c.scale.setScalar(es/(.62*O)),c.position.y=r,this.head.add(c),this.torso.add(this.head),this.skin(e,!t),t){const l=new pt(Rg,Cg);l.rotation.x=-Math.PI/2,l.position.y=.03,l.renderOrder=1,this.root.add(l)}}skin(e,t){const i=[this.body,this.torso,this.legL,this.legR,this.armL,this.armR,this.head];this.root.updateMatrixWorld(!0);const s=[],a=new Ke,r=[];this.body.traverse(c=>{c.isMesh&&r.push(c)});for(const c of r){let l=c.parent;for(;l&&!i.includes(l);)l=l.parent;const d=i.indexOf(l),u=(c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone()).applyMatrix4(c.matrixWorld),f=u.attributes.position.count,g=c.userData.face===!0;a.copy(g?new Ke(e.skin):c.material.color);const x=new Float32Array(f*3),E=new Float32Array(f*2),m=new Uint16Array(f*4),h=new Float32Array(f*4),w=g?u.attributes.uv:null;for(let A=0;A<f;A++)x[A*3]=a.r,x[A*3+1]=a.g,x[A*3+2]=a.b,w?(E[A*2]=w.getX(A)*.5,E[A*2+1]=w.getY(A)):(E[A*2]=.75,E[A*2+1]=.5),m[A*4]=d,h[A*4]=1;for(const A of Object.keys(u.attributes))A!=="position"&&A!=="normal"&&u.deleteAttribute(A);u.setAttribute("color",new en(x,3)),u.setAttribute("uv",new en(E,2)),u.setAttribute("skinIndex",new en(m,4)),u.setAttribute("skinWeight",new en(h,4)),s.push(u),c.removeFromParent()}const o=new sr(ia(s),Ag(e.face??"smile"));s.forEach(c=>c.dispose()),o.castShadow=t,this.root.add(o),this.root.updateMatrixWorld(!0),o.bind(new rr(i))}setModel(e){const t=[this.body,this.torso,this.legL,this.legR,this.armL,this.armR,this.head];for(const a of[...this.root.children]){const r=a;r.isSkinnedMesh&&(r.skeleton.dispose(),this.root.remove(r))}for(const a of t)for(const r of[...a.children])r.userData.extra&&a.remove(r);for(const a of t)a.rotation.set(0,0,0);this.body.position.set(0,0,0);const i=e.pivots;this.legL.position.copy(i.legL),this.legR.position.copy(i.legR),this.torso.position.copy(i.torso),this.armL.position.subVectors(i.armL,i.torso),this.armR.position.subVectors(i.armR,i.torso),this.head.position.subVectors(i.head,i.torso);const s=new sr(e.geo,e.mat);s.castShadow=!this.cheap,s.frustumCulled=!1,this.root.add(s),this.root.updateMatrixWorld(!0),s.bind(new rr(t));for(const a of e.extras){const r=new pt(a.geo,a.mat);r.userData.extra=!0,r.renderOrder=2,{body:this.body,torso:this.torso,legL:this.legL,legR:this.legR,armL:this.armL,armR:this.armR,head:this.head}[a.bone].add(r)}}setState(e){this.state=e}limp(e,t){this.t+=e;const i=Math.sin(this.t*17)*t,s=Math.cos(this.t*13)*t;this.armL.rotation.set(-1.2+i*.9,0,-1.1-s*.5),this.armR.rotation.set(-1.4-s*.9,0,1.1+i*.5),this.legL.rotation.set(.5+s*.7,0,-.35),this.legR.rotation.set(-.4-i*.7,0,.35),this.torso.rotation.set(.15*i,0,0),this.head.rotation.set(.3*s,.4*i,0),this.body.position.y=0}update(e,t=1){this.t+=e;const i=this.state,s=1-Math.exp(-e*14),a=this.t*12,r=i==="run"?Math.sin(a)*1.15*t:0,o={arm:i==="run"?r:i==="idle"?Math.sin(this.t*2)*.06:0,leg:i==="run"?r:i==="jump"?.7:i==="fall"?Math.sin(this.t*9)*.4:0,armUp:i==="jump"?2.7:i==="fall"?2.3+Math.sin(this.t*14)*.45:0,bob:i==="run"?Math.abs(Math.cos(a))*.14:i==="idle"?Math.sin(this.t*2)*.015:0,lean:i==="run"?.16*t:i==="fall"?-.15:0},c=this.cur;Object.keys(c).forEach(l=>{c[l]+=(o[l]-c[l])*s}),this.armL.rotation.set(c.arm-c.armUp,0,-c.armUp*.28),this.armR.rotation.set(-c.arm-c.armUp,0,c.armUp*.28),this.legL.rotation.x=-c.leg,this.legR.rotation.x=i==="jump"?-.35:c.leg,this.body.position.y=c.bob,this.torso.rotation.x=c.lean,this.torso.rotation.y=i==="run"?Math.sin(a)*.08:0,this.head.rotation.y=i==="idle"?Math.sin(this.t*.7)*.3:0}};ds.HEIGHT=oi+ga+.11*O+Ra,ds.WIDTH=2*O;let cs=ds;const Lg=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","KeyQ","KeyR","KeyF","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","Enter"]),Pg=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);class Ig{constructor(e){this.el=e,this.state={move:{x:0,y:0},jump:!1,look:{x:0,y:0},zoom:0,touch:!1},this.keys=new Set,this.touchJump=!1,this.stick=null,this.lookId=null,this.lookLast={x:0,y:0},this.mouseDown=!1,this.jumpId=null,addEventListener("keydown",t=>{Lg.has(t.code)&&(Pg.has(t.code)&&t.preventDefault(),this.keys.add(t.code))}),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>{this.keys.clear(),this.mouseDown=!1,this.touchJump=!1,this.jumpId=null,this.stick=null,this.lookId=null}),document.addEventListener("contextmenu",t=>t.preventDefault()),e.addEventListener("mousedown",t=>{this.mouseDown=!0,this.lookLast={x:t.clientX,y:t.clientY}}),addEventListener("mouseup",()=>{this.mouseDown=!1}),addEventListener("mousemove",t=>{this.mouseDown&&(this.state.look.x+=t.clientX-this.lookLast.x,this.state.look.y+=t.clientY-this.lookLast.y,this.lookLast={x:t.clientX,y:t.clientY})}),e.addEventListener("wheel",t=>{t.target?.closest?.(".chr-overlay,.mnu-overlay")||(t.preventDefault(),this.state.zoom+=Math.sign(t.deltaY))},{passive:!1}),this.ui=document.createElement("div"),this.ui.className="touch-ui",this.base=Ds("stick-base"),this.knob=Ds("stick-knob"),this.base.appendChild(this.knob),this.jumpBtn=Ds("jump-btn"),this.ui.append(this.base,this.jumpBtn),e.appendChild(this.ui),Dg(),e.addEventListener("touchstart",t=>this.onTouch(t,"start"),{passive:!1}),e.addEventListener("touchmove",t=>this.onTouch(t,"move"),{passive:!1}),e.addEventListener("touchend",t=>this.onTouch(t,"end"),{passive:!1}),e.addEventListener("touchcancel",t=>this.onTouch(t,"end"),{passive:!1}),this.layout(),addEventListener("resize",()=>this.layout()),matchMedia("(pointer: coarse)").matches&&(this.state.touch=!0,this.ui.classList.add("on"))}layout(){const e=So(),t=Math.max(44,Math.round(Math.min(innerWidth,innerHeight)*.2)),s=innerHeight>innerWidth?Math.max(t*.35,innerHeight*.09):t*.35;Object.assign(this.jumpBtn.style,{width:t+"px",height:t+"px",right:e.right+t*.35+"px",bottom:e.bottom+s+"px"});const a=Math.round(t*1.4);Object.assign(this.base.style,{width:a+"px",height:a+"px"}),Object.assign(this.knob.style,{width:a*.45+"px",height:a*.45+"px"})}setVisible(e){this.ui.style.visibility=e?"":"hidden",e||(this.stick=null,this.touchJump=!1,this.jumpId=null,this.lookId=null,this.base.classList.remove("show"),this.jumpBtn.classList.remove("down"))}highlightJump(e){this.jumpBtn.classList.toggle("tut-glow",e)}ghostStick(e){if(e&&!this.stick){const t=So(),i=parseFloat(this.base.style.width)||100;this.base.style.left=t.left+i*.9+"px",this.base.style.top=innerHeight-t.bottom-i*1.1-(innerHeight>innerWidth?innerHeight*.09:0)+"px"}this.base.classList.toggle("ghost",e&&!this.stick)}onTouch(e,t){const i=e.target;if(i!==this.el&&i.tagName!=="CANVAS"&&!this.ui.contains(i))return;e.preventDefault(),this.state.touch||(this.state.touch=!0,this.ui.classList.add("on"));const s=this.jumpBtn.getBoundingClientRect(),a=s.width*.33;for(const r of Array.from(e.changedTouches)){const o=r.clientX>=s.left-a&&r.clientX<=s.right+a&&r.clientY>=s.top-a&&r.clientY<=s.bottom+a;if(t==="start"){if(o){this.touchJump=!0,this.jumpId=r.identifier,this.jumpBtn.classList.add("down");continue}r.clientX<innerWidth*.45&&!this.stick?(this.stick={id:r.identifier,ox:r.clientX,oy:r.clientY,x:r.clientX,y:r.clientY},this.base.style.left=r.clientX+"px",this.base.style.top=r.clientY+"px",this.base.classList.add("show"),this.base.classList.remove("ghost")):this.lookId===null&&(this.lookId=r.identifier,this.lookLast={x:r.clientX,y:r.clientY})}else t==="move"?(this.stick&&r.identifier===this.stick.id&&(this.stick.x=r.clientX,this.stick.y=r.clientY),r.identifier===this.lookId&&(this.state.look.x+=(r.clientX-this.lookLast.x)*1.4,this.state.look.y+=(r.clientY-this.lookLast.y)*1.4,this.lookLast={x:r.clientX,y:r.clientY})):(this.stick&&r.identifier===this.stick.id&&(this.stick=null,this.base.classList.remove("show")),r.identifier===this.lookId&&(this.lookId=null),(r.identifier===this.jumpId||e.touches.length===0)&&(this.touchJump=!1,this.jumpId=null,this.jumpBtn.classList.remove("down")))}}update(){const e=this.keys;let t=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),i=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(this.stick){const a=parseFloat(this.base.style.width)/2;let r=(this.stick.x-this.stick.ox)/a,o=(this.stick.y-this.stick.oy)/a;const c=Math.hypot(r,o);c>1&&(r/=c,o/=c),this.knob.style.transform=`translate(${r*a*.6}px, ${o*a*.6}px)`,t=r,i=-o}const s=Math.hypot(t,i);s>1&&(t/=s,i/=s),this.state.move.x=t,this.state.move.y=i,this.state.jump=e.has("Space")||this.touchJump}consumeLook(){const e={x:this.state.look.x,y:this.state.look.y,zoom:this.state.zoom};return this.state.look.x=this.state.look.y=this.state.zoom=0,e}}function Ds(n){const e=document.createElement("div");return e.className=n,e}let cc=!1;function Dg(){if(cc)return;cc=!0;const n=document.createElement("style");n.textContent=`
.touch-ui{position:absolute;inset:0;pointer-events:none;display:none;z-index:5}
.touch-ui.on{display:block}
.stick-base{position:absolute;transform:translate(-50%,-50%);border-radius:50%;background:rgba(20,30,60,.25);border:3px solid rgba(255,255,255,.75);display:none}
.stick-base.show{display:block}
.stick-base.ghost{display:block;opacity:.85;animation:stickGhost 1.6s ease-in-out infinite}
.stick-base.ghost .stick-knob{animation:knobGhost 1.6s ease-in-out infinite}
@keyframes stickGhost{50%{opacity:.5}}
@keyframes knobGhost{0%,100%{transform:translate(0,0)}25%{transform:translate(0,-30%)}75%{transform:translate(30%,0)}}
.stick-knob{position:absolute;left:50%;top:50%;margin:auto;inset:0;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 3px 8px rgba(0,0,0,.25)}
.jump-btn{position:absolute;border-radius:50%;background:rgba(20,30,60,.38);border:3px solid rgba(255,255,255,.9);box-shadow:0 4px 10px rgba(0,0,0,.25)}
.jump-btn::after{content:'';position:absolute;left:50%;top:50%;width:34%;height:34%;transform:translate(-50%,-30%) rotate(45deg);border-left:6px solid #fff;border-top:6px solid #fff}
.jump-btn.down{background:rgba(255,255,255,.5);transform:scale(.94)}
`,document.head.appendChild(n)}class Ug{constructor(){this.yaw=0,this.pitch=.35,this.dist=11,this.focus=new ce,this.first=!0,this.shakeT=0,this.shakeA=0,this.yawGoal=null,this.camera=new Xi(65,1,.1,500)}shake(e=.25){this.shakeA=e,this.shakeT=.35}turnTo(e){this.yawGoal=e}rotate(e,t,i){(e||t)&&(this.yawGoal=null),this.yaw-=e*.006,this.pitch=hn.clamp(this.pitch+t*.005,-.25,1.3),this.dist=hn.clamp(this.dist*(1+i*.1),5,24)}forward(e){return e.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}update(e,t){if(this.yawGoal!==null){let a=this.yawGoal-this.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),this.yaw+=a*(1-Math.exp(-e*3.5)),Math.abs(a)<.01&&(this.yawGoal=null)}const i=new ce(t.x,t.y+2.2,t.z);this.first&&(this.focus.copy(i),this.first=!1),this.focus.x=i.x,this.focus.z=i.z,this.focus.y+=(i.y-this.focus.y)*(1-Math.exp(-e*8));const s=Math.cos(this.pitch);if(this.camera.position.set(this.focus.x+Math.sin(this.yaw)*s*this.dist,this.focus.y+Math.sin(this.pitch)*this.dist,this.focus.z+Math.cos(this.yaw)*s*this.dist),this.camera.lookAt(this.focus),this.shakeT>0){this.shakeT-=e;const a=this.shakeA*Math.max(0,this.shakeT/.35);this.camera.position.x+=(Math.random()-.5)*a,this.camera.position.y+=(Math.random()-.5)*a}}resize(e,t){this.camera.aspect=e/t,this.camera.fov=e<t?80:65,this.camera.updateProjectionMatrix()}}const Ti={speed:8,accel:60,airControl:.7,jumpV:13,gravity:34,turn:14},Ng=.12,kg=.14;class nd{constructor(e,t){this.avatar=e,this.collide=t,this.pos=new ce,this.vel=new ce,this.grounded=!0,this.facing=0,this.jumpHeld=!1,this.sinceGround=0,this.sinceJumpPress=99,this.ground=null,this.touched=[],this.spawn=new ce,this.grip=1,this.speedMul=1,this.jumpMul=1,this.spawnYaw=0}setAvatar(e){this.avatar=e,e.root.position.copy(this.pos),e.root.rotation.y=this.facing}respawn(){this.pos.copy(this.spawn),this.vel.set(0,0,0),this.facing=this.spawnYaw,this.sinceGround=99,this.ground=null,this.touched=[],this.grounded=!1}get yaw(){return this.facing}setSpawn(e,t=this.facing){this.spawn.copy(e),this.spawnYaw=t}update(e,t,i,s){const a=new ce(-s.z,0,s.x),r=new ce().addScaledVector(s,t.y).addScaledVector(a,t.x).multiplyScalar(Ti.speed*this.speedMul),o=Ti.accel*(this.grounded?this.grip:Ti.airControl)*e,c=r.x-this.vel.x,l=r.z-this.vel.z,d=Math.hypot(c,l);if(d>0){const m=Math.min(1,o/d);this.vel.x+=c*m,this.vel.z+=l*m}i&&!this.jumpHeld&&(this.sinceJumpPress=0),this.jumpHeld=i,this.sinceJumpPress+=e,this.sinceGround=this.grounded?0:this.sinceGround+e,this.sinceJumpPress<=kg&&this.sinceGround<=Ng&&this.vel.y<=.01&&(this.vel.y=Ti.jumpV*this.jumpMul,this.grounded=!1,this.onJump?.(),this.sinceGround=99,this.sinceJumpPress=99),this.vel.y=Math.max(this.vel.y-Ti.gravity*e,-45);const u=this.grounded,f=this.vel.y,g=this.collide(this.pos,this.vel,e);this.grounded=g.grounded,!u&&g.grounded&&f<-4&&this.onLand?.(-f),this.ground=g.ground,this.touched=g.touched;const x=Math.hypot(this.vel.x,this.vel.z);if(x>.5){let h=Math.atan2(this.vel.x,this.vel.z)-this.facing;h=Math.atan2(Math.sin(h),Math.cos(h)),this.facing+=h*(1-Math.exp(-e*Ti.turn))}const E=this.avatar;E.root.position.copy(this.pos),E.root.rotation.y=this.facing,E.setState(this.grounded?x>.5?"run":"idle":this.vel.y>0?"jump":"fall"),E.update(e,Math.min(1,x/Ti.speed))}}const ai={halfW:.42,height:2.6},Og=.35,Fg=1/120;class Bg{constructor(){this.solids=[],this.lastGround=new WeakMap,this.cur=[],this.near=new mi,this.body=new mi}add(e){return this.solids.push(e),e}remove(e){const t=this.solids.indexOf(e);t>=0&&this.solids.splice(t,1)}addMesh(e,t){return e.updateMatrixWorld(!0),this.add({box:new mi().setFromObject(e),kind:t})}move(e,t,i,s){const a=Math.hypot(t.x,t.y,t.z)*i+4;this.near.min.set(e.x-a,e.y-a,e.z-a),this.near.max.set(e.x+a,e.y+ai.height+a,e.z+a),this.cur=[];for(const d of this.solids)d.box.intersectsBox(this.near)&&this.cur.push(d);if(s)for(const d of s)d.box.intersectsBox(this.near)&&this.cur.push(d);const r={grounded:!1,ground:null,touched:[]},o=this.lastGround.get(e);o?.delta&&this.cur.includes(o)&&e.add(o.delta);const c=Math.max(1,Math.ceil(i/Fg)),l=i/c;for(let d=0;d<c;d++)this.step(e,t,l,r);return this.lastGround.set(e,r.ground),r}bodyAt(e){return this.body.set(new ce(e.x-ai.halfW,e.y,e.z-ai.halfW),new ce(e.x+ai.halfW,e.y+ai.height,e.z+ai.halfW))}step(e,t,i,s){for(const a of["x","z"]){e[a]+=t[a]*i;for(const r of this.cur){const o=this.bodyAt(e);if(!Us(o,r.box))continue;const c=r.box.max.y-e.y;if(c>0&&c<=Og&&t.y<=0&&this.free(e,c+.001)){e.y+=c+.001;continue}e[a]=t[a]>0?r.box.min[a]-ai.halfW-1e-4:t[a]<0?r.box.max[a]+ai.halfW+1e-4:e[a],t[a]=0,s.touched.push(r)}}e.y+=t.y*i;for(const a of this.cur){const r=this.bodyAt(e);Us(r,a.box)&&(t.y<=0?(e.y=a.box.max.y,s.grounded=!0,s.ground=a):e.y=a.box.min.y-ai.height-1e-4,t.y=0,s.touched.push(a))}if(!s.grounded&&t.y<=0){const a=this.bodyAt(e).clone();a.min.y-=.02,a.max.y=e.y+.01;for(const r of this.cur)if(a.intersectsBox(r.box)&&r.box.max.y<=e.y+.01){s.grounded=!0,s.ground=r;break}}}free(e,t){const i=this.bodyAt(e.clone().setY(e.y+t));return!this.cur.some(s=>Us(i,s.box))}}function Us(n,e){return Ns(n,e,"x")>1e-6&&Ns(n,e,"y")>1e-6&&Ns(n,e,"z")>1e-6}function Ns(n,e,t){return Math.min(n.max[t],e.max[t])-Math.max(n.min[t],e.min[t])}class Gg{constructor(e,t){if(this.extra=t,this.box=null,this.frames=0,this.acc=0,this.worst=0,this.hitches=0,this.worstAge=0,location.search.includes("nofps=1")||!ku("fps")&&!(location.hostname.endsWith("github.io")&&location.search.includes("fps=1")))return;const i=document.createElement("div");i.style.cssText="position:absolute;left:calc(env(safe-area-inset-left) + 14px);top:calc(env(safe-area-inset-top) + 15.5vh);z-index:8;padding:3px 8px;border-radius:8px;background:rgba(0,0,0,.55);color:#fff;font:700 12px/1.35 monospace;pointer-events:none;white-space:pre",e.appendChild(i),this.box=i}frame(e){if(this.box&&(this.frames++,this.acc+=e,this.worst=Math.max(this.worst,e),e>.05&&this.hitches++,this.acc>=.5)){const t=this.frames/this.acc,i=t>=50?"#7cf08f":t>=30?"#ffe14d":"#ff6b6b";this.box.innerHTML=`<span style="color:${i}">FPS ${t.toFixed(0)}</span>  кадр макс ${(this.worst*1e3).toFixed(0)} мс
рывков ${this.hitches}  DPR ${Ou()}${this.extra?"  "+this.extra():""}`,this.frames=0,this.acc=0,this.worstAge+=.5,this.worstAge>=2&&(this.worst=0,this.worstAge=0)}}}const Hg=["jump","land","click","denied","place","remove","bounce","lava","checkpoint","coin","finish","respawn","spin","reelstop","boom","whoosh","thud","bubble","fire","freeze","zap","splash","cluck","meow","boing","hurt","cheer","fail","tada","buzz","croak","rumble"],zg={land:.45,jump:.55,click:.6,finish:.8,coin:.5,boom:.6,cluck:.5,meow:.5,fail:.6,zap:.5,cheer:.65,whoosh:.6,spin:.6,tada:.75,hurt:.8,thud:.8},Vg=(()=>{try{return!!document.createElement("audio").canPlayType("audio/ogg; codecs=opus")}catch{return!1}})(),$n=class $n{constructor(){this.ctx=null,this.master=null,this.buffers=new Map,this.last=new Map,this.musicGain=null,this.sfxGain=null,this.sfxVol=1,this.musicVol=1,this.duck=1,this.lastTrack=-1,this.musicOn=!1,this.cur=null}async load(){try{this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxVol,this.sfxGain.connect(this.master)}catch{return}Pt.audio.setHandlers({onSuspend:()=>{this.master&&(this.master.gain.value=0),this.ctx?.suspend()},onResume:()=>{this.master&&(this.master.gain.value=1),this.ctx?.resume()}});const e=()=>{this.ctx?.resume()};addEventListener("pointerdown",e,{once:!1,passive:!0}),addEventListener("keydown",e,{passive:!0}),await Promise.all(Hg.map(async t=>{try{const i=await fetch(`./assets/sfx/${t}.mp3`),s=await this.ctx.decodeAudioData(await i.arrayBuffer());this.buffers.set(t,s)}catch{}}))}play(e,t=.06,i=1,s=1){const a=this.ctx,r=this.buffers.get(e);if(!a||!r||!this.master||a.state!=="running")return;const o=a.currentTime;if(o-(this.last.get(e)??-1)<.06)return;this.last.set(e,o);const c=a.createBufferSource();c.buffer=r,c.playbackRate.value=s*(1+(Math.random()*2-1)*t);const l=a.createGain();l.gain.value=(zg[e]??1)*i,c.connect(l).connect(this.sfxGain??this.master),c.start()}setMuted(e){Pt.audio.setMuted(e)}setSfxVolume(e){this.sfxVol=e,this.sfxGain&&(this.sfxGain.gain.value=e)}setMusicVolume(e){this.musicVol=e,this.applyMusic()}setDuck(e){this.duck=e?.35:1,this.applyMusic()}applyMusic(){this.musicGain&&this.ctx&&this.musicGain.gain.setTargetAtTime(this.musicVol*this.duck*$n.MUSIC_BASE,this.ctx.currentTime,.08)}startMusic(){!this.ctx||!this.master||this.musicOn||(this.musicOn=!0,this.musicGain=this.ctx.createGain(),this.musicGain.connect(this.master),this.applyMusic(),this.nextTrack())}async nextTrack(){const e=this.ctx;let t=Math.floor(Math.random()*$n.TRACKS);t===this.lastTrack&&(t=(t+1+Math.floor(Math.random()*($n.TRACKS-1)))%$n.TRACKS),this.lastTrack=t;let i=null;try{const l=await fetch(`./assets/music/music${t+1}.${Vg?"ogg":"mp3"}?v=mx8p0wag`);if(!l.ok)throw new Error("нет трека");i=await e.decodeAudioData(await l.arrayBuffer())}catch{setTimeout(()=>void this.nextTrack(),2e4);return}const s=this.cur;s&&(s.g.gain.setTargetAtTime(0,e.currentTime,.4),s.src.stop(e.currentTime+2.5));const a=e.createGain();a.gain.value=0,a.gain.setTargetAtTime(1,e.currentTime,s?.4:.15),a.connect(this.musicGain);const r=e.createBufferSource();r.buffer=i,r.loop=!0,r.connect(a),r.start(),this.cur={src:r,g:a};const o=e.currentTime+i.duration*$n.LOOPS-1.5,c=()=>{e.currentTime>=o?this.nextTrack():setTimeout(c,500)};setTimeout(c,500)}};$n.MUSIC_BASE=.375,$n.TRACKS=5,$n.LOOPS=2;let ur=$n;const Xe=new ur,fr=[{id:"noob",name:"Нуб",price:0,look:Ql},{id:"red",name:"Ёжик",price:30,look:{skin:15845280,shirt:15220794,pants:1908002,shoes:16777215,sleeve:.3,hair:"spiky",hairColor:1446416,face:"happy"}},{id:"cap",name:"Кепка",price:50,look:{skin:9263675,shirt:16237596,pants:2782440,shoes:2236962,sleeve:.35,hair:"cap",hat:3125322,face:"cool"}},{id:"girl",name:"Настя",price:60,look:{skin:15845280,shirt:16740277,pants:10181072,shoes:16777215,sleeve:1,hair:"long",hairColor:15254106,face:"smile"}},{id:"winter",name:"Зима",price:80,look:{skin:16767925,shirt:2782440,pants:1908002,shoes:16777215,sleeve:1,hair:"beanie",hat:15220794,face:"grin"}},{id:"ginger",name:"Рыжик",price:100,look:{skin:15845280,shirt:1447446,pants:2829107,shoes:15658734,sleeve:.4,hair:"short",hairColor:12867100,face:"grin"}},{id:"lime",name:"Лайм",price:140,look:{skin:10215773,shirt:1483683,pants:1007455,shoes:16237596,sleeve:0,hair:"none",face:"happy"}},{id:"ninja",name:"Ниндзя",price:200,look:{skin:5922667,shirt:1447446,pants:1447446,shoes:15220794,sleeve:1,hair:"beanie",hat:1447446,face:"cool"}},{id:"gold",name:"Золотой",price:400,look:{skin:16765498,shirt:16758784,pants:16765498,shoes:16758784,sleeve:0,hair:"none",face:"cool"}}];function Wg(n){const e=new Map,t=new Map,i=n.clone();return id(n,i,function(s,a){e.set(a,s),t.set(s,a)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const a=s,r=e.get(s),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(c){return t.get(c)}),a.bind(a.skeleton,a.bindMatrix)}),i}function id(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)id(n.children[i],e.children[i],t)}class Xg extends Fu{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yg(t)}),this.register(function(t){return new Zg(t)}),this.register(function(t){return new rv(t)}),this.register(function(t){return new ov(t)}),this.register(function(t){return new cv(t)}),this.register(function(t){return new Qg(t)}),this.register(function(t){return new ev(t)}),this.register(function(t){return new tv(t)}),this.register(function(t){return new nv(t)}),this.register(function(t){return new qg(t)}),this.register(function(t){return new iv(t)}),this.register(function(t){return new Jg(t)}),this.register(function(t){return new sv(t)}),this.register(function(t){return new av(t)}),this.register(function(t){return new jg(t)}),this.register(function(t){return new lc(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lc(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new lv(t)})}load(e,t,i,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=Aa.extractUrlBase(e);r=Aa.resolveURL(l,this.path)}else r=Aa.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},c=new Ol(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{a.parse(l,r,function(d){t(d),a.manager.itemEnd(e)},o)}catch(d){o(d)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let a;const r={},o={},c=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ad){try{r[lt.KHR_BINARY_GLTF]=new dv(e)}catch(u){s&&s(u);return}a=JSON.parse(r[lt.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Ev(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const u=this.pluginCallbacks[d](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){const u=a.extensionsUsed[d],f=a.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:r[u]=new $g;break;case lt.KHR_DRACO_MESH_COMPRESSION:r[u]=new uv(a,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:r[u]=new fv;break;case lt.KHR_MESH_QUANTIZATION:r[u]=new hv;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,a){i.parse(e,t,s,a)})}}function Kg(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Vt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class jg{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const d=new Ke(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Hn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new kl(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ul(d),l.distance=u;break;case"spot":l=new Bu(d),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),jn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}}class $g{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return cn}extendParams(e,t,i){const s=[];e.color=new Ke(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Hn),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",a.baseColorTexture,tn))}return Promise.all(s)}}class qg{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class Yg{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Kt(a,a)}return Promise.all(s)}}class Zg{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Jg{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class Qg{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Hn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,tn)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class ev{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class tv{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(a[0],a[1],a[2],Hn),Promise.all(s)}}class nv{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class iv{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(a[0],a[1],a[2],Hn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,tn)),Promise.all(s)}}class av{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}}class sv{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){const i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class rv{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class ov{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,r.source,c)}}class cv{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,r.source,c)}}class lc{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(d,u,f,s.mode,s.filter).then(function(g){return g.buffer}):r.ready.then(function(){const g=new ArrayBuffer(d*u);return r.decodeGltfBuffer(new Uint8Array(g),d,u,f,s.mode,s.filter),g})})}else return null}}class lv{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const l of s.primitives)if(l.mode!==Un.TRIANGLES&&l.mode!==Un.TRIANGLE_STRIP&&l.mode!==Un.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],c={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),u=d.isGroup?d.children:[d],f=l[0].count,g=[];for(const x of u){const E=new Mn,m=new ce,h=new Ua,w=new ce(1,1,1),A=new yn(x.geometry,x.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&h.fromBufferAttribute(c.ROTATION,M),c.SCALE&&w.fromBufferAttribute(c.SCALE,M),A.setMatrixAt(M,E.compose(m,h,w));for(const M in c)if(M==="_COLOR_0"){const R=c[M];A.instanceColor=new Fl(R.array,R.itemSize,R.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&x.geometry.setAttribute(M,c[M]);Da.prototype.copy.call(A,x),this.parser.assignFinalMaterial(A),g.push(A)}return d.isGroup?(d.clear(),d.add(...g),d):g[0]}))}}const ad="glTF",va=12,dc={JSON:1313821514,BIN:5130562};class dv{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,va),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ad)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-va,a=new DataView(e,va);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const c=a.getUint32(r,!0);if(r+=4,c===dc.JSON){const l=new Uint8Array(e,va+r,o);this.content=i.decode(l)}else if(c===dc.BIN){const l=va+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class uv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(const d in r){const u=hr[d]||d.toLowerCase();o[u]=r[d]}for(const d in e.attributes){const u=hr[d]||d.toLowerCase();if(r[d]!==void 0){const f=i.accessors[e.attributes[d]],g=ji[f.componentType];l[u]=g.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(d){return new Promise(function(u,f){s.decodeDracoFile(d,function(g){for(const x in g.attributes){const E=g.attributes[x],m=c[x];m!==void 0&&(E.normalized=m)}u(g)},o,l,Hn,f)})})}}class fv{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class hv{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}}class sd extends Qu{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=i[a+r];return t}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=s-t,u=(i-t)/d,f=u*u,g=f*u,x=e*l,E=x-l,m=-2*g+3*f,h=g-f,w=1-m,A=h-f+u;for(let M=0;M!==o;M++){const R=r[E+M+o],b=r[E+M+c]*d,P=r[x+M+o],_=r[x+M]*d;a[M]=w*R+A*b+m*P+h*_}return a}}const pv=new Ua;class mv extends sd{interpolate_(e,t,i,s){const a=super.interpolate_(e,t,i,s);return pv.fromArray(a).normalize().toArray(a),a}}const Un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ji={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uc={9728:li,9729:pn,9984:pl,9985:Za,9986:Ma,9987:hi},fc={33071:as,33648:hl,10497:Di},ks={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gv={CUBICSPLINE:void 0,LINEAR:Bl,STEP:Zu},Os={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vv(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$i})),n.DefaultMaterial}function wi(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function jn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xv(n,e,t){let i=!1,s=!1,a=!1;for(let l=0,d=e.length;l<d;l++){const u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(a=!0),i&&s&&a)break}if(!i&&!s&&!a)return Promise.resolve(n);const r=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const u=e[l];if(i){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;r.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(f)}if(a){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],u=l[1],f=l[2];return i&&(n.morphAttributes.position=d),s&&(n.morphAttributes.normal=u),a&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function _v(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bv(n){let e;const t=n.extensions&&n.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fs(t.attributes):e=n.indices+":"+Fs(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Fs(n.targets[i]);return e}function Fs(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function pr(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Mv(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Sv=new Mn;class Ev{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Kg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||a&&r<98?this.textureLoader=new Gu(this.options.manager):this.textureLoader=new Hu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ol(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:i,userData:{}};return wi(a,o,s),jn(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),a=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[l,d]of r.children.entries())a(d,o.children[l])};return a(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&i.push(a)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){i.load(Aa.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=ks[s.type],o=ji[s.componentType],c=s.normalized===!0,l=new o(s.count*r);return Promise.resolve(new en(l,r,c))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],c=ks[s.type],l=ji[s.componentType],d=l.BYTES_PER_ELEMENT,u=d*c,f=s.byteOffset||0,g=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0;let E,m;if(g&&g!==u){const h=Math.floor(f/g),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+h+":"+s.count;let A=t.cache.get(w);A||(E=new l(o,h*g,s.count*g/d),A=new zu(E,g/d),t.cache.add(w,A)),m=new Ju(A,c,f%g/d,x)}else o===null?E=new l(s.count*c):E=new l(o,f,s.count*c),m=new en(E,c,x);if(s.sparse!==void 0){const h=ks.SCALAR,w=ji[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,R=new w(r[1],A,s.sparse.count*h),b=new l(r[2],M,s.sparse.count*c);o!==null&&(m=new en(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,_=R.length;P<_;P++){const y=R[P];if(m.setX(y,b[P*c]),c>=2&&m.setY(y,b[P*c+1]),c>=3&&m.setZ(y,b[P*c+2]),c>=4&&m.setW(y,b[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){const t=this.json,i=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const c=i.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){const s=this,a=this.json,r=a.textures[e],o=a.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=r.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const f=(a.samplers||{})[r.sampler]||{};return d.magFilter=uc[f.magFilter]||pn,d.minFilter=uc[f.minFilter]||hi,d.wrapS=fc[f.wrapS]||Di,d.wrapT=fc[f.wrapT]||Di,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==li&&d.minFilter!==pn,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=s.images[e],o=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=i.getDependency("bufferView",r.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:r.mimeType});return c=o.createObjectURL(f),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(u){return new Promise(function(f,g){let x=f;t.isImageBitmapLoader===!0&&(x=function(E){const m=new rs(E);m.needsUpdate=!0,f(m)}),t.load(Aa.resolveURL(u,a.path),x,void 0,g)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),jn(u,r),u.userData.mimeType=r.mimeType||Mv(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=d,d}assignTexture(e,t,i,s){const a=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),a.extensions[lt.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=a.associations.get(r);r=a.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,c)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new Vu,ws.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new Wu,ws.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||a||r){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),a&&(c.vertexColors=!0),r&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return ln}loadMaterial(e){const t=this,i=this.json,s=this.extensions,a=i.materials[e];let r;const o={},c=a.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){const u=s[lt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),l.push(u.extendParams(o,a,t))}else{const u=a.pbrMetallicRoughness||{};if(o.color=new Ke(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Hn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,tn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Rn);const d=a.alphaMode||Os.OPAQUE;if(d===Os.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===Os.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==cn&&(l.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new Kt(1,1),a.normalTexture.scale!==void 0)){const u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&r!==cn&&(l.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==cn){const u=a.emissiveFactor;o.emissive=new Ke().setRGB(u[0],u[1],u[2],Hn)}return a.emissiveTexture!==void 0&&r!==cn&&l.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,tn)),Promise.all(l).then(function(){const u=new r(o);return a.name&&(u.name=a.name),jn(u,a),t.associations.set(u,{materials:e}),a.extensions&&wi(s,u,a),u})}createUniqueName(e){const t=Xu.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function a(o){return i[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return hc(c,o,t)})}const r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=bv(l),u=s[d];if(u)r.push(u.promise);else{let f;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=a(l):f=hc(new ta,l,t),s[d]={primitive:l,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){const t=this,i=this.json,s=this.extensions,a=i.meshes[e],r=a.primitives,o=[];for(let c=0,l=r.length;c<l;c++){const d=r[c].material===void 0?vv(this.cache):this.getDependency("material",r[c].material);o.push(d)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],u=[];for(let g=0,x=d.length;g<x;g++){const E=d[g],m=r[g];let h;const w=l[g];if(m.mode===Un.TRIANGLES||m.mode===Un.TRIANGLE_STRIP||m.mode===Un.TRIANGLE_FAN||m.mode===void 0)h=a.isSkinnedMesh===!0?new sr(E,w):new pt(E,w),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),m.mode===Un.TRIANGLE_STRIP?h.geometry=Zo(h.geometry,Nl):m.mode===Un.TRIANGLE_FAN&&(h.geometry=Zo(h.geometry,ar));else if(m.mode===Un.LINES)h=new Ku(E,w);else if(m.mode===Un.LINE_STRIP)h=new ju(E,w);else if(m.mode===Un.LINE_LOOP)h=new $u(E,w);else if(m.mode===Un.POINTS)h=new qu(E,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(h.geometry.morphAttributes).length>0&&_v(h,a),h.name=t.createUniqueName(a.name||"mesh_"+e),jn(h,a),m.extensions&&wi(s,h,m),t.assignFinalMaterial(h),u.push(h)}for(let g=0,x=u.length;g<x;g++)t.associations.set(u[g],{meshes:e,primitives:g});if(u.length===1)return a.extensions&&wi(s,u[0],a),u[0];const f=new kn;a.extensions&&wi(s,f,a),t.associations.set(f,{meshes:e});for(let g=0,x=u.length;g<x;g++)f.add(u[g]);return f})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Xi(hn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Mr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),jn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,a=t.joints.length;s<a;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const a=s.pop(),r=s,o=[],c=[];for(let l=0,d=r.length;l<d;l++){const u=r[l];if(u){o.push(u);const f=new Mn;a!==null&&f.fromArray(a.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new rr(o,c)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],c=[],l=[],d=[];for(let u=0,f=s.channels.length;u<f;u++){const g=s.channels[u],x=s.samplers[g.sampler],E=g.target,m=E.node,h=s.parameters!==void 0?s.parameters[x.input]:x.input,w=s.parameters!==void 0?s.parameters[x.output]:x.output;E.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",h)),c.push(this.getDependency("accessor",w)),l.push(x),d.push(E))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(u){const f=u[0],g=u[1],x=u[2],E=u[3],m=u[4],h=[];for(let A=0,M=f.length;A<M;A++){const R=f[A],b=g[A],P=x[A],_=E[A],y=m[A];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();const D=i._createAnimationTracks(R,b,P,_,y);if(D)for(let k=0;k<D.length;k++)h.push(D[k])}const w=new Yu(a,void 0,h);return jn(w,s),w})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(a){const r=i._getNodeRef(i.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),r})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],a=i._loadNodeShallow(e),r=[],o=s.children||[];for(let l=0,d=o.length;l<d;l++)r.push(i.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),c]).then(function(l){const d=l[0],u=l[1],f=l[2];f!==null&&d.traverse(function(g){g.isSkinnedMesh&&g.bind(f,Sv)});for(let g=0,x=u.length;g<x;g++)d.add(u[g]);if(d.userData.pivot!==void 0&&u.length>0){const g=d.userData.pivot,x=u[0];d.pivot=new ce().fromArray(g),d.position.x-=g[0],d.position.y-=g[1],d.position.z-=g[2],x.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(l){return s._getNodeRef(s.cameraCache,a.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(a.isBone===!0?d=new fi:l.length>1?d=new kn:l.length===1?d=l[0]:d=new Da,d!==l[0])for(let u=0,f=l.length;u<f;u++)d.add(l[u]);if(a.name&&(d.userData.name=a.name,d.name=r),jn(d,a),a.extensions&&wi(i,d,a),a.matrix!==void 0){const u=new Mn;u.fromArray(a.matrix),d.applyMatrix4(u)}else a.translation!==void 0&&d.position.fromArray(a.translation),a.rotation!==void 0&&d.quaternion.fromArray(a.rotation),a.scale!==void 0&&d.scale.fromArray(a.scale);if(!s.associations.has(d))s.associations.set(d,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){const u=s.associations.get(d);s.associations.set(d,{...u})}return s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,a=new kn;i.name&&(a.name=s.createUniqueName(i.name)),jn(a,i),i.extensions&&wi(t,a,i);const r=i.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(s.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let d=0,u=c.length;d<u;d++){const f=c[d];f.parent!==null?a.add(Wg(f)):a.add(f)}const l=d=>{const u=new Map;for(const[f,g]of s.associations)(f instanceof ws||f instanceof rs)&&u.set(f,g);return d.traverse(f=>{const g=s.associations.get(f);g!=null&&u.set(f,g)}),u};return s.associations=l(a),a})}_createAnimationTracks(e,t,i,s,a){const r=[],o=e.name?e.name:e.uuid,c=[];function l(g){g.morphTargetInfluences&&c.push(g.name?g.name:g.uuid)}ui[a.path]===ui.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let d;switch(ui[a.path]){case ui.weights:d=_o;break;case ui.rotation:d=bo;break;case ui.translation:case ui.scale:d=xo;break;default:switch(i.itemSize){case 1:d=_o;break;case 2:case 3:default:d=xo;break}break}const u=s.interpolation!==void 0?gv[s.interpolation]:Bl,f=this._getArrayFromAccessor(i);for(let g=0,x=c.length;g<x;g++){const E=new d(c[g]+"."+ui[a.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(E),r.push(E)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=pr(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof bo?mv:sd;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Tv(n,e,t){const i=e.attributes,s=new mi;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new ce(c[0],c[1],c[2]),new ce(l[0],l[1],l[2])),o.normalized){const d=pr(ji[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new ce,c=new ce;for(let l=0,d=a.length;l<d;l++){const u=a[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],g=f.min,x=f.max;if(g!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(g[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(g[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(g[2]),Math.abs(x[2]))),f.normalized){const E=pr(ji[f.componentType]);c.multiplyScalar(E)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const r=new ef;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=r}function hc(n,e,t){const i=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(c){n.setAttribute(o,c)})}for(const r in i){const o=hr[r]||r.toLowerCase();o in n.attributes||s.push(a(i[r],o))}if(e.indices!==void 0&&!n.index){const r=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(r)}return Ft.workingColorSpace!==Hn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ft.workingColorSpace}" not supported.`),jn(n,e),Tv(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?xv(n,e.targets,t):n})}const Bs=["body","torso","legL","legR","armL","armR","head"],Gs=new Map,wv=new Xg;function yv(n){return new Promise(e=>{const t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n})}function Av(n){let e=Gs.get(n);return e||(e=Rv(n),Gs.set(n,e),e.catch(()=>Gs.delete(n))),e}async function Rv(n){const[e,t]=await Promise.all([wv.loadAsync(`./assets/chars/${n}.glb?v=mx8p0wag`),yv(`./assets/chars/faces/${n}.webp?v=mx8p0wag`)]),i=e.scene;i.updateMatrixWorld(!0);const s={};s.body=new ce,i.traverse(g=>{const x=/^pv_(\w+)$/.exec(g.name);x&&Bs.includes(x[1])&&(s[x[1]]=g.getWorldPosition(new ce))});for(const g of Bs)if(!s[g])throw new Error(`${n}: нет шарнира ${g}`);const a=[],r=[],o=new Ke;i.traverse(g=>{const x=g;if(!x.isMesh)return;const E=x.userData.bone??x.parent?.userData.bone??"torso",m=Math.max(0,Bs.indexOf(E)),h=x.material,w=(x.geometry.index?x.geometry.toNonIndexed():x.geometry.clone()).applyMatrix4(x.matrixWorld);if(h.name==="glass"){for(const D of Object.keys(w.attributes))D!=="position"&&D!=="normal"&&w.deleteAttribute(D);w.translate(-s[E].x,-s[E].y,-s[E].z),r.push({bone:E,geo:w,mat:new ln({color:h.color,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1})});return}const A=h.name.startsWith("face"),M=w.attributes.position.count,R=new Float32Array(M*3),b=new Float32Array(M*2),P=new Uint16Array(M*4),_=new Float32Array(M*4);o.copy(A?new Ke(1,1,1):h.color);const y=A?w.attributes.uv:null;for(let D=0;D<M;D++)R[D*3]=o.r,R[D*3+1]=o.g,R[D*3+2]=o.b,y?(b[D*2]=y.getX(D)*.5,b[D*2+1]=y.getY(D)):(b[D*2]=.75,b[D*2+1]=.5),P[D*4]=m,_[D*4]=1;for(const D of Object.keys(w.attributes))D!=="position"&&D!=="normal"&&w.deleteAttribute(D);w.setAttribute("color",new en(R,3)),w.setAttribute("uv",new en(b,2)),w.setAttribute("skinIndex",new en(P,4)),w.setAttribute("skinWeight",new en(_,4)),a.push(w)});const c=ia(a);if(a.forEach(g=>g.dispose()),!c)throw new Error(`${n}: пустая модель`);c.computeBoundingSphere();const l=document.createElement("canvas");l.width=512,l.height=256;const d=l.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,512,256),t&&d.drawImage(t,0,0,256,256);const u=new zn(l);u.colorSpace=tn,u.flipY=!1,u.anisotropy=4;const f=new ln({map:u,vertexColors:!0,roughness:.5});return{id:n,geo:c,mat:f,pivots:s,extras:r}}const Pi=[{id:"rookie",ru:"Новичок",en:"Rookie",price:0,ads:0},{id:"sparky",ru:"Искра",en:"Sparky",price:60,ads:1},{id:"nana",ru:"Нана",en:"Nana",price:200,ads:1},{id:"biscuit",ru:"Пончик",en:"Biscuit",price:250,ads:2},{id:"patch",ru:"Пират",en:"Patch",price:300,ads:2},{id:"chomps",ru:"Кусь",en:"Chomps",price:350,ads:2},{id:"orbit",ru:"Орбита",en:"Orbit",price:400,ads:3},{id:"clank",ru:"Дзынь",en:"Clank",price:450,ads:3},{id:"wizzle",ru:"Чародей",en:"Wizzle",price:500,ads:3},{id:"bleep",ru:"Бип",en:"Bleep",price:600,ads:4},{id:"zoom",ru:"Вжух",en:"Zoom",price:800,ads:4},{id:"mittens",ru:"Мурка",en:"Mittens",price:300,ads:2},{id:"mumbo",ru:"Мумик",en:"Mumbo",price:350,ads:2},{id:"pumpky",ru:"Тыквер",en:"Pumpky",price:450,ads:3},{id:"zeeb",ru:"Зиб",en:"Zeeb",price:550,ads:3},{id:"bjorn",ru:"Бьорн",en:"Bjorn",price:650,ads:3},{id:"roxy",ru:"Рокси",en:"Roxy",price:750,ads:4},{id:"shadow",ru:"Тень",en:"Shadow",price:900,ads:4}],ts=n=>Pi.find(e=>e.id===n)??Pi[0];function Cv(n,e,t){const i=t==="chaos"?2:t==="normal"?1.5:1;return Math.round((Math.floor(n/2)+(e?30:0))*i)}const In=256,pc={dust:{n:10,colors:[16777215,15263976,14078148],speed:[1.5,3],up:[.5,1.5],size:[.12,.22],life:[.35,.6],grav:4,spread:1},confetti:{n:40,colors:[15220794,16237596,3125322,2782440,10181072,16740277],speed:[2,6],up:[6,11],size:[.12,.2],life:[1.2,1.8],grav:14,spread:1},coin:{n:10,colors:[16765498,16774048,16758784],speed:[1.5,3.5],up:[2,4],size:[.08,.14],life:[.35,.55],grav:6,spread:1},wood:{n:8,colors:[13141834,14723178,9065768],speed:[1,2.5],up:[1,2.5],size:[.1,.18],life:[.3,.5],grav:10,spread:1},lava:{n:16,colors:[16734751,16761402,8002056],speed:[1.5,4],up:[3,7],size:[.12,.22],life:[.5,.9],grav:12,spread:1},trail:{n:2,colors:[16777215],speed:[.2,.6],up:[.3,.9],size:[.12,.2],life:[.45,.7],grav:0,spread:1},puff:{n:12,colors:[16777215,16052972,15131094],speed:[1.6,3],up:[.3,1.1],size:[.32,.58],life:[.45,.8],grav:-.8,spread:1,ring:.6},poof:{n:14,colors:[16777215,14674687],speed:[1,2.2],up:[.5,2],size:[.2,.35],life:[.4,.7],grav:-1,spread:1}};class mc{constructor(e){this.p=new Float32Array(In*3),this.v=new Float32Array(In*3),this.life=new Float32Array(In),this.max=new Float32Array(In),this.size=new Float32Array(In),this.grav=new Float32Array(In),this.spin=new Float32Array(In),this.next=0,this.m=new Mn,this.q=new Ua,this.e=new tf,this.s=new ce,this.t=new ce,this.c=new Ke,this.mesh=new yn(new Cn(1,1,1),new wr({color:16777215}),In),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.instanceColor=new Fl(new Float32Array(In*3).fill(1),3);for(let t=0;t<In;t++)this.mesh.setMatrixAt(t,this.m.makeScale(0,0,0));e.add(this.mesh)}emit(e,t,i=1,s){const a=s?.length?{...pc[e],colors:s}:pc[e],r=Math.round(a.n*i),o=c=>c[0]+Math.random()*(c[1]-c[0]);for(let c=0;c<r;c++){const l=this.next;this.next=(this.next+1)%In;const d=Math.random()*Math.PI*2,u=o(a.speed),f=a.ring??0;this.p[l*3]=t.x+Math.cos(d)*f,this.p[l*3+1]=t.y,this.p[l*3+2]=t.z+Math.sin(d)*f,this.v[l*3]=Math.cos(d)*u,this.v[l*3+1]=o(a.up),this.v[l*3+2]=Math.sin(d)*u,this.life[l]=this.max[l]=o(a.life),this.size[l]=o(a.size),this.grav[l]=a.grav,this.spin[l]=(Math.random()-.5)*12,this.mesh.setColorAt(l,this.c.setHex(a.colors[Math.random()*a.colors.length|0]))}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e){let t=!1;for(let i=0;i<In;i++){if(this.life[i]<=0)continue;t=!0,this.life[i]-=e;const s=i*3;this.v[s+1]-=this.grav[i]*e;const a=1-Math.min(1,e*2.5);this.v[s]*=a,this.v[s+2]*=a,this.p[s]+=this.v[s]*e,this.p[s+1]+=this.v[s+1]*e,this.p[s+2]+=this.v[s+2]*e;const r=Math.max(0,this.life[i]/this.max[i]),o=this.life[i]>0?this.size[i]*(.3+.7*r):0,c=(this.max[i]-this.life[i])*this.spin[i];this.q.setFromEuler(this.e.set(c,c*.7,0)),this.mesh.setMatrixAt(i,this.m.compose(this.t.set(this.p[s],this.p[s+1],this.p[s+2]),this.q,this.s.setScalar(o)))}t&&(this.mesh.instanceMatrix.needsUpdate=!0)}}const ri={shield:{color:4892927,css:"#7cc4ff",ru:"ЩИТ",en:"SHIELD",sec:6},jump:{color:6094698,css:"#7dff6a",ru:"СУПЕР-ПРЫЖОК",en:"SUPER JUMP",sec:8},magnet:{color:16730730,css:"#ff7a8f",ru:"МАГНИТ",en:"MAGNET",sec:8},freeze:{color:10481919,css:"#bff6ff",ru:"ЗАМОРОЗКА",en:"FREEZE",sec:4}},Hs=Object.keys(ri),gc=60,Lv=1.25,Pv=9,vc=2.2;class Iv{constructor(e,t){this.scene=e,this.fx=t,this.coins=[],this.powers=[],this.pool=new Map,this.m=new Mn,this.q=new Ua,this.v=new ce,this.s=new ce(1,1,1),this.time=0;const i=new Nn(.42,.42,.12,18);i.rotateX(Math.PI/2);const s=new ln({color:16762941,emissive:9067008,emissiveIntensity:.55,metalness:.4,roughness:.35});this.coinMesh=new yn(i,s,gc),this.coinMesh.count=0,this.coinMesh.frustumCulled=!1,e.add(this.coinMesh)}warm(){for(const e of Hs){const t=this.take(e);t.visible=!1,t.userData.busy=!1}}reset(){for(const e of this.coins)e.live=!1;this.coinMesh.count=0;for(const e of this.powers)this.free(e);this.powers.length=0}addCoin(e,t,i){if(this.coins.filter(a=>a.live).length>=gc)return;const s=this.coins.find(a=>!a.live)??(this.coins.push({}),this.coins[this.coins.length-1]);Object.assign(s,{live:!0,x:e,y:t+.85,z:i,t:Math.random()*6,pull:!1})}dropPower(e,t,i,s=Hs[Math.floor(Math.random()*Hs.length)]){const a=this.take(s),r=a.userData.beam;a.position.set(e,i+14,t),a.visible=!0,this.powers.push({id:s,mesh:a,beam:r,x:e,z:t,y:i+14,ground:i,fall:vc,life:12})}get powerOnField(){return this.powers.length>0}update(e,t,i){this.time+=e;let s=0,a=null,r=0;for(const o of this.coins){if(!o.live)continue;if(o.t+=e,t){const l=t.x-o.x,d=t.z-o.z,u=t.y+.9-o.y,f=Math.hypot(l,d);if(i&&f<Pv&&(o.pull=!0),o.pull){const g=Math.min(1,e*9);o.x+=l*g,o.z+=d*g,o.y+=u*g}if(f<Lv&&Math.abs(u)<1.6){o.live=!1,s++,this.fx.emit("coin",this.v.set(o.x,o.y,o.z),.6);continue}}const c=Math.sin(o.t*3)*.12;this.q.setFromAxisAngle(this.v.set(0,1,0),o.t*3.2),this.m.compose(this.v.set(o.x,o.y+c,o.z),this.q,this.s),this.coinMesh.setMatrixAt(r++,this.m)}this.coinMesh.count=r,this.coinMesh.instanceMatrix.needsUpdate=!0;for(let o=this.powers.length-1;o>=0;o--){const c=this.powers[o];if(c.fall>0){c.fall-=e;const d=Math.max(0,c.fall/vc);c.y=c.ground+.9+13*d*d,c.fall<=0&&this.fx.emit("puff",this.v.set(c.x,c.ground+.3,c.z),1)}else c.life-=e,c.y=c.ground+.9+Math.sin(this.time*2.5)*.15;c.mesh.position.set(c.x,c.y,c.z),c.mesh.rotation.y+=e*2.2;const l=c.life<3?Math.floor(c.life*6)%2===0:!0;if(c.mesh.visible=l,c.beam.material.opacity=.18+.1*Math.sin(this.time*6),c.beam.position.y=c.ground-c.y+6,t&&c.fall<=0&&Math.hypot(t.x-c.x,t.z-c.z)<1.5&&Math.abs(t.y+.9-c.y)<1.8){a=c.id,this.fx.emit("confetti",this.v.set(c.x,c.y,c.z),1),this.free(c),this.powers.splice(o,1);continue}c.life<=0&&(this.fx.emit("poof",this.v.set(c.x,c.y,c.z),.6),this.free(c),this.powers.splice(o,1))}return{coins:s,power:a}}take(e){const t=this.pool.get(e)??[];this.pool.set(e,t);const i=t.find(f=>!f.userData.busy);if(i)return i.userData.busy=!0,i;const s=ri[e],a=new kn,r=new pt(new Cn(.9,.9,.9),new ln({color:s.color,emissive:s.color,emissiveIntensity:.45,roughness:.4})),o=new ln({color:16777215,emissive:16777215,emissiveIntensity:.3}),c=new pt(new Cn(.94,.94,.2),o),l=new pt(new Cn(.2,.94,.94),o),d=new pt(new Cn(.5,.18,.5),o);d.position.y=.55;const u=new pt(new Nn(.5,.5,12,12,1,!0),new cn({color:s.color,transparent:!0,opacity:.22,depthWrite:!1,side:Rn}));return a.add(r,c,l,d,u),a.userData={busy:!0,beam:u},this.scene.add(a),t.push(a),a}free(e){e.mesh.visible=!1,e.mesh.userData.busy=!1}}const Qt=256;function rd(n,e=Qt){const t=document.createElement("canvas");t.width=t.height=e,n(t.getContext("2d"));const i=new zn(t);return i.colorSpace=tn,i.wrapS=i.wrapT=Di,i.anisotropy=4,i}function od(n){const e=[];let t=n;const i=()=>(t=t*16807%2147483647)/2147483647;for(let a=0;a<4;a++)for(let r=0;r<5;r++){const o=1<<a;e.push({fx:Math.round((i()*2-1)*3*o),fy:Math.round((i()*2-1)*3*o),ph:i()*Math.PI*2,a:1/o})}const s=e.reduce((a,r)=>a+r.a,0);return(a,r)=>{let o=0;for(const c of e)o+=c.a*Math.sin((c.fx*a+c.fy*r)*Math.PI*2+c.ph);return .5+.5*(o/s)*1.8}}function cd(n,e){e=Math.min(1,Math.max(0,e));for(let t=1;t<n.length;t++)if(e<=n[t][0]){const[i,s]=n[t-1],[a,r]=n[t],o=(e-i)/(a-i);return[0,1,2].map(c=>s[c]+(r[c]-s[c])*o)}return n[n.length-1][1]}function Dv(n,e){const t=od(n);return rd(i=>{const s=i.createImageData(Qt,Qt);for(let a=0;a<Qt;a++)for(let r=0;r<Qt;r++){const[o,c,l]=cd(e,t(r/Qt,a/Qt)),d=(a*Qt+r)*4;s.data[d]=o,s.data[d+1]=c,s.data[d+2]=l,s.data[d+3]=255}i.putImageData(s,0,0)})}const Uv=()=>{let n=42;const e=()=>(n=n*16807%2147483647)/2147483647,t=Array.from({length:22},()=>[e(),e()]),i=od(9);return rd(s=>{const a=s.createImageData(Qt,Qt);for(let r=0;r<Qt;r++)for(let o=0;o<Qt;o++){const c=o/Qt,l=r/Qt;let d=9,u=9;for(const[h,w]of t){const A=Math.min(Math.abs(c-h),1-Math.abs(c-h)),M=Math.min(Math.abs(l-w),1-Math.abs(l-w)),R=Math.hypot(A,M);R<d?(u=d,d=R):R<u&&(u=R)}const f=(u-d)*14+(i(c,l)-.5)*.35,[g,x,E]=cd([[0,[255,250,190]],[.12,[255,205,60]],[.3,[255,120,20]],[.5,[200,55,15]],[.75,[110,28,12]],[1,[70,18,10]]],f),m=(r*Qt+o)*4;a.data[m]=g,a.data[m+1]=x,a.data[m+2]=E,a.data[m+3]=255}s.putImageData(a,0,0)})},Nv=()=>{const n=Dv(5,[[0,[170,215,245]],[.6,[205,235,252]],[1,[245,252,255]]]),e=n.image.getContext("2d");e.strokeStyle="rgba(255,255,255,.7)",e.lineWidth=3;for(let t=0;t<6;t++)e.beginPath(),e.moveTo(t*50-40,0),e.lineTo(t*50+60,Qt),e.stroke();return e.strokeStyle="rgba(80,140,190,.6)",e.lineWidth=1.5,e.beginPath(),e.moveTo(40,60),e.lineTo(95,110),e.lineTo(88,160),e.moveTo(95,110),e.lineTo(150,128),e.stroke(),e.strokeStyle="rgba(255,255,255,.95)",e.lineWidth=10,e.strokeRect(5,5,Qt-10,Qt-10),n.needsUpdate=!0,n};var Lt=(n=>(n[n.None=0]="None",n[n.Fire=1]="Fire",n[n.Ice=2]="Ice",n[n.Wet=3]="Wet",n[n.Shock=4]="Shock",n[n.Slime=5]="Slime",n))(Lt||{});const $t=2,kv=7,xa=12,xc=1.6,Ov=10,_c=80,Fv=40,mr=.3,on=new Da,Bv=700;function Gv(){const n=document.createElement("canvas");n.width=64,n.height=128;const e=n.getContext("2d"),t=()=>{e.beginPath(),e.moveTo(32,4),e.bezierCurveTo(44,40,60,62,58,92),e.bezierCurveTo(56,116,42,126,32,126),e.bezierCurveTo(22,126,8,116,6,92),e.bezierCurveTo(4,62,20,40,32,4),e.closePath()};e.filter="blur(5px)";const i=e.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(230,40,0,0)"),i.addColorStop(.3,"rgba(240,60,0,.9)"),i.addColorStop(1,"rgba(255,120,0,1)"),e.fillStyle=i,t(),e.fill(),e.save(),e.translate(32,128),e.scale(.55,.6),e.translate(-32,-128);const s=e.createLinearGradient(0,0,0,128);s.addColorStop(0,"rgba(255,200,40,0)"),s.addColorStop(.45,"rgba(255,210,40,1)"),s.addColorStop(1,"rgba(255,245,170,1)"),e.fillStyle=s,t(),e.fill(),e.restore();const a=new zn(n);return a.colorSpace=tn,a}function Hv(){const n=document.createElement("canvas");n.width=64,n.height=128;const e=n.getContext("2d"),t=[[38,4],[22,52],[36,56],[18,124],[46,62],[31,58],[48,4]],i=()=>{e.beginPath(),e.moveTo(...t[0]);for(const a of t.slice(1))e.lineTo(...a);e.closePath()};e.shadowColor="rgba(255,220,40,1)",e.shadowBlur=14,e.fillStyle="rgba(255,200,20,1)",i(),e.fill(),e.shadowBlur=0,e.save(),e.translate(33,64),e.scale(.55,.85),e.translate(-33,-64),e.fillStyle="rgba(255,255,230,1)",i(),e.fill(),e.restore();const s=new zn(n);return s.colorSpace=tn,s}function zv(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);return t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(.45,"rgba(255,255,255,.6)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new zn(n)}class bc{constructor(e,t=Gv(),i=Bv,s=!1){this.max=i,this.n=0,this.t=0;const a=new xi(1,1.5).translate(0,.75,0),r=a.clone().rotateY(Math.PI/2),o=ia([a,r]);this.mesh=new yn(o,new cn({map:t,transparent:!0,depthWrite:!1,side:Rn,blending:s?nr:ya}),i),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,e.add(this.mesh)}add(e,t,i,s,a){if(this.n>=this.max||s<.05)return;const r=1+Math.sin(this.t*13+a*7.1)*.18+Math.sin(this.t*23+a*3.3)*.1;on.position.set(e,t,i),on.rotation.set(Math.sin(this.t*5+a)*.12,a*2.4,0),on.scale.set(s*(1.1-(r-1)*.5),s*r,s*(1.1-(r-1)*.5)),on.updateMatrix(),this.mesh.setMatrixAt(this.n++,on.matrix)}commit(e){this.t+=e,this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n&&(this.mesh.instanceMatrix.needsUpdate=!0),this.n=0}clear(){this.n=0,this.mesh.count=0}}function Mc(n){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),i=t.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,n?"rgba(255,252,183,.97)":"rgba(153,226,255,.8)"),i.addColorStop(.78,n?"rgba(83,223,255,.92)":"rgba(43,156,221,.75)"),i.addColorStop(1,n?"rgba(70,195,255,0)":"rgba(43,156,221,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),t.strokeStyle=n?"rgba(255,255,222,.85)":"rgba(222,247,255,.55)",t.lineWidth=2;for(const a of[16,29,43])t.beginPath(),t.ellipse(61,62,a,a*.8,-.3,0,Math.PI*2),t.stroke();const s=new zn(e);return s.colorSpace=tn,s}function Vv(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(48,43,4,64,64,64);t.addColorStop(0,"rgba(205,255,98,.98)"),t.addColorStop(.78,"rgba(77,208,23,.94)"),t.addColorStop(1,"rgba(40,151,10,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);for(const[s,a,r]of[[43,44,13],[80,54,9],[63,84,12],[91,83,6],[36,74,7]]){const o=e.createRadialGradient(s-r*.35,a-r*.4,0,s,a,r);o.addColorStop(0,"rgba(249,255,210,.98)"),o.addColorStop(.4,"rgba(162,255,69,.75)"),o.addColorStop(1,"rgba(33,125,7,.82)"),e.fillStyle=o,e.beginPath(),e.arc(s,a,r,0,Math.PI*2),e.fill()}const i=new zn(n);return i.colorSpace=tn,i}class Wv{constructor(e,t,i,s){this.half=t,this.flames=i,this.bolts=s,this.shocked=[],this.dirty=!0,this.burning=[],this.onReact=null,this.n=Math.round(t*2/$t);const a=this.n*this.n;this.state=new Uint8Array(a),this.timer=new Float64Array(a);const r=new xi($t*.98,$t*.98).rotateX(-Math.PI/2),o=new xi($t*1.35,$t*1.35).rotateX(-Math.PI/2),c=new yn(o,new cn({map:zv(),color:2758156,transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),a),l=Nv(),d=new yn(r,new ln({map:l,color:14218239,roughness:.08,transparent:!0,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a),u=new xi($t*1.15,$t*1.15).rotateX(-Math.PI/2),f=(g,x,E=0)=>{const m=new yn(u,new ln({map:g,roughness:.05,emissive:E,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a);return m.position.y=x,m};c.position.y=.06,d.position.y=.04,this.meshes=[c,d,f(Mc(!1),.035),f(Mc(!0),.05,1519668),f(Vv(),.045)];for(const g of this.meshes)g.count=0,g.frustumCulled=!1,g.receiveShadow=!0,e.add(g)}idx(e,t){const i=Math.floor((e+this.half)/$t),s=Math.floor((t+this.half)/$t);return i<0||s<0||i>=this.n||s>=this.n?-1:s*this.n+i}center(e,t){return t.set(e%this.n*$t-this.half+$t/2,0,Math.floor(e/this.n)*$t-this.half+$t/2)}at(e,t){const i=this.idx(e,t);return i<0?0:this.state[i]}setCell(e,t,i){this.state[e]!==t&&(this.dirty=!0),this.state[e]=t,this.timer[e]=i}react(e,t){if(!this.onReact)return;const i=this.center(t,on.position);this.onReact(e,i.x,i.z)}ignite(e,t,i=kv){const s=this.idx(e,t);if(!(s<0))switch(this.state[s]){case 2:this.setCell(s,3,xa),this.react("melt",s);break;case 3:this.setCell(s,3,xa),this.react("steam",s);break;case 5:this.setCell(s,1,i*2),this.react("slimeFire",s);break;case 4:break;default:this.setCell(s,1,Math.max(this.timer[s],i))}}freeze(e){return this.state[e]===1?(this.setCell(e,3,xa),this.react("steam",e),!0):(this.setCell(e,2,0),!1)}freezeAt(e,t){const i=this.idx(e,t);return i>=0&&this.freeze(i)}wetAt(e,t){const i=this.idx(e,t);if(i<0)return;const s=this.state[i];if(s!==2){if(s===4){this.setCell(i,4,xc);return}this.setCell(i,3,xa),s===1&&this.react("steam",i)}}shockAt(e,t){const i=this.idx(e,t);if(this.state[i]!==3&&this.state[i]!==4)return 0;const s=[],a=new Set;let r=!1;const o=c=>{const l=this.state[c];s.length>=_c||a.has(c)||l!==3&&l!==4||(s.push(c),a.add(c),l===3&&(r=!0),this.setCell(c,4,xc))};o(i);for(let c=0;c<s.length&&s.length<_c;c++){const l=s[c],d=l%this.n;d>0&&o(l-1),d+1<this.n&&o(l+1),o(l-this.n),o(l+this.n)}return r&&this.react("shock",i),s.length}slimeAt(e,t){const i=this.idx(e,t),s=this.state[i];(s===0||s===3||s===5)&&this.setCell(i,5,Ov)}counts(){const e=[0,0,0,0,0,0];for(const t of this.state)e[t]++;return{fire:e[1],ice:e[2],wet:e[3],shock:e[4],slime:e[5]}}reset(){this.state.fill(0),this.timer.fill(0),this.burning.length=0,this.shocked.length=0;for(const e of this.meshes)e.count=0;this.dirty=!1}update(e){for(let i=0;i<this.state.length;i++){const s=this.state[i];s===0||s===2||s===3||s===5||(this.timer[i]-=e,this.timer[i]<=0&&(s===4?this.setCell(i,3,xa):this.setCell(i,0,0)))}this.dirty&&this.rebuild();for(const i of this.burning){const s=i%this.n*$t-this.half+$t/2,a=Math.floor(i/this.n)*$t-this.half+$t/2,r=Math.min(1,this.timer[i]/1.2);this.flames.add(s-.45+i*37%7/10,.07,a-.3+i*13%5/10,1.15*r,i),this.flames.add(s+.4-i*11%6/10,.07,a+.35-i*29%7/10,.85*r,i+.5)}let t=Math.min(Fv,this.shocked.length);for(let i=0;i<this.shocked.length&&t>0;i++){const s=this.shocked.length-i;if(t<s&&Math.random()*s>=t)continue;const{x:a,z:r}=this.center(this.shocked[i],on.position);this.bolts.add(a+(Math.random()-.5)*$t,.2+Math.random()*.4,r+(Math.random()-.5)*$t,.9+Math.random()*.5,Math.random()*10),t--}}rebuild(){this.dirty=!1;for(const e of this.meshes)e.count=0;this.burning.length=0,this.shocked.length=0;for(let e=0;e<this.state.length;e++){const t=this.state[e];if(t===0)continue;this.center(e,on.position),on.rotation.set(0,0,0),on.scale.setScalar(1),on.updateMatrix();const i=this.meshes[t-1];i.setMatrixAt(i.count++,on.matrix),t===1&&this.burning.push(e),t===4&&this.shocked.push(e)}for(const e of this.meshes)e.count&&(e.instanceMatrix.needsUpdate=!0)}}const _a=260;class Xv{constructor(e,t){this.half=t,this.pos=new Float32Array(_a*3),this.on=!1,this.mesh=new yn(new Cn(.12,.7,.12),new cn({color:13627391,transparent:!0,opacity:.8}),_a),this.mesh.frustumCulled=!1,this.mesh.count=0,e.add(this.mesh);for(let i=0;i<_a;i++)this.respawn(i,Math.random()*26)}respawn(e,t=26){this.pos[e*3]=(Math.random()*2-1)*this.half,this.pos[e*3+1]=t,this.pos[e*3+2]=(Math.random()*2-1)*this.half}update(e){if(!this.on){this.mesh.count=0;return}for(let t=0;t<_a;t++)this.pos[t*3+1]-=e*22,this.pos[t*3+1]<0&&this.respawn(t),on.position.set(this.pos[t*3],this.pos[t*3+1],this.pos[t*3+2]),on.rotation.set(0,0,0),on.scale.setScalar(1),on.updateMatrix(),this.mesh.setMatrixAt(t,on.matrix);this.mesh.count=_a,this.mesh.instanceMatrix.needsUpdate=!0}}const Ha=-2.5,zs=.45;class Kv{constructor(e,t){this.level=Ha,this.rising=0,this.top=zs,this.from=Ha,this.tex=Uv(),this.tex.wrapS=this.tex.wrapT=Di,this.tex.repeat.set(t/3,t/3),this.mesh=new pt(new xi(t*2+6,t*2+6).rotateX(-Math.PI/2),new cn({map:this.tex,color:16777215})),this.mesh.visible=!1,e.add(this.mesh)}rise(e,t=zs){this.rising=e,this.top=t,this.from=this.level,this.mesh.visible=!0}reset(){this.level=Ha,this.rising=0,this.top=zs,this.mesh.visible=!1,this.mesh.position.y=Ha}update(e){this.mesh.visible&&(this.rising>0&&(this.level=Math.min(this.top,this.level+(this.top-this.from)/this.rising*e),this.level>=this.top&&(this.rising=0)),this.mesh.position.y=this.level,this.tex.offset.x+=e*.03,this.tex.offset.y+=e*.02)}}const Sc="button";let Ec=null,Tc=0;function ms(){window.__tapOn||(window.__tapOn=!0,addEventListener("pointerup",n=>{if(n.pointerType==="mouse")return;const e=n.target?.closest?.(Sc);!e||e.disabled||(Ec=e,Tc=performance.now(),e.click())},!0),addEventListener("click",n=>{if(!n.isTrusted)return;const e=n.target?.closest?.(Sc);e&&e===Ec&&performance.now()-Tc<800&&(n.stopImmediatePropagation(),n.preventDefault())},!0))}const gr=[3,5,7,10],Gn={fire:{ru:{m:"огненный",f:"огненная",pl:"огненные",gpl:"огненных"},en:"fire"},ice:{ru:{m:"ледяной",f:"ледяная",pl:"ледяные",gpl:"ледяных"},en:"ice"},giant:{ru:{m:"гигантский",f:"гигантская",pl:"гигантские",gpl:"гигантских"},en:"giant"},bouncy:{ru:{m:"прыгучий",f:"прыгучая",pl:"прыгучие",gpl:"прыгучих"},en:"bouncy"},fast:{ru:{m:"быстрый",f:"быстрая",pl:"быстрые",gpl:"быстрых"},en:"fast"},plain:{ru:{m:"обычный",f:"обычная",pl:"обычные",gpl:"обычных"},en:"plain"}},Ji={chicken:{ru:{g:"f",one:"курица",few:"курицы",many:"куриц"},en:["chicken","chickens"]},cat:{ru:{g:"m",one:"кот",few:"кота",many:"котов"},en:["cat","cats"]},shark:{ru:{g:"f",one:"акула",few:"акулы",many:"акул"},en:["shark","sharks"]},banana:{ru:{g:"m",one:"банан",few:"банана",many:"бананов"},en:["banana","bananas"]},meteor:{ru:{g:"m",one:"метеорит",few:"метеорита",many:"метеоритов"},en:["meteor","meteors"]},bomb:{ru:{g:"f",one:"бомба",few:"бомбы",many:"бомб"},en:["bomb","bombs"]},snowman:{ru:{g:"m",one:"снеговик",few:"снеговика",many:"снеговиков"},en:["snowman","snowmen"]},slime:{ru:{g:"m",one:"слайм",few:"слайма",many:"слаймов"},en:["slime","slimes"]},zombie:{ru:{g:"m",one:"зомби",few:"зомби",many:"зомби"},en:["zombie","zombies"]},dino:{ru:{g:"m",one:"динозавр",few:"динозавра",many:"динозавров"},en:["dinosaur","dinosaurs"]},ufo:{ru:{g:"m",one:"НЛО",few:"НЛО",many:"НЛО"},en:["UFO","UFOs"]},tornado:{ru:{g:"m",one:"торнадо",few:"торнадо",many:"торнадо"},en:["tornado","tornadoes"]},bee:{ru:{g:"f",one:"пчела",few:"пчелы",many:"пчёл"},en:["bee","bees"]},boulder:{ru:{g:"m",one:"валун",few:"валуна",many:"валунов"},en:["boulder","boulders"]},frog:{ru:{g:"f",one:"лягушка",few:"лягушки",many:"лягушек"},en:["frog","frogs"]}},Qi=Object.keys(Gn),ea=Object.keys(Ji);function jv(n){const e=n%10,t=n%100;return e===1&&t!==11?"one":e>=2&&e<=4&&(t<12||t>14)?"few":"many"}function yr(n,e,t){if(nf()==="en")return[Gn[e].en,Ji[t].en[n===1?0:1]];const i=Gn[e].ru,s=Ji[t].ru,a=jv(n);return a==="one"?[s.g==="f"?i.f:i.m,s.one]:a==="few"?[s.g==="f"?i.pl:i.gpl,s.few]:[i.gpl,s.many]}function wc(n,e,t){const[i,s]=yr(n,e,t);return`${n} ${i} ${s}!`.toUpperCase()}const yc={chicken:0,cat:1,shark:2,banana:3,meteor:4,bomb:5,snowman:6,slime:7,zombie:14,dino:15,ufo:16,tornado:17,bee:18,boulder:19,frog:20,fire:8,ice:9,giant:10,bouncy:11,fast:12,plain:13},ld=n=>vr(n),vr=n=>`${yc[n]%4*33.333}% ${Math.floor(yc[n]/4)*20}%`,Vs=5,Ac=.6,xr=66,Ta=.34,dd=.11,Vi=Ta+dd,Rc=.22,Cc=.14,$v=[gr,Qi,ea],qv=[12.8,14,15.2],Fi=(n,e)=>(n%e+e)%e;class Yv{constructor(e,t){this.lanes=[],this.stopped=0,this.landed=0,this.autoT=0,this.onDone=null,this.forced=null,this.open=!1,this.hideTimer=0,this.oneTap=!1,this.choiceT=0,this.choiceOpts=null,this.gap=Ac,Jv(),ms(),this.ru=/[а-яё]/i.test(t),this.box=document.createElement("div"),this.box.className="reels",this.box.inert=!0;const i=document.createElement("div");i.className="reels-frame",$v.forEach((o,c)=>{const l=document.createElement("div");l.className="reel";const d=document.createElement("div");d.className="reel-track";const u=Array.from({length:5},(f,g)=>{const x=document.createElement("div");x.className="reel-symbol",x.style.top=`${50+(g-2.5)*xr}%`;const E=document.createElement(c===0?"span":"i");return x.appendChild(E),d.appendChild(x),E});l.appendChild(d),i.appendChild(l),this.lanes.push({cell:l,track:d,slots:u,list:o,speed:qv[c],position:0,painted:-1,brake:null})}),this.btn=document.createElement("button"),this.btn.type="button",this.btn.className="reels-stop",this.btn.disabled=!0;const s=document.createElement("span");s.className="reels-stop-label",s.textContent=t,this.btn.appendChild(s),this.btn.setAttribute("aria-label",t);const a=new Image,r=/[а-яё]/i.test(t)?"ru":"en";a.onload=()=>{this.btn.style.backgroundImage=`url(${a.src})`,this.btn.classList.add("art")},a.src=`./assets/ui/stop_${r}.webp?v=mx8p0wag`,this.btn.addEventListener("click",()=>this.press()),this.badge=document.createElement("b"),this.badge.className="reels-count",this.btn.appendChild(this.badge),this.choiceBox=document.createElement("div"),this.choiceBox.className="reels-choice",this.box.append(i,this.btn,this.choiceBox),e.appendChild(this.box),addEventListener("keydown",o=>{!this.spinning||o.code!=="KeyE"&&o.code!=="Enter"||(o.preventDefault(),o.repeat||this.press())})}spin(e,t=null,i={}){clearTimeout(this.hideTimer),this.oneTap=!!i.oneTap,this.gap=Ac;for(const s of this.lanes[0].slots)s.classList.remove("recount");this.onDone=e,this.forced=t,this.stopped=0,this.landed=0,this.autoT=i.auto??Vs;for(const s of this.lanes)s.position=Math.random()*s.list.length,s.brake=null,s.cell.classList.add("rolling"),s.cell.style.transform="",this.paint(s);this.box.inert=!1,this.box.classList.add("show"),this.btn.disabled=!1,this.open=!0,this.renderControls(),Xe.play("spin",.04),this.choiceOpts=i.choice??null,this.box.classList.toggle("choosing",!!this.choiceOpts),this.choiceOpts&&this.showChoice(this.choiceOpts)}showChoice(e){this.choiceT=4,this.btn.disabled=!0,this.choiceBox.replaceChildren();const t=document.createElement("b");t.textContent=this.ru?"ВЫБЕРИ, КАКИЕ БУДУТ!":"PICK WHAT KIND!",this.choiceBox.appendChild(t);const i=document.createElement("div");for(const s of e){const a=document.createElement("button");a.type="button";const r=document.createElement("i");r.style.backgroundPosition=vr(s);const o=document.createElement("span");o.textContent=this.ru?Gn[s].ru.pl:Gn[s].en,a.append(r,o),a.addEventListener("click",()=>this.pickChoice(s)),i.appendChild(a)}this.choiceBox.appendChild(i)}pickChoice(e){this.choiceOpts&&(this.choiceOpts=null,this.forced={...this.forced??{},adj:e},this.box.classList.remove("choosing"),this.btn.disabled=!1,Xe.play("click",.05),this.autoT=Vs)}hide(){clearTimeout(this.hideTimer),this.open=!1,this.onDone=null,this.btn.disabled=!0,this.box.inert=!0,this.box.classList.remove("show")}get spinning(){return this.open&&this.landed<this.lanes.length}rect(){return this.open?this.box.getBoundingClientRect():null}highlight(e){this.btn.classList.toggle("tut-glow",e)}press(){!this.open||this.choiceOpts||this.stopped===this.lanes.length||this.oneTap&&this.stopped>0||(Xe.play("click",.05),this.stop(),this.oneTap?(this.gap=.22,this.autoT=.22):this.autoT=Vs)}stop(){const e=this.lanes[this.stopped],t=[this.forced?.n,this.forced?.adj,this.forced?.noun][this.stopped],i=t===void 0?-1:e.list.indexOf(t),s=e.position;let a=Math.ceil(s+2);if(i>=0){const r=Math.ceil(s+.6);a=r+Fi(i-r,e.list.length)}e.brake={from:s,to:a,elapsed:0},this.stopped++,this.renderControls()}update(e){if(!this.open)return;if(this.choiceOpts){(this.choiceT-=e)<=0&&this.pickChoice(this.choiceOpts[Math.floor(Math.random()*this.choiceOpts.length)]),this.advance(e);return}for(;this.stopped<this.lanes.length&&e>=this.autoT;)this.advance(this.autoT),e-=this.autoT,this.stop(),this.autoT=this.gap;if(this.autoT-=e,this.advance(e),this.landed!==this.lanes.length||!this.onDone)return;const t={n:gr[Fi(this.lanes[0].position,gr.length)],adj:Qi[Fi(this.lanes[1].position,Qi.length)],noun:ea[Fi(this.lanes[2].position,ea.length)]},i=this.onDone;this.onDone=null,this.hideTimer=window.setTimeout(()=>this.hide(),450),i(t)}advance(e){for(const t of this.lanes){const i=t.brake;if(!i){t.position=(t.position+t.speed*e)%t.list.length,this.paint(t);continue}if(i.elapsed>=Vi+Rc)continue;const s=i.elapsed;if(i.elapsed+=e,s<Vi&&(t.position=Zv(i,t.speed),this.paint(t),i.elapsed>=Vi&&(this.landed++,t.cell.classList.remove("rolling"),Xe.play("reelstop",.02,1,[1,1.12,1.26][this.landed-1]??1))),i.elapsed>=Vi){const a=(i.elapsed-Vi)/Rc;t.cell.style.transform=a<1?`scale(${1+.1*Math.sin(Math.PI*a)*(1-a)})`:""}}}paint(e){const t=Math.floor(e.position),i=Fi(t,e.list.length);e.painted!==i&&(e.slots.forEach((s,a)=>{const r=e.list[Fi(i+2-a,e.list.length)];if(typeof r=="number")s.textContent=String(r);else if(s.style.backgroundPosition=vr(r),r in Gn){const o=Gn[r];s.dataset.cap=this.ru?o.ru.pl:o.en}}),e.painted=i),e.track.style.transform=`translateY(${(e.position-t)*xr}%)`}gold(){this.box.classList.remove("gold"),this.box.offsetWidth,this.box.classList.add("gold"),clearTimeout(this.hideTimer),this.hideTimer=window.setTimeout(()=>{this.box.classList.remove("gold"),this.hide()},1300)}setCount(e){const t=this.lanes[0].slots[2];t.textContent!==String(e)&&(t.textContent=String(e),clearTimeout(this.hideTimer),this.hideTimer=window.setTimeout(()=>this.hide(),1e3),t.classList.remove("recount"),t.offsetWidth,t.classList.add("recount"))}renderControls(){const e=this.lanes.length-this.stopped;this.badge.textContent=String(e),this.badge.style.display=e&&!this.oneTap?"":"none",this.btn.disabled=e===0,this.lanes.forEach(({cell:t},i)=>t.classList.toggle("next",i===this.stopped))}}function Zv({from:n,to:e,elapsed:t},i){if(t<Ta){const a=t/Ta,r=e+Cc-n,o=Math.min(i*Ta,3*r);return n+r*a*a*(3-2*a)+o*a*(1-a)**2}if(t>=Vi)return e;const s=(t-Ta)/dd;return e+Cc*(1-s)**2*(1+2*s)}let Lc=!1;function Jv(){if(Lc)return;Lc=!0;const n=document.createElement("style");n.textContent=`
.reels{--margin:max(18px,env(safe-area-inset-left),env(safe-area-inset-right));
  --ink:#2a1250;--font:Nunito,"Arial Black",system-ui,sans-serif;
  --w:min(91vh,728px,calc(100vw - 2*var(--margin)));--y:0%;
  position:absolute;left:50%;z-index:7;bottom:calc(env(safe-area-inset-bottom) + max(10px,2vh));
  display:flex;align-items:center;gap:calc(var(--w)*.025);width:var(--w);pointer-events:none;
  opacity:0;visibility:hidden;transform:translate(-50%,var(--y)) scale(.85);
  transition:transform .22s ease-in,opacity .22s ease-in,visibility 0s .22s}
@media (pointer:coarse){.reels{--y:-50%;bottom:auto;top:calc(46% + (env(safe-area-inset-top) - env(safe-area-inset-bottom))/2)}}
.reels.show{opacity:1;visibility:visible;transform:translate(-50%,var(--y)) scale(1);
  transition:transform .32s cubic-bezier(.3,1.55,.55,1),opacity .18s ease-out,visibility 0s}
.reels-frame{position:relative;flex:1;min-width:0;display:flex;gap:calc(var(--w)*.012);padding:calc(var(--w)*.018);
  border-radius:calc(var(--w)*.04);border:clamp(3px,calc(var(--w)*.008),6px) solid var(--ink);
  background:linear-gradient(#ffe481 0%,#ffbd44 12%,#9e36cd 32%,#7322b1 65%,#e49126 95%,#ffe383);
  box-shadow:inset 0 0 0 clamp(2px,calc(var(--w)*.006),4px) #ffc13d,inset 0 2px #fff5c1,
    0 calc(var(--w)*.012) #4d1784,0 calc(var(--w)*.016) var(--ink)}
/* Лампочки ложатся на кайму, чтобы не сужать окна лент. */
.reels-frame::before,.reels-frame::after{content:'';position:absolute;z-index:2;pointer-events:none;
  left:4%;right:4%;height:calc(var(--w)*.017);border-radius:999px;
  background:radial-gradient(circle,#fffde0 0 24%,#ffeb79 27% 39%,#ffb92e8c 43%,transparent 64%) center/11.111% 100% repeat-x}
.reels-frame::before{top:0}
.reels-frame::after{bottom:0}
.reel{position:relative;flex:1;min-width:0;height:calc(var(--w)*.2);border-radius:calc(var(--w)*.025);overflow:hidden;
  background:linear-gradient(#e8d4c3,#fff9e8 34%,#fffdf3 64%,#ead6bf);color:#fff9e8;
  font:900 calc(var(--w)*.105)/1 var(--font);white-space:nowrap;
  -webkit-text-stroke:clamp(3px,calc(var(--w)*.009),7px) var(--ink);paint-order:stroke fill;text-shadow:0 .08em #522257}
.reel:first-child{flex:.65}
.reel-track{position:absolute;inset:0}
.reel-track{will-change:transform}
.reels-choice{display:none;position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:10px;padding:10px 14px;border-radius:20px;background:#fff;border:3px solid #4f3471;box-shadow:0 5px 0 #4f3471;text-align:center;font:900 16px/1.1 Nunito,"Arial Black",system-ui,sans-serif;color:#2a1250;z-index:3;white-space:nowrap}
.reels.choosing .reels-choice{display:block;animation:reel-recount .4s ease-out}
.reels.choosing .reels-stop{opacity:.35}
.reels-choice div{display:flex;gap:12px;margin-top:8px;justify-content:center}
.reels-choice button{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:96px;padding:8px 10px;border-radius:16px;border:3px solid #4f3471;background:#ffe14a;box-shadow:0 4px 0 #4f3471;cursor:pointer;font:900 14px/1 Nunito,"Arial Black",system-ui,sans-serif;color:#2a1250;text-transform:uppercase}
.reels-choice button:active{transform:translateY(3px);box-shadow:0 1px 0 #4f3471}
.reels-choice i{display:block;width:56px;height:56px;background:url(./assets/reel.webp?v=mx8p0wag) 0 0/400% 600% no-repeat}
.reels.gold .reels-frame{animation:reel-gold 1.2s ease-out;box-shadow:0 0 0 6px #ffd23a,0 0 40px 12px #ffd23a}
@keyframes reel-gold{0%,30%,60%{filter:brightness(1.6) saturate(1.4)}15%,45%,100%{filter:none}}
.reel-symbol span.recount{animation:reel-recount .5s ease-out;color:#ffe14a}
@keyframes reel-recount{0%{transform:scale(1.8) rotate(-8deg)}60%{transform:scale(.9)}100%{transform:none}}
.reel-symbol{position:absolute;inset-inline:0;height:${xr}%;display:grid;
  grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center}
.reel i{display:block;width:min(100%,calc(var(--w)*.16));aspect-ratio:1;background:url(./assets/reel.webp?v=mx8p0wag) 0 0/400% 600% no-repeat}
/* значок свойства поменьше и чуть выше — подпись под ним остаётся в своей ячейке, на соседей не налезает */
.reel i[data-cap]{position:relative;width:min(100%,calc(var(--w)*.096));margin-bottom:calc(var(--w)*.03)}
.reel i[data-cap]::after{content:attr(data-cap);position:absolute;left:50%;top:94%;transform:translateX(-50%);
  font-size:max(9px,calc(var(--w)*.026));line-height:1;letter-spacing:.01em;text-transform:uppercase;font-style:normal;
  -webkit-text-stroke:max(2px,calc(var(--w)*.005)) var(--ink);text-shadow:0 .06em #522257}
/* Тень скрывает обрезку символов у краёв, а блик выгибает окно по центру. */
.reel::after{content:'';position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(#4e286a65,transparent 34%,#ffffff24 49%,transparent 68%,#4e286a73);
  border-radius:inherit;box-shadow:inset 0 0 0 max(2px,calc(var(--w)*.004)) #351642}
.reels-stop{position:relative;isolation:isolate;pointer-events:none;flex:none;width:calc(var(--w)*.22);height:calc(var(--w)*.22);
  min-width:56px;min-height:56px;padding:0;border-radius:50%;cursor:pointer;touch-action:manipulation;
  background:linear-gradient(#ff7479,#f72d47 48%,#d50c36 75%,#a91237);color:#fff;border:clamp(3px,calc(var(--w)*.009),6px) solid #321034;
  font:900 max(13px,calc(var(--w)*.05))/1 var(--font);white-space:nowrap;
  -webkit-text-stroke:clamp(2px,calc(var(--w)*.007),5px) #521129;paint-order:stroke fill;text-shadow:0 .09em #521129;
  box-shadow:inset 0 0 0 max(2px,calc(var(--w)*.0045)) #ffcf50,0 calc(var(--w)*.012) #951442,0 calc(var(--w)*.017) #321034}
.reels-stop::before{content:'';position:absolute;z-index:-1;pointer-events:none;inset:8% 15% auto;height:35%;border-radius:50%;
  background:linear-gradient(#fffdf2d9,#fff6ec20)}
.reels-stop.art{background:center/contain no-repeat;border:none;box-shadow:none;border-radius:50%;filter:drop-shadow(0 calc(var(--w)*.012) 0 #321034)}
.reels-stop.art::before,.reels-stop.art .reels-stop-label{display:none}
.reels-stop.art:active{box-shadow:none;transform:translateY(3px) scale(.97)}
/* телефон вертикально (заказчик): по центру сверху большая СТОП, под ней барабан — всё по центру */
@media (pointer:coarse) and (orientation:portrait){
  .reels{flex-direction:column-reverse;gap:calc(var(--w)*.04)}
  .reels-frame{width:100%;flex:none}
  .reels-stop{width:calc(var(--w)*.36);height:calc(var(--w)*.36)}
}
.reels.show .reels-stop:not(:disabled){pointer-events:auto}
.reels-stop:focus-visible{outline:3px solid #fff;outline-offset:3px}
.reels-stop:active{transform:translateY(3px);box-shadow:inset 0 0 0 2px #ffcf50,0 2px #73122f}
.reels-stop:disabled{filter:grayscale(.4) brightness(.9)}
.reels.show .reels-stop:not(:disabled):not(:active){animation:stopPulse .8s ease-in-out infinite}
.reels-count{position:absolute;top:-12%;right:-12%;width:42%;height:42%;border-radius:50%;display:flex;align-items:center;justify-content:center;
  background:linear-gradient(#fff392,#ffb221);color:#63270e;border:max(2px,calc(var(--w)*.004)) solid #592543;
  font:900 max(13px,calc(var(--w)*.045))/1 var(--font);-webkit-text-stroke:0;text-shadow:none;box-shadow:inset 0 1px #fffde0,0 2px #8c4317}
.reel.next{box-shadow:0 0 0 max(2px,calc(var(--w)*.006)) #fff699,0 0 calc(var(--w)*.018) #ffd23a}
@keyframes stopPulse{50%{transform:scale(1.055)}}
@media (prefers-reduced-motion:reduce){.reels,.reels.show{transition:none}.reels.show .reels-stop:not(:disabled):not(:active){animation:none}}
`,document.head.appendChild(n)}const za=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="#2a1250" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`,Qv={tap:za('<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5A6.5 6.5 0 0 1 11.5 21h-.6a6 6 0 0 1-4.6-2.2L3.6 15.4a1.5 1.5 0 0 1 2.3-1.9L9 16"/>'),move:za('<path d="M12 3v18M3 12h18M12 3l-3 3m3-3 3 3M12 21l-3-3m3 3 3-3M3 12l3-3m-3 3 3 3M21 12l-3-3m3 3-3 3"/>'),jump:za('<path d="M5 15l7-7 7 7"/><path d="M5 20h14"/>'),goal:za('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4m8-4h3a3 3 0 0 1-3 4M12 13v4m-4 3h8l-1-3H9z"/>')},Ws={move:7,jump:7,goal:3.5};class ex{constructor(e,t){this.h=t,this.step="done",this.t=0,this.seenSpin=!1,tx(),this.el=document.createElement("div"),this.el.className="tut",this.el.setAttribute("role","status"),this.icon=this.el.appendChild(document.createElement("span")),this.icon.className="tut-ico",this.icon.setAttribute("aria-hidden","true"),this.text=this.el.appendChild(document.createElement("span")),e.appendChild(this.el)}get active(){return this.step!=="done"}get current(){return this.step}start(){this.seenSpin=!1,this.go("stop")}stop(){this.go("done")}setVisible(e){this.el.style.visibility=e?"":"hidden"}update(e){if(this.step==="done")return;this.t+=e;const t=this.h;switch(this.step){case"stop":t.reelsSpinning()?this.seenSpin=!0:this.seenSpin&&this.go("move");break;case"move":(t.moved()>2.5||this.t>Ws.move)&&this.go("jump");break;case"jump":(t.jumped()||this.t>Ws.jump)&&this.go("goal");break;case"goal":this.t>Ws.goal&&this.go("done");break}this.step!=="stop"&&t.reelsSpinning()?this.el.classList.remove("show"):this.step!=="done"&&this.el.classList.add("show"),this.dodge()}dodge(){const e=this.h.avoid();if(this.el.style.top=this.el.style.bottom="",!e)return;const t=this.el.getBoundingClientRect();if(t.bottom<=e.top||t.top>=e.bottom)return;const i=this.el.offsetParent?.getBoundingClientRect()??new DOMRect(0,0,innerWidth,innerHeight),s=10;e.bottom+s+t.height<=i.bottom-8?(this.el.style.top=`${e.bottom-i.top+s}px`,this.el.style.bottom="auto"):e.top-s-t.height>=i.top+64&&(this.el.style.top=`${e.top-i.top-s-t.height}px`,this.el.style.bottom="auto")}go(e){const t=this.h,i=t.touch();this.step=e,this.t=0,t.highlightStop(e==="stop"),t.highlightJump(e==="jump"),t.ghostStick(e==="move"&&i);const s={stop:["tap",t.L("Жми СТОП — барабан выберет хаос!","Hit STOP — the reels pick the chaos!")],move:i?["move",t.L("Беги: веди пальцем слева","Run: drag on the left side")]:["move",t.L("Беги: W A S D или стрелки","Run: W A S D or arrow keys")],jump:i?["jump",t.L("Прыгай: кнопка справа","Jump: the button on the right")]:["jump",t.L("Прыгай: ПРОБЕЛ","Jump: SPACE")],goal:["goal",t.L(`Убегай от хаоса ${t.round} секунд!`,`Escape the chaos for ${t.round} seconds!`)]};if(e==="done"){this.el.classList.remove("show");return}const[a,r]=s[e];this.icon.innerHTML=Qv[a],this.text.textContent=r,this.el.classList.remove("show","pop"),this.el.offsetWidth,this.el.classList.add("show","pop")}}let Pc=!1;function tx(){if(Pc)return;Pc=!0;const n=document.createElement("style");n.textContent=`
.tut{--tu:min(1vh,1vw,8px);position:absolute;left:0;right:0;margin:0 auto;width:fit-content;bottom:calc(env(safe-area-inset-bottom) + max(96px,24vh));z-index:7;
  display:flex;align-items:center;gap:.5em;max-width:min(64vw,640px);box-sizing:border-box;padding:.5em .95em .5em .6em;border-radius:999px;
  background:linear-gradient(#fffdf4,#ffe9a8);border:3px solid #2a1250;box-shadow:0 5px 0 #2a1250,0 10px 22px #0005;
  color:#2a1250;font:900 clamp(15px,calc(3.1*var(--tu)),26px)/1.15 Nunito,"Arial Black",system-ui,sans-serif;text-align:left;
  pointer-events:none;opacity:0;visibility:hidden;transition:opacity .25s,visibility 0s .25s}
.tut.show{opacity:1;visibility:visible;transition:opacity .25s}
.tut.pop{animation:tutPop .45s cubic-bezier(.2,1.6,.4,1)}
.tut-ico{flex:none;display:grid;place-items:center;width:1.8em;height:1.8em;border-radius:50%;background:#ffd23a;border:2px solid #2a1250}
.tut-ico svg{width:68%;height:68%}
@media (orientation:portrait){.tut{max-width:min(90vw,640px)}}
@media (pointer:fine){.tut{bottom:calc(env(safe-area-inset-bottom) + max(120px,30vh))}}   /* мышь: барабан внизу — подсказка над ним */
@keyframes tutPop{0%{transform:scale(.6)}100%{transform:scale(1)}}
.reels-stop.tut-glow,.jump-btn.tut-glow{animation:tutGlow 1s ease-in-out infinite}
@keyframes tutGlow{0%,100%{filter:drop-shadow(0 0 0 #ffd23a)}50%{filter:drop-shadow(0 0 14px #ffd23a) drop-shadow(0 0 6px #fff);scale:1.08}}
`,document.head.appendChild(n)}const nx={chicken:["Носится по арене и толкается","Runs around and shoves you"],cat:["Гонится и запрыгивает на ящики","Chases you and jumps onto crates"],shark:["Скачет по земле и оставляет лужи","Hops on land and leaves puddles"],banana:["Лежит на месте — не наступай!","Just lies there — don’t step on it!"],meteor:["Падает с неба — беги из красного круга","Falls from the sky — leave the red circle"],bomb:["Шипит, мигает и взрывается","Hisses, blinks and explodes"],snowman:["Бродит по арене, в огне тает","Wanders around, melts in fire"],slime:["Прыгает и оставляет липкую слизь","Bounces and leaves sticky slime"],zombie:["Кусает — и соперник сам становится зомби","Bites — and rivals turn into zombies"],dino:["Гонится рывками, а потом ревёт","Chases in bursts, then roars"],ufo:["Летает и тянет лучом вверх","Flies and pulls you up with a beam"],tornado:["Кружит и раскидывает всех","Spins and throws everyone around"],bee:["Летает на любой высоте — на горе не спрячешься","Flies at any height — hills won’t save you"],boulder:["Катится по прямой через всю арену","Rolls straight across the arena"],frog:["Прыгает даже на вершину башни","Jumps even to the top of the tower"]},ix={fire:["Горит и поджигает землю","Burns and sets the ground on fire"],ice:["Морозит землю — будет скользко","Freezes the ground — it gets slippery"],giant:["Огромный и опасный","Huge and dangerous"],bouncy:["Скачет и достаёт повыше","Bounces and reaches higher"],fast:["Быстрый и бьёт током","Fast and zaps with electricity"],plain:["Самый обычный… пока что","Just plain… for now"]};class ax{constructor(e,t){this.L=t,sx(),this.overlay=Dn("section",e,"chr-overlay enc-overlay"),this.overlay.inert=!0,this.overlay.setAttribute("role","dialog"),this.overlay.setAttribute("aria-modal","true"),this.overlay.setAttribute("aria-label",t("Энциклопедия хаоса","Chaos encyclopedia"));const i=Dn("header",this.overlay,"chr-header");this.back=Dn("button",i,"chr-candy chr-back"),this.back.type="button",this.back.textContent="←",this.back.setAttribute("aria-label",t("Назад","Back")),this.back.addEventListener("click",()=>{Xe.play("click",.05),this.onClose?.()}),Dn("h2",i,"chr-title").textContent=t("ХАОС","CHAOS"),this.counter=Dn("span",i,"enc-count"),this.grid=Dn("div",this.overlay,"chr-grid enc-grid"),this.grid.addEventListener("touchmove",s=>s.stopPropagation(),{passive:!0}),document.addEventListener("keydown",s=>{this.open&&s.key!=="Tab"&&s.stopPropagation()},!0)}get open(){return!this.overlay.inert}show(e){const t=new Set(e);this.grid.replaceChildren();let i=0;const s=r=>{Dn("h3",this.grid,"enc-section").textContent=r};s(this.L("КТО","WHO"));for(const r of ea){const o=t.has(r);o&&i++;const c=Ji[r];this.card(r,o,this.L(Va(c.ru.one),Va(c.en[0])),this.L(...nx[r]))}s(this.L("КАКОЙ","WHAT KIND"));for(const r of Qi){const o=t.has(r);o&&i++;const c=Gn[r];this.card(r,o,this.L(Va(c.ru.m),Va(c.en)),this.L(...ix[r]))}const a=ea.length+Qi.length;this.counter.textContent=`${i}/${a}`,this.counter.setAttribute("aria-label",this.L(`Открыто ${i} из ${a}`,`${i} of ${a} found`)),this.overlay.inert=!1,this.overlay.classList.add("chr-visible"),this.grid.scrollTop=0,this.back.focus({preventScroll:!0})}hide(){this.overlay.inert=!0,this.overlay.classList.remove("chr-visible")}card(e,t,i,s){const a=Dn("article",this.grid,`chr-card enc-card${t?" chr-owned enc-open":""}`),r=Dn("span",a,"chr-portrait enc-pic");r.setAttribute("aria-hidden","true");const o=Dn("i",r,"enc-icon");o.style.backgroundPosition=ld(e),Dn("span",a,"chr-name").textContent=t?i:"???",Dn("span",a,"enc-tip").textContent=t?s:this.L("Ещё не выпадал на барабане","Not rolled yet")}}const Va=n=>n.charAt(0).toUpperCase()+n.slice(1);function Dn(n,e,t){const i=document.createElement(n);return i.className=t,e.appendChild(i),i}let Ic=!1;function sx(){if(Ic)return;Ic=!0;const n=document.createElement("style");n.textContent=`
.enc-grid { grid-template-columns:repeat(auto-fill,minmax(min(clamp(112px,calc(19 * var(--u)),170px),29vw),1fr)); }
.enc-section { grid-column:1/-1; margin:4px 0 0; justify-self:start; padding:.15em .6em; border-radius:999px;
  background:#ffd23a; color:var(--ink); font-size:clamp(14px,calc(2.8 * var(--u)),22px); -webkit-text-stroke:0; }
.enc-card { cursor:default; }
.enc-icon { display:block; width:82%; aspect-ratio:1; background:url(./assets/reel.webp?v=mx8p0wag) 0 0/400% 600% no-repeat; }
.enc-card:not(.enc-open) .enc-icon { filter:brightness(0) opacity(.45); }
.enc-card:not(.enc-open) .chr-portrait > * { filter:brightness(0) opacity(.45); }
.enc-tip { font-size:clamp(12px,calc(1.9 * var(--u)),16px); font-weight:800; line-height:1.15; text-align:center; color:#4a3477; padding:0 4px 2px; }
.enc-card:not(.enc-open) .enc-tip { color:#7c6ba0; }
.enc-count { justify-self:end; padding:.2em .7em; border:2px solid var(--ink); border-radius:999px;
  background:linear-gradient(#fff4a4,#ffad26); color:#552409; -webkit-text-stroke:0; font-size:clamp(15px,calc(3 * var(--u)),24px); }
`,document.head.appendChild(n)}const rx=["Kirill_2014","pro_nastya","DimkaYT","SuperMax777","Lizka_kitty","Noob_Master","TimurPlay","sonya.bloxy","Artem_GG","xX_Egor_Xx","Vika_cute","MegaBuilder"],ox=["Kirill","Nastya","Dimka","Max","Liza","Timur","Sonya","Artem","Egor","Vika","Misha","Polina","Danya","Sasha","Katya","Vanya","Alisa","Matvey","Arina","Lev","Mila","Gleb","Yana","Roma","Dasha","Fedya","Kira","Sema","Ulya","Nikita","Tema","Lera","Ilya","Vera","Mark","Eva","Zhenya","Tasya","Bogdan","Masha"],Dc=["Shadow","Ninja","Pixel","Blox","Turbo","Lucky","Crazy","Speedy","Gamer","Builder","Cookie","Panda","Foxy","Bunny","Dragon","Rocket","Storm","Frosty","Sunny","Zombie","Kitty","Banana","Taco","Noob","Boss","Legend","Cheese","Mango"],Ci=n=>n[Math.floor(Math.random()*n.length)],Wa=()=>Ci(["",String(Math.floor(Math.random()*99)+1),String(2008+Math.floor(Math.random()*11)),"777","228","1337","_"+(Math.floor(Math.random()*9)+1)]);function ns(){const n=Ci(ox),e=Ci(Dc),t=Math.random();return(t<.12?Ci(rx):t<.3?`${n}_${e}${Wa()}`:t<.45?`${e}${Ci(Dc)}${Wa()}`:t<.55?`xX_${n}_Xx`:t<.65?`${n.toLowerCase()}.${e.toLowerCase()}`:t<.75?`pro_${n.toLowerCase()}${Wa()}`:t<.85?`${n}${Ci(["YT","Play","_GG","TV","Top","_cool"])}`:`${n}${Wa()||"_"+(Math.floor(Math.random()*90)+10)}`).slice(0,16)}const Bi=.2,Xa=2.3,cx=.4,Uc=2.05,lx=.5,dx=.3;class ux{constructor(e,t,i,s,a){this.alive=!0,this.gone=!1,this.think=Math.random()*Bi,this.dir=new ce(0,0,1),this.moving=!1,this.jump=!1,this.burnT=0,this.panicT=0,this.skill=.35+Math.random()*.55,this.noticeT=0,this.wx=0,this.wz=0,this.wanderT=0,this.idleT=0,this.hoppy=.06+Math.random()*.14,this.rv=new ce,this.spin=new ce,this.lying=!1,this.avatar=new cs(fr[(i+1)%fr.length].look,!0),e.add(this.avatar.root),this.ctl=new nd(this.avatar,(r,o,c)=>t.move(r,o,c)),this.tag=ud(s),this.avatar.root.add(this.tag),this.ctl.onJump=()=>a.puff?.(this.ctl.pos.x,this.ctl.pos.y,this.ctl.pos.z,.35),this.ctl.onLand=r=>{r>7&&a.puff?.(this.ctl.pos.x,this.ctl.pos.y,this.ctl.pos.z,Math.min(1,r/16))}}reset(e,t){this.alive=!0,this.gone=!1,this.lying=!1,this.burnT=0,this.panicT=0,this.noticeT=0,this.moving=!1,this.skill=.35+Math.random()*.55,this.hoppy=.06+Math.random()*.14,this.wanderT=0,this.idleT=0;const i=this.avatar.root;i.visible=!0,i.rotation.set(0,0,0),this.tag.material.opacity=1,this.ctl.setSpawn(new ce(e,.01,t),Math.atan2(-e,-t)),this.ctl.respawn(),this.ctl.grip=1,this.ctl.speedMul=1}setNick(e,t=0){const i=this.tag.material,s=i.map;i.map=Ar(e,t),i.needsUpdate=!0,s?.dispose()}get pos(){return this.alive?this.ctl.pos:this.avatar.root.position}kill(e,t,i){if(!this.alive)return;this.alive=!1;const s=Math.hypot(e,t)||1;this.rv.set(e/s*5*i,7+5*i,t/s*5*i),this.spin.set((Math.random()-.5)*14,(Math.random()-.5)*8,(Math.random()-.5)*14),this.tag.material.opacity=.35}vanish(){this.alive=!1,this.gone=!0,this.avatar.root.visible=!1}update(e,t){if(this.gone)return;if(!this.alive){this.fly(e,t);return}this.think-=e,this.think<=0&&(this.think=Bi,this.plan(t));const i=this.ctl.pos,a=this.ctl.grounded&&i.y<mr?t.cell(i.x,i.z):Lt.None;if(this.ctl.grip=a===Lt.Ice?.08:1,this.ctl.speedMul=a===Lt.Slime?.45:1,this.burnT=a===Lt.Fire||a===Lt.Shock?this.burnT+e:0,this.burnT>cx){this.kill(Math.random()-.5,Math.random()-.5,.6),t.died?.(i.x,i.y,i.z);return}this.ctl.update(e,{x:0,y:this.moving?1:0},this.jump,this.dir),this.jump=!1,t.lava()>i.y+.1&&(this.vanish(),t.died?.(i.x,i.y,i.z))}plan(e){const t=this.ctl.pos,i=e.time();let s=0,a=0,r=0,o=!1;for(const h of e.mobs()){if(!h.live)continue;const w=h.phase==="fall",A=w?h.tx:h.x,M=w?h.tz:h.z;let R=t.x-A,b=t.z-M;R*R+b*b<.001&&(R=.1,b=.07);const P=R*R+b*b,_=w?4.5:h.kind==="tornado"?9:h.kind==="ufo"?6:8;if(P>_*_||!w&&h.kind!=="tornado"&&h.kind!=="ufo"&&t.y>Uc&&h.y<t.y-1)continue;const y=(w?2:i>44?.3:1)/P;s+=R*y,a+=b*y,r+=y,!w&&P<49&&(o=!0)}r>.02?this.noticeT+=Bi:this.noticeT=0;const c=this.noticeT>=(1-this.skill)*.8;c||(s=0,a=0);for(const[h,w]of[[2,0],[-2,0],[0,2],[0,-2]]){const A=e.cell(t.x+h,t.z+w);(A===Lt.Fire||A===Lt.Shock)&&(s-=h*.12,a-=w*.12)}const l=25;t.x>l&&(s-=.4),t.x<-l&&(s+=.4),t.z>l&&(a-=.4),t.z<-l&&(a+=.4);const d=i>53?2.6:i>47?1.6:i>40?.6:0,u=Math.max(d,o&&c?Uc+.1:0),f=e.heightAt(t.x,t.z);if(u>0&&f<u-.1){const h=this.climbTarget(e,t,u);if(h){const w=h.x-t.x,A=h.z-t.z,M=Math.hypot(w,A)||1,R=d>0?1.2:.6;s+=w/M*R*Math.max(.3,r*4+.3),a+=A/M*R*Math.max(.3,r*4+.3)}}else if(u>0){const h=e.spots().find(w=>Math.abs(t.x-w.x)<w.sx&&Math.abs(t.z-w.z)<w.sz&&Math.abs(w.h-f)<.2);h&&(s=s*.25+(h.x-t.x)*.15,a=a*.25+(h.z-t.z)*.15)}else if(r===0){if(this.wanderT-=Bi,this.idleT>0){this.idleT-=Bi,this.moving=!1;return}(this.wanderT<=0||Math.hypot(this.wx-t.x,this.wz-t.z)<1.2)&&this.pickWander(e,t);const h=this.wx-t.x,w=this.wz-t.z,A=Math.hypot(h,w)||1;s=h/A,a=w/A}if(this.panicT>0?this.panicT-=Bi:c&&r>.05&&Math.random()<(1-this.skill)*.08&&(this.panicT=.8+Math.random()),this.panicT>0){const h=Math.atan2(a,s)+(Math.random()-.5)*3;s=Math.cos(h),a=Math.sin(h)}const g=Math.hypot(s,a);if(this.moving=g>.03,this.moving&&this.dir.set(s/g,0,a/g),this.moving&&u>0&&f>=u-.1){const h=t.x+this.dir.x*1.1,w=t.z+this.dir.z*1.1;e.heightAt(h,w)<Math.min(f,u)-.2&&(this.moving=!1)}const x=t.x+this.dir.x*1.3,E=t.z+this.dir.z*1.3,m=e.heightAt(x,E);if(this.moving&&m>t.y+.3&&m<=t.y+Xa&&this.ctl.grounded&&(this.jump=!0),this.moving&&this.ctl.grounded&&!this.jump){for(const h of e.mobs()){if(!h.live||h.phase==="fall"||h.kind==="tornado"||h.kind==="ufo"||Math.abs(h.y-t.y)>1.5)continue;const w=h.x-t.x,A=h.z-t.z,M=Math.hypot(w,A);if(M<2.6&&(w*this.dir.x+A*this.dir.z)/(M||1)>.5){this.jump=!0;break}}!this.jump&&Math.random()<this.hoppy*(r>0?1.6:1)&&(this.jump=!0)}}pickWander(e,t){this.wanderT=2+Math.random()*3.5,Math.random()<.12&&(this.idleT=.4+Math.random()*1.2);const i=e.player?.(),s=Math.random();if(i&&s<.3){const o=Math.random()*6.28,c=1.5+Math.random()*4;this.wx=i.x+Math.cos(o)*c,this.wz=i.z+Math.sin(o)*c;return}if(s<.55){const o=e.heightAt(t.x,t.z),c=e.spots().filter(l=>l.h>o+.3&&l.h<=o+Xa&&Math.max(l.sx,l.sz)>=.9&&Math.hypot(l.x-t.x,l.z-t.z)<18);if(c.length){const l=Ci(c);this.wx=l.x,this.wz=l.z;return}}const a=Math.random()*6.28,r=4+Math.random()*12;this.wx=hn.clamp(t.x+Math.cos(a)*r,-21,21),this.wz=hn.clamp(t.z+Math.sin(a)*r,-21,21)}climbTarget(e,t,i){const s=e.spots();let a=null,r=1/0;for(const d of s){if(d.h<i||Math.max(d.sx,d.sz)<.9)continue;const u=Math.hypot(d.x-t.x,d.z-t.z)+(d.h-i)*1.5;u<r&&(r=u,a=d)}if(!a)return null;const o=e.heightAt(t.x,t.z);if(a.h-o<=Xa)return a;let c=null,l=1/0;for(const d of s){if(d.h<=o+.3||d.h>o+Xa)continue;const u=Math.hypot(d.x-a.x,d.z-a.z)+Math.hypot(d.x-t.x,d.z-t.z)*.5;u<l&&(l=u,c=d)}return c??a}fly(e,t){const i=this.avatar.root;if(this.lying){t.lava()>i.position.y-.2&&(i.visible=!1),this.avatar.limp(e,0);return}this.rv.y-=30*e,i.position.addScaledVector(this.rv,e),i.rotation.x+=this.spin.x*e,i.rotation.y+=this.spin.y*e,i.rotation.z+=this.spin.z*e;const s=t.heightAt(i.position.x,i.position.z)+.3;i.position.y<s&&this.rv.y<0&&(i.position.y=s,this.rv.y=-this.rv.y*.35,this.rv.x*=.55,this.rv.z*=.55,this.spin.multiplyScalar(.5),Math.abs(this.rv.y)<1.5&&(this.lying=!0,i.rotation.set(-Math.PI/2,i.rotation.y,0),i.position.y=s-.05)),this.avatar.limp(e,Math.min(1,this.rv.length()/8))}}class fx{constructor(e,t,i,s){this.physics=t,this.h=s,this.list=[],this.step=new ce,this.playerLevel=1;for(let a=0;a<i;a++)this.list.push(new ux(e,t,a,ns(),s))}reset(e){const t=new Set;this.list.forEach((i,s)=>{let a=ns();for(let r=0;r<10&&t.has(a);r++)a=ns();t.add(a),i.setNick(a,Math.max(1,this.playerLevel+Math.round((Math.random()*2-1)*3))),i.reset(...e[s%e.length])})}update(e,t=null,i){for(const s of this.list)s.update(e,this.h);if(this.shove(t,e),i)for(const s of this.list){if(s.gone)continue;const a=s.pos,r=Math.hypot(a.x-i.x,a.y+1.2-i.y,a.z-i.z);s.avatar.root.visible=r>3.2&&this.h.lava()<=a.y-.2;const o=Math.min(1,r/9);s.tag.scale.set(2.4*o,.6*o,1)}}shove(e,t){const i=[];e&&i.push({c:e,share:dx});for(const r of this.list)r.alive&&i.push({c:r.ctl,share:1});const s=lx*2,a=Math.min(1,t*60)*1.2;for(let r=0;r<i.length;r++)for(let o=r+1;o<i.length;o++){const c=i[r],l=i[o];if(Math.abs(c.c.pos.y-l.c.pos.y)>1.6)continue;const d=l.c.pos.x-c.c.pos.x,u=l.c.pos.z-c.c.pos.z,f=Math.hypot(d,u);if(f>=s)continue;const g=f>1e-4?d/f:Math.random()-.5,x=f>1e-4?u/f:Math.random()-.5,E=s-f,m=c.share+l.share;this.push(c.c,-g,-x,E*c.share/m,a*c.share/m*2),this.push(l.c,g,x,E*l.share/m,a*l.share/m*2)}}push(e,t,i,s,a){this.step.set(t*s,0,i*s),this.physics.move(e.pos,this.step,1),e.vel.x+=t*a,e.vel.z+=i*a}get alive(){return this.list.filter(e=>e.alive).length}hit(e,t,i,s,a,r=1){const o=[];for(const c of this.list){if(!c.alive)continue;const l=c.pos;(l.x-e)**2+(l.z-i)**2>=s*s||Math.abs(l.y-t)>=2.2||(a?(c.vanish(),o.push([l.x,l.z])):(c.kill(l.x-e,l.z-i,r),this.h.died?.(l.x,l.y,l.z)))}return o}}function ud(n,e=0){const t=new af(new sf({map:Ar(n,e),depthTest:!1,transparent:!0}));return t.scale.set(2.4,.6,1),t.position.y=3.8,t.renderOrder=10,t}function Ar(n,e=0){const t=document.createElement("canvas");t.width=256,t.height=64;const i=t.getContext("2d"),s=e>0?58:0,a=236-s,r=s+(256-s)/2;if(s){const l=e>=20?"#ff5ad2":e>=10?"#ffb02a":e>=5?"#7dff6a":"#7cc4ff";i.shadowColor=l,i.shadowBlur=12,i.fillStyle=l,i.beginPath(),i.arc(30,32,23,0,Math.PI*2),i.fill(),i.shadowBlur=0,i.lineWidth=4,i.strokeStyle="#2a1250",i.stroke(),i.fillStyle="#2a1250",i.font=`900 ${e>=100?20:26}px Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(String(e),30,34)}const o=Math.min(34,34*a/Math.max(1,(i.font="bold 34px Arial, sans-serif",i.measureText(n).width)));i.font=`bold ${o}px Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.miterLimit=2,i.lineWidth=7,i.strokeStyle="rgba(0,0,0,.65)",i.strokeText(n,r,34),i.fillStyle="#ffffff",i.fillText(n,r,34);const c=new zn(t);return c.colorSpace=tn,c}class hx{constructor(e,t,i){this.L=t,this.src=i,this.ticket=0,gx(),this.overlay=xn("section",e,"chr-overlay lb-overlay"),this.overlay.inert=!0,this.overlay.setAttribute("role","dialog"),this.overlay.setAttribute("aria-modal","true"),this.overlay.setAttribute("aria-label",t("Рекорды","Leaderboard"));const s=xn("header",this.overlay,"chr-header");this.back=xn("button",s,"chr-candy chr-back"),this.back.type="button",this.back.textContent="←",this.back.setAttribute("aria-label",t("Назад","Back")),this.back.addEventListener("click",()=>{Xe.play("click",.05),this.onClose?.()}),xn("h2",s,"chr-title").textContent=t("РЕКОРДЫ","LEADERBOARD"),xn("span",s,"lb-spacer");const a=xn("div",this.overlay,"lb-body");this.note=xn("p",a,"lb-note"),this.status=xn("p",a,"lb-status"),this.list=xn("ol",a,"lb-list"),this.list.addEventListener("touchmove",r=>r.stopPropagation(),{passive:!0}),this.mine=xn("div",a,"lb-row lb-me lb-mine"),document.addEventListener("keydown",r=>{this.open&&r.key!=="Tab"&&r.stopPropagation()},!0)}get open(){return!this.overlay.inert}show(){this.overlay.inert=!1,this.overlay.classList.add("chr-visible"),this.back.focus({preventScroll:!0}),this.note.hidden=!this.src.demo,this.note.textContent=this.L("Пример таблицы — на площадке здесь будут настоящие игроки","Sample table — real players appear here on the platform"),this.list.replaceChildren(),this.mine.hidden=!0,this.setStatus(this.L("Загружаем…","Loading…"));const e=++this.ticket,t=new Promise((i,s)=>setTimeout(()=>s(new Error("timeout")),8e3));Promise.race([this.src.load(),t]).then(i=>{e!==this.ticket||!this.open||this.render(i)},()=>{e!==this.ticket||!this.open||(this.setStatus(this.L("Не получилось загрузить. Попробуй позже!","Couldn’t load. Try again later!")),this.renderMine(!1))})}hide(){this.ticket++,this.overlay.inert=!0,this.overlay.classList.remove("chr-visible")}setStatus(e){this.status.textContent=e,this.status.hidden=!e}render(e){this.setStatus(e.length?"":this.L("Пока пусто — стань первым!","Nobody here yet — be the first!"));for(const t of e)this.list.append(this.row(t,"li"));this.renderMine(e.some(t=>t.me)),this.list.querySelector(".lb-me")?.scrollIntoView({block:"center"})}renderMine(e){const t=this.src.me();this.mine.hidden=e,!e&&this.mine.replaceChildren(...Array.from(this.row({rank:0,name:t.name,score:t.score,me:!0},"div").children))}row(e,t){const i=document.createElement(t);i.className=`lb-row${e.me?" lb-me":""}${e.rank>=1&&e.rank<=3?` lb-top lb-top${e.rank}`:""}`;const s=xn("span",i,"lb-rank");s.textContent=e.rank>0?String(e.rank):"—";const a=xn("span",i,"lb-ava");a.setAttribute("aria-hidden","true");const r=e.name||this.L("Игрок","Player");if(e.photo){const l=xn("img",a,"lb-photo");l.alt="",l.referrerPolicy="no-referrer",l.src=e.photo,l.addEventListener("error",()=>{l.remove(),a.textContent=Nc(r)},{once:!0})}else a.textContent=Nc(r);a.style.setProperty("--hue",String(mx(r)%360));const o=xn("span",i,"lb-name");o.textContent=e.me?`${r} (${this.L("ты","you")})`:r;const c=xn("span",i,"lb-score");return c.textContent=e.score.toLocaleString(this.L("ru-RU","en-US")),i.setAttribute("aria-label",`${e.rank>0?e.rank+". ":""}${o.textContent}: ${c.textContent} ${this.L("очков","points")}`),i}}function px(n){const e=[];let t=3200+Math.floor(Math.random()*600);for(let i=0;i<20;i++)e.push({rank:0,name:ns(),score:t}),t=Math.max(0,t-40-Math.floor(Math.random()*180));return n.score>0&&e.push({rank:0,name:n.name,score:n.score,me:!0}),e.sort((i,s)=>s.score-i.score),e.forEach((i,s)=>{i.rank=s+1}),e}const Nc=n=>(n.trim()[0]??"?").toUpperCase(),mx=n=>{let e=0;for(const t of n)e=e*31+t.charCodeAt(0)>>>0;return e};function xn(n,e,t){const i=document.createElement(n);return i.className=t,e.appendChild(i),i}let kc=!1;function gx(){if(kc)return;kc=!0;const n=document.createElement("style");n.textContent=`
.lb-body { width:min(100%,640px); min-height:0; display:flex; flex-direction:column; gap:clamp(6px,calc(1.2 * var(--u)),10px); }
.lb-note { margin:0; align-self:center; padding:.25em .8em; border-radius:999px; background:#ffd23a; color:var(--ink);
  font-size:clamp(12px,calc(2 * var(--u)),16px); -webkit-text-stroke:0; text-align:center; }
.lb-note[hidden],.lb-status[hidden],.lb-mine[hidden] { display:none; }
.lb-status { margin:auto 0; text-align:center; font-size:clamp(15px,calc(3 * var(--u)),24px); -webkit-text-stroke:2px var(--ink); paint-order:stroke fill; }
.lb-list { list-style:none; margin:0; padding:4px 4px 8px; min-height:0; overflow:auto; display:flex; flex-direction:column; gap:clamp(5px,var(--u),8px);
  scrollbar-width:thin; scrollbar-color:#e5b4ff transparent; overscroll-behavior:contain; touch-action:pan-y; }
.lb-row { flex:none; display:grid; grid-template-columns:2.3em 2.2em minmax(0,1fr) auto; align-items:center; gap:.5em;
  min-height:clamp(44px,calc(7 * var(--u)),58px); padding:.25em .8em .25em .4em; color:var(--ink);
  border:var(--line) solid var(--ink); border-radius:clamp(12px,calc(3 * var(--u)),22px);
  background:linear-gradient(#fff9e8,#eae2ff 70%,#d5c4ff); box-shadow:inset 0 0 0 2px #fff9,0 3px #6546a7,0 5px var(--ink); }
.lb-rank { justify-self:center; font-size:1.1em; font-variant-numeric:tabular-nums; }
.lb-top .lb-rank { display:grid; place-items:center; width:1.9em; aspect-ratio:1; border-radius:50%; border:2px solid var(--ink); color:#fff;
  -webkit-text-stroke:2px var(--ink); paint-order:stroke fill; }
.lb-top1 .lb-rank { background:linear-gradient(#fff4a4,#ffc21a 60%,#e8920c); }
.lb-top2 .lb-rank { background:linear-gradient(#ffffff,#cfd8e6 60%,#9aa7bd); }
.lb-top3 .lb-rank { background:linear-gradient(#ffd2a8,#e58a3d 60%,#b85b1c); }
.lb-ava { width:2.1em; aspect-ratio:1; display:grid; place-items:center; overflow:hidden; border-radius:30%; border:2px solid var(--ink);
  background:hsl(var(--hue,260) 75% 62%); color:#fff; -webkit-text-stroke:2px var(--ink); paint-order:stroke fill; }
.lb-photo { width:100%; height:100%; object-fit:cover; }
.lb-name { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.lb-score { font-variant-numeric:tabular-nums; padding:.15em .6em; border-radius:999px; border:2px solid #663214;
  background:linear-gradient(#fff4a4,#ffd345 62%,#ffad26); color:#552409; }
.lb-me { border-color:#793d13; background:linear-gradient(#fffbd7,#ffe599); box-shadow:inset 0 2px #fffdfa,0 3px #be681b,0 0 0 3px #ffdc63; }
.lb-mine { margin:0 4px 2px; }
`,document.head.appendChild(n)}const Fn=20,vx=n=>n<=3?n:n<=7?4:5,Xs=11,Ks=n=>Math.sin(n.t*.5+n.seed*7)>-.45,Oc=1.3,Fc=8,Ka=1/0,yi=30,Bc=1,Gc=n=>(n.kind==="cat"?Bc+.05:n.kind==="dino"||n.s>2?1.15:.45)+(n.adj==="bouncy"?Bc:0),js=.5,xx=3,_x=["meteor","bomb","banana","snowman"],Hc=["chicken","cat","shark","slime","zombie","dino","ufo","tornado","bee","frog"],bx={ufo:3,tornado:2,dino:4},zc=3,Mx=2.2,Sx=1.1,Ex=4.6,Tx=1/0,Vc=1.2,wx=7.5,Wc=1,yx=10,Ax=7,Rx=7.5,be=(n,e,t)=>new Cn(n,e,t),ja=n=>new Ki(n,12,8),Xc={chicken:[[be(.7,.6,.85),16777215,0,.6,0],[be(.42,.45,.42),16777215,0,1.05,.35],[be(.18,.12,.22),16753178,0,1,.65],[be(.12,.2,.3),15216698,0,1.36,.33],[be(.08,.08,.02),1118481,-.12,1.12,.57],[be(.08,.08,.02),1118481,.12,1.12,.57]],cat:[[be(.55,.5,1),15768122,0,.55,0],[be(.55,.5,.5),15768122,0,.95,.55],[be(.14,.2,.1),15768122,-.17,1.28,.5],[be(.14,.2,.1),15768122,.17,1.28,.5],[be(.12,.6,.12),13662754,0,.95,-.55],[be(.4,.3,.9),13662754,0,.15,0],[be(.1,.1,.02),1710618,-.13,1,.81],[be(.1,.1,.02),1710618,.13,1,.81]],shark:[[be(.7,.7,1.7),7311272,0,.5,0],[be(.6,.25,1.4),15921906,0,.2,.05],[be(.1,.6,.5),7311272,0,1.1,-.1],[be(.1,.7,.35),7311272,0,.6,-1],[be(.5,.06,.06),16777215,0,.36,.86],[be(.1,.1,.02),1118481,-.3,.65,.6],[be(.1,.1,.02),1118481,.3,.65,.6]],slime:[[be(1,.75,1),5625418,0,.4,0],[be(.8,.2,.8),8382573,0,.86,0],[be(.16,.22,.02),1118481,-.2,.55,.51],[be(.16,.22,.02),1118481,.2,.55,.51]],zombie:[[be(.55,.7,.3),3119776,0,1.25,0],[be(.5,.5,.5),8115050,0,1.85,0],[be(.2,.2,.75),8115050,-.38,1.45,.3],[be(.2,.2,.75),8115050,.38,1.45,.3],[be(.12,.08,.02),1118481,-.12,1.92,.26],[be(.12,.08,.02),1118481,.12,1.92,.26],[be(.24,.06,.02),5904922,0,1.72,.26]],dino:[[be(.9,.9,1.5),6080842,0,1.25,0],[be(.75,.6,.85),6080842,0,1.95,.85],[be(.6,.12,.5),16777215,0,1.68,1.05],[be(.5,.5,1.1),5221951,0,1.15,-1.1],[be(.3,.3,.6),5221951,0,1,-1.85],[be(.6,.35,1),15983272,0,1,.1],[be(.12,.3,.12),5221951,-.3,1.35,.75],[be(.12,.3,.12),5221951,.3,1.35,.75],[be(.12,.12,.02),1118481,-.25,2.1,1.28],[be(.12,.12,.02),1118481,.25,2.1,1.28]],ufo:[[new Nn(1.5,1.7,.35,18),12107980,0,0,0],[new Nn(.9,1.5,.25,18),9081763,0,-.28,0],[new Ki(.75,14,8,0,Math.PI*2,0,Math.PI/2),9237082,0,.15,0],[be(.22,.14,.22),16773466,1.35,0,0],[be(.22,.14,.22),16773466,-.7,0,1.17],[be(.22,.14,.22),16773466,-.7,0,-1.17]],tornado:[[new Nn(.55,.3,.9,10),10136004,0,.45,0],[new Nn(.9,.55,.9,10),11780312,.15,1.35,0],[new Nn(1.3,.9,.9,10),10136004,-.1,2.25,.1],[new Nn(1.8,1.3,.9,10),11780312,.2,3.15,-.1],[new Nn(2.2,1.8,.7,10),10136004,0,3.95,0]],bee:[[be(.5,.42,.6),16765498,0,0,0],[be(.52,.44,.1),2236966,0,0,.06],[be(.52,.44,.1),2236966,0,0,-.16],[be(.36,.34,.24),2763312,0,.02,.4],[be(.1,.1,.02),16777215,-.1,.07,.53],[be(.1,.1,.02),16777215,.1,.07,.53],[be(.42,.04,.28),15398655,-.32,.26,0],[be(.42,.04,.28),15398655,.32,.26,0],[be(.08,.08,.18),2763312,0,-.04,-.38]],boulder:[[new Ai(1,1),10130831,0,0,0],[new Ai(.42,0),7828334,.55,.45,.45],[new Ai(.36,0),7828334,-.5,-.3,.6]],frog:[[be(.8,.5,.9),5227066,0,.35,0],[be(.7,.2,.7),14283402,0,.18,.06],[be(.26,.26,.26),5227066,-.24,.68,.28],[be(.26,.26,.26),5227066,.24,.68,.28],[be(.12,.12,.02),1118481,-.24,.7,.42],[be(.12,.12,.02),1118481,.24,.7,.42],[be(.26,.24,.6),4171055,-.44,.14,-.22],[be(.26,.24,.6),4171055,.44,.14,-.22],[be(.14,.3,.14),4171055,-.26,.15,.4],[be(.14,.3,.14),4171055,.26,.15,.4],[be(.5,.05,.02),9054762,0,.42,.46]],meteor:[[new Ai(.95,0),6961698,0,0,0],[new Ai(.55,0),16738842,.5,.35,.3]],bomb:[[ja(.7),2500142,0,.7,0],[be(.3,.2,.3),5592415,0,1.42,0],[be(.08,.35,.08),13214314,0,1.65,0],[be(.16,.16,.16),16763955,0,1.86,0]],banana:[[be(.35,.3,.6),16767034,0,.2,0],[be(.32,.28,.5),16767034,0,.36,.5],[be(.32,.28,.5),16767034,0,.36,-.5],[be(.16,.16,.16),6965794,0,.55,.8],[be(.16,.16,.16),6965794,0,.55,-.8]],snowman:[[ja(.6),16777215,0,.55,0],[ja(.45),16777215,0,1.35,0],[ja(.33),16777215,0,1.95,0],[be(.1,.1,.35),16747034,0,1.95,.42],[be(.08,.08,.02),1118481,-.12,2.05,.31],[be(.08,.08,.02),1118481,.12,2.05,.31]]},Kc={chicken:{part:[be(.1,.3,.1),16753178,0,-.15,0],x:.18,hip:.3,swing:.7},zombie:{part:[be(.24,.9,.26),7031342,0,-.45,0],x:.14,hip:.9,swing:.45},dino:{part:[be(.3,.8,.4),5221951,0,-.4,0],x:.3,hip:.8,swing:.55}},jc=new Mn,$c=new Mn;function qc(n){const e=new Ke,t=n.map(([i,s,a,r,o])=>{const c=(i.index?i.toNonIndexed():i.clone()).translate(a,r,o);c.deleteAttribute("uv"),e.setHex(s).convertSRGBToLinear();const l=new Float32Array(c.attributes.position.count*3);for(let d=0;d<l.length;d+=3)l[d]=e.r,l[d+1]=e.g,l[d+2]=e.b;return c.setAttribute("color",new en(l,3)),c});return ia(t)}const Gi={fire:new Ke(1,.42,.12),ice:new Ke(.6,.85,1.25),giant:new Ke(1,1,1),bouncy:new Ke(1,.8,1.1),fast:new Ke(1,1,.75),plain:new Ke(1,1,1)},Cx={chicken:4,cat:3.8,shark:3.8,slime:3,snowman:2.2,zombie:2.4,dino:4.3,frog:3},Xt=new Da;let Hi=0;const Yc=new Ke(3,3,3),Zc=new Ke(1.6,.12,.08),$a=new Ke;class Lx{constructor(e,t,i,s,a,r,o){this.half=t,this.surface=i,this.fx=s,this.flames=a,this.bolts=r,this.h=o,this.mobs=[],this.meshes={},this.legs={},this.waves=[],this.v=new ce,this.level={runners:1,speed:1,chase:Xs,roam:.65};const c=new ln({vertexColors:!0,roughness:.55,flatShading:!0});for(const l of Object.keys(Xc)){const d=new yn(qc(Xc[l]),c,Fn);d.setColorAt(0,Gi.plain),d.count=0,d.frustumCulled=!1,d.castShadow=!0,e.add(d),this.meshes[l]=d;const u=Kc[l];if(u){const f=new yn(qc([u.part]),c,Fn*2);f.setColorAt(0,Gi.plain),f.count=0,f.frustumCulled=!1,f.castShadow=!0,e.add(f),this.legs[l]=f}}this.ring=new yn(new Il(.8,1,28).rotateX(-Math.PI/2),new cn({color:16722474,transparent:!0,opacity:.8,depthWrite:!1}),Fn*3),this.ring.count=0,this.ring.frustumCulled=!1,e.add(this.ring),this.beam=new yn(new Nn(.45,1,1,18,1,!0).translate(0,-.5,0),new cn({color:10288986,transparent:!0,opacity:.32,depthWrite:!1,side:Rn}),Fn),this.beam.count=0,this.beam.frustumCulled=!1,e.add(this.beam)}ufo(e,t){const i=this.h.target(),s=i?i.x:Math.sin(e.seed+e.t*.2)*this.half*.6,a=i?i.z:Math.cos(e.seed+e.t*.2)*this.half*.6,r=s-e.x,o=a-e.z,c=Math.hypot(r,o)||1,l=3.2*(e.adj==="fast"?1.6:1);c>.5&&(e.x+=r/c*l*t,e.z+=o/c*l*t);const d=7.5+(e.adj==="bouncy"?Math.abs(Math.sin(e.t*2))*4:Math.sin(e.t*1.5)*.4)+(e.s-1)*2;e.y+=(d-e.y)*Math.min(1,t*2);const u=(e.t+e.seed)%(zc+Mx),f=u<zc&&e.t>1.5,g=1.9*e.s;if(f){Hi<Fn&&(Xt.position.set(e.x,e.y-.1,e.z),Xt.rotation.set(0,0,0),Xt.scale.set(g,e.y,g),Xt.updateMatrix(),this.beam.setMatrixAt(Hi++,Xt.matrix));for(const[x,E]of this.h.hitDummies(e.x,0,e.z,g,!1))this.fx.emit("poof",this.v.set(x,1,E),.6,[10288986]);e.tick<=0&&e.y>0&&(e.tick=js,this.effect(e,e.x,e.z,!1)),e.tick-=t,i&&(i.x-e.x)**2+(i.z-e.z)**2<g*g&&i.y<e.y?(e.hold+=t,this.h.nudge(0,40*t,0),e.hold>Sx&&(e.hold=0,this.h.touchPlayer(e,!0,0,0))):e.hold=Math.max(0,e.hold-t)}else e.hold=0;return!1}tornado(e,t){const i=this.h.target(),s=i&&Math.sin(e.t*.35+e.seed)>-.2,a=s?i.x:Math.sin(e.seed*3+e.t*.15)*this.half*.7,r=s?i.z:Math.cos(e.seed*2+e.t*.15)*this.half*.7,o=a-e.x,c=r-e.z,l=Math.hypot(o,c)||1,d=3.4*(e.adj==="fast"?1.6:1),u=this.half-1;e.x=hn.clamp(e.x+o/l*d*t,-u,u),e.z=hn.clamp(e.z+c/l*d*t,-u,u),e.y=e.adj==="bouncy"?Math.abs(Math.sin(e.t*2.5))*2:0,e.yaw=0;const f=this.h.lavaLevel();if(f>0&&(e.y=f),e.tick-=t,e.tick<=0){e.tick=.3;const E=this.surface.at(e.x,e.z),m=Math.random()*6.28,h=2.5*e.s,w=e.x+Math.cos(m)*h,A=e.z+Math.sin(m)*h;E===Lt.Fire?this.surface.ignite(w,A,5):E===Lt.Ice?this.surface.freezeAt(w,A):E===Lt.Wet?this.surface.wetAt(w,A):E===Lt.Slime&&this.surface.slimeAt(w,A),E===Lt.Fire&&e.adj!=="fire"?(e.adj="fire",this.h.react("fireTornado",e.x,e.z)):E===Lt.Ice&&e.adj!=="ice"&&(e.adj="ice",this.h.react("iceTornado",e.x,e.z)),this.effect(e,e.x,e.z,!1),this.fx.emit("dust",this.v.set(e.x,.4,e.z),.5*e.s)}const g=1.1*e.s,x=5*e.s;if(this.h.hitDummies(e.x,0,e.z,g,!1),i){const E=e.x-i.x,m=e.z-i.z,h=Math.hypot(E,m);if(h<x&&i.y<4*e.s){const w=(1-h/x)*22*t;this.h.nudge(E/(h||1)*w-m/(h||1)*w*.6,0,m/(h||1)*w+E/(h||1)*w*.6),h<g&&this.h.touchPlayer(e,!0,0,0)}}return!1}bee(e,t){const i=this.h.target();if(e.t>e.life)return e.y+=6*t,e.t>e.life+1.5?(e.live=!1,!0):!1;const s=e.hold>0;e.hold-=t;let a,r,o;i&&Ks(e)&&Math.hypot(i.x-e.x,i.z-e.z)<Xs*1.5?(a=i.x,r=i.y+1.1,o=i.z):(a=Math.sin(e.seed+e.t*.3)*this.half*.5,r=3,o=Math.cos(e.seed+e.t*.25)*this.half*.5),a+=Math.sin(e.t*2.3+e.seed)*1.2,o+=Math.cos(e.t*1.9+e.seed)*1.2,r+=Math.sin(e.t*3+e.seed)*.4;let c=a-e.x,l=r-e.y,d=o-e.z;s&&(c=-c,d=-d,l=1.5);const u=Math.hypot(c,l,d)||1,f=Ex*(e.adj==="fast"?1.4:1)*(e.adj==="giant"?.8:1)*this.level.speed;e.x+=c/u*f*t,e.y+=l/u*f*t,e.z+=d/u*f*t;const g=this.half-1;e.x=hn.clamp(e.x,-g,g),e.z=hn.clamp(e.z,-g,g),e.y=Math.max(e.y,Math.max(this.h.heightAt(e.x,e.z),this.h.lavaLevel())+.6*e.s),Math.abs(c)+Math.abs(d)>.05&&(e.yaw=Math.atan2(c,d));const x=.35*e.s+.35;for(const[E,m]of this.h.hitDummies(e.x,e.y-1,e.z,s?0:x,!1))this.fx.emit("poof",this.v.set(E,1,m),.4,[16765498]),e.hold=Vc;return i&&!s&&Math.hypot(i.x-e.x,i.z-e.z)<x&&e.y>i.y-.3&&e.y<i.y+2.1&&(this.h.touchPlayer(e,!0,i.x-e.x,i.z-e.z),e.hold=Vc),!1}launch(e,t,i){const s=Math.floor(Math.random()*4),a=(Math.random()*2-1)*t*.8,r=this.half-1.2,o=s===0?r:s===1?-r:a,c=s===2?r:s===3?-r:a,l=this.h.target(),d=l&&Math.random()<Math.max(i,.5)?l.x:(Math.random()*2-1)*t*.6,u=l&&Math.random()<Math.max(i,.5)?l.z:(Math.random()*2-1)*t*.6,f=Math.hypot(d-o,u-c)||1;Object.assign(e,{phase:"roll",x:o,z:c,y:this.h.heightAt(o,c),ground:this.h.heightAt(o,c),dx:(d-o)/f,dz:(u-c)/f,roll:0}),e.yaw=Math.atan2(e.dx,e.dz),this.fx.emit("dust",this.v.set(o,.5,c),1.2*e.s)}rollStep(e,t,i){const s=e.s;if(e.t<Wc){e.x+=Math.sin(e.t*60)*.03;for(let x=0;x<4;x++)this.setRing(i+x,e.x+e.dx*(3+x*3),0,e.z+e.dz*(3+x*3),s*(.9+.1*Math.sin(e.t*12+x)));return!1}const a=wx*(e.adj==="fast"?1.5:1)*(e.adj==="giant"?.8:1)*this.level.speed,r=e.x+e.dx*a*t,o=e.z+e.dz*a*t,c=this.h.heightAt(r+e.dx*s*.8,o+e.dz*s*.8);if(Math.abs(r)>this.half-s-.3||Math.abs(o)>this.half-s-.3||c>e.y+.6*s&&e.y<=e.ground+.2){this.fx.emit("dust",this.v.set(e.x,e.y+s,e.z),1.2*s),this.h.land?.(e.x,e.y,e.z,1.2*s);const x=this.h.target(),E=(x?Math.atan2(x.x-e.x,x.z-e.z):Math.atan2(-e.dx,-e.dz))+(Math.random()-.5)*1.6;return e.dx=Math.sin(E),e.dz=Math.cos(E),!1}e.x=r,e.z=o,e.roll+=a*t/s;const u=Math.abs(e.x)>this.half+.5||Math.abs(e.z)>this.half+.5?-50:this.h.heightAt(e.x,e.z);if(e.ground=u<=e.y+.6*s?u:e.ground,e.vy-=yi*t,e.y+=e.vy*t,e.y<=e.ground&&(e.vy<-9&&this.h.land?.(e.x,e.ground,e.z,e.s),e.y=e.ground,e.vy=e.adj==="bouncy"?9:0),e.y<-12)return e.live=!1,!0;const f=this.h.lavaLevel();if(e.y<f-.3)return e.live=!1,this.fx.emit("lava",this.v.set(e.x,f+.3,e.z),.8),!0;e.tick-=t,e.tick<=0&&e.y<.5&&(e.tick=js*.6,this.effect(e,e.x,e.z,!1)),this.h.hitDummies(e.x,e.y,e.z,s+.3,!1);for(const x of this.mobs)!x.live||x.phase!=="run"||Math.hypot(x.x-e.x,x.z-e.z)>s+.5||Math.abs(x.y-e.y)>2*s||(x.kx+=e.dx*12,x.kz+=e.dz*12,x.vy=Math.max(x.vy,6));const g=this.h.target();if(g){const x=g.x-e.x,E=g.z-e.z;x*x+E*E<(s+.35)**2&&g.y<e.y+2*s&&g.y+1.6>e.y&&this.h.touchPlayer(e,!0,x,E)}return!1}frog(e,t){if(e.stun>0){e.stun-=t;return}if(e.y<=e.ground+.01&&e.vy<=0){e.vx=e.vz=0,e.hold+=t;const o=e.adj==="fast"?.6:e.adj==="bouncy"?.5:1.2;if(e.hold<o)return;e.hold=0;const c=this.h.target(),l=c&&Ks(e)&&Math.hypot(c.x-e.x,c.z-e.z)<Xs,d=(Math.random()-.5)*3,u=(Math.random()-.5)*3,f=l?c.x+d:Math.sin(e.seed+e.t*.3)*this.half*.55,g=l?c.z+u:Math.cos(e.seed+e.t*.3)*this.half*.55;let x=f-e.x,E=g-e.z;const m=Math.hypot(x,E)||1,h=Math.min(m,Ax*(e.adj==="giant"?1.3:1));x/=m,E/=m;const w=this.h.heightAt(e.x+x*h,e.z+E*h);let A=w;for(let P=1;P<=6;P++)A=Math.max(A,this.h.heightAt(e.x+x*h*P/6,e.z+E*h*P/6));const M=hn.clamp(A-e.y+1.6,1.5,Rx);e.vy=Math.sqrt(2*yi*M);const R=e.vy/yi+Math.sqrt(Math.max(.01,2*(e.y+M-w)/yi)),b=h/R;e.vx=x*b,e.vz=E*b,e.yaw=Math.atan2(x,E);return}const s=e.x+e.vx*t,a=e.z+e.vz*t,r=this.half-.8;if(Math.abs(s)>=r||Math.abs(a)>=r){e.vx=e.vz=0;return}this.h.heightAt(s,a)<=e.y+.05?(e.x=s,e.z=a):e.vy<=0&&(e.vx=e.vz=0)}has(e){return this.waves.some(t=>t.r.adj===e)||this.mobs.some(t=>t.live&&t.adj===e)}count(e){const t=Hc.includes(e.noun),i=t?Math.min(bx[e.noun]??99,Math.max(1,Math.round(vx(e.n)*this.level.runners))):Math.min(e.noun==="boulder"?yx:30,e.n);return e.adj==="giant"?Math.min(t?3:6,Math.max(1,Math.ceil(i/3))):i}start(e,t=.25){const i=Hc.includes(e.noun),s=this.count(e),a=e.adj==="giant"?2.2:1,r=e.n===1?a*1.7:a;this.waves.push({r:e,left:s,gap:Math.min(.7,(i?4:Fc)/s),next:0,s:r,t:0,aim:t})}reset(){this.waves.length=0;for(const e of this.mobs)e.live=!1;for(const e in this.meshes)this.meshes[e].count=0;for(const e in this.legs)this.legs[e].count=0;this.ring.count=0}alive(e){let t=0;for(const i of this.mobs)i.live&&i.kind===e&&t++;return t}spawn(e,t,i){if(this.alive(e.noun)>=Fn)return;const s=this.mobs.find(r=>!r.live)??(this.mobs.push({}),this.mobs[this.mobs.length-1]),a=this.half-1.5;if(Object.assign(s,{kind:e.noun,adj:e.adj,live:!0,s:t,t:0,vy:0,bounces:0,tick:0,seed:Math.random()*100,life:Ka,yaw:Math.random()*6.28,steer:0,steerT:0,hold:0,vx:0,vz:0,kx:0,kz:0,stun:0,roll:0,dx:0,dz:1,gait:0}),e.noun==="boulder"){this.launch(s,a,i);return}if(_x.includes(e.noun)){const r=this.h.target();let o,c;if(r&&Math.random()<(this.h.perched?.()?Math.max(i,.7):i)){const l=this.h.targetVel();o=r.x+l.x*.7,c=r.z+l.z*.7}else o=(Math.random()*2-1)*a,c=(Math.random()*2-1)*a;this.aim(s,hn.clamp(o,-a,a),hn.clamp(c,-a,a),e.adj==="fast"?Oc*.8:Oc)}else{const[r,o]=this.nearPlayer(e.noun==="ufo"||e.noun==="tornado"?14:10,a);e.noun==="ufo"?Object.assign(s,{phase:"fly",x:r,z:o,y:16,ground:0}):e.noun==="bee"?Object.assign(s,{phase:"buzz",x:r,z:o,y:9,ground:0,life:Tx}):e.noun==="tornado"?(Object.assign(s,{phase:"wind",x:r,z:o,y:0,ground:0}),this.fx.emit("dust",this.v.set(r,.5,o),1.5)):Object.assign(s,{phase:"drop",x:r,z:o,y:9,ground:this.h.impactAt(r,o)})}}nearPlayer(e,t){const i=this.h.target();let s=0,a=0;for(let r=0;r<8;r++){const o=Math.random()*Math.PI*2,c=e+Math.random()*5;if(s=hn.clamp((i?.x??0)+Math.cos(o)*c,-t,t),a=hn.clamp((i?.z??0)+Math.sin(o)*c,-t,t),this.h.heightAt(s,a)===0&&this.h.heightAt(s+1,a+1)===0&&this.h.heightAt(s-1,a-1)===0)break}return[s,a]}spawnAt(e,t,i,s){if(this.alive(e.noun)>=Fn)return;const a=this.mobs.find(r=>!r.live)??(this.mobs.push({}),this.mobs[this.mobs.length-1]);Object.assign(a,{kind:e.noun,adj:e.adj,live:!0,s,t:0,vy:4,bounces:0,tick:0,seed:Math.random()*100,life:Ka,yaw:Math.random()*6.28,steer:0,steerT:0,hold:0,vx:0,vz:0,kx:0,kz:0,stun:0,roll:0,dx:0,dz:1,gait:0,phase:"run",x:t,z:i,y:0,ground:this.h.heightAt(t,i)}),this.fx.emit("poof",this.v.set(t,1,i),.8,[8115050,4165434])}separate(){const e=this.mobs;for(let t=0;t<e.length;t++){const i=e[t];if(!(!i.live||i.phase!=="run"))for(let s=t+1;s<e.length;s++){const a=e[s];if(!a.live||a.phase!=="run")continue;const r=a.x-i.x,o=a.z-i.z,c=r*r+o*o,l=this.body(i)+this.body(a);if(c>=l*l)continue;const d=Math.sqrt(c)||.001,u=(t*2.4+s)%6.28,f=c<1e-6?Math.cos(u):r/d,g=c<1e-6?Math.sin(u):o/d,x=(l-d)*.5,E=this.free(i.x-f*x,i.z-g*x,i.y,this.body(i),this.step(i)),m=this.free(a.x+f*x*(E?1:2),a.z+g*x*(E?1:2),a.y,this.body(a),this.step(a));E&&(i.x-=f*x*(m?1:2),i.z-=g*x*(m?1:2)),m&&(a.x+=f*x*(E?1:2),a.z+=g*x*(E?1:2))}}}aim(e,t,i,s){Object.assign(e,{phase:"fall",tx:t,tz:i,x:t,z:i,t:0,warn:s,ground:this.h.impactAt(t,i),from:34})}reach(e){return(e.kind==="shark"?.6:e.kind==="dino"?.75:.45)*e.s+.25}body(e){return(e.kind==="shark"?.55:e.kind==="dino"?.6:.45)*Math.min(e.s,1.6)}step(e){return e.kind==="dino"||e.s>2?1.1:.45}effect(e,t,i,s){if(e.adj==="fast"&&this.surface.at(t,i)===Lt.Wet&&this.surface.shockAt(t,i),e.adj!=="fire"&&e.adj!=="ice"){if(e.kind==="shark"){this.surface.wetAt(t,i);return}if(e.kind==="slime"){this.surface.slimeAt(t,i);return}}if(e.adj!=="fire"&&e.adj!=="ice"&&e.kind!=="meteor"&&e.kind!=="snowman")return;const a=e.adj==="ice"||e.kind==="snowman"&&e.adj!=="fire",r=s?[[0,0],[2,0],[-2,0],[0,2],[0,-2]]:[[0,0]],o=s?Math.max(1,e.s*.7):1;for(const[c,l]of r)a?this.surface.freezeAt(t+c*o,i+l*o):this.surface.ignite(t+c*o,i+l*o,s?7:xx)}land(e){const t=this.reach(e)+.6*e.s;switch(e.kind){case"meteor":if(this.explode(e.x,e.ground,e.z,2.1*e.s,e),e.ground<.5&&this.effect(e,e.x,e.z,!0),e.adj==="bouncy"&&e.bounces<2){e.bounces++;const i=Math.random()*6.28,s=this.half-1.5;this.aim(e,hn.clamp(e.x+Math.cos(i)*6,-s,s),hn.clamp(e.z+Math.sin(i)*6,-s,s),.8),e.from=e.ground+7}else e.live=!1;return;case"bomb":this.explode(e.x,e.ground,e.z,t,{kind:"bomb",adj:"plain"}),Object.assign(e,{phase:"fuse",t:0,y:e.ground,warn:e.adj==="fast"?.8:1.6});return;case"banana":Object.assign(e,{phase:"lie",t:0,y:e.ground,life:Ka}),this.fx.emit("dust",this.v.set(e.x,e.ground+.2,e.z),.8),this.effect(e,e.x,e.z,!1);return;default:this.explode(e.x,e.ground,e.z,t,e),this.effect(e,e.x,e.z,!0),Object.assign(e,{phase:"run",t:0,y:e.ground,life:Ka})}}free(e,t,i,s,a=.45,r=1/0,o=-1/0){const c=this.half-.6-s,l=Math.max(Math.min(i+a,r),o),d=this.h.heightAt;return Math.abs(e)<c&&Math.abs(t)<c&&d(e,t)<=l&&d(e-s,t-s)<=l&&d(e+s,t-s)<=l&&d(e-s,t+s)<=l&&d(e+s,t+s)<=l}run(e,t){if(e.stun>0){e.stun-=t,e.vx=e.vz=0,e.yaw+=Math.sin(e.t*60)*.15;return}if(e.kind==="dino"&&(e.t+e.seed)%7>5){e.vx=e.vz=0;const G=this.h.target();if(G){let ne=Math.atan2(G.x-e.x,G.z-e.z)-e.yaw;ne=Math.atan2(Math.sin(ne),Math.cos(ne)),e.yaw+=ne*Math.min(1,t*4)}return}const i=this.h.target(),s=i&&Ks(e)&&Math.hypot(i.x-e.x,i.z-e.z)<this.level.chase?i:null;let a,r;if(s)a=s.x-e.x,r=s.z-e.z;else{const G=i?i.x*this.level.roam:0,ne=i?i.z*this.level.roam:0,te=this.half*.38;a=G+Math.sin(e.seed+e.t*.25)*te-e.x,r=ne+Math.cos(e.seed*1.7+e.t*.2)*te-e.z}const o=Math.hypot(a,r)||1,l=Math.sin(e.t*1.3+e.seed)*.6+(e.steerT>0?e.steer:0);e.steerT-=t;const d=a/o,u=r/o,f=d*Math.cos(l)-u*Math.sin(l),g=d*Math.sin(l)+u*Math.cos(l);let x=this.level.speed*(Cx[e.kind]??4)*(e.adj==="fast"?1.4:1)*(e.adj==="giant"?.75:1);(e.kind==="slime"||e.kind==="shark")&&(x*=e.y>e.ground+.05?1:.25);const E=e.y<.5?this.surface.at(e.x,e.z):Lt.None;E===Lt.Slime&&e.kind!=="slime"&&(x*=.45);const m=E===Lt.Ice&&e.kind!=="snowman"?Math.min(1,t*1.1):1;m<1&&Math.hypot(e.vx,e.vz)>2.5&&this.h.react("skate",e.x,e.z),e.vx+=(f*x*(m<1?1.3:1)-e.vx)*m,e.vz+=(g*x*(m<1?1.3:1)-e.vz)*m;const h=e.x+e.vx*t,w=e.z+e.vz*t,A=e.y<=e.ground+.01,M=this.body(e),R=this.step(e),b=Gc(e);let P=!0;const _=e.ground+.05;this.free(h,w,e.y,M,R,b,_)?(e.x=h,e.z=w):this.free(h,e.z,e.y,M,R,b,_)?e.x=h:this.free(e.x,w,e.y,M,R,b,_)?e.z=w:(P=!1,e.vx=e.vz=0);const y=(e.kind==="cat"||e.adj==="bouncy")&&e.s<2,D=this.h.heightAt(e.x+f*(M+.7),e.z+g*(M+.7)),k=D>e.y+.3&&D<=b?Math.min(12.5,Math.sqrt(2*yi*(D-e.y+.6))):0;if(y&&A&&k&&s&&s.y>e.y+.6&&o<7&&!this.free(h,w,e.y,M,R)&&(e.vy=k),e.hold=P?Math.max(0,e.hold-t):e.hold+t,e.hold>1.5&&A){e.hold=0;e:for(let G=.8;G<=5;G+=.7)for(let ne=0;ne<12;ne++){const te=e.x+Math.cos(ne*.524+e.seed)*G,j=e.z+Math.sin(ne*.524+e.seed)*G;if(this.h.heightAt(te,j)<=b&&this.free(te,j,this.h.heightAt(te,j),M,R)){e.x=te,e.z=j,e.ground=e.y=this.h.heightAt(te,j),this.fx.emit("poof",this.v.set(te,e.y+.5,j),.5*e.s);break e}}}if(!P){A&&y&&k&&(e.vy=k);const G=e.steerT>0?Math.sign(e.steer):e.seed%2<1?1:-1;e.steer=G*Math.min(2.6,e.steerT>0?Math.abs(e.steer)+.5:1.6),e.steerT=1.4}if(P){let ne=Math.atan2(f,g)-e.yaw;ne=Math.atan2(Math.sin(ne),Math.cos(ne)),e.yaw+=ne*Math.min(1,t*10)}A&&(e.adj==="bouncy"?e.vy=10:e.kind==="slime"?e.vy=7:e.kind==="shark"&&(e.vy=5.5))}update(e){for(const a of this.waves)for(a.t+=e,a.next-=e;a.left>0&&a.next<=0;)this.spawn(a.r,a.s,a.left<=3&&a.r.n<=3?1:a.aim),a.left--,a.next+=a.gap;this.waves=this.waves.filter(a=>a.left>0&&a.t<Fc+2),this.separate();const t=this.h.lavaLevel(),i={};for(const a in this.meshes)i[a]=0;let s=0;Hi=0;for(const a of this.mobs){if(!a.live)continue;a.t+=e;let r=0,o=1,c=a.stun>0&&Math.sin(a.t*50)>0,l=-1;if(a.phase==="fall"){const m=Math.min(1,a.t/a.warn);if(a.y=a.ground+(a.from-a.ground)*(1-m*m),a.x=a.tx+(1-m)*5,a.z=a.tz,r=a.t*5,this.setRing(s++,a.tx,a.ground,a.tz,(a.kind==="meteor"?2.1:this.reach(a)+.6)*a.s*(.5+.5*m)),m>=1&&(a.x=a.tx,this.land(a),!a.live))continue}else if(a.phase==="drop")a.vy-=yi*e,a.y+=a.vy*e,a.y<=a.ground&&(a.y=a.ground,a.vy=0,a.phase="run",a.t=0,this.fx.emit("poof",this.v.set(a.x,a.y+.5,a.z),.6*a.s));else if(a.phase==="fuse"){if(a.adj==="bouncy"&&this.run(a,e),c=Math.sin(a.t*(8+a.t*14))>.3,this.setRing(s++,a.x,a.ground,a.z,3.2*a.s),a.t>=a.warn){a.live=!1,this.explode(a.x,a.y,a.z,3.2*a.s,a),a.y<.5&&this.effect(a,a.x,a.z,!0);continue}}else if(a.phase==="fly"){if(this.ufo(a,e))continue}else if(a.phase==="wind"){if(this.tornado(a,e))continue}else if(a.phase==="buzz"){if(this.bee(a,e))continue}else if(a.phase==="roll"){if(this.rollStep(a,e,s))continue;a.t<Wc&&(s+=4)}else if(a.phase==="lie"){if(a.adj==="bouncy"&&a.y<=a.ground+.01&&(a.vy=6),this.deadly(a)&&(l=.5+.5*Math.sin(a.t*9+a.seed),this.setRing(s++,a.x,a.ground,a.z,(this.reach(a)+.5)*(.9+.15*l))),a.t>a.life){a.live=!1,this.fx.emit("poof",this.v.set(a.x,a.y+.3,a.z),.5);continue}}else if(a.kind==="frog"?this.frog(a,e):this.run(a,e),a.t>a.life){a.live=!1,this.fx.emit("poof",this.v.set(a.x,a.y+.6,a.z),.7*a.s);continue}if(a.phase!=="fall"&&a.phase!=="drop"&&a.phase!=="fly"&&a.phase!=="wind"&&a.phase!=="buzz"&&a.phase!=="roll"){const m=this.h.heightAt(a.x,a.z);if(a.ground=m<=a.y+this.step(a)?m:a.ground,a.vy-=yi*e,a.y+=a.vy*e,a.y<=a.ground&&(a.vy<-9&&this.h.land?.(a.x,a.ground,a.z,a.s),a.y=a.ground,a.vy=0),(a.vy!==0||a.kind==="slime")&&(o=1+Math.sin(a.t*12)*.12),a.tick-=e,a.tick<=0&&a.y<.5&&(a.tick=js,this.effect(a,a.x,a.z,!1),a.adj==="fire"&&this.fx.emit("lava",this.v.set(a.x,a.y+.6*a.s,a.z),.3)),a.y<t-.2){a.live=!1,this.fx.emit("lava",this.v.set(a.x,t+.3,a.z),.8);continue}if(Math.abs(a.kx)+Math.abs(a.kz)>.1){const h=a.x+a.kx*e,w=a.z+a.kz*e,A=this.body(a);this.free(h,w,a.y,A,1.2,Gc(a),a.ground+.05)?(a.x=h,a.z=w):a.kx=a.kz=0;const M=Math.exp(-(a.y>a.ground+.05?.8:5)*e);a.kx*=M,a.kz*=M}if(this.cellReact(a))continue;this.touch(a)}const d=this.meshes[a.kind],u=i[a.kind]++;if(u>=Fn)continue;const f=a.kind==="meteor"||a.phase==="fall";Xt.position.set(a.x,a.y+(a.kind==="meteor"?.9*a.s:a.kind==="boulder"?a.s:0),a.z);const g=a.kind==="tornado"?a.t*9:a.kind==="ufo"?a.t*1.5:0;a.kind==="boulder"?(Xt.rotation.order="YXZ",Xt.rotation.set(a.roll,a.yaw,0)):a.kind==="dino"&&a.phase==="run"&&a.stun<=0&&(a.t+a.seed)%7>5?Xt.rotation.set(-.22+Math.sin(a.t*40)*.03,a.yaw,0):Xt.rotation.set(f?r:0,a.yaw+g+(f?r*.6:0),a.phase==="lie"||g?0:Math.sin(a.t*(a.kind==="bee"?30:14)+a.seed)*(a.kind==="bee"?.25:.08)),Xt.scale.set(a.s/Math.sqrt(o),a.s*o,a.s/Math.sqrt(o)),Xt.updateMatrix(),Xt.rotation.order="XYZ",d.setMatrixAt(u,Xt.matrix);const x=Kc[a.kind],E=this.legs[a.kind];if(x&&E){const m=Math.hypot(a.vx,a.vz);a.gait=m>.3?a.gait+m*e*(3.2/Math.max(1,a.s*.8)):a.gait*Math.max(0,1-e*8);const h=Math.sin(a.gait)*x.swing*Math.min(1,m/2);for(const w of[-1,1])$c.makeRotationX(h*w).setPosition(x.x*w,x.hip,0),jc.multiplyMatrices(Xt.matrix,$c),E.setMatrixAt(u*2+(w>0?1:0),jc),E.setColorAt(u*2+(w>0?1:0),c?Yc:l>=0?$a.copy(Gi[a.adj]).lerp(Zc,l):$a.copy(Gi[a.adj]))}if(d.setColorAt(u,c?Yc:l>=0?$a.copy(Gi[a.adj]).lerp(Zc,l):$a.copy(Gi[a.adj])),a.adj==="fire"||a.kind==="meteor"){const m=a.kind==="meteor"?.6:a.kind==="ufo"||a.kind==="bee"?.3:a.kind==="tornado"?3:a.kind==="boulder"?1.9:.7;this.flames.add(a.x,a.y+m*a.s,a.z,.75*a.s,a.seed),(a.s>1.5||a.kind==="meteor")&&this.flames.add(a.x+.3*a.s,a.y+m*.8*a.s,a.z-.2*a.s,.55*a.s,a.seed+1.7)}if(a.adj==="fast"||a.stun>0)for(let m=0;m<2;m++){if(Math.random()<.25)continue;const h=Math.random()*6.28,w=.55*a.s;this.bolts.add(a.x+Math.cos(h)*w,a.y+Math.random()*.5*a.s,a.z+Math.sin(h)*w,(.8+Math.random()*.4)*a.s,Math.random()*10)}}for(const a in this.legs){const r=this.legs[a];r.count=Math.min(Fn,i[a])*2,r.visible=r.count>0,r.count&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0)}for(const a in this.meshes){const r=this.meshes[a];r.count=Math.min(Fn,i[a]),r.visible=r.count>0,r.count&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0)}this.beam.count=Hi,this.beam.visible=Hi>0,Hi&&(this.beam.instanceMatrix.needsUpdate=!0),this.ring.count=s,this.ring.visible=s>0,s&&(this.ring.instanceMatrix.needsUpdate=!0)}setRing(e,t,i,s,a){e>=Fn*3||(Xt.position.set(t,i+.06,s),Xt.rotation.set(0,0,0),Xt.scale.setScalar(a),Xt.updateMatrix(),this.ring.setMatrixAt(e,Xt.matrix))}explode(e,t,i,s,a){this.h.boom(e,t,i,s,a);let r=0;for(const o of this.mobs){if(!o.live||o.phase!=="run"&&o.phase!=="lie")continue;const c=o.x-e,l=o.z-i,d=Math.hypot(c,l),u=s*2.2;if(d>u||d<.3||Math.abs(o.y-t)>3)continue;const f=(1-d/u)*12/Math.max(1,o.s*.7);o.kx+=c/d*f,o.kz+=l/d*f,o.vy=Math.max(o.vy,5+f*.6),o.stun=0,r++}r>=2&&this.h.react("blast",e,i)}cellReact(e){if(e.y>.5||e.y>e.ground+.3||e.kind==="meteor")return!1;const t=this.surface.at(e.x,e.z);if(t===Lt.Fire){if(e.kind==="snowman"&&e.adj!=="fire"){e.live=!1;for(const[i,s]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])this.surface.wetAt(e.x+i*e.s*.7,e.z+s*e.s*.7);return this.fx.emit("poof",this.v.set(e.x,e.y+1,e.z),1.2*e.s,[16777215,13627391]),this.h.react("snowMelt",e.x,e.z),!0}if(e.adj==="plain"||e.adj==="bouncy"||e.adj==="giant"){e.adj="fire",this.fx.emit("lava",this.v.set(e.x,e.y+.8*e.s,e.z),.6*e.s);const i=yr(1,"fire",e.kind).join(" ").toUpperCase();this.h.react("catchFire",e.x,e.z,i+"!")}}else(t===Lt.Wet||t===Lt.Ice)&&e.adj==="fire"?(e.adj="plain",this.fx.emit("poof",this.v.set(e.x,e.y+.8*e.s,e.z),.9*e.s,[16777215,14214382]),this.h.react("douse",e.x,e.z)):t===Lt.Shock&&e.adj!=="fast"&&e.stun<=0&&e.phase==="run"&&(e.stun=1.6,this.h.react("stun",e.x,e.z));return!1}deadly(e){return e.kind==="banana"&&(e.adj==="fire"||e.adj==="ice"||e.adj==="giant")}touch(e){const t=this.reach(e),i=this.h.hitDummies(e.x,e.y,e.z,e.kind==="banana"&&e.adj==="plain"?0:t,e.kind==="zombie");for(const[o,c]of i)this.spawnAt({n:1,adj:e.adj,noun:"zombie"},o,c,e.s);const s=this.h.target();if(!s)return;const a=s.x-e.x,r=s.z-e.z;if(!(a*a+r*r>t*t||s.y>e.y+1.3*e.s||s.y+1.6<e.y)){if(e.kind==="banana"){this.deadly(e)?this.h.touchPlayer(e,!0,a,r):this.h.slip();return}this.h.touchPlayer(e,!((e.kind==="chicken"||e.kind==="frog")&&e.adj==="plain"),a,r)}}}class Px{constructor(e){this.heartsN=-1,this.bannerT=0,this.powerKey="",this.cardT=0,Ix(),ms(),this.timer=Kn("rui-timer",e);const t=this.timer.appendChild(document.createElement("i"));t.className="rui-clock",t.textContent="⏱",Jc(t,"clock"),this.timerValue=this.timer.appendChild(document.createElement("span")),this.hearts=Kn("rui-hearts",e),this.banner=Kn("rui-banner",e),this.card=Kn("rui-newcard",e),this.coinPill=Kn("rui-coins",e),this.coinPill.appendChild(document.createElement("i")),this.coinVal=this.coinPill.appendChild(document.createElement("span")),this.coinVal.textContent="0",this.powerPill=Kn("rui-power",e),this.panel=Kn("rui-panel",e);const i=Kn("rui-card",this.panel);this.title=Kn("rui-title",i),this.sub=Kn("rui-sub",i);const s=document.createElement("button");s.className="rui-btn",s.textContent="ЕЩЁ РАЗ",s.addEventListener("click",()=>this.onRetry?.()),i.appendChild(s),this.retryBtn=s}setLabels(e){this.retryBtn.textContent=e}setTime(e){const t=Math.max(0,Math.ceil(e));this.timerValue.textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`,this.timer.classList.toggle("hot",t<=10)}setHearts(e,t){if(this.hearts.childElementCount!==t){this.hearts.replaceChildren();for(let i=0;i<t;i++)Jc(this.hearts.appendChild(document.createElement("i")),"heart")}Array.from(this.hearts.children).forEach((i,s)=>i.classList.toggle("lost",s>=e)),e<this.heartsN&&(this.hearts.classList.remove("hit"),this.hearts.offsetWidth,this.hearts.classList.add("hit")),this.heartsN=e}announce(e,t="#ffd23a"){this.banner.textContent=e,this.banner.style.color=t,this.banner.classList.remove("show"),this.banner.offsetWidth,this.banner.classList.add("show"),this.bannerT=2.2}setCoins(e){this.coinVal.textContent=String(e),this.coinPill.classList.remove("bump"),this.coinPill.offsetWidth,this.coinPill.classList.add("bump")}setPower(e){const t=e?`${e.text}|${Math.ceil(e.left)}`:"";t!==this.powerKey&&(this.powerKey=t,this.powerPill.classList.toggle("show",!!e),e&&(this.powerPill.style.setProperty("--pc",e.color),this.powerPill.textContent=`${e.text} ${Math.ceil(e.left)}`))}newCard(e,t,i){this.card.replaceChildren();const s=this.card.appendChild(document.createElement("i"));s.style.backgroundPosition=i,s.style.display=i?"":"none";const a=this.card.appendChild(document.createElement("span")),r=a.appendChild(document.createElement("b"));r.textContent=e,a.append(t),this.card.classList.remove("show"),this.card.offsetWidth,this.card.classList.add("show"),this.cardT=2.6}showResult(e,t,i){this.title.textContent=e,this.title.classList.toggle("win",i),this.sub.textContent=t,this.panel.classList.add("show")}hideResult(){this.panel.classList.remove("show")}get resultOpen(){return this.panel.classList.contains("show")}setHud(e){this.timer.style.display=this.hearts.style.display=this.coinPill.style.display=e?"":"none",e||this.powerPill.classList.remove("show"),e||(this.bannerT=0,this.banner.classList.remove("show"),this.cardT=0,this.card.classList.remove("show"))}update(e){this.bannerT>0&&(this.bannerT-=e)<=0&&this.banner.classList.remove("show"),this.cardT>0&&(this.cardT-=e)<=0&&this.card.classList.remove("show")}}function Kn(n,e){const t=document.createElement("div");return t.className=n,e.appendChild(t),t}function Jc(n,e){n.setAttribute("aria-hidden","true");const t=document.createElement("img");t.alt="",t.draggable=!1,t.onload=()=>{n.classList.add("has-art"),n.replaceChildren(t)},t.src=`./assets/ui/icons/${e}.webp?v=mx8p0wag`}let Qc=!1;function Ix(){if(Qc)return;Qc=!0;const n=document.createElement("style");n.textContent=`
:root{--u:min(1vw,1vh,8px)}
.rui-coins{position:absolute;left:calc(env(safe-area-inset-left) + 16px);top:calc(env(safe-area-inset-top) + 62px);display:flex;align-items:center;gap:6px;
  padding:3px 12px 3px 4px;border-radius:999px;background:rgba(42,18,80,.78);color:#ffe14a;font:900 20px/1 Nunito,"Arial Black",system-ui,sans-serif;z-index:5}
.rui-coins i{width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff3a8,#ffc83d 45%,#d98a00);border:2px solid #8a5a00}
.rui-coins.bump{animation:rui-bump .3s ease-out}
@keyframes rui-bump{40%{transform:scale(1.25)}}
.rui-power{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 128px);transform:translateX(-50%) scale(.7);opacity:0;padding:5px 14px;border-radius:999px;
  background:var(--pc,#fff);color:#2a1250;border:3px solid #4f3471;font:900 15px/1 Nunito,"Arial Black",system-ui,sans-serif;transition:.2s;pointer-events:none;z-index:5}
.rui-power.show{opacity:1;transform:translateX(-50%) scale(1)}
.rui-newcard{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 76px);display:flex;align-items:center;gap:10px;padding:6px 16px 6px 8px;
  border-radius:999px;background:#fff;border:3px solid #4f3471;box-shadow:0 4px 0 #4f3471;color:#2a1250;font:900 15px/1.1 Nunito,"Arial Black",system-ui,sans-serif;
  transform:translate(-50%,-30px) scale(.6);opacity:0;pointer-events:none;transition:transform .35s cubic-bezier(.3,1.6,.5,1),opacity .25s;z-index:6}
.rui-newcard.show{transform:translate(-50%,0) scale(1);opacity:1}
.rui-newcard i{width:42px;height:42px;flex:none;background:url(./assets/reel.webp?v=mx8p0wag) 0 0/400% 600% no-repeat}
.rui-newcard span{display:flex;flex-direction:column;text-transform:uppercase}
.rui-newcard b{color:#e0459a;font-size:12px;letter-spacing:.04em}
.rui-timer,.rui-hearts,.rui-banner{--hud-u:min(1vh,8px);--hud-u:min(1dvh,8px);--hud-ink:#2a1250;--hud-font:Nunito,"Arial Black",system-ui,sans-serif}
.rui-timer,.rui-hearts{position:absolute;top:calc(env(safe-area-inset-top) + max(8px,2.2*var(--u)));z-index:6;display:flex;pointer-events:none}
.rui-timer{left:50%;translate:-50% 0;align-items:center;justify-content:center;gap:.28em;
  min-width:4.25em;padding:.22em .34em;box-sizing:border-box;border-radius:999px;
  background:linear-gradient(#643a96,#351b63 62%,#2a144f);border:clamp(3px,calc(.64*var(--hud-u)),5px) solid #201038;
  color:#fff;font:900 clamp(18px,min(5.2vw,calc(4.7*var(--hud-u))),39px)/1 var(--hud-font);
  font-variant-numeric:tabular-nums;white-space:nowrap;-webkit-text-stroke:.1em #211037;paint-order:stroke fill;text-shadow:0 .09em #211037;
  box-shadow:inset 0 2px #d7acff8c,0 clamp(3px,calc(.65*var(--hud-u)),6px) #22113b}
.rui-clock,.rui-hearts i{display:grid;place-items:center;aspect-ratio:1;flex:none;font-style:normal}
.rui-clock{width:1.05em;-webkit-text-stroke:0;text-shadow:none}
.rui-clock img,.rui-hearts img{display:block;width:100%;height:100%;object-fit:contain}
.rui-timer.hot{background:linear-gradient(#ff737e,#de2443 64%,#a50c35);border-color:#47102a;
  box-shadow:inset 0 2px #ffd1d6a8,0 clamp(3px,calc(.65*var(--hud-u)),6px) #791435;animation:ruiUrgent .85s ease-in-out infinite}
@keyframes ruiUrgent{50%{transform:scale(1.065)}}
.rui-hearts{left:calc(env(safe-area-inset-left) + max(8px,2.2*var(--u)));gap:clamp(2px,.65vw,6px)}
.rui-hearts i{width:clamp(21px,min(6.3vw,calc(6.5*var(--hud-u))),53px);transition:transform .2s,opacity .2s;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 21.5 3.2 12.9A5.4 5.4 0 0 1 12 6.1a5.4 5.4 0 0 1 8.8 6.8z' fill='%23ff3b4e' stroke='%23fff' stroke-width='2.2' stroke-linejoin='round'/%3E%3Cpath d='M7.4 8.6a2.4 2.4 0 0 1 2.6-.9' stroke='%23fff' stroke-width='1.6' stroke-linecap='round' fill='none' opacity='.8'/%3E%3C/svg%3E") center/contain no-repeat;
  filter:drop-shadow(0 2px 0 #2a1250a8)}
.rui-hearts i.has-art{background:none}
.rui-hearts i.lost{filter:grayscale(1) brightness(.78);opacity:.62;transform:scale(.79)}
.rui-hearts.hit{animation:ruiHit .4s}
@keyframes ruiHit{0%,100%{transform:none}25%{transform:translateX(-6px) rotate(-4deg)}50%{transform:translateX(6px) rotate(4deg)}75%{transform:translateX(-3px)}}
/* телефон вертикально: по центру барабан с большой СТОП — фраза волны выше него и поверх (заказчик: текст был за кнопкой) */
@media (pointer:coarse) and (orientation:portrait){.rui-banner{top:16%!important}}
.rui-banner{position:absolute;inset-inline:calc(env(safe-area-inset-left) + 14px) calc(env(safe-area-inset-right) + 14px);top:30%;
  margin-inline:auto;width:max-content;max-width:calc(100% - env(safe-area-inset-left) - env(safe-area-inset-right) - 28px);
  translate:0 -50%;z-index:8;opacity:0;pointer-events:none;color:#fff;text-align:center;text-wrap:balance;
  font:900 clamp(24px,min(7.5vw,calc(8.2*var(--hud-u))),68px)/1.08 var(--hud-font);
  -webkit-text-stroke:clamp(4px,calc(1.2*var(--hud-u)),10px) var(--hud-ink);paint-order:stroke fill;
  text-shadow:0 clamp(3px,calc(.92*var(--hud-u)),8px) var(--hud-ink);transition:opacity .2s}
.rui-banner.show{opacity:1;animation:ruiBanner .42s both}
@keyframes ruiBanner{0%{transform:translateY(12px) scale(.58);opacity:0}64%{transform:translateY(-4px) scale(1.045);opacity:1}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.rui-banner,.rui-hearts i{transition:none}.rui-banner.show,.rui-timer.hot,.rui-hearts.hit{animation:none}}
.rui-panel{position:absolute;inset:0;z-index:9;display:none;align-items:center;justify-content:center;background:rgba(10,25,60,.35)}
.rui-panel.show{display:flex}
.rui-card{display:flex;flex-direction:column;align-items:center;gap:calc(2*var(--u));padding:calc(4*var(--u)) calc(6*var(--u));
  max-width:86vw;border-radius:calc(3.5*var(--u));background:#fff;border:calc(.8*var(--u)) solid #1d3f86;box-shadow:0 calc(1.2*var(--u)) 0 rgba(0,0,0,.25)}
.rui-title{font:900 calc(7.5*var(--u))/1 Nunito,system-ui,sans-serif;color:#d8313a;text-align:center}
.rui-title.win{color:#2fa84a}
.rui-sub{font:700 calc(3.6*var(--u))/1.2 Nunito,system-ui,sans-serif;color:#1d3f86;text-align:center}
.rui-btn{min-width:calc(34*var(--u));min-height:44px;padding:calc(2*var(--u)) calc(5*var(--u));border:none;border-radius:calc(2.5*var(--u));cursor:pointer;
  background:linear-gradient(#ffdc4a,#f2a91a);color:#5a2a00;font:900 calc(5*var(--u))/1 Nunito,system-ui,sans-serif;
  box-shadow:0 calc(.9*var(--u)) 0 #b06a0a;border:calc(.5*var(--u)) solid #fff}
.rui-btn:active{transform:translateY(calc(.5*var(--u)));box-shadow:0 calc(.4*var(--u)) 0 #b06a0a}
`,document.head.appendChild(n)}const Dx=!1;async function $s(){return await Pt.ads.rewarded()?!0:Dx}function _r(){return Pt.ads.rewardedAvailable}async function Ux(){await Pt.ads.interstitial()}class Nx{constructor(e,t){this.L=t,this.cards=new Map,this.pending=new Set,this.returnFocus=null,fd(),this.overlay=_n("section",e,"chr-overlay"),this.overlay.inert=!0,this.overlay.setAttribute("role","dialog"),this.overlay.setAttribute("aria-modal","true"),this.overlay.setAttribute("aria-label",t("Персонажи","Characters"));const i=_n("header",this.overlay,"chr-header");this.back=qs(i,"chr-candy chr-back",()=>this.onClose?.()),this.back.textContent="←",this.back.setAttribute("aria-label",t("Назад","Back")),_n("h2",i,"chr-title").textContent=t("ПЕРСОНАЖИ","CHARACTERS"),this.coins=br(i,"",t("Монеты","Coins")),this.grid=_n("div",this.overlay,"chr-grid"),this.grid.addEventListener("touchmove",s=>s.stopPropagation(),{passive:!0}),this.overlay.addEventListener("click",s=>{s.target.closest("button")&&Xe.play("click",.05)}),document.addEventListener("keydown",s=>this.handleKey(s),!0)}show(e){const t=this.state,i=this.open;this.state={...e,owned:[...e.owned],adViews:{...e.adViews}},this.coins.textContent=String(e.coins),i||(this.returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.overlay.inert=!1,this.overlay.classList.add("chr-visible"),this.grid.scrollTop=0,this.back.focus({preventScroll:!0}));for(const s of Pi){const a=t?.owned.includes(s.id),r=e.owned.includes(s.id);(!this.cards.has(s.id)||r!==a)&&this.replaceCard(s,r,a===!1&&r),this.syncCard(s)}}hide(){this.open&&(this.overlay.inert=!0,this.overlay.classList.remove("chr-visible"),this.returnFocus?.focus({preventScroll:!0}),this.returnFocus=null)}get open(){return!this.overlay.inert}replaceCard(e,t,i){const s=this.cards.get(e.id),a=s?.contains(document.activeElement),r=document.createElement(t?"button":"article");r.className="chr-card",r instanceof HTMLButtonElement&&(r.type="button",r.classList.add("chr-owned"),r.addEventListener("click",()=>this.onSelect?.(e.id)));const o=this.L(e.ru,e.en),c=_n("span",r,"chr-portrait");c.setAttribute("aria-hidden","true");const l=_n("span",c,"chr-letter");l.textContent=Array.from(o)[0],Ia(c,`chars/${e.id}`,l),_n("span",r,"chr-name").textContent=o;const d=_n("span",r,t?"chr-check":"chr-lock");if(d.setAttribute("aria-hidden","true"),t?d.textContent="✓":d.innerHTML='<svg viewBox="0 0 24 24" width="62%" height="62%"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="#4f3471" stroke-width="3" stroke-linecap="round"/><rect x="4" y="10" width="16" height="12" rx="3" fill="#ffc83d" stroke="#4f3471" stroke-width="2.2"/><circle cx="12" cy="16" r="2" fill="#4f3471"/></svg>',!t){const u=_n("div",r,"chr-actions"),f=qs(u,"chr-candy chr-buy",()=>this.onBuy?.(e.id));if(f.append(_i("coin"),String(e.price)),f.setAttribute("aria-label",this.L(`Купить: ${o}, монет: ${e.price}`,`Buy ${o} for ${e.price} coins`)),e.ads>0&&_r()){const g=qs(u,"chr-candy chr-ad",()=>{this.watchAd(e)});g.append(_i("ad")),_n("span",g,"chr-ad-count")}}i&&r.classList.add("chr-unlocked"),s?s.replaceWith(r):this.grid.append(r),this.cards.set(e.id,r),a&&r.querySelector("button")?.focus({preventScroll:!0}),a&&t&&r.focus({preventScroll:!0})}syncCard(e){const t=this.cards.get(e.id),i=this.state;if(!t||!i)return;if(t instanceof HTMLButtonElement){t.setAttribute("aria-pressed",String(e.id===i.selected));return}const s=t.querySelector(".chr-buy");s.disabled=i.coins<e.price;const a=t.querySelector(".chr-ad");if(!a)return;const r=i.adViews[e.id]??0,o=this.pending.has(e.id);a.disabled=o,a.setAttribute("aria-busy",String(o));const c=this.L(e.ru,e.en);a.setAttribute("aria-label",o?this.L(`Ждём ролик за персонажа ${c}`,`Waiting for the video for ${c}`):this.L(`Ролик за персонажа ${c}, просмотрено ${r} из ${e.ads}`,`Watch a video for ${c}, ${r} of ${e.ads} watched`)),a.querySelector(".chr-ad-count").textContent=this.L(`${r}/${e.ads}`,`${r}/${e.ads}`)}async watchAd(e){if(!(this.pending.has(e.id)||!this.onAd)){this.pending.add(e.id),this.syncCard(e);try{await this.onAd(e.id)}catch{}finally{this.pending.delete(e.id),this.syncCard(e)}}}handleKey(e){if(!this.open||e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||(e.stopPropagation(),e.key!=="Tab"))return;const t=this.overlay.querySelectorAll("button:not(:disabled)"),i=document.activeElement,s=t[t.length-1];(!this.overlay.contains(i)||(e.shiftKey?i===this.back:i===s))&&(e.preventDefault(),(e.shiftKey?s:this.back).focus())}}function _n(n,e,t){const i=document.createElement(n);return i.className=t,e.append(i),i}function qs(n,e,t){const i=_n("button",n,e);return i.type="button",i.addEventListener("click",t),i}function Ia(n,e,t){const i=_n("img",n,"chr-image");i.alt="",i.draggable=!1,i.hidden=!0,i.onload=()=>{t.setAttribute("hidden",""),i.hidden=!1},i.onerror=()=>i.remove(),i.src=`./assets/${e}.webp?v=mx8p0wag`}function _i(n){fd();const e=document.createElement("span");return e.className=`chr-icon chr-icon-${n}`,e.setAttribute("aria-hidden","true"),_n("span",e,"chr-icon-fallback"),Ia(e,`ui/icons/${n}`,e.firstElementChild),e}function br(n,e,t){const i=_n("span",n,`chr-wallet ${e}`);return i.setAttribute("role","group"),i.setAttribute("aria-label",t),i.append(_i("coin")),_n("span",i,"chr-wallet-value")}let el=!1;function fd(){if(el)return;el=!0;const n=document.createElement("style");n.textContent=`
.chr-icon { width:1.15em; aspect-ratio:1; flex:none; display:grid; place-items:center; pointer-events:none; }
.chr-image { width:100%; height:100%; object-fit:contain; pointer-events:none; }
.chr-icon-fallback { display:block; }
.chr-icon-coin .chr-icon-fallback {
  width:90%; aspect-ratio:1; box-sizing:border-box; border:2px solid #a75310; border-radius:50%;
  background:radial-gradient(circle at 33% 25%,#fff7aa,#ffd62e 54%,#fca61b 78%);
  box-shadow:inset 0 0 0 1px #fff5a5,0 1px #843b16;
}
.chr-icon-ad .chr-icon-fallback {
  width:70%; height:76%; background:currentColor; clip-path:polygon(9% 0,100% 50%,9% 100%);
}
.chr-image[hidden],.chr-icon-fallback[hidden],.chr-portrait [hidden] { display:none; }
.chr-wallet {
  display:inline-flex; align-items:center; justify-content:center; gap:.35em; flex:none;
  min-width:3.35em; padding:.2em .45em; border:2px solid #663214; border-radius:999px;
  background:linear-gradient(#fff4a4,#ffd345 62%,#ffad26); box-shadow:inset 0 2px #fffacd,0 3px #934513;
  color:#552409; font-weight:900; -webkit-text-stroke:0; text-shadow:0 1px #fff3b7;
  white-space:nowrap; font-variant-numeric:tabular-nums;
}
.chr-overlay {
  --u:min(1vh,8px); --u:min(1dvh,8px); --ink:#2a1250; --line:clamp(2px,calc(.55 * var(--u)),5px);
  position:absolute; inset:0; z-index:30; display:grid; justify-items:center;
  grid-template-rows:auto minmax(0,1fr); gap:clamp(8px,calc(1.6 * var(--u)),14px);
  padding:calc(env(safe-area-inset-top) + 10px) calc(env(safe-area-inset-right) + 8px)
    calc(env(safe-area-inset-bottom) + 7px) calc(env(safe-area-inset-left) + 8px);
  background:radial-gradient(ellipse at 50% 42%,#59359391,#21134bc4);
  color:#fff; font:900 clamp(13px,calc(2.6 * var(--u)),22px)/1.12 Nunito,"Arial Black",system-ui,sans-serif;
  opacity:0; visibility:hidden; pointer-events:none;
  transition:opacity .18s ease-in,visibility 0s .18s;
}
.chr-overlay * { box-sizing:border-box; }
.chr-overlay.chr-visible { opacity:1; visibility:visible; pointer-events:auto; transition:opacity .16s ease-out; }
.chr-header {
  width:min(100%,1100px); padding-inline:4px; display:grid;
  grid-template-columns:minmax(44px,1fr) auto minmax(max-content,1fr); gap:6px; align-items:center;
}
.chr-header .chr-wallet { justify-self:end; }
.chr-title {
  margin:0; padding:.25em .42em .3em; border:var(--line) solid var(--ink); border-radius:.6em;
  background:linear-gradient(#ff9dc8,#ff4b90 42%,#de1664); box-shadow:inset 0 2px #ffffffad,0 4px #831445;
  color:#fff; font-size:clamp(16px,min(5.8vw,calc(5.8 * var(--u))),46px); font-weight:900;
  -webkit-text-stroke:clamp(2px,calc(.62 * var(--u)),5px) var(--ink); paint-order:stroke fill;
  text-shadow:0 2px var(--ink);
}
.chr-candy {
  --top:#61dbff; --bottom:#1682df; --edge:#204c91;
  display:flex; align-items:center; justify-content:center; gap:3px; cursor:pointer; touch-action:manipulation;
  padding:0; border:var(--line) solid var(--ink); border-radius:999px;
  background:linear-gradient(175deg,#ffffff56,transparent 46%),linear-gradient(var(--top),var(--bottom));
  box-shadow:inset 0 2px #ffffff9c,0 3px var(--edge),0 4px var(--ink); color:#fff;
  font:inherit; -webkit-text-stroke:2px var(--ink); paint-order:stroke fill; text-shadow:0 1px var(--ink);
}
/* низ вертикального телефона перехватывают жест «домой» и панель браузера */
@media (orientation:portrait) and (max-width:550px) { .chr-overlay { padding-bottom:calc(env(safe-area-inset-bottom) + max(7px, 5dvh)); } }
/* зона нажатия с «толщиной» снизу: на телефоне палец попадает в низ кнопки */
.chr-candy { position:relative; }
.chr-candy::after { content:''; position:absolute; inset:-4px -4px -9px; border-radius:inherit; }
.chr-candy:active:not(:disabled) { translate:0 2px; box-shadow:inset 0 2px #ffffff9c,0 1px var(--edge),0 2px var(--ink); }
.chr-overlay button:focus-visible { outline:2px solid #fff; outline-offset:2px; }
.chr-back { width:clamp(44px,calc(7 * var(--u)),60px); aspect-ratio:1; font-size:clamp(26px,calc(5 * var(--u)),40px); }
.chr-grid {
  width:min(100%,1100px); min-height:0; display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); align-content:start;
  gap:clamp(8px,calc(2 * var(--u)),16px); padding:5px 4px 10px; overflow:auto;
  scrollbar-width:thin; scrollbar-color:#e5b4ff transparent; overscroll-behavior:contain; touch-action:pan-y;
}
.chr-card {
  position:relative; min-width:0; color:var(--ink); display:flex; flex-direction:column; align-items:center;
  padding:4px 3px 6px; gap:clamp(3px,var(--u),8px);
  border:var(--line) solid var(--ink); border-radius:clamp(12px,calc(3.6 * var(--u)),27px);
  background:linear-gradient(#fff9e8,#eae2ff 70%,#d5c4ff);
  box-shadow:inset 0 0 0 2px #fff9,0 4px #6546a7,0 6px var(--ink);
}
.chr-owned { cursor:pointer; touch-action:manipulation; min-height:44px; font:inherit; }
.chr-owned:active { translate:0 2px; }
.chr-owned[aria-pressed="true"] {
  border-color:#793d13; background:linear-gradient(#fffbd7,#ffe599);
  box-shadow:inset 0 2px #fffdfa,0 4px #be681b,0 0 0 2px #ffdc63;
}
.chr-portrait {
  width:min(100%,clamp(55px,calc(17 * var(--u)),128px)); aspect-ratio:1;
  display:grid; place-items:center; border-radius:28%;
  background:radial-gradient(ellipse at 50% 46%,#fff9 12%,#c5a9ff 92%);
}
.chr-letter {
  font-size:clamp(27px,calc(7.2 * var(--u)),55px); line-height:1; color:#fff;
  -webkit-text-stroke:clamp(2px,calc(.6 * var(--u)),5px) #573581; paint-order:stroke fill; text-shadow:0 2px #573581;
}
.chr-card:not(.chr-owned) .chr-portrait { background:radial-gradient(ellipse,#c4b1e3,#9582b8); }
.chr-card:not(.chr-owned) .chr-portrait > * { filter:brightness(.53) saturate(.48); }
.chr-name { max-width:100%; text-align:center; line-height:1; padding-inline:1px; text-wrap:balance; }
.chr-check,.chr-lock {
  position:absolute; top:3px; right:3px; width:clamp(20px,calc(4.2 * var(--u)),32px); aspect-ratio:1;
  display:grid; place-items:center; border:2px solid #4f3471; border-radius:50%; background:#e7d6ff;
  color:#fff; font-size:clamp(12px,calc(2.7 * var(--u)),20px); line-height:1;
}
.chr-check { display:none; border-color:#174d17; background:linear-gradient(#9bf94d,#2fc827 65%,#179516); box-shadow:inset 0 2px #ecffb9,0 2px #173d18; }
.chr-owned[aria-pressed="true"] .chr-check { display:grid; }
.chr-actions { display:flex; gap:3px; width:100%; margin-top:auto; }
.chr-actions > button {
  flex:1 1 0; min-width:0; height:clamp(36px,calc(5 * var(--u)),40px); border-width:2px;
  font-size:clamp(13px,calc(2.05 * var(--u)),17px); font-variant-numeric:tabular-nums; white-space:nowrap;
}
.chr-buy { --top:#ffdf55; --bottom:#ffa014; --edge:#a95210; color:#552409; -webkit-text-stroke:0; text-shadow:0 1px #fff0a8; }
.chr-ad { --top:#b679ff; --bottom:#7131e3; --edge:#4d1b94; }
.chr-actions button:disabled { opacity:.55; cursor:default; }
.chr-ad[aria-busy="true"] { cursor:wait; }
.chr-ad[aria-busy="true"] .chr-icon { animation:chr-wait .7s ease-in-out infinite alternate; }
.chr-unlocked { animation:chr-unlock .4s cubic-bezier(.2,.8,.35,1) both; }
@keyframes chr-wait { to { opacity:.32; } }
@keyframes chr-unlock { 0% { scale:.85; } 64% { scale:1.07; } 100% { scale:1; } }
@media (max-width:560px) {
  .chr-grid { grid-template-columns:repeat(3,minmax(0,1fr)); }
  .chr-actions .chr-icon { width:1em; }
  /* узкий телефон: цена и реклама рядом не влезали (обрезалось «0/1») — ставим друг под другом */
  .chr-actions { flex-direction:column; gap:4px; }
  .chr-actions > button { flex:none; width:100%; height:34px; }
}
@media (orientation:landscape) and (max-height:430px) and (max-width:599px) {
  .chr-grid { grid-template-columns:repeat(4,minmax(0,1fr)); }
}
@media (prefers-reduced-motion:reduce) {
  .chr-overlay,.chr-overlay.chr-visible { transition:none; }
  .chr-ad[aria-busy="true"] .chr-icon,.chr-unlocked { animation:none; }
}
`,document.head.append(n)}const ls={hills:{name:["Холмы","Hills"],wins:0,requirement:["",""]},pyramid:{name:["Пирамида","Pyramid"],wins:1,requirement:["1 победа","1 win"]},winter:{name:["Зима","Winter"],wins:3,requirement:["3 победы","3 wins"]}},Rr=Object.keys(ls);function kx(n){return Rr.filter(e=>e==="hills"||(n.wins??0)>=ls[e].wins||e==="pyramid"&&(n.map==="pyramid"||n.legacyPyramid))}const tl={easy:{name:["Лёгкий","Easy"],hint:["4 сердечка, всё медленнее","4 hearts, slower chaos"]},normal:{name:["Обычный","Normal"],hint:["3 сердечка","3 hearts"]},chaos:{name:["Хаос","Chaos"],hint:["2 сердечка, всё быстрее!","2 hearts, faster chaos!"]}},Ox=["easy","normal","chaos"],Fx={easy:'<g fill="#fff"><circle cx="12" cy="6" r="4"/><circle cx="18" cy="10.5" r="4"/><circle cx="16" cy="17.5" r="4"/><circle cx="8" cy="17.5" r="4"/><circle cx="6" cy="10.5" r="4"/></g><circle cx="12" cy="12" r="3.5" fill="#ffd23a"/>',normal:'<path fill="#edfaff" d="M12 2 3.5 5.4v5.4c0 5.1 3.2 9 8.5 11.2 5.3-2.2 8.5-6.1 8.5-11.2V5.4Z"/><path d="m8 12 2.5 2.5 5.5-6" fill="none" stroke="#2456ad" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',chaos:'<path fill="#ffdf56" stroke="#fff4c1" stroke-linejoin="round" d="M13.8 1.5 4.5 13.2H11l-1 9.3L19.5 10H13Z"/>',person:'<circle cx="12" cy="5" r="3.5" fill="currentColor"/><path fill="currentColor" d="M8 10h8a3 3 0 0 1 3 3v3h-3v6h-3v-5h-2v5H8v-6H5v-3a3 3 0 0 1 3-3Z"/>',sound:'<path fill="currentColor" d="M3 9h4l5-4v14l-5-4H3Z"/><path d="M15 9a4 4 0 0 1 0 6m2.5-9a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',muted:'<path fill="currentColor" d="M3 9h4l5-4v14l-5-4H3Z"/><path d="m16 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',pause:'<rect x="5.5" y="4" width="4.5" height="16" rx="1.5" fill="currentColor"/><rect x="14" y="4" width="4.5" height="16" rx="1.5" fill="currentColor"/>',check:'<path d="m5 12 4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',hills:'<path fill="#9fe36a" d="M1 20 8 9l4 5 3-4 8 10Z"/><path fill="#fff" d="m8 9 2 3H6Z"/>',pyramid:'<path fill="#ffd77a" d="M12 4 22 20H2Z"/><path d="M5.5 15h13M8 11h8" stroke="#c99e58" stroke-width="1.6"/>',winter:'<path fill="#a9eaff" d="m1 20 9-15 5 8 3-4 5 11Z"/><path fill="#fff" d="m10 5 4.4 7L11 11l-2 2-2.7-1.8ZM18 9l2.7 4.3-4.6-1.8Z"/>',lock:'<path d="M7 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="4" y="10" width="16" height="12" rx="3" fill="currentColor"/><circle cx="12" cy="16" r="1.7" fill="#242d58"/>',trophy:'<path fill="#ffd23a" d="M7 3h10v6a5 5 0 0 1-10 0Z"/><path d="M7 5H4.5a3 3 0 0 0 3 4.5M17 5h2.5a3 3 0 0 1-3 4.5" fill="none" stroke="#ffd23a" stroke-width="2"/><path fill="#ffd23a" d="M10.5 13.5h3v3.5h-3zM7.5 18h9l.8 3H6.7Z"/><path d="M10 6.5h4" stroke="#fff6c2" stroke-width="1.6" stroke-linecap="round"/>',book:'<path fill="currentColor" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5a1.5 1.5 0 0 0 0 3H20v1H6.5A2.5 2.5 0 0 1 4 19.5Z"/><path d="M12 6.5v3m0 2.6v.4" stroke="#1580e8" stroke-width="2.4" stroke-linecap="round"/>'};class Bx{constructor(e,t){this.L=t,this.map="hills",this.mapCards=new Map,this.soundButtons=[],this.goalT=0,this.screen=null,this.difficulty="normal",this.muted=!1,this.pauseVisible=!1,this.coins=0,this.reward=0,this.rewardTimer=0,this.resultVersion=0,Gx(),ms(),this.overlay=st("div",e,"mnu-overlay"),this.overlay.inert=!0,this.overlay.addEventListener("click",M=>{M.target.closest("button")&&Xe.play("click",.05)});const i=this.panel("mnu-main"),s=br(this.overlay,"mnu-main-wallet",t("Монеты","Coins")),a=st("h1",i,"mnu-logo"),r=st("span",a,"mnu-logo-text");st("span",r,"mnu-logo-top").textContent=t("КРУТИ","SPIN THE"),st("span",r,"mnu-logo-bottom").textContent=t("ХАОС!","CHAOS!"),a.setAttribute("aria-label",t("Крути хаос!","Spin the Chaos!")),hd(a,t("logo","logo_en"),r);const o=st("div",i,"mnu-choices");o.setAttribute("role","group"),o.setAttribute("aria-label",t("Сложность","Difficulty")),this.modes={easy:this.modeButton(o,"easy"),normal:this.modeButton(o,"normal"),chaos:this.modeButton(o,"chaos")};const c=st("div",i,"mnu-play-slot");this.playButton=rn(c,"mnu-primary mnu-play",t("ИГРАТЬ","PLAY"),()=>this.onPlay?.(this.difficulty));const l=st("div",i,"mnu-tools");this.charactersButton=rn(l,"mnu-blue mnu-characters","",()=>this.onCharacters?.()),this.charactersButton.setAttribute("aria-label",t("Персонажи","Characters")),this.mapButton=rn(l,"mnu-blue mnu-characters mnu-map","",()=>{const M=this.mapChoices.hidden;this.showMapChoices(M),M&&this.mapCards.get(this.map)?.button.focus({preventScroll:!0})}),this.mapChoices=st("div",l,"mnu-map-choices"),this.mapChoices.id="mnu-map-choices",this.mapChoices.setAttribute("role","group"),this.mapChoices.setAttribute("aria-label",t("Карты","Maps")),this.mapButton.setAttribute("aria-controls",this.mapChoices.id);for(const M of Rr){const R=rn(this.mapChoices,"mnu-blue mnu-map-card","",()=>{if(R.getAttribute("aria-disabled")==="true"){if(!matchMedia("(prefers-reduced-motion: reduce)").matches){for(const ne of R.getAnimations())ne.cancel();R.animate([{rotate:"0deg"},{rotate:"-6deg"},{rotate:"6deg"},{rotate:"0deg"}],240)}return}this.showMapChoices(!1),this.onMap?.(M),this.mapButton.focus({preventScroll:!0})}),b=st("span",R,"mnu-map-preview"),P=Bn("lock");P.classList.add("mnu-map-lock"),b.append(Bn(M),P);const{name:[_,y],requirement:[D,k]}=ls[M];st("span",R,"mnu-map-name").textContent=t(_,y);const G=st("span",R,"mnu-map-requirement");G.textContent=t(D,k),this.mapCards.set(M,{button:R,requirement:G,lock:P})}this.setMap("hills",["hills"]),this.showMapChoices(!1);const d=rn(l,"mnu-blue mnu-characters mnu-book","",()=>this.onEncyclopedia?.());d.append(Bn("book")),d.setAttribute("aria-label",t("Энциклопедия хаоса","Chaos encyclopedia")),this.boardButton=rn(l,"mnu-blue mnu-characters mnu-book mnu-board","",()=>this.onLeaderboard?.()),this.boardButton.append(Bn("trophy")),this.boardButton.setAttribute("aria-label",t("Рекорды","Leaderboard")),this.boardButton.hidden=!0,this.soundButton(l);const u=this.panel("mnu-card mnu-result");this.resultTitle=st("h2",u,"mnu-result-title"),this.record=st("span",u,"mnu-record"),this.record.textContent=t("НОВЫЙ РЕКОРД!","NEW RECORD!"),this.cause=st("p",u,"mnu-cause");const f=st("div",u,"mnu-stats");this.timeLabel=st("span",f,"mnu-time"),this.progress=st("div",f,"mnu-progress"),this.progress.setAttribute("role","progressbar"),this.progress.setAttribute("aria-valuemin","0"),this.fill=st("div",this.progress,"mnu-fill"),this.botsLabel=st("span",f,"mnu-bots-label"),this.bots=st("div",f,"mnu-bots"),this.bots.setAttribute("aria-hidden","true");const g=st("div",u,"mnu-best-row");this.best=st("span",g,"mnu-best"),this.resultMode=st("span",g,"mnu-badge");const x=st("div",u,"mnu-rewards"),E=st("span",x,"mnu-earned");E.setAttribute("role","group"),E.setAttribute("aria-label",t("Монеты за раунд","Coins earned this round")),this.rewardAmount=st("span",E,"mnu-earned-amount"),E.append(_i("coin")),this.doubleButton=rn(x,"mnu-blue mnu-double",t("×2","×2"),()=>{this.doubleReward()}),this.doubleButton.append(_i("ad")),this.balances=[s,br(x,"mnu-result-wallet",t("Всего монет","Total coins"))],this.goalButton=rn(u,"mnu-goal","",()=>this.onCharacters?.()),this.reviveButton=rn(u,"mnu-blue mnu-revive",t("ОЖИТЬ","REVIVE"),()=>{this.revive()}),this.reviveButton.append(_i("ad")),this.reviveButton.setAttribute("aria-label",t("Ожить за рекламный ролик","Watch an ad to revive"));const m=st("div",u,"mnu-actions");this.retryButton=rn(m,"mnu-primary",t("ЕЩЁ РАЗ","PLAY AGAIN"),()=>this.onRetry?.()),rn(m,"mnu-secondary",t("МЕНЮ","MENU"),()=>this.onMenu?.());const h=this.panel("mnu-card mnu-pause"),w=st("h2",h,"mnu-pause-title");w.textContent=t("ПАУЗА","PAUSED"),this.resumeButton=rn(h,"mnu-primary mnu-resume",t("ПРОДОЛЖИТЬ","RESUME"),()=>this.onResume?.());const A=st("div",h,"mnu-actions");rn(A,"mnu-secondary",t("ЗАНОВО","RESTART"),()=>this.onRetry?.()),rn(A,"mnu-secondary",t("МЕНЮ","MENU"),()=>this.onMenu?.()),this.soundButton(h),this.screens={main:i,result:u,pause:h},this.pauseButton=rn(e,"mnu-blue mnu-corner","",()=>{Xe.play("click",.05),this.onPause?.()}),this.pauseButton.setAttribute("aria-label",t("Пауза","Pause")),this.pauseButton.append(Bn("pause")),this.syncPauseButton(),document.addEventListener("keydown",M=>this.handleKey(M))}showMain(e,t,i,s){this.showMapChoices(!1),this.select(e),this.setMuted(t),this.show("main",this.L("Крути хаос!","Spin the Chaos!")),this.setCoins(i);const a=ts(s).id;if(a!==this.skin){this.skin=a;const r=st("span",this.charactersButton,"mnu-art");r.setAttribute("aria-hidden","true"),Ia(r,`chars/${a}`,r.appendChild(Bn("person"))),this.charactersButton.replaceChildren(r)}}setCoins(e){const t=e>this.coins;this.coins=e;for(const i of this.balances)i.textContent=String(e),t&&i.getClientRects().length&&this.bounce(i)}showResult(e){const{L:t}=this,i=this.screens.result;i.classList.toggle("mnu-win",e.win),this.resultTitle.textContent=e.title,this.cause.textContent=e.win?"":e.cause??"",this.cause.hidden=!this.cause.textContent,this.record.hidden=!e.newBest,this.timeLabel.textContent=t(`Продержался ${e.time} из ${e.round} с`,`Survived ${e.time} of ${e.round} s`);const s=Math.min(Math.max(e.time,0),Math.max(e.round,0));this.progress.setAttribute("aria-label",t("Время выживания","Survival time")),this.progress.setAttribute("aria-valuemax",String(e.round)),this.progress.setAttribute("aria-valuenow",String(s)),this.progress.setAttribute("aria-valuetext",this.timeLabel.textContent),this.fill.style.setProperty("--mnu-progress",String(e.round>0?s/e.round:0)),this.botsLabel.textContent=t(`Выжили: ${e.botsAlive} из ${e.botsTotal} игроков`,`Survivors: ${e.botsAlive} of ${e.botsTotal} players`),this.bots.replaceChildren(),this.bots.hidden=e.botsTotal===0;for(let o=0;o<e.botsTotal;o++){const c=Bn("person");o<e.botsAlive&&c.classList.add("mnu-alive"),this.bots.append(c)}this.best.textContent=t(`Рекорд: ${e.best} с`,`Best: ${e.best} s`),this.resultMode.className=`mnu-badge mnu-${e.difficulty}`;const[a,r]=tl[e.difficulty].name;this.resultMode.textContent=t(a,r),this.resultVersion++,this.doubleButton.hidden=e.coins===0||!_r(),this.reviveButton.hidden=!e.canRevive||!_r(),this.reviveButton.disabled=!1,this.setDoubleWaiting(!1),i.classList.remove("mnu-celebrate"),i.offsetWidth,i.classList.add("mnu-celebrate"),this.show("result",e.title),this.setCoins(e.total),this.countReward(e.coins),this.paintGoal(e.goal,e.total)}paintGoal(e,t){const i=this.goalButton;if(window.clearTimeout(this.goalT),i.hidden=!e,!e)return;const{L:s}=this,a=t>=e.price;i.classList.toggle("mnu-goal-ready",a),i.disabled=!a,i.replaceChildren();const r=st("span",i,"mnu-goal-face");r.setAttribute("aria-hidden","true"),Ia(r,`chars/${e.id}`,r.appendChild(Bn("person")));const o=st("span",i,"mnu-goal-col"),c=st("span",o,"mnu-goal-name");c.textContent=a?s(`${e.name} — ЗАБРАТЬ!`,`${e.name}: GET IT!`):`${e.name}  ${Math.min(t,e.price)}/${e.price}`;const l=st("span",o,"mnu-goal-bar"),d=st("span",l,"mnu-goal-fill");d.style.width="0%",this.goalT=window.setTimeout(()=>{d.style.width=`${Math.min(100,100*t/e.price)}%`},250)}showPause(e){this.setMuted(e),this.show("pause",this.L("Пауза","Paused"))}hide(){window.clearInterval(this.rewardTimer),this.screen=null,this.overlay.inert=!0,this.overlay.classList.remove("mnu-visible"),this.syncPauseButton()}get open(){return this.screen!==null}setPauseButton(e){this.pauseVisible=e,this.syncPauseButton()}panel(e){const t=st("section",this.overlay,`mnu-panel ${e}`);return t.hidden=!0,t.tabIndex=-1,t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t}show(e,t){e!=="result"&&window.clearInterval(this.rewardTimer),this.screen=e;for(const s of Object.values(this.screens))s.hidden=s!==this.screens[e];const i=this.screens[e];i.setAttribute("aria-label",t),this.overlay.inert=!1,this.overlay.classList.add("mnu-visible"),this.syncPauseButton(),i.focus({preventScroll:!0})}syncPauseButton(){this.pauseButton.hidden=!this.pauseVisible||this.open}modeButton(e,t){const i=rn(e,`mnu-choice mnu-${t}`,"",()=>this.select(t)),{name:[s,a],hint:[r,o]}=tl[t];return st("span",i,"mnu-mode-name").textContent=this.L(s,a),i.append(nl(t,t)),st("span",i,"mnu-mode-hint").textContent=this.L(r,o),st("span",i,"mnu-check").append(Bn("check")),i}select(e){this.difficulty=e;for(const t of Ox)this.modes[t].setAttribute("aria-pressed",String(t===e))}setLeaderboard(e){this.boardButton.hidden=!e}setMap(e,t){this.map=e;const[i,s]=ls[e].name,a=this.L(i,s);this.mapButton.replaceChildren(Bn(e)),this.mapButton.setAttribute("aria-label",this.L(`Карты. Выбрано: ${a}`,`Maps. Selected: ${a}`));for(const[r,o]of this.mapCards){const c=!t.includes(r);o.button.setAttribute("aria-pressed",String(r===e)),o.button.setAttribute("aria-disabled",String(c)),o.requirement.hidden=!c,o.lock.style.display=c?"":"none"}}showMapChoices(e){this.mapChoices.hidden=!e,this.mapButton.setAttribute("aria-expanded",String(e))}soundButton(e){const t=rn(e,"mnu-sound","",()=>{this.setMuted(!this.muted),this.onMute?.(this.muted)});this.soundButtons.push(t)}setMuted(e){this.muted=e;for(const t of this.soundButtons)t.setAttribute("aria-label",this.L("Звук выключен","Sound muted")),t.setAttribute("aria-pressed",String(e)),t.replaceChildren(nl(e?"mute":"sound",e?"muted":"sound"))}showReward(e){this.rewardAmount.textContent=this.L(`+${e}`,`+${e}`)}countReward(e){if(window.clearInterval(this.rewardTimer),this.reward=e,this.rewardAmount.getAnimations().forEach(i=>i.cancel()),!e||matchMedia("(prefers-reduced-motion: reduce)").matches){this.showReward(e);return}this.showReward(0);const t=performance.now();this.rewardTimer=window.setInterval(()=>{const i=Math.min(1,(performance.now()-t)/600);this.showReward(Math.floor(e*i)),i===1&&window.clearInterval(this.rewardTimer)},24)}setDoubleWaiting(e){this.doubleButton.disabled=e,this.doubleButton.setAttribute("aria-busy",String(e)),this.doubleButton.setAttribute("aria-label",e?this.L("Ждём рекламный ролик","Waiting for the ad"):this.L("Удвоить монеты за ролик","Watch an ad to double your coins"))}async doubleReward(){if(this.screen!=="result"||this.doubleButton.hidden||this.doubleButton.disabled||!this.onDouble)return;const e=this.resultVersion;this.setDoubleWaiting(!0);let t=!1;try{t=await this.onDouble()}catch{}e!==this.resultVersion||this.screen!=="result"||(this.setDoubleWaiting(!1),t&&(window.clearInterval(this.rewardTimer),this.showReward(this.reward*2),this.bounce(this.rewardAmount),this.doubleButton.hidden=!0))}async revive(){if(this.screen!=="result"||this.reviveButton.hidden||this.reviveButton.disabled||!this.onRevive)return;this.reviveButton.disabled=!0;let e=!1;try{e=await this.onRevive()}catch{}e||(this.reviveButton.disabled=!1)}bounce(e){matchMedia("(prefers-reduced-motion: reduce)").matches||(e.getAnimations().forEach(t=>t.cancel()),e.animate([{transform:"translateY(0) scale(1)"},{transform:"translateY(-.28em) scale(1.18)",offset:.42},{transform:"translateY(0) scale(1)"}],{duration:380,easing:"ease-out"}))}handleKey(e){if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return;const{key:t}=e;if(t==="Tab"&&this.screen){this.wrapFocus(e,this.screens[this.screen]);return}let i;if(e.code==="KeyP")this.screen==="pause"&&(i=this.resumeButton),!this.open&&this.pauseVisible&&(i=this.pauseButton);else if(t==="Enter"||t===" "){if(!this.screen)return;const s=document.activeElement;if(s instanceof HTMLButtonElement&&s.matches(":focus-visible")&&this.screens[this.screen].contains(s)){e.stopPropagation(),e.repeat&&e.preventDefault();return}this.screen==="main"&&(i=this.playButton),this.screen==="result"&&t==="Enter"&&(i=this.retryButton)}i&&(e.preventDefault(),e.stopPropagation(),e.repeat||i.click())}wrapFocus(e,t){const i=t.querySelectorAll("button:not(:disabled)"),s=document.activeElement,a=i[0],r=i[i.length-1];(e.shiftKey?s===a||s===t:s===r)&&(e.preventDefault(),(e.shiftKey?r:a)?.focus())}}function st(n,e,t){const i=document.createElement(n);return i.className=t,e.append(i),i}function rn(n,e,t,i){const s=st("button",n,`mnu-button ${e}`);return s.type="button",s.textContent=t,s.addEventListener("click",a=>{a.detail>0&&document.activeElement===s&&s.closest(".mnu-panel")?.focus({preventScroll:!0}),i()}),s}function Bn(n){const e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.setAttribute("focusable","false"),e.innerHTML=Fx[n],e}function nl(n,e){const t=document.createElement("span");t.className="mnu-art",t.setAttribute("aria-hidden","true");const i=t.appendChild(Bn(e));return hd(t,`icons/${n}`,i),t}function hd(n,e,t){Ia(n,`ui/${e}`,t)}let il=!1;function Gx(){if(il)return;il=!0;const n=document.createElement("style");n.textContent=`
.mnu-overlay,.mnu-corner {
  --u:min(1vh,8px); --u:min(1dvh,8px);
  --ink:#2a1250; --line:clamp(3px,calc(.68 * var(--u)),6px);
  --depth:clamp(4px,calc(.95 * var(--u)),8px);
  --min-font:max(13px,13px); --tap:48px;
  font:900 clamp(var(--min-font),calc(2.6 * var(--u)),22px)/1.12 Nunito,"Arial Black",system-ui,sans-serif;
  box-sizing:border-box;
}
.mnu-overlay {
  position:absolute; inset:0; z-index:21; display:grid; grid-template:minmax(0,1fr)/minmax(0,1fr); place-items:center;
  padding:calc(env(safe-area-inset-top) + 10px) calc(env(safe-area-inset-right) + 12px)
    calc(env(safe-area-inset-bottom) + 16px) calc(env(safe-area-inset-left) + 12px);
  background:radial-gradient(ellipse at 50% 47%,transparent 25%,#1e12503b 100%);
  opacity:0; visibility:hidden; pointer-events:none;
  transition:opacity .18s ease-in,visibility 0s .18s;
}
.mnu-overlay:has(.mnu-card:not([hidden])) { background:radial-gradient(ellipse,#25134732,#190f4366); }
.mnu-overlay * { box-sizing:border-box; }
.mnu-overlay [hidden],.mnu-corner[hidden] { display:none; }
.mnu-overlay.mnu-visible { opacity:1; visibility:visible; pointer-events:auto; transition:opacity .16s ease-out; }
.mnu-panel { min-width:0; max-width:100%; text-align:center; }
.mnu-panel:focus { outline:none; }
.mnu-visible .mnu-panel { animation:mnu-pop .3s cubic-bezier(.2,.7,.35,1) both; }
@keyframes mnu-pop { 0% { transform:scale(.94); } 72% { transform:scale(1.015); } 100% { transform:scale(1); } }
.mnu-panel h1,.mnu-panel h2,.mnu-panel p { margin:0; }
.mnu-panel h1,.mnu-panel h2 { font-weight:900; }
.mnu-main {
  width:min(100%,calc(107 * var(--u)),840px); height:94%; display:grid; justify-items:center;
  grid-template-rows:auto auto minmax(0,1fr) auto auto; row-gap:clamp(9px,calc(2 * var(--u)),17px);
  color:#fff;
}
.mnu-main::before { content:''; grid-row:3; }
.mnu-logo {
  /* 42vh — на коротком экране (телефон с адресной строкой) логотип уступает место кнопкам */
  width:min(81%,calc(55 * var(--u)),460px,42vh); aspect-ratio:3/2; display:grid; place-items:center;
  font-size:clamp(30px,min(calc(12.8 * var(--u)),13vw),105px); line-height:.88;
  text-align:center; white-space:nowrap;
  -webkit-text-stroke:clamp(5px,calc(1.4 * var(--u)),12px) #36104f;
  paint-order:stroke fill; text-shadow:0 calc(1.25 * var(--u)) #36104f;
}
.mnu-logo img { width:100%; height:100%; object-fit:contain; }
.mnu-logo span { display:block; }
.mnu-logo-top { color:#ffdb44; }
.mnu-logo-bottom { color:#ff5195; }
.mnu-visible .mnu-logo { animation:mnu-sway 4s ease-in-out infinite; }
@keyframes mnu-sway { 0%,100% { transform:rotate(-2deg); } 50% { transform:translateY(-3px) rotate(1deg) scale(1.02); } }
.mnu-choices {
  width:100%; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); container-type:inline-size;
  gap:clamp(7px,calc(2.1 * var(--u)),18px); margin-top:clamp(5px,var(--u),8px);
}
.mnu-button {
  --shine:linear-gradient(#ffffffbd,#ffffff24);
  --light:#ff438b; --dark:#e0186a; --base:#861344;
  position:relative; isolation:isolate; min-width:var(--tap); min-height:var(--tap);
  padding:clamp(5px,calc(1.2 * var(--u)),11px) clamp(7px,calc(2.1 * var(--u)),17px);
  display:inline-flex; align-items:center; justify-content:center; gap:.35em;
  background:linear-gradient(var(--light),var(--dark) 72%);
  border:var(--line) solid var(--ink); border-radius:clamp(15px,calc(3.8 * var(--u)),32px);
  box-shadow:inset 0 2px 0 #ffffffa8,inset 0 -3px 0 #2d06382e,0 var(--depth) 0 var(--base),0 calc(var(--depth) + 2px) 0 var(--ink);
  color:#fff; font:inherit; text-align:center; cursor:pointer; touch-action:manipulation;
  -webkit-text-stroke:clamp(2px,calc(.52 * var(--u)),4px) var(--ink);
  paint-order:stroke fill; text-shadow:0 2px var(--ink);
  transition:translate .12s,transform .18s,box-shadow .12s;
}
.mnu-button::before {
  content:''; position:absolute; z-index:-1; pointer-events:none; inset:3px 7% auto;
  height:34%; border-radius:inherit; background:var(--shine); opacity:.75;
}
/* зона нажатия = кнопка вместе с нарисованной «толщиной» снизу и полями вокруг: на телефоне палец попадает в низ кнопки */
.mnu-button::after { content:''; position:absolute; inset:-5px -5px calc(-1 * var(--depth) - 9px); border-radius:inherit; }
.mnu-button:focus-visible { outline:3px solid #fff; outline-offset:3px; }
.mnu-button:active {
  translate:0 calc(var(--depth) * .7);
  box-shadow:inset 0 2px 0 #ffffffa8,inset 0 -3px 0 #2d06382e,0 2px var(--base),0 4px var(--ink);
}
.mnu-button svg,.mnu-art { width:clamp(25px,calc(5.7 * var(--u)),49px); flex:none; pointer-events:none; }
.mnu-art { display:grid; place-items:center; aspect-ratio:1; }
.mnu-art img,.mnu-art svg { display:block; width:100%; height:100%; object-fit:contain; }
.mnu-art svg { filter:drop-shadow(0 2px 0 #2a1250); }
.mnu-easy { --light:#67ed4e; --dark:#2fae2a; --base:#1b651d; }
.mnu-normal,.mnu-secondary { --light:#ffdf55; --dark:#ff9d14; --base:#a95210; }
.mnu-chaos,.mnu-sound { --light:#ab66ff; --dark:#722ee8; --base:#421485; }
.mnu-blue { --light:#49d6ff; --dark:#1580e8; --base:#103e8c; --ink:#14204a; }
.mnu-choice {
  min-width:0; min-height:clamp(96px,calc(18 * var(--u)),150px); flex-direction:column; justify-content:center;
  padding-inline:3px; gap:clamp(2px,calc(.65 * var(--u)),5px);
  background:radial-gradient(ellipse at 50% 83%,#ffffff41,transparent 57%),linear-gradient(var(--light),var(--dark) 80%);
  transform:scale(.95); filter:brightness(.93);
}
.mnu-choice[aria-pressed="true"] {
  transform:translateY(-4px) scale(1.015); filter:none; z-index:1;
  border-color:#683110;
  box-shadow:inset 0 2px 0 #fff9c9,inset 0 -3px 0 #98400a3b,0 4px #b8540f,0 0 0 3px #ffe080,0 3px 13px 4px #ffdb53b8;
}
.mnu-choice[aria-pressed="true"]:active { translate:0 3px; }
.mnu-choice > .mnu-art { width:clamp(32px,min(14cqi,calc(8 * var(--u))),65px); }
.mnu-mode-name { font-size:clamp(11px,min(4.6cqi,calc(4.2 * var(--u))),36px); line-height:1; text-transform:uppercase; white-space:nowrap; }
.mnu-mode-hint {
  font-size:clamp(12px,min(3.4cqi,calc(2.2 * var(--u))),19px);
  line-height:1.05; -webkit-text-stroke:2px var(--ink); text-shadow:0 1px var(--ink);
}
.mnu-check {
  display:none; position:absolute; top:0; right:0; transform:translate(30%,-35%);   /* в углу, а не по центру — закрывала название сложности */
  width:clamp(22px,calc(4.4 * var(--u)),40px); aspect-ratio:1; place-items:center;
  border:2px solid #174d17; border-radius:50%; color:#fff;
  background:linear-gradient(#9bf94d,#2fc827 65%,#179516); box-shadow:inset 0 2px #ecffb9,0 2px #173d18;
}
.mnu-check svg { width:72%; filter:drop-shadow(0 1px 0 #174d17); }
.mnu-choice[aria-pressed="true"] .mnu-check { display:grid; }
.mnu-play-slot { grid-row:4; position:relative; width:min(72%,calc(65 * var(--u)),525px); }
.mnu-play-slot::before,.mnu-play-slot::after {
  content:''; position:absolute; top:22%; height:63%; width:clamp(17px,calc(5 * var(--u)),43px);
  background:linear-gradient(#fff6a2,#ffd638 47%,#ec8808);
  clip-path:polygon(19% 0,100% 38%,5% 30%,0 19%,19% 0,0 66%,100% 55%,29% 96%,14% 100%,0 82%,0 66%);
  pointer-events:none;
}
.mnu-play-slot::before { right:calc(100% + 7px); }
.mnu-play-slot::after { left:calc(100% + 7px); transform:scaleX(-1); }
.mnu-primary { font-size:clamp(17px,calc(4.6 * var(--u)),37px); }
.mnu-panel .mnu-play {
  width:100%; min-height:clamp(55px,calc(13 * var(--u)),105px); border-radius:999px;
  font-size:clamp(27px,calc(8.1 * var(--u)),65px); -webkit-text-stroke:clamp(4px,calc(.95 * var(--u)),8px) #4b0c32;
  text-shadow:0 clamp(3px,calc(.8 * var(--u)),7px) #4b0c32;
}
.mnu-visible .mnu-play:not(:active) { animation:mnu-pulse 2.4s ease-in-out infinite; }
@keyframes mnu-pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.04); } }
.mnu-secondary { color:#542808; -webkit-text-stroke:0; text-shadow:0 1px #ffefac; }
.mnu-tools { grid-row:5; display:flex; align-items:center; justify-content:center; gap:clamp(12px,calc(2.6 * var(--u)),22px); }
.mnu-characters,.mnu-sound,.mnu-corner {
  width:clamp(var(--tap),calc(9 * var(--u)),74px); height:clamp(var(--tap),calc(9 * var(--u)),74px); padding:0;
}
.mnu-characters .mnu-art { width:78%; }
.mnu-map svg { width:70%; height:auto; filter:drop-shadow(0 2px 0 #14204a); }
.mnu-tools { position:relative; }
/* 5 круглых кнопок в ряд: на узком вертикальном телефоне ужимаем, чтобы последняя не уходила за край */
@media (orientation:portrait) { .mnu-tools { gap:min(clamp(12px,calc(2.6 * var(--u)),22px),2.6vw); }
  .mnu-tools > .mnu-characters,.mnu-tools > .mnu-sound { width:min(clamp(var(--tap),calc(9 * var(--u)),74px),15.5vw); height:min(clamp(var(--tap),calc(9 * var(--u)),74px),15.5vw); } }
.mnu-map-choices { position:absolute; z-index:2; left:50%; bottom:calc(100% + 10px); translate:-50% 0;
  width:min(65em,calc(100vw - env(safe-area-inset-left) - env(safe-area-inset-right) - 32px),360px);
  display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; padding:7px 7px 11px;
  border:2px solid #534784; border-radius:17px; background:#261944; }
.mnu-map-card { flex-direction:column; min-width:0; padding:5px 2px; gap:2px; min-height:70px; border-radius:12px;
  font-size:clamp(13px,calc(2.6 * var(--u)),19px); -webkit-text-stroke:0; }
.mnu-map-card[aria-pressed="true"] { border-color:#ffe888; }
.mnu-map-card[aria-disabled="true"] { --light:#655788; --dark:#40335f; --base:#2a2246; }
.mnu-map-preview { position:relative; display:block; height:23px; }
.mnu-map-preview svg { height:23px; width:28px; }
.mnu-map-preview .mnu-map-lock { position:absolute; right:-9px; bottom:-1px; height:15px; width:15px; color:#ffe28c; }
.mnu-map-requirement { font-size:13px; color:#ffe6a3; }
.mnu-board svg { width:66%; }
.mnu-board[hidden] { display:none; }
.mnu-book svg { width:58%; height:auto; color:#fff; filter:drop-shadow(0 2px 0 #14204a); }
.mnu-main-wallet {
  position:absolute; top:calc(env(safe-area-inset-top) + 10px); left:calc(env(safe-area-inset-left) + 12px);
}
.mnu-overlay:not(:has(.mnu-main:not([hidden]))) > .mnu-main-wallet { display:none; }
:has(> .chr-overlay.chr-visible) > .mnu-overlay > :is(.mnu-panel,.mnu-main-wallet) { visibility:hidden; }
.mnu-corner {
  position:absolute; z-index:20; top:calc(env(safe-area-inset-top) + max(8px,2.2 * var(--u)));
  right:calc(env(safe-area-inset-right) + max(8px,2.2 * var(--u))); border-radius:50%;
  /* пауза — второстепенная: не крупнее сердечек (на телефоне была 88 px и лезла в глаза) */
  width:clamp(44px,calc(7 * var(--u)),60px); height:clamp(44px,calc(7 * var(--u)),60px);
}
.mnu-card {
  position:relative; width:min(100%,calc(90 * var(--u)),690px); display:grid; justify-items:center;
  gap:clamp(7px,calc(1.65 * var(--u)),14px);
  padding:0 clamp(12px,calc(3.5 * var(--u)),28px) clamp(14px,calc(3.6 * var(--u)),29px);
  border:var(--line) solid var(--ink); border-radius:clamp(22px,calc(5 * var(--u)),42px);
  background:linear-gradient(#fff9e8,#ede6ff 70%,#d7cbff); color:#fff;
  -webkit-text-stroke:clamp(2px,calc(.4 * var(--u)),3px) var(--ink);
  paint-order:stroke fill; text-shadow:0 1px var(--ink);
  box-shadow:inset 0 0 0 3px #fff9,0 var(--depth) #6546a7,0 calc(var(--depth) + 3px) var(--ink);
}
/* Лента занимает строку, чтобы длинный заголовок не перекрыл статистику. */
.mnu-panel h2 {
  margin:calc(-3 * var(--u)) 0 0; max-width:100%; padding:.23em .55em .3em;
  border:var(--line) solid var(--ink); border-radius:clamp(13px,calc(3 * var(--u)),25px);
  background:linear-gradient(#ff9dc8,#ff4b90 33%,#de1664); color:#fff;
  box-shadow:inset 0 2px #ffffffad,0 4px #831445;
  font-size:clamp(24px,min(8.2vw,calc(6.6 * var(--u))),54px); line-height:1.02;
  -webkit-text-stroke:clamp(3px,calc(.68 * var(--u)),6px) var(--ink);
  paint-order:stroke fill; text-shadow:0 3px var(--ink);
}
.mnu-win .mnu-result-title { background:linear-gradient(#9eee63,#40be42 60%,#259844); box-shadow:inset 0 2px #ffffffad,0 4px #246139; }
.mnu-panel .mnu-pause-title { background:linear-gradient(#cd9bff,#a35bff 38%,#6a2fe0); box-shadow:inset 0 2px #ffffffad,0 4px #421485; }
.mnu-cause { -webkit-text-stroke-color:#712650; text-shadow:0 1px #712650; }
.mnu-stats { display:grid; width:100%; min-width:0; justify-items:center; gap:clamp(4px,var(--u),8px);
  color:var(--ink); -webkit-text-stroke:0; text-shadow:none; }   /* тёмным по светлому: белый с обводкой на кремовой карточке читался плохо */
/* строки итога не рвём посреди фразы: в узком портрете чуть мельче (было «из 60 / с») */
.mnu-stats > * { overflow-wrap:normal; }
@media (orientation:portrait) and (max-width:480px) { .mnu-stats { font-size:15px; } .mnu-result { padding-inline:10px; } }
.mnu-progress {
  width:100%; height:clamp(12px,calc(2.7 * var(--u)),22px); overflow:hidden;
  background:#c6b7eb; border:2px solid var(--ink); border-radius:999px; box-shadow:inset 0 2px #2a125033;
}
.mnu-fill {
  height:100%; border-radius:inherit; transform-origin:left; transform:scaleX(var(--mnu-progress,0));
  background:linear-gradient(#fff286,#ffab21);
}
.mnu-win .mnu-fill { background:linear-gradient(#b1f785,#36b759); }
.mnu-visible .mnu-celebrate .mnu-fill { animation:mnu-fill .6s ease-out both; }
@keyframes mnu-fill { from { transform:scaleX(0); } }
.mnu-bots { display:flex; flex-wrap:wrap; justify-content:center; gap:4px; color:#897ba5; }
.mnu-bots svg { width:clamp(14px,calc(4 * var(--u)),30px); height:auto; }
.mnu-bots .mnu-alive { color:#247b45; }
.mnu-best-row { display:flex; justify-content:center; align-items:center; flex-wrap:wrap; gap:.4em; }
.mnu-goal { display:flex; align-items:center; gap:10px; width:min(100%,340px); margin:2px auto 0; padding:6px 12px 6px 6px; border-radius:16px;
  background:#f3ecff; border:3px solid #4f3471; color:#2a1250; font:900 clamp(14px,calc(2.6 * var(--u)),18px)/1.1 Nunito,"Arial Black",system-ui,sans-serif; cursor:default; opacity:1; -webkit-text-stroke:0; text-shadow:none; }
.mnu-goal[hidden] { display:none; }
.mnu-goal-ready { background:#ffe14a; cursor:pointer; box-shadow:0 4px 0 #4f3471; animation:mnu-goal-pulse 1s ease-in-out infinite; }
@keyframes mnu-goal-pulse { 50% { transform:scale(1.04); } }
.mnu-goal-face { width:44px; height:44px; flex:none; border-radius:12px; background:#fff; overflow:hidden; display:grid; place-items:center; }
.mnu-goal-face img { width:100%; height:100%; object-fit:cover; }
.mnu-goal-col { flex:1; display:flex; flex-direction:column; gap:5px; text-align:left; text-transform:uppercase; }
.mnu-goal-bar { height:10px; border-radius:6px; background:#d8c8f2; overflow:hidden; }
.mnu-goal-fill { display:block; height:100%; background:linear-gradient(90deg,#ffb92e,#ff7a2e); border-radius:6px; transition:width .9s cubic-bezier(.2,.8,.3,1); }
.mnu-rewards {
  display:flex; align-items:center; justify-content:center; flex-wrap:wrap; column-gap:.65em; row-gap:5px;
  width:100%; font-variant-numeric:tabular-nums;
}
.mnu-earned { display:flex; align-items:center; justify-content:center; gap:.16em; font-size:clamp(18px,calc(4 * var(--u)),32px); }
.mnu-earned-amount { min-width:3ch; text-align:right; }
.mnu-double {
  --tap:44px; --line:clamp(2px,calc(.48 * var(--u)),4px); --depth:3px;
  padding:3px .65em; white-space:nowrap;
}
.mnu-double[aria-busy="true"] { opacity:.65; cursor:wait; }
.mnu-revive { --tap:52px; width:min(100%,420px); gap:.4em; font-size:clamp(20px,calc(5 * var(--u)),36px); animation:mnu-revive 1.1s ease-in-out infinite; }
.mnu-revive:disabled { opacity:.6; animation:none; }
@keyframes mnu-revive { 50% { transform:scale(1.05); } }
.mnu-double[aria-busy="true"] .chr-icon { animation:chr-wait .7s ease-in-out infinite alternate; }
.mnu-badge,.mnu-record {
  border:2px solid var(--ink); border-radius:999px; padding:.2em .65em;
  color:#fff; background:linear-gradient(var(--light),var(--dark)); box-shadow:inset 0 1px #ffffffa8;
  -webkit-text-stroke:2px var(--ink); paint-order:stroke fill; text-shadow:0 1px var(--ink);
}
.mnu-record { background:linear-gradient(#fff088,#ffb62b); -webkit-text-stroke-color:#542808; text-shadow:0 1px #542808; }
.mnu-visible .mnu-celebrate .mnu-record { animation:mnu-record .38s cubic-bezier(.2,.8,.4,1.35) both; }
@keyframes mnu-record { from { transform:rotate(-9deg) scale(.65); opacity:0; } }
.mnu-actions { display:grid; grid-template-columns:minmax(var(--tap),1.45fr) minmax(var(--tap),1fr); width:100%; gap:clamp(8px,calc(1.7 * var(--u)),14px); }
.mnu-actions > .mnu-button { min-width:0; }
.mnu-actions > .mnu-primary { font-size:clamp(17px,min(5.9vw,calc(4.6 * var(--u))),37px); }
.mnu-pause .mnu-actions { grid-template-columns:repeat(2,minmax(var(--tap),1fr)); }
.mnu-resume { width:100%; }
.mnu-pause > .mnu-sound { margin-top:5px; }
@media (max-width:420px), (max-height:430px) {
  .mnu-choice:not([aria-pressed="true"]) .mnu-mode-hint { display:none; }
}
@media (orientation:portrait) and (max-width:550px) {
  .mnu-main { padding-top:36px; }
  /* низ вертикального экрана перехватывают жест «домой» и панель браузера — нижний ряд кнопок поднимаем */
  .mnu-overlay { padding-bottom:calc(env(safe-area-inset-bottom) + max(16px, 7dvh)); }
}
@media (max-height:430px) {
  /* Компактный логотип оставляет место для целей нажатия в альбоме. */
  .mnu-main { height:100%; row-gap:7px; width:min(100%,460px); }
  .mnu-logo { width:clamp(105px,38vh,147px); font-size:clamp(26px,9.7vh,38px); }
  .mnu-choice { min-height:88px; }
  .mnu-panel .mnu-play { min-height:var(--tap); padding-block:3px; }
  .mnu-card { gap:6px; }
  .mnu-result { width:min(100%,450px); }
}
@media (prefers-reduced-motion:reduce) {
  .mnu-overlay,.mnu-overlay.mnu-visible,.mnu-button { transition:none; }
  .mnu-visible .mnu-panel,.mnu-visible .mnu-logo,.mnu-visible .mnu-play:not(:active),
  .mnu-visible .mnu-celebrate .mnu-fill,.mnu-visible .mnu-celebrate .mnu-record,
  .mnu-double[aria-busy="true"] .chr-icon { animation:none; }
}
`,document.head.append(n)}const Cr=[{id:"round-coins",ru:"Собери {n} монеток за один раунд",en:"Collect {n} coins in one round",n:10,mode:"best",event:"coin",reward:{coins:70,xp:25}},{id:"daily-coins",ru:"Собери {n} монеток за день",en:"Collect {n} coins today",n:25,mode:"daily",event:"coin",reward:{coins:85,xp:30}},{id:"hills-time",ru:"Выживи {n} с на Холмах",en:"Survive {n}s on the Hills",n:45,mode:"best",event:"round_end",metric:"time",map:"hills",reward:{coins:70,xp:25}},{id:"pyramid-time",ru:"Выживи {n} с на Пирамиде",en:"Survive {n}s at the Pyramid",n:40,mode:"best",event:"round_end",metric:"time",map:"pyramid",reward:{coins:70,xp:25}},{id:"winter-time",ru:"Выживи {n} с на зимней карте",en:"Survive {n}s on the Winter map",n:40,mode:"best",event:"round_end",metric:"time",map:"winter",reward:{coins:70,xp:25}},{id:"wins",ru:"Одержи {n} победы",en:"Win {n} rounds",n:2,mode:"daily",event:"round_end",metric:"wins",reward:{coins:120,xp:40}},{id:"powerups",ru:"Подбери {n} бонуса",en:"Pick up {n} power-ups",n:3,mode:"daily",event:"powerup",reward:{coins:65,xp:25}},{id:"last-standing",ru:"Переживи всех соперников в {n} раунде",en:"Outlast every rival in {n} round",n:1,mode:"daily",event:"last_standing",reward:{coins:100,xp:35}},{id:"rounds",ru:"Сыграй {n} раунда",en:"Play {n} rounds",n:3,mode:"daily",event:"round_end",reward:{coins:50,xp:20}},{id:"normal-time",ru:"Выживи {n} с на Обычном или Хаосе",en:"Survive {n}s on Normal or Chaos",n:60,mode:"best",event:"round_end",metric:"time",minDifficulty:"normal",reward:{coins:110,xp:40}},{id:"dodges",ru:"Увернись от {n} метеоров",en:"Dodge {n} meteors",n:5,mode:"daily",event:"dodge",reward:{coins:80,xp:30}},{id:"rare-reels",ru:"Поймай {n} редких символа",en:"Spin {n} rare symbols",n:2,mode:"daily",event:"reel_rare",reward:{coins:75,xp:25}}];function Ys(){const n=new Date,e=String(n.getFullYear()).padStart(4,"0"),t=String(n.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");return`${e}-${t}-${i}`}function Li(n){const e=Number.isFinite(n)?Math.max(0,Math.floor(n)):0,t=Math.floor((Math.sqrt(9+e/2.5)-3)/2);return{level:t+1,into:e-10*t*(t+3),need:40+20*t}}function Hx(n){const e=Math.min(60,Math.max(0,n.time)),t=Math.min(12,Math.max(0,n.coins)),i=Math.min(6,Math.max(0,n.dodges??0));return Math.round(10+e/3+t+i+(n.win?12:0)+(n.lastStanding?5:0))}function is(n,e,t){const i=Cr.filter(o=>!o.map||e.includes(o.map)),s=i.find(o=>o.id===t);let a=2166136261;for(const o of n)a=Math.imul(a^o.charCodeAt(0),16777619);const r=s??i[(a>>>0)%i.length];return{...r,reward:{...r.reward}}}function al(n,e,t){const i=t?.date===n?t:void 0,s=is(n,e,i?.id);return i?.id===s.id?i:{date:n,id:s.id,have:0,done:!1,claimed:!1}}function zx(n){const e=Cr.find(t=>t.id===n.id)?.n??0;return{have:Math.min(e,n.have),need:e}}function Vx(n,e){const t=Cr.find(i=>i.id===n.id);if(!t||n.done||n.claimed)return{state:n,done:!1};if(t.mode==="best"&&t.event!=="round_end"){if(e.type===t.event)return{state:{...n,roundHave:(n.roundHave??0)+1},done:!1};if(e.type!=="round_end")return{state:n,done:!1};const{roundHave:i=0,...s}=n;return Zs(s,t,Math.max(n.have,i))}if(e.type!==t.event)return{state:n,done:!1};if(e.type==="round_end"){if(t.map&&t.map!==e.map||t.minDifficulty&&e.difficulty==="easy")return{state:n,done:!1};if(t.metric==="time")return Zs(n,t,Math.max(n.have,Math.floor(e.time)));if(t.metric==="wins"&&!e.win)return{state:n,done:!1}}return Zs(n,t,n.have+1)}function Zs(n,e,t){const i=Math.min(e.n,t),s=i===e.n;return{state:i===n.have&&!s?n:{...n,have:i,done:s},done:s}}const sl=[30,40,50,70,90,120,150];function Wx(n,e){const{available:t,day:i,reward:s}=pd(n,e);return{available:t,day:i,reward:s}}function pd(n,e){const t=(Date.parse(e)-Date.parse(n.chest))/864e5,i=Number.isSafeInteger(n.streak)?Math.max(0,n.streak):0,s=!n.chest||e>n.chest,a=s?t===1?i+1:1:Math.max(1,i),r=(a-1)%7+1,o=r===7?{coins:sl[6],skin:!0}:{coins:sl[r-1]};return{available:s,day:r,reward:o,streak:a}}function Xx(n,e){const{available:t,streak:i,reward:s}=pd(n,e);return t?{patch:{chest:e,streak:i,coins:n.coins+s.coins},reward:s}:{patch:{},reward:{coins:0}}}const rl=`<svg viewBox="0 0 64 56" aria-hidden="true" focusable="false">
  <path d="M6 26h52v18a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z" fill="#eb8b37" stroke="#4f3471" stroke-width="4"/>
  <path d="M6 26V20A12 12 0 0 1 18 8h28a12 12 0 0 1 12 12v6z" fill="#ffbe58" stroke="#4f3471" stroke-width="4"/>
  <path d="M15 14h34M16 30v14m32-14v14" fill="none" stroke="#ffe48a" stroke-width="5" stroke-linecap="round"/>
  <rect x="25" y="21" width="14" height="16" rx="4" fill="#ffdf57" stroke="#4f3471" stroke-width="3"/>
  <circle cx="32" cy="28" r="2" fill="#4f3471"/>
</svg>`;function Ct(n,e,t){const i=document.createElement(n);return i.className=t,e.append(i),i}function Js(n,e,t,i){const s=Ct("button",n,`meta-button ${e}`);return s.type="button",s.textContent=t,s.addEventListener("click",i),s}function ol(n,e){const t=Ct("div",n,"meta-meter");return t.setAttribute("role","progressbar"),t.setAttribute("aria-label",e),{bar:t,fill:Ct("span",t,"meta-fill")}}function cl(n,e,t){n.bar.setAttribute("aria-valuemax",String(t)),n.bar.setAttribute("aria-valuenow",String(e)),n.fill.style.transform=`scaleX(${t>0?e/t:0})`}class Kx{constructor(e,t){this.L=t,this.toastTimer=0,jx(),ms(),this.dock=Ct("div",e,"meta-dock"),this.dock.hidden=!0;const i=Ct("section",this.dock,"meta-quest"),s=Ct("div",i,"meta-quest-head"),a=t("ЗАДАНИЕ ДНЯ","DAILY QUEST");Ct("h2",s,"meta-quest-title").textContent=a;const r=Ct("span",s,"meta-coins");r.append(_i("coin")),this.questReward=Ct("span",r,""),this.questText=Ct("p",i,"meta-quest-text");const o=Ct("div",i,"meta-quest-progress");this.questMeter=ol(o,a),this.questCount=Ct("span",o,""),this.claim=Js(i,"meta-claim",t("ЗАБРАТЬ","CLAIM"),()=>this.onClaimQuest?.()),this.claimed=Ct("span",i,"meta-claimed"),this.claimed.textContent=t("Получено","Claimed");const c=Ct("div",this.dock,"meta-chest");this.chest=Js(c,"meta-chest-button","",()=>this.onOpenChest?.()),this.chest.disabled=!0,this.chest.innerHTML=rl,this.chestBadge=Ct("span",this.chest,"meta-badge"),this.chestBadge.textContent="!",this.chestBadge.hidden=!0,this.chestBadge.setAttribute("aria-hidden","true"),this.chestDay=Ct("span",c,"meta-chest-day"),this.dialog=Ct("dialog",e,"meta-dialog");const l=t("СУНДУК ЗА ВХОД","LOGIN CHEST");this.dialog.setAttribute("aria-label",l);const d=Ct("div",this.dialog,"meta-chest-art");d.innerHTML=rl,Ct("h2",this.dialog,"").textContent=l;const u=Ct("p",this.dialog,"meta-coins");u.append(_i("coin")),this.chestReward=Ct("span",u,""),this.skinReward=Ct("p",this.dialog,"meta-skin"),this.skinReward.textContent=t("Бесплатный персонаж!","Free character!"),Js(this.dialog,"meta-close",t("ОТЛИЧНО!","GREAT!"),()=>this.dialog.close()),this.level=Ct("div",e,"meta-level"),this.level.hidden=!0,this.levelLabel=Ct("span",this.level,""),this.levelMeter=ol(this.level,t("Опыт игрока","Player XP")),this.levelCount=Ct("span",this.level,"meta-xp"),this.levelFlash=Ct("span",this.level,"meta-level-flash"),this.levelFlash.textContent=t("НОВЫЙ УРОВЕНЬ!","LEVEL UP!"),this.levelFlash.hidden=!0,this.levelFlash.setAttribute("role","status"),this.notice=Ct("div",e,"meta-toast"),this.notice.setAttribute("role","status")}mountQuest(e){e.append(this.dock)}showQuest(e,t,i,s,a,r){this.questText.textContent=e,this.questCount.textContent=`${t}/${i}`,this.questReward.textContent=`+${s}`,this.questReward.parentElement?.setAttribute("aria-label",this.L(`Награда: ${s} монет`,`Reward: ${s} coins`)),cl(this.questMeter,t,i),this.claim.hidden=!a||r,this.claimed.hidden=!r,this.dock.hidden=!1}hideQuest(){this.dock.hidden=!0}chestButton(e,t){const i=this.L(`День ${t}`,`Day ${t}`);this.chestDay.textContent=i,this.chestBadge.hidden=!e,this.chest.disabled=!e;const s=e?this.L("Открыть сундук","Open chest"):this.L("Сундук откроется завтра","Chest reopens tomorrow");this.chest.setAttribute("aria-label",`${s}. ${i}`)}showChestPopup(e){this.chestReward.textContent=this.L(`+${e.coins} монет`,`+${e.coins} coins`),this.skinReward.hidden=!e.skin,this.dialog.open||this.dialog.showModal()}mountLevelBar(e){e.append(this.level)}levelBar(e,t){this.levelAnimation?.cancel(),this.flashAnimation?.cancel();const i=Math.min(Math.max(0,Math.floor(e)),Math.max(0,Math.floor(t))),s=Li(e-i),a=Li(e),r=a.level>s.level;if(this.levelLabel.textContent=this.L(`Уровень ${a.level}`,`Level ${a.level}`),this.levelCount.textContent=i?`+${i} XP`:`${a.into}/${a.need} XP`,cl(this.levelMeter,a.into,a.need),this.level.hidden=!1,this.levelFlash.hidden=!r,!i||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const o=[{transform:`scaleX(${s.into/s.need})`,offset:0}];for(let c=s.level,l=s.need,d=s.need-s.into;c<a.level&&c<s.level+6;c++){const u=d/i;o.push({transform:"scaleX(1)",offset:u},{transform:"scaleX(0)",offset:u}),l+=20,d+=l}o.push({transform:`scaleX(${a.into/a.need})`,offset:1}),this.levelAnimation=this.levelMeter.fill.animate(o,{duration:r?1e3:650}),r&&(this.flashAnimation=this.levelFlash.animate([{opacity:0,transform:"scale(.9)"},{opacity:1,transform:"scale(1)"}],{delay:1e3*(s.need-s.into)/i,duration:220,fill:"backwards"}))}toast(e){window.clearTimeout(this.toastTimer),this.notice.textContent=e,this.toastTimer=window.setTimeout(()=>{this.notice.textContent=""},2600)}}let ll=!1;function jx(){if(ll)return;ll=!0;const n=document.createElement("style"),e=rf(13,1)/Mo(1),t=of(44)/Mo(1);n.textContent=`
.meta-dock,.meta-dialog,.meta-level,.meta-toast {
  --meta-u:min(1dvh,8px); --meta-ink:#4f3471; --meta-text:#371d52;
  --meta-tap:${t}px; --meta-font:clamp(${e}px,calc(2.35 * var(--meta-u)),17px);
  font:850 var(--meta-font)/1.15 Nunito,"Arial Black",system-ui,sans-serif;
  color:var(--meta-text); text-align:left; -webkit-text-stroke:0; text-shadow:none;
}
.meta-dock *, .meta-dialog *, .meta-level *, .meta-toast { box-sizing:border-box; }
.meta-dock[hidden],.meta-dock [hidden],.meta-dialog [hidden],.meta-level[hidden],.meta-level [hidden] { display:none; }
.meta-dock { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:8px;
  width:min(100%,430px); min-width:0; }
.mnu-main > .meta-dock { grid-row:3; align-self:center; }
.mnu-main:has(> .meta-dock:not([hidden]))::before { display:none; }
.mnu-main:has(> .meta-dock:not([hidden])) { grid-template-rows:auto auto minmax(min-content,1fr) auto auto; }
.meta-quest,.meta-dialog { border:3px solid var(--meta-ink); border-radius:16px;
  background:linear-gradient(#fff9e8,#ede3ff); box-shadow:inset 0 0 0 2px #fff9,0 3px #a581c7; }
.meta-quest { min-width:0; display:grid; gap:4px 8px; align-items:center; grid-template-columns:minmax(0,1fr) auto;
  padding:6px 8px; }
.meta-quest-head,.meta-quest-progress,.meta-coins { display:flex; align-items:center; gap:6px; }
.meta-quest-head { grid-column:1/-1; justify-content:space-between; }
.meta-dock .meta-quest-title,.meta-dialog h2 { font:1000 1em/1.1 Nunito,"Arial Black",system-ui,sans-serif;
  background:none; box-shadow:none; border:0; color:inherit; padding:0; margin:0; -webkit-text-stroke:0; text-shadow:none; }
.meta-coins { flex:none; color:#633109; white-space:nowrap; }
.meta-coins .chr-icon { width:1.15em; height:1.15em; }
.meta-quest .meta-quest-text { grid-column:1; margin:0; overflow-wrap:anywhere; }
.meta-quest-progress { grid-column:1; font-variant-numeric:tabular-nums; }
.meta-quest:not(:has(.meta-claim:not([hidden]),.meta-claimed:not([hidden]))) :is(.meta-quest-text,.meta-quest-progress) { grid-column:1/-1; }
.meta-meter { flex:1; height:8px; min-width:0; border-radius:999px; overflow:hidden; background:#d9c6ee; }
.meta-fill { display:block; height:100%; transform-origin:left; border-radius:inherit; background:linear-gradient(#a165f5,#713cbf); }
.meta-claim,.meta-claimed { grid-area:2/2/4/3; }
.meta-claimed { color:#286230; }
.meta-button { appearance:none; min-width:var(--meta-tap); min-height:var(--meta-tap); touch-action:manipulation;
  font:inherit; font-weight:1000; color:#512a0c; border:2px solid var(--meta-ink);
  border-radius:12px; background:linear-gradient(#ffed81,#ffab32); box-shadow:inset 0 2px #fff9,0 3px var(--meta-ink);
  padding:4px 8px; cursor:pointer; }
.meta-button:focus-visible { outline:3px solid #382162; outline-offset:2px; }
.meta-button:active:not(:disabled) { transform:translateY(2px); box-shadow:inset 0 2px #fff9,0 1px var(--meta-ink); }
.meta-chest { display:grid; gap:4px; justify-items:center; }
.meta-chest-button { position:relative; display:grid; place-items:center; border-radius:50%; padding:4px;
  width:clamp(var(--meta-tap),calc(9 * var(--meta-u)),60px); aspect-ratio:1; }
.meta-chest-button:disabled { cursor:default; background:linear-gradient(#f9e6ad,#dbba85); }
.meta-chest-button svg { width:100%; display:block; pointer-events:none; }
.meta-badge { position:absolute; top:-5px; right:-5px; display:grid; place-items:center; min-width:20px; height:20px;
  border:2px solid var(--meta-ink); border-radius:50%; background:#c42061; color:white; }
.meta-chest-day { border-radius:999px; padding:2px 6px; white-space:nowrap; background:#f5eaff; }
.meta-dialog { position:fixed; box-sizing:border-box; margin:auto; width:min(300px,calc(100% - env(safe-area-inset-left) - env(safe-area-inset-right) - 24px));
  max-height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 24px); overflow:auto; padding:12px; text-align:center; }
.meta-dialog::backdrop { background:#25123eb3; }
.meta-dialog[open] { display:grid; justify-items:center; gap:10px; }
.meta-dialog h2 { font-size:1.3em; }
.meta-dialog p { margin:0; }
.meta-chest-art { width:clamp(58px,calc(15 * var(--meta-u)),100px); }
.meta-chest-art svg { display:block; width:100%; }
.meta-level { position:relative; width:100%; min-width:0; display:grid; align-items:center; gap:6px;
  grid-template-columns:auto minmax(0,1fr) auto; padding:4px 8px; border:2px solid #b69bd6; border-radius:12px; background:#f9f0ff; }
.meta-xp { white-space:nowrap; font-variant-numeric:tabular-nums; }
.meta-level:has(.meta-level-flash:not([hidden])) { grid-template-columns:auto minmax(0,1fr) auto auto; }
.meta-level-flash { padding:2px 4px; border-radius:8px; white-space:nowrap; background:#ffe36c; }
.meta-toast { position:absolute; z-index:60; top:calc(env(safe-area-inset-top) + 8px); left:50%; translate:-50% 0;
  width:max-content; max-width:calc(100% - env(safe-area-inset-left) - env(safe-area-inset-right) - 24px);
  border:2px solid var(--meta-ink); border-radius:999px; padding:6px 12px; text-align:center; background:#fff1a5; pointer-events:none; }
.meta-toast:empty { opacity:0; }
@media (orientation:portrait) and (max-width:420px) {
  .mnu-result:has(.meta-level:not([hidden])) { gap:6px; }
  .meta-level:has(.meta-level-flash:not([hidden])) { grid-template-columns:auto minmax(0,1fr) auto; row-gap:2px; }
  .meta-level-flash { grid-column:1/-1; justify-self:center; }
}
@media (orientation:landscape) and (max-height:430px) {
  .mnu-main:has(> .meta-dock:not([hidden])) { grid-template-columns:minmax(0,1fr) minmax(0,2fr); grid-template-rows:auto auto minmax(0,1fr) auto auto; }
  .mnu-main > .meta-dock { grid-area:1/2; align-self:center; }
  .mnu-main:has(> .meta-dock:not([hidden])) > .mnu-logo { grid-area:1/1; align-self:center; }
  .mnu-main:has(> .meta-dock:not([hidden])) > :is(.mnu-choices,.mnu-play-slot,.mnu-tools) { grid-column:1/-1; }
  /* В коротком альбоме две колонки оставляют место для XP, цели и кнопки оживления. */
  .mnu-result:has(> .meta-level:not([hidden])) { width:min(100%,560px); grid-template-columns:repeat(2,minmax(0,1fr));
    grid-template-areas:'title title' 'cause record' 'stats rewards' 'best goal' 'actions revive' 'level level';
    align-items:center; gap:5px 12px; padding-bottom:8px; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-result-title { grid-area:title; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-cause { grid-area:cause; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-record { grid-area:record; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-stats { grid-area:stats; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-rewards { grid-area:rewards; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-best-row { grid-area:best; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-goal { grid-area:goal; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-actions { grid-area:actions; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-revive { grid-area:revive; }
  .mnu-result > .meta-level { grid-area:level; }
}
`,document.head.append(n)}const at=30,$x=-12,qx=1,qa={x:0,z:5},ba=5,Yx=3,Zx={easy:{hearts:4,runners:.6,speed:.8,lava:1.4,meteors:[7,8],aim:.2,storm:10,chase:10,roam:.2},normal:{hearts:3,runners:1.25,speed:1,lava:1,meteors:[8,9],aim:.28,storm:8,chase:14,roam:.65},chaos:{hearts:2,runners:1.5,speed:1.15,lava:.85,meteors:[12,13],aim:.36,storm:6,chase:17,roam:.8}},Jx=1.6,si=60,Qx=.8,dl=[0,12.5,25,37.5],Ya=[{at:53,top:.45,sec:2.5,ru:"ЛАВА ПОДНИМАЕТСЯ!",en:"LAVA IS RISING!"},{at:55.5,top:1.5,sec:2,ru:"ЛАВА ВЫШЕ!",en:"LAVA RISES HIGHER!"},{at:57.5,top:2.5,sec:1.8,ru:"НА САМЫЙ ВЕРХ!",en:"GET TO THE TOP!"}],ul=n=>n===0?{n:Qs([3,5]),adj:Qs(Qi),noun:Qs(ea.filter(e=>e!=="ufo"&&e!=="tornado"&&e!=="dino"))}:{},Qs=n=>n[Math.floor(Math.random()*n.length)],e_={fire:"#ff8a2a",ice:"#9be3ff",giant:"#ffd23a",bouncy:"#ff8ae0",fast:"#fff36b",plain:"#ffffff"},t_=.35,n_={steam:["ПАР! ЛЁД ТУШИТ ОГОНЬ","STEAM! ICE BEATS FIRE","#e8f6ff"],melt:["ЛЁД ТАЕТ — ЛУЖА!","ICE MELTS — PUDDLE!","#9be3ff"],shock:["ЭЛЕКТРОЛУЖА!","SHOCK PUDDLE!","#fff36b"],slimeFire:["ГОРЯЩАЯ СЛИЗЬ!","BURNING SLIME!","#ff8a2a"],catchFire:["ЗАГОРЕЛСЯ!","CAUGHT FIRE!","#ff8a2a"],douse:["ПОТУХ!","FIRE OUT!","#cfefff"],snowMelt:["СНЕГОВИК РАСТАЯЛ!","SNOWMAN MELTED!","#9be3ff"],fireTornado:["ОГНЕННЫЙ СМЕРЧ!","FIRE TORNADO!","#ff6a1a"],iceTornado:["ЛЕДЯНОЙ СМЕРЧ!","ICE TORNADO!","#9be3ff"],skate:["КАТОК! ИХ ЗАНОСИТ","ICE RINK! THEY SLIDE","#cfefff"],blast:["РАЗЛЕТЕЛИСЬ!","BLASTED AWAY!","#ffd23a"],stun:["УДАРИЛО ТОКОМ!","ZAPPED!","#fff36b"],storm:["ГРОЗА! НЕ СТОЙ НА МЕСТЕ","STORM! KEEP MOVING","#fff36b"]},i_=.5,a_=.3,Q={grass:6079562,dirt:10119740,stone:10725811,stoneDark:8225936,crate:12878911,trunk:9067059,leaves:4173391,flag:15220794,fence:16774364,post:14260814,sand:15123580,sandRock:13212248,pyr:14726510,pyrDark:13079631,ruin:14069100,adobe:15254922,palmTrunk:11041354,palm:6012732,cactus:5219914,pot:13132860,potRim:14715474,cloth:3112920,snow:15267583,ice:7785702,iceDark:4619946,pine:2193503,beacon:16755785},s_={hills:[3114736,14478591],pyramid:[4165600,16769197],winter:[5610206,16055295]};function c_(n){const e=fg(n,{...$l,cloudSea:!0}),{renderer:t,scene:i}=e,s=new Ug,a=new Ig(n),r=new Bg,o=new Gg(n,()=>{const S=t.info.render;return`DC ${S.calls} · ${(S.triangles/1e3).toFixed(0)}k △ · ${qn.preset.name} ×${t.getPixelRatio().toFixed(2)}`});r.add({box:new mi(new ce(-at,-2,-at),new ce(at,0,at))});{const S=at-.35;for(const U of[0,1,2,3]){const z=U<2,K=U%2?-S:S,q=new ce(z?-at:K-.25,0,z?K-.25:-at),ve=new ce(z?at:K+.25,qx,z?K+.25:at);r.add({box:new mi(q,ve),kind:"fence"})}}const c=S=>{const U=S==="pyramid",z=S==="winter",K=new kn;i.add(K);const q=[],ve=(nn,Ze,ct,$e,se,he,ze)=>{const Ee=Is({x:nn,y:Ze,z:ct},ze);Ee.position.set($e,se+Ze/2,he),K.add(Ee),q.push(Ee)},We=z?Q.iceDark:U?Q.sandRock:Q.dirt,Le=z?.65:2;ve(at*2,Le,at*2,0,-Le,0,z?Q.snow:U?Q.sand:Q.grass),z&&ve(at*2,2-Le,at*2,0,-2,0,Q.ice),ve(at*2-1,5,at*2-1,0,-7,0,We),ve(at*2-8,4,at*2-8,0,-11,0,We),ve(at-4,4,at-4,2,-15,-1,Q.stoneDark);const vn=at-.35,En=at*2-.7;for(const nn of[0,1,2,3]){const Ze=nn<2,ct=nn%2?-vn:vn;if(z){ve(Ze?En:.52,.45,Ze?.52:En,Ze?0:ct,0,Ze?ct:0,Q.ice);for(let $e=-at+1;$e<=at-1;$e+=3)ve(.65,.9,.65,Ze?$e:ct,0,Ze?ct:$e,Q.ice),ve(.53,.13,.53,Ze?$e:ct,.9,Ze?ct:$e,Q.snow)}else if(U){ve(Ze?En:.4,.6,Ze?.4:En,Ze?0:ct,0,Ze?ct:0,Q.adobe);for(let $e=-at+1;$e<=at-1;$e+=6)ve(.7,1.05,.7,Ze?$e:ct,0,Ze?ct:$e,Q.sandRock),ve(.9,.2,.9,Ze?$e:ct,1.05,Ze?ct:$e,Q.adobe)}else{ve(Ze?En:.16,.16,Ze?.16:En,Ze?0:ct,.32,Ze?ct:0,Q.fence),ve(Ze?En:.16,.16,Ze?.16:En,Ze?0:ct,.78,Ze?ct:0,Q.fence);for(let $e=-at+1;$e<=at-1;$e+=3)ve(.3,1.1,.3,Ze?$e:ct,0,Ze?ct:$e,Q.post)}}if(z){for(const[nn,Ze,ct,$e]of[[-86,-100,36,-15],[52,-95,46,-19],[106,22,32,-14],[-100,53,40,-18]]){ve(ct+5,4,ct*.8+5,nn,$e-4,Ze,Q.iceDark);for(let se=0;se<5;se++){const he=ct*(1-se*.18);ve(he,ct*.15,he*.8,nn+se*1.3,$e+se*ct*.15,Ze,se<2?Q.iceDark:se===2?Q.ice:Q.snow)}}for(const[nn,Ze]of[[-54,68],[58,72],[-66,-45]]){ve(14,3,12,nn,-6,Ze,Q.iceDark),ve(14,.6,12,nn,-3,Ze,Q.snow);for(const[ct,$e,se]of[[-4,-2,1],[0,2,1.4],[4,-2,1.2]]){ve(.6*se,se,.6*se,nn+ct,-2.4,Ze+$e,Q.trunk);for(let he=0;he<3;he++){const ze=(3.5-he)*se;ve(ze,se,ze,nn+ct,-2.4+(he+1)*se,Ze+$e,he===2?Q.snow:Q.pine)}}}}else if(U){const nn=[[-95,-120,34,.55],[70,-135,46,.2],[150,-40,30,-.3],[-150,30,38,.9]];for(const[Ze,ct,$e,se]of nn){const he=$e/5,ze=-24+se;for(let Ee=0;Ee<5;Ee++)ve($e-Ee*he,he*.9,$e-Ee*he,Ze,ze+Ee*he*.9+18,ct,Ee===4?Q.pyrDark:Q.pyr)}for(const[Ze,ct]of[[-60,85],[95,70]]){ve(14,3,14,Ze,-4,ct,Q.sand),ve(11,6,11,Ze,-10,ct,Q.sandRock);for(let $e=0;$e<4;$e++)ve(.8,1,.8,Ze+$e*.25,-1+$e,ct,Q.palmTrunk);ve(4,.4,4,Ze+1,3,ct,Q.palm)}}return ec(K,q,!0),K},l={hills:c("hills"),pyramid:c("pyramid"),winter:c("winter")},d=()=>kx(Je.snapshot()),u=Je.snapshot().map;let f=d().find(S=>S===u)??"hills";const g=new kn;i.add(g);let x=[],E=[];const m=()=>{for(const se of x)r.remove(se);x=[];for(const se of[...g.children])se.geometry.dispose(),se.removeFromParent();const S=Math.floor(Math.random()*4),U=Math.random()<.5,z=(Math.random()*2-1)*2.5,K=(Math.random()*2-1)*2.5,q=(se,he)=>se+Math.floor(Math.random()*(he-se+1)),ve=(se,he)=>{let ze=U?-(se+z):se+z,Ee=he+K;for(let Ne=0;Ne<S;Ne++)[ze,Ee]=[-Ee,ze];return[ze,Ee]},We=[],Le=(se,he,ze,Ee,Ne,Pe,et,Et=!0,zt=!1)=>{const[Wt,an]=zt?[Ee,Pe]:ve(Ee,Pe),Jt=!zt&&S%2===1,fn=Is({x:Jt?ze:se,y:he,z:Jt?se:ze},et);fn.position.set(Wt,Ne+he/2,an),g.add(fn),et===Q.crate&&(fn.userData.ownUV=!0),Et&&x.push(r.addMesh(fn,Et==="leaf"?"leaf":void 0)),We.push(fn)},vn=(se,he,ze,Ee,Ne,Pe,et,Et,zt)=>{const Wt=Is({x:se,y:he,z:ze},et);Wt.rotation.order="YZX",Wt.rotation.set(0,Et,-zt),Wt.position.set(Ee,Ne,Pe),g.add(Wt),We.push(Wt)},En=f==="pyramid",nn=f==="winter";for(const se of Rr)l[se].visible=se===f;if(e.setSky(...s_[f]),nn){for(let se=0;se<4;se++){const he=17-se*4,ze=16-se*4,Ee=-4-se*.5;Le(he,.78,ze,Ee,se,-17,se%2?Q.iceDark:Q.ice),x[x.length-1].box.max.y=se+1,Le(he,.22,ze,Ee,se+.78,-17,Q.snow,!1)}E=[[-4,-10],[-4.5,-12],[-5,-14],[-5.5,-17]].map(([se,he])=>ve(se,he));for(const se of[-1,1]){Le(7,2,1.6,se*5.5,0,14,Q.ice),Le(2,2.7,2.4,se*8.4,0,14,Q.iceDark);for(const he of[3,5.5,8.4])Le(1.2,.35,1.5,se*he,he===8.4?2.7:2,14,Q.snow,!1)}Le(4.4,6,4.4,21,0,-18,Q.iceDark);for(let se=0;se<5;se++)Le(2,se+1,2,21,0,-7-se*2,se%2?Q.iceDark:Q.ice);Le(1.55,.95,1.55,21,6,-18,Q.beacon,!1),Le(1.95,.36,1.95,21,6.95,-18,Q.snow,!1)}else if(En){Le(16,1,16,0,0,-12,Q.sand),Le(12,2,12,0,0,-12,Q.sand),Le(8,3,8,0,0,-12,Q.sand),Le(4,4,4,0,0,-12,Q.pyrDark),E=[[0,-5],[0,-7],[0,-9],[0,-12]].map(([se,he])=>ve(se,he));for(const se of[-1,1])Le(5,2,5,20*se,0,18,Q.sand),Le(2,1,2,20*se,0,14.5,Q.pyrDark),Le(9,1,1,13*se,0,3,Q.pyrDark);Le(5,6,5,20,0,-20,Q.sand);for(let se=0;se<5;se++)Le(2,se+1,2,20,0,-8.5-se*2,Q.pyrDark);Le(.3,3,.3,21.8,6,-21.8,Q.palmTrunk,!1),Le(1.8,1.1,.2,22.8,7.7,-21.8,Q.cloth,!1)}else{Le(16,1,14,-16,0,-13,Q.stone),Le(10,2,9,-18,0,-15,Q.stone),Le(5,3,5,-21,0,-18,Q.stone),E=[[-16,-9],[-18,-14],[-21,-18]].map(([se,he])=>ve(se,he)),Math.random()<.75&&(Le(6,2,6,-6,0,20,Q.stone),Le(2,1,2,-10,0,20,Q.stoneDark)),Math.random()<.7&&Le(8,1,6,14,0,-2,Q.stoneDark),Le(5,6,5,20,0,-20,Q.stone);for(let se=0;se<5;se++)Le(2,se+1,2,8.5+se*2,0,-19,Q.stoneDark);Le(.3,3,.3,21.8,6,-21.8,Q.trunk,!1),Le(1.8,1.1,.2,22.8,7.7,-21.8,Q.flag,!1)}const Ze=[],ct=(se,he,ze)=>{if(Math.abs(se)>at-3-ze||Math.abs(he)>at-3-ze||Math.hypot(se-qa.x,he-qa.z)<4+ze||Ze.some(([Ee,Ne])=>Math.abs(se-Ee)<ze+3&&Math.abs(he-Ne)<ze+3))return!1;for(const Ee of x){const Ne=Ee.box,Pe=1.2;if(se+ze>Ne.min.x-Pe&&se-ze<Ne.max.x+Pe&&he+ze>Ne.min.z-Pe&&he-ze<Ne.max.z+Pe)return!1}return!0},$e=se=>{for(let he=0;he<300;he++){const ze=(Math.random()*2-1)*(at-3),Ee=(Math.random()*2-1)*(at-3);if(ct(ze,Ee,se))return[ze,Ee]}return null};if(nn){const se=at*2/W.n;for(let ze=0,Ee=q(3,6);ze<Ee;ze++){const Ne=$e(5);if(!Ne)break;Ze.push(Ne);for(const[Pe,et]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,q(-1,1)]])W.freezeAt(Ne[0]+Pe*se,Ne[1]+et*se)}W.update(0);const he=(ze,Ee,Ne,Pe,et,Et,zt,Wt=!0)=>Le(ze,Ee,Ne,Pe,et,Et,zt,Wt,!0);for(let ze=0,Ee=q(4,7);ze<Ee;ze++){const Ne=$e(3.9);if(!Ne)continue;const Pe=q(0,3)*Math.PI/2,et=Math.cos(Pe)*2.3,Et=Math.sin(Pe)*2.3,zt=Ne[0]+et,Wt=Ne[1]+Et;he(2,.95,2,Ne[0]-et,0,Ne[1]-Et,Q.snow),he(.66,1.15,.66,zt,0,Wt,Q.trunk);for(let Jt=0;Jt<3;Jt++){const fn=3.2-Jt*.55,da=.95+Jt*.68;he(fn,.52,fn,zt,da,Wt,Q.pine,!1),he(fn*.91,.22,fn*.91,zt,da+.52,Wt,Q.snow,!1)}const an=.955;x.push(r.add({box:new mi(new ce(zt-an,2.92,Wt-an),new ce(zt+an,3.05,Wt+an)),kind:"leaf"}))}for(let ze=0,Ee=q(4,8);ze<Ee;ze++){const Ne=$e(1.45);if(!Ne)continue;const[Pe,et]=Ne,Et=q(6,10)/10;he(2.65,Et-.25,2.3,Pe,0,et,Q.snow),he(1.9,.25,1.55,Pe-.12,Et-.25,et,Q.snow)}for(let ze=0,Ee=q(6,11),Ne=q(2,4);ze<Ee;ze++){const Pe=$e(1.15);if(!Pe)continue;const[et,Et]=Pe;he(2,2,2,et,0,Et,ze<Ne?Q.crate:Q.ice),ze<Ne&&he(1.93,.16,1.93,et,2,Et,Q.snow,!1)}for(let ze=0,Ee=q(3,6);ze<Ee;ze++){const Ne=$e(.85);if(!Ne)continue;const[Pe,et]=Ne;he(1.3,.68,1.3,Pe,0,et,Q.snow),he(.97,.55,.97,Pe,.68,et,Q.snow),he(.84,.13,.84,Pe,1.13,et,Q.flag,!1),he(.7,.5,.7,Pe,1.26,et,Q.snow),he(.13,.12,.29,Pe,1.47,et+.4,Q.beacon,!1);for(const Et of[-1,1])he(.09,.09,.04,Pe+Et*.17,1.57,et+.35,Q.stoneDark,!1)}}else if(En){const se=[...Array(q(1,5)).fill([[0,0,0],[2,0,0],[1,2,0]]),...Array(q(1,5)).fill([[0,0,0],[2,0,0]])];for(const Ee of se){const Ne=$e(2.2);if(!Ne)continue;const Pe=Math.random()<.5;for(const[et,Et,zt]of Ee)Le(2,2,2,Ne[0]+(Pe?et-1:zt),Et,Ne[1]+(Pe?zt:et-1),Q.ruin,!0,!0)}for(let Ee=0,Ne=q(1,4);Ee<Ne;Ee++){const Pe=$e(1.1);if(!Pe)continue;const et=Ee===0?3.2:1.4+Math.random()*.8;Le(1.7,.4,1.7,Pe[0],0,Pe[1],Q.pyrDark,!0,!0),Le(1.1,et,1.1,Pe[0],.4,Pe[1],Q.ruin,!0,!0),Ee===0&&Le(1.6,.35,1.6,Pe[0],.4+et,Pe[1],Q.pyrDark,!0,!0)}for(let Ee=0;Ee<2;Ee++){const Ne=$e(1);Ne&&(Le(1.5,.5,1.5,Ne[0],0,Ne[1],Q.pyrDark,!0,!0),Le(1.1,4.4,1.1,Ne[0],.5,Ne[1],Q.pyr,!0,!0),Le(.7,.7,.7,Ne[0],4.9,Ne[1],Q.cloth,!0,!0))}for(let Ee=0,Ne=q(2,7);Ee<Ne;Ee++){const Pe=$e(.7);Pe&&(Le(.9,.75,.9,Pe[0],0,Pe[1],Q.pot,!0,!0),Le(.55,.3,.55,Pe[0],.75,Pe[1],Q.pot,!1,!0),Le(.75,.12,.75,Pe[0],1.05,Pe[1],Q.potRim,!1,!0))}const he=4,ze=Array.from({length:he},(Ee,Ne)=>.08+Ne*.07).reduce((Ee,Ne)=>Ee+Ne,0);for(let Ee=0,Ne=q(3,6);Ee<Ne;Ee++){let Pe=null,et=0,Et=null;for(let sn=0;sn<12&&!Et&&(Pe=$e(1.4),!!Pe);sn++){et=Math.random()*Math.PI*2;const On=Pe[0]+Math.cos(et)*ze,ii=Pe[1]+Math.sin(et)*ze;for(const ua of[0,.7,-.7,1.4,-1.4]){const ka=On+Math.cos(et+ua)*3.4,Oa=ii+Math.sin(et+ua)*3.4;if(ct(ka,Oa,1)){Et=[ka,Oa];break}}}if(!Pe||!Et)continue;Le(2,2,2,Et[0],0,Et[1],Q.ruin,!0,!0);const zt=Math.cos(et),Wt=Math.sin(et);let an=Pe[0],Jt=Pe[1];for(let sn=0;sn<he;sn++){const On=.78-sn*.05;Le(On,.95,On,an,sn*.95,Jt,Q.palmTrunk,!0,!0);const ii=.08+sn*.07;an+=zt*ii,Jt+=Wt*ii}const fn=he*.95;x.push(r.add({box:new mi(new ce(an-1.9,fn-.2,Jt-1.9),new ce(an+1.9,fn+.35,Jt+1.9)),kind:"leaf"})),Le(1.1,.7,1.1,an,fn-.1,Jt,Q.palm,!1,!0);const da=7,Lr=Math.random()*Math.PI;for(let sn=0;sn<da;sn++){const On=Lr+sn/da*Math.PI*2,ii=3.1,ua=.32+sn%2*.16,ka=an+Math.cos(On)*ii*.46,Oa=Jt-Math.sin(On)*ii*.46;vn(ii,.16,.95,ka,fn+.35-Math.sin(ua)*ii*.46,Oa,Q.palm,On,ua)}for(let sn=0;sn<3;sn++){const On=Lr+sn*2.1;Le(.36,.36,.36,an+Math.cos(On)*.45,fn-.35,Jt+Math.sin(On)*.45,Q.trunk,!1,!0)}}for(let Ee=0,Ne=q(2,7);Ee<Ne;Ee++){const Pe=$e(1);if(!Pe)continue;const et=1.9+Math.random()*.8,Et=Math.random()<.5;Le(.85,et,.85,Pe[0],0,Pe[1],Q.cactus,!0,!0);for(const zt of[-1,1]){const Wt=.7+(zt>0?.2:.55),an=Et?zt*.7:0,Jt=Et?0:zt*.7;Le(Et?.6:.45,.42,Et?.45:.6,Pe[0]+an*.75,Wt,Pe[1]+Jt*.75,Q.cactus,!1,!0),Le(.45,.85,.45,Pe[0]+an*1.2,Wt,Pe[1]+Jt*1.2,Q.cactus,!1,!0)}}}else{const se=[...Array(q(1,6)).fill([[0,0,0],[2,0,0],[1,2,0]]),...Array(q(1,6)).fill([[0,0,0],[2,0,0]]),...Array(q(0,5)).fill([[0,0,0]])];for(const he of se){const ze=$e(he.length>1?2.2:1.2);if(!ze)continue;const Ee=Math.random()<.5;for(const[Ne,Pe,et]of he)Le(2,2,2,ze[0]+(Ee?Ne:et)-(he.length>1&&Ee?1:0),Pe,ze[1]+(Ee?et:Ne)-(he.length>1&&!Ee?1:0),Q.crate,!0,!0)}for(let he=0,ze=q(2,8);he<ze;he++){const Ee=$e(1.6);Ee&&(Le(1,3,1,Ee[0],0,Ee[1],Q.trunk,!0,!0),Le(3.4,2.4,3.4,Ee[0],3,Ee[1],Q.leaves,"leaf",!0),Le(2,1.2,2,Ee[0],5.4,Ee[1],Q.leaves,"leaf",!0))}}ec(g,We,!0);for(const se of g.children){const he=se;he.material=Jl(he.material)}h=[];for(let se=0;se<ba;se++)h.push($e(.8)??[se*3-9,-3]);w=x.filter(se=>se.kind!=="leaf"&&se.box.max.x-se.box.min.x>1.6&&se.box.max.z-se.box.min.z>1.6).map(se=>{const he=se.box;return{x:(he.min.x+he.max.x)/2,z:(he.min.z+he.max.z)/2,h:he.max.y,sx:(he.max.x-he.min.x)/2-.3,sz:(he.max.z-he.min.z)/2-.3}})};let h=[],w=[];const A=(S,U)=>{let z=0;for(const K of r.solids){const q=K.box;K.kind!=="leaf"&&S>q.min.x&&S<q.max.x&&U>q.min.z&&U<q.max.z&&q.max.y<30&&(z=Math.max(z,q.max.y))}return z},M=(S,U)=>{let z=0;for(const K of r.solids){const q=K.box;S>q.min.x&&S<q.max.x&&U>q.min.z&&U<q.max.z&&q.max.y<30&&(z=Math.max(z,q.max.y))}return z};mg(i,[new ce(0,0,0)],!0),e.shadowArea(new ce(0,0,0),at+4);const R=new cs(fr[0].look);i.add(R.root);const b=new nd(R,(S,U,z)=>r.move(S,U,z)),P=ud(it("ТЫ","YOU"),1);P.scale.set(1.9,.48,1),R.root.add(P);const _=S=>{const U=P.material,z=U.map;U.map=Ar(it("ТЫ","YOU"),S),U.needsUpdate=!0,z?.dispose()};b.setSpawn(new ce(qa.x,.01,qa.z),Math.PI),b.onJump=()=>{Xe.play("jump",.08),te(b.pos.x,b.pos.y,b.pos.z,.5,0)},b.onLand=S=>{S>10&&Xe.play("land",.1),S>6&&te(b.pos.x,b.pos.y,b.pos.z,Math.min(1.4,S/13),0)};const y=new mc(i),D=new Iv(i,y),k=new mc(i),G=30;let ne=G;const te=(S,U,z,K,q)=>{const ve=qn.tier===0;if(q===2&&ve||q>0&&(Math.hypot(b.pos.x-S,b.pos.z-z)>(q===1?24:18)||ne<=0))return;const We=K*(ve?.5:1);q>0&&(ne-=Math.round(10*We)),k.emit("puff",vt.set(S,U+.12,z),We)},j=new bc(i),ee=new bc(i,Hv(),300,!0),W=new Wv(i,at,j,ee),re=new Xv(i,at),pe=new Kv(i,at),oe=new Px(n),ke=new ce;let Fe=!1;const ut=new ex(n,{touch:()=>a.state.touch,reelsSpinning:()=>gt.spinning,moved:()=>Math.hypot(b.pos.x-ke.x,b.pos.z-ke.z),jumped:()=>Fe,highlightStop:S=>gt.highlight(S),highlightJump:S=>a.highlightJump(S),ghostStick:S=>a.ghostStick(S),avoid:()=>gt.rect(),L:it,round:si});oe.setLabels(it("ЕЩЁ РАЗ","AGAIN"));const gt=new Yv(n,it("СТОП","STOP")),Oe=new Bx(n,it),Z=new Kx(n,it);_(Li(Je.snapshot().xp??0).level);{const S=n.querySelector(".mnu-main");S&&Z.mountQuest(S);const U=n.querySelector(".mnu-result");U&&Z.mountLevelBar(U)}const ge=(S,U)=>{const z=Vx(ie,{type:S,...U??{}});z.state!==ie&&(ie=z.state,(S==="round_end"||z.done||is(ie.date,d(),ie.id).mode==="daily")&&je(),z.done&&(Z.toast(it("ЗАДАНИЕ ДНЯ ВЫПОЛНЕНО! Забери награду в меню","DAILY QUEST DONE! Claim it in the menu")),Xe.play("cheer",.03,.7)))};let ie=al(Ys(),d(),Je.snapshot().quest);const je=()=>{const{roundHave:S,...U}=ie;Je.patch({quest:U})},qe=()=>{const S=Ys();ie.date!==S&&(ie=al(S,d(),Je.snapshot().quest),je());const U=is(S,d(),ie.id),z=zx(ie);Z.showQuest(it(U.ru,U.en).replace("{n}",String(U.n)),z.have,z.need,U.reward.coins,ie.done,ie.claimed);const K=Wx(Je.snapshot(),S);Z.chestButton(K.available,K.day)};Z.onClaimQuest=()=>{if(!ie.done||ie.claimed)return;const S=is(ie.date,d(),ie.id),U=Je.snapshot();ie={...ie,claimed:!0},Je.patch({coins:U.coins+S.reward.coins,xp:(U.xp??0)+S.reward.xp}),je(),Xe.play("tada",0,.8),Z.toast(it(`+${S.reward.coins} монет и +${S.reward.xp} опыта!`,`+${S.reward.coins} coins, +${S.reward.xp} XP!`)),Oe.setCoins(Je.snapshot().coins),_(Li(Je.snapshot().xp??0).level),qe()},Z.onOpenChest=()=>{const S=Je.snapshot(),{patch:U,reward:z}=Xx(S,Ys());if(z.coins){if(z.skin){const K=S.owned.includes("rookie")?S.owned:["rookie",...S.owned],q=Pi.filter(ve=>ve.price>0&&!K.includes(ve.id)).sort((ve,We)=>ve.price-We.price)[0];q&&(U.owned=[...S.owned,q.id])}Je.patch(U),Xe.play("tada",0,.9),Z.showChestPopup(z),Oe.setCoins(Je.snapshot().coins),qe()}};const Be=new Nx(n,it),Ut=new ax(n,it),ot="chaos_points",Mt=()=>({score:Je.snapshot().score??0,name:(/^guest(\s|$)/i.test(Pt.leaderboards.player.name)?"":Pt.leaderboards.player.name)||it("Игрок","Player")}),mt=new hx(n,it,{demo:!Pt.leaderboards.available&&Pt.leaderboards.demo,me:Mt,load:async()=>{if(!Pt.leaderboards.available)return px(Mt());const S=Pt.leaderboards.player.id;return(await Pt.leaderboards.fetchTop(ot,50)).map(z=>({rank:z.rank,name:z.player.publicName,score:z.score,photo:z.player.getAvatarSrc("small"),me:!!S&&z.player.uniqueID===S}))}}),ft=()=>Pt.leaderboards.available||Pt.leaderboards.demo,Ht=S=>{S>0&&Pt.leaderboards.available&&Pt.leaderboards.submit(ot,S).catch(U=>console.warn("[leaderboard]",U))},vt=new ce,yt=new fx(i,r,ba,{heightAt:(S,U)=>A(S,U),cell:(S,U)=>W.at(S,U),lava:()=>pe.level,time:()=>At,mobs:()=>jt.mobs,spots:()=>w,puff:(S,U,z,K)=>te(S,U,z,K,1),died:(S,U,z)=>{y.emit("poof",vt.set(S,U+1,z),.8),Math.hypot(b.pos.x-S,b.pos.z-z)<18&&Xe.play("respawn",.25,.5)},player:()=>C==="play"?b.pos:null});yt.playerLevel=Li(Je.snapshot().xp??0).level;let At=0,Nt=0,Rt=!1,C="play",kt=0,tt=0,T=0,p=0,N=0,H=0,X=0;const de=new Map;let me=!1,$="",Y=Yx,le=0,Ie=0,xe=6,fe=ba,He=!1;const Ue={shield:0,jump:0,magnet:0,freeze:0},Ye=S=>{for(let U=0;U<S;U++)if(w.length&&Math.random()<.55){const z=w[Math.floor(Math.random()*w.length)],K=z.x+(Math.random()*2-1)*z.sx*.8,q=z.z+(Math.random()*2-1)*z.sz*.8;D.addCoin(K,z.h,q)}else{const z=(Math.random()*2-1)*(at-4),K=(Math.random()*2-1)*(at-4);D.addCoin(z,A(z,K),K)}},L=()=>{for(let S=0;S<20;S++){const U=(Math.random()*2-1)*(at-5),z=(Math.random()*2-1)*(at-5);if(!(Math.hypot(U-b.pos.x,z-b.pos.z)<6)){D.dropPower(U,z,A(U,z)),oe.announce(it("ПОДАРОК С НЕБА!","GIFT FROM THE SKY!"),"#7dff6a"),Xe.play("whoosh",.05,.7,1.3);return}}},ue=ge;let J=0;const _e=S=>{for(let U=0;U<S;U++)ue("coin")},ye=S=>ue("powerup",{id:S}),ae=S=>{Ue[S]=ri[S].sec,S==="jump"&&(b.jumpMul=1.45),Xe.play("tada",.05,.6,1.3),oe.announce(it(ri[S].ru,ri[S].en)+"!",ri[S].css)};let Re="normal";const Se=()=>Zx[Re],Ot=[],St=S=>{C==="play"&&(C="dead",$=S,Y=0,le=0,oe.setHearts(0,Se().hearts),R.root.visible=!1,gt.hide(),y.emit("poof",vt.copy(b.pos).setY(b.pos.y+1.2),1.6),y.emit("confetti",vt,1),s.shake(.4),Xe.play("respawn",0),ca(!1))},dn=(S,U=0,z=0)=>{if(C!=="play"||le>0)return;if(Ue.shield>0){le=.6,y.emit("poof",vt.copy(b.pos).setY(b.pos.y+1.2),1,[8176895,16777215]),Xe.play("boing",.05);return}if(Y--,oe.setHearts(Y,Se().hearts),Y<=0){St(S);return}le=Jx;let K=Math.hypot(U,z);if(K<.001){const ve=Math.random()*6.28;U=Math.cos(ve),z=Math.sin(ve),K=1}const q=pe.level>-2?2.5:7;b.vel.x=U/K*q,b.vel.z=z/K*q,b.vel.y=pe.level>-2?4:6,y.emit("poof",vt.copy(b.pos).setY(b.pos.y+1.2),1,[16730698,16777215]),s.shake(.3),Xe.play("hurt",.1)},Sn=(S,U,z,K)=>{const q=de.get(S)??0;if(de.set(S,q+1),q>0||C!=="play")return;const ve=n_[S];if(!ve)return;H=i_,oe.announce(K??it(ve[0],ve[1]),ve[2]);const We=Math.hypot(b.pos.x-U,b.pos.z-z);s.shake(We<20?.25:.1),Xe.play("checkpoint",.15)};W.onReact=(S,U,z)=>Sn(S,U,z);const Na=S=>{const U=yr(1,S.adj,S.kind).join(" ");return U[0].toUpperCase()+U.slice(1)},aa=(S,U,z,K,q=!1,ve=1)=>yt.hit(S,U,z,K,q,ve),sa=()=>C==="play"&&tt===0&&b.grounded&&b.pos.y>=mr+2.4,jt=new Lx(i,at,W,y,j,ee,{perched:sa,heightAt:A,impactAt:M,lavaLevel:()=>pe.level,target:()=>C==="play"?b.pos:null,targetVel:()=>b.vel,touchPlayer(S,U,z,K){if(U){dn(Na(S),z,K);return}const q=Math.hypot(z,K)||1;b.vel.x+=z/q*9,b.vel.z+=K/q*9,b.grounded&&(b.vel.y=6),Xe.play(S.kind==="cat"?"meow":S.kind==="chicken"?"cluck":"bounce",.15,.7)},slip(){N<=0&&(Xe.play("bounce",.3,.6),b.vel.y=Math.max(b.vel.y,5)),N=1.3},boom(S,U,z,K,q){const ve=q.adj==="ice"||q.kind==="snowman";y.emit(ve?"poof":"lava",vt.set(S,U+.5,z),Math.min(2.5,K*.6));const We=Math.hypot(b.pos.x-S,b.pos.z-z);s.shake(Math.max(0,.45-We*.03)*Math.min(2,K/2)),We<40&&Xe.play(ve?"freeze":"boom",.12,Math.min(1,1.25-We/32)*Math.min(1.2,.5+K*.15)),C==="play"&&We<K&&Math.abs(b.pos.y-U)<2.6?dn(Na(q),b.pos.x-S,b.pos.z-z):C==="play"&&Rt&&q.kind==="meteor"&&We<K+2.5&&Math.abs(b.pos.y-U)<2.6&&(J++,ue("dodge"),oe.newCard(it("Увернулся!","Dodged!"),`+1 (${J})`,"")),aa(S,U,z,K*1.2,!1,1.8)},hitDummies:(S,U,z,K,q)=>K>0?aa(S,U,z,K,q):[],react:(S,U,z,K)=>Sn(S,U,z,K),land:(S,U,z,K)=>te(S,U,z,Math.min(1.2,.45*K),2),nudge:(S,U,z)=>{C==="play"&&(b.vel.x+=S,b.vel.y=Math.min(b.vel.y+U,9),b.vel.z+=z)}}),ra=new dg(i,{impactAt:M,perched:sa,gather:(S,U)=>{Sn("storm",S,U),Xe.play("boom",.1,.35,.55)},strike(S,U,z,K){y.emit("poof",vt.set(S,U+.4,z),1.2,[16774824,16769357,16777215]);const q=Math.hypot(b.pos.x-S,b.pos.z-z);s.shake(Math.max(.1,.5-q*.03)),Xe.play("zap",.1),Xe.play("boom",.1,.9),C==="play"&&q<K&&b.pos.y>U-.6&&b.pos.y<U+2.6&&dn(it("Молния","Lightning"),b.pos.x-S,b.pos.z-z),U<.5&&W.ignite(S,z,4),aa(S,U,z,K,!1,1.4)}}),ni=new Map;let Ln="rookie";const Vn=S=>{Ln=ts(S).id;const U=ni.get(Ln);U&&R.setModel(U)},Mi=()=>{const S=Pi.map(U=>U.id).filter(U=>U!==Ln&&ni.has(U)).sort(()=>Math.random()-.5);yt.list.forEach((U,z)=>{const K=ni.get(S[z%Math.max(1,S.length)]);K&&U.avatar.setModel(K)})},Ui=()=>{Ot.length=0,me=!1,de.clear(),H=0,X=0,At=0,Nt=Qx,Rt=!1,kt=0,tt=0,T=0,N=0,C="play",Ie=0,xe=6;for(const S in Ue)Ue[S]=0;b.jumpMul=1,D.reset(),oe.setPower(null),oe.setCoins(0),fe=ba,He=!1,J=0,W.reset(),jt.reset(),pe.reset(),j.clear(),ee.clear(),re.on=!1,ra.reset(),ra.delay=Se().storm,gt.hide(),m(),yt.reset(h),Ye(12),ni.size&&Mi(),Y=Se().hearts,le=0,oe.setHearts(Y,Y),jt.level.runners=Se().runners,jt.level.speed=Se().speed,jt.level.chase=Se().chase,jt.level.roam=Se().roam,R.root.visible=!0,b.respawn(),b.grip=1,b.speedMul=1,oe.hideResult(),oe.setTime(si)};let mn="round",An=Je.snapshot().muted;const oa=()=>{Xe.setSfxVolume(An?0:1),Xe.setMusicVolume(An?0:1)},Si=()=>{mn="round",Oe.hide(),Oe.setPauseButton(!0),oe.setHud(!0),a.setVisible(!0),Ui(),oe.announce(it(`ВЫЖИВИ ${si} СЕКУНД!`,`SURVIVE ${si} SECONDS!`),"#fff"),ke.copy(b.pos),Fe=!1,Wn=!1,la=0,ie={...ie,roundHave:0};const S=Je.snapshot();!S.tutorial&&S.runs===0?ut.start():ut.stop(),ut.setVisible(!0),Xe.setDuck(!1),Pt.gameplayStart()},Ni=()=>{mn="menu",gt.hide(),Oe.setPauseButton(!1),oe.setHud(!1),a.setVisible(!1),Oe.setMap(f,d()),Oe.showMain(Re,An,Je.snapshot().coins,Ln),qe(),ut.stop(),Pt.gameplayStop(),Xe.setDuck(!1)},ca=S=>{const U=Je.snapshot(),z=S?si:Math.floor(At),K=U.best[Re]??0,q=z>K,ve=Math.max(0,Cv(z,S,Re)+Ie-la);la+=ve,v=ve,Wn||Ce++,ut.stop();const We=(U.score??0)+ve,Le=Wn?0:Hx({time:z,win:S,coins:Ie,dodges:J,lastStanding:He}),vn=(U.xp??0)+Le;Je.patch({xp:vn,wins:(U.wins??0)+(S?1:0)}),Wn||ue("round_end",{time:z,win:S,map:f,difficulty:Re}),_(Li(vn).level),yt.playerLevel=Li(vn).level,Je.patch({tutorial:!0,runs:U.runs+(Wn?0:1),best:q?{...U.best,[Re]:z}:U.best,coins:U.coins+ve,score:We}),Ht(We),Oe.setPauseButton(!1),Pt.gameplayStop(),S||Xe.play("fail",0,1),setTimeout(()=>{mn!=="round"||C==="play"||(oe.setHud(!1),a.setVisible(!1),Oe.showResult({win:S,title:S?it("ТЫ ВЫЖИЛ!","YOU SURVIVED!"):it("ТЫ ПОГИБ","YOU DIED"),cause:S?void 0:$,time:z,round:si,botsAlive:yt.alive+(S?1:0),botsTotal:ba+1,best:Math.max(K,z),newBest:q&&K>0,difficulty:Re,coins:ve,total:Je.snapshot().coins,canRevive:!S&&!Wn&&At<si-3,goal:gs()}),Z.levelBar(Je.snapshot().xp??0,Le))},700)},gs=()=>{const S=I().owned,U=Pi.filter(z=>z.price>0&&!S.includes(z.id)).sort((z,K)=>z.price-K.price)[0];return U?{id:U.id,name:it(U.ru,U.en),price:U.price}:void 0};let Wn=!1,la=0;const vs=()=>{if(C!=="dead")return;Wn=!0,C="play";const S=[...E];let U=S[0],z=-1/0;for(const q of S){const ve=A(q[0],q[1]);ve>z&&(z=ve,U=q)}const K=b.spawn.clone();b.setSpawn(vt.set(U[0],z+.2,U[1])),b.respawn(),b.setSpawn(K),Y=Math.min(2,Se().hearts),oe.setHearts(Y,Se().hearts),le=3,R.root.visible=!0,mn="round",Oe.hide(),Oe.setPauseButton(!0),oe.setHud(!0),a.setVisible(!0),Xe.setDuck(!1),y.emit("confetti",vt.copy(b.pos).setY(b.pos.y+1.5),1),Xe.play("tada",0,.6),oe.announce(it("ТЫ СНОВА В ИГРЕ!","BACK IN THE GAME!"),"#7dff6a"),Pt.gameplayStart()};Oe.onRevive=async()=>C!=="dead"||Wn||!await $s()||C!=="dead"?!1:(vs(),!0);let v=0;Oe.onDouble=async()=>{if(v<=0||(Pt.gameplayStop(),!await $s()))return!1;const U=Je.snapshot();return Je.patch({coins:U.coins+v}),v=0,Oe.setCoins(Je.snapshot().coins),!0};const I=()=>{const S=Je.snapshot(),U=S.owned.includes("rookie")?S.owned:["rookie",...S.owned];return{coins:S.coins,owned:U,selected:Ln,adViews:S.adViews??{}}},V=S=>{const U=Je.snapshot();U.owned.includes(S)||Je.patch({owned:[...U.owned,S]}),F(S)},F=S=>{Vn(S),Je.patch({skin:Ln}),Mi(),Xe.play("tada",0,.5),Be.show(I())};Oe.onCharacters=()=>{Be.show(I())};const B=(S,U)=>{if(S!==f){{if(!d().includes(S))return;const z=Je.snapshot();Je.patch({map:S,legacyPyramid:z.legacyPyramid||z.map==="pyramid"&&(z.wins??0)<1})}f=S,Ui(),Ni()}};Oe.onMap=S=>B(S),Oe.onEncyclopedia=()=>{Ut.show(Je.snapshot().seen??[])},Oe.setLeaderboard(ft()),Pt.onCapabilitiesChange(()=>Oe.setLeaderboard(ft())),Oe.onLeaderboard=()=>{mt.show()},mt.onClose=()=>{mt.hide(),Oe.showMain(Re,An,Je.snapshot().coins,Ln),qe()},Ut.onClose=()=>{Ut.hide(),Oe.showMain(Re,An,Je.snapshot().coins,Ln),qe()},Be.onClose=()=>{Be.hide(),Oe.showMain(Re,An,Je.snapshot().coins,Ln),qe()},Be.onSelect=S=>{I().owned.includes(S)&&F(S)},Be.onBuy=S=>{const U=ts(S),z=Je.snapshot();U.id!==S||I().owned.includes(S)||z.coins<U.price||(Je.patch({coins:z.coins-U.price}),V(S))},Be.onAd=async S=>{const U=ts(S);if(U.id!==S||U.ads<=0||I().owned.includes(S))return;if(!await $s()){Be.show(I());return}const K=Je.snapshot(),q=(K.adViews?.[S]??0)+1;Je.patch({adViews:{...K.adViews??{},[S]:q}}),q>=U.ads?V(S):Be.show(I())};const Te=15e4;let Ce=0,Me=!1,De=performance.now();const Ge=async()=>{if(!Me){if(Ce>=2&&performance.now()-De>=Te){De=performance.now(),Me=!0;try{await Ux()}catch{}finally{Me=!1}}Si()}};Oe.onPlay=S=>{Re=S,Je.patch({difficulty:S}),Ge()},Oe.onRetry=()=>{Ge()},Oe.onMenu=Ni,Oe.onPause=()=>{mn!=="round"||C!=="play"||(mn="pause",oe.setHud(!1),a.setVisible(!1),Oe.showPause(An),ut.setVisible(!1),Pt.gameplayStop(),Xe.setDuck(!0))},Oe.onResume=()=>{mn==="pause"&&(mn="round",ut.setVisible(!0),oe.setHud(!0),a.setVisible(!0),Oe.hide(),Pt.gameplayStart(),Xe.setDuck(!1))},Oe.onMute=S=>{An=S,oa(),Je.patch({muted:S})};const Qe={fire:"fire",ice:"freeze",bouncy:"boing",giant:"thud",fast:"whoosh"},nt={chicken:"cluck",cat:"meow",shark:"splash",banana:"boing",meteor:"whoosh",bomb:"thud",snowman:"freeze",slime:"splash",zombie:"thud",dino:"thud",ufo:"zap",tornado:"whoosh",bee:"buzz",boulder:"rumble",frog:"croak"},Ve=S=>{Xe.play("checkpoint",0,.6);const U=Qe[S.adj],z=nt[S.noun];U&&U!==z&&setTimeout(()=>Xe.play(U,.05,.9),120),setTimeout(()=>Xe.play(z,.05,1,S.adj==="giant"?.75:S.adj==="fast"?1.2:1),U?420:150)},_t=S=>{if(C!=="play")return;Rt=!0;const U=jt.count(S);U!==S.n&&gt.setCount(U),oe.announce(wc(U,S.adj,S.noun),e_[S.adj]),Ot.push(wc(U,S.adj,S.noun));const z=Je.snapshot().seen??[],K=[S.adj,S.noun].filter(q=>!z.includes(q));if(K.length){Je.patch({seen:[...z,...K]});const q=K[K.length-1],ve=q in Gn?it(Gn[q].ru.m,Gn[q].en):it(Ji[q].ru.one,Ji[q].en[0]);setTimeout(()=>{C==="play"&&(oe.newCard(it("Новая карточка!","New card!"),ve,ld(q)),Xe.play("checkpoint",0,.5,1.5))},900)}if(Ve(S),jt.start(S),kt>1&&Ye(6),kt>1&&Math.random()<.18){const q=["coins","double","boss"][Math.floor(Math.random()*3)];gt.gold(),ue("reel_rare",{kind:q}),setTimeout(()=>{C==="play"&&(Xe.play("tada",0,.8,1.2),s.shake(.2),q==="coins"?(oe.announce(it("ЗОЛОТОЙ ДОЖДЬ! СОБИРАЙ!","GOLDEN RAIN! GRAB IT!"),"#ffd23a"),Ye(22)):q==="double"?(oe.announce(it("ДВОЙНОЙ ХАОС!","DOUBLE CHAOS!"),"#ff5ad2"),jt.start(S)):(oe.announce(it("БОСС! ОГРОМНЫЙ!","BOSS! HUGE ONE!"),"#ff3a3a"),jt.start({n:1,adj:"giant",noun:S.noun}),Ye(8)))},1300)}kt===1&&S.noun!=="meteor"&&setTimeout(()=>{C==="play"&&mn==="round"&&(jt.start({n:1,adj:"plain",noun:"meteor"},1),oe.announce(it("БЕГИ ИЗ КРУГА!","RUN OUT OF THE CIRCLE!"),"#ff6a3a"))},2600)},Gt=S=>{if(!Rt){C==="play"&&kt===0&&(Nt-=S)<=0&&(gt.spin(_t,ul(0),{oneTap:!0,auto:3}),kt++);return}if(C!=="dead"){for(At+=S,C==="play"&&oe.setTime(si-At),C==="play"&&kt<dl.length&&At>=dl[kt]&&(gt.spin(_t,ul(kt)),kt++),!me&&At>=Ya[0].at-3&&(me=!0,oe.announce(it("ЛАВА СКОРО! ЗАБИРАЙСЯ ВЫШЕ!","LAVA SOON! CLIMB UP!"),"#ffb02a"),Xe.play("checkpoint",0));tt<Ya.length&&At>=Ya[tt].at;){const U=Ya[tt];oe.announce(it(U.ru,U.en),"#ff5a2a"),pe.rise(U.sec*Se().lava,U.top),s.shake(.25),Xe.play("bubble",.05,.9),(tt===0||tt===2)&&setTimeout(()=>Xe.play("whoosh",.05),500),tt===0&&jt.start({n:Se().meteors[0],adj:"fire",noun:"meteor"},Se().aim),tt===2&&jt.start({n:Se().meteors[1],adj:"fire",noun:"meteor"},Se().aim),tt++}if(re.on=jt.has("ice"),re.on&&Math.random()<S*12){const U=Math.floor(Math.random()*W.n*W.n);W.freeze(U)&&y.emit("poof",W.center(U,vt).setY(.6),.6)}C==="play"&&At>=si&&(C="win",gt.hide(),Xe.play("tada",0),Xe.play("cheer",.03),y.emit("confetti",vt.copy(b.pos).setY(b.pos.y+2),2),ca(!0))}},Bt=S=>{const z=b.grounded&&b.pos.y<mr?W.at(b.pos.x,b.pos.z):Lt.None;N-=S,b.grip=z===Lt.Ice||N>0?.08:1,T=z===Lt.Fire?T+S:0,T>t_&&(T=0,le<=0&&Xe.play("fire",.1),dn(it("Сгорел","Burned"))),X=z===Lt.Shock?X+S:0,X>.15&&(X=0,le<=0&&Xe.play("zap",.1),dn(it("Ударило током","Zapped"))),b.speedMul=z===Lt.Slime?.45:1,b.pos.y<$x?St(it("Упал с острова","Fell off")):pe.level>-2&&pe.level>b.pos.y+.1&&St(it("Лава","Lava"))},wt=new ce,Zt=S=>{if(mn!=="round"){mn==="menu"&&(s.yaw+=S*.12),s.update(S,b.pos);return}a.update();const U=a.consumeLook();if(s.rotate(U.x,U.y,U.zoom),gt.update(S),ut.active&&(a.state.jump&&(Fe=!0),ut.update(S)),gt.spinning){oe.update(S),s.update(S,b.pos);return}const z=S;H>0&&(H-=z,S*=a_),C==="play"||C==="win"?b.update(S,a.state.move,a.state.jump,s.forward(wt)):s.yaw+=S*.15,Gt(S),C==="play"&&Bt(S),C==="play"&&Rt&&ra.update(S,b.pos),le>0&&(le-=S,R.root.visible=C!=="dead"&&(le<=0||Math.floor(le*12)%2===0)),W.update(S),Ue.freeze<=0&&jt.update(S);{const K=D.update(S,C==="play"?b.pos:null,Ue.magnet>0);K.coins&&(Ie+=K.coins,Xe.play("coin",.1,.7,1+Math.random()*.2),oe.setCoins(Ie),_e(K.coins)),K.power&&(ae(K.power),ye(K.power));let q=null;for(const ve in Ue){const We=ve;Ue[We]>0&&(Ue[We]-=S,q=We,Ue[We]<=0&&We==="jump"&&(b.jumpMul=1))}oe.setPower(q?{text:it(ri[q].ru,ri[q].en),color:ri[q].css,left:Ue[q]}:null),C==="play"&&Rt&&tt===0&&(xe-=S)<=0&&(xe=10+Math.random()*3,D.powerOnField||L())}if(j.commit(S),ee.commit(S),re.update(S),pe.update(S),p-=S,p<=0&&W.burning.length){const K=W.burning[Math.floor(Math.random()*W.burning.length)];y.emit("lava",W.center(K,vt).setY(.3),.35),p=.12}yt.update(S,C==="play"?b:null,s.camera.position),C==="play"&&yt.alive<fe&&(fe=yt.alive,fe===0&&!He?(He=!0,Ie+=20,oe.setCoins(Ie),oe.announce(it("ТЫ ПОСЛЕДНИЙ ВЫЖИВШИЙ! +20","LAST ONE STANDING! +20"),"#ffd23a"),Xe.play("cheer",.03),y.emit("confetti",vt.copy(b.pos).setY(b.pos.y+2),1.5),ue("last_standing")):fe>0&&oe.newCard(it("Игрок выбыл!","Player out!"),it(`Осталось ${fe+1}`,`${fe+1} left`),"")),y.update(S),k.update(S),ne=G,oe.update(z),s.update(z,b.pos),_g(b.pos,s.camera.position)};let Ae=!1;const un=new cf,ht=()=>{mn==="round"&&C==="play"&&Oe.onPause?.()},gn=()=>{const S=Ae;Ae=document.hidden||Pt.isPaused,Ae&&!S&&ht(),Ae||un.getDelta()};return document.addEventListener("visibilitychange",gn),Pt.onPauseChange(gn),addEventListener("blur",ht),{renderer:t,resize(S,U){s.resize(S,U)},async load(S){b.respawn(),S(.3),await Xe.load(),S(.4),new URLSearchParams(location.search).get("tex")!=="0"&&await Sg({[Q.grass]:"grass",[Q.dirt]:"dirt",[Q.stone]:"stone",[Q.stoneDark]:"stone",[Q.crate]:"planks",[Q.trunk]:"bark",[Q.leaves]:"leaves",[Q.fence]:"wood",[Q.post]:"wood",[Q.sand]:"sand",[Q.sandRock]:"sandstone",[Q.pyr]:"sandstone",[Q.pyrDark]:"sandstone",[Q.ruin]:"sandstone",[Q.adobe]:"sand",[Q.palmTrunk]:"palmbark",[Q.palm]:"palmleaf",[Q.cactus]:"cactus",[Q.iceDark]:"stone"},qn.tier===0?1:4),S(.5),await Promise.all(Pi.map(async K=>{try{ni.set(K.id,await Av(K.id))}catch{}})),Vn(Je.snapshot().skin),Mi(),S(.6),D.warm();const U=[],z=[];i.traverse(K=>{K.visible||(U.push(K),K.visible=!0);const q=K;q.isInstancedMesh&&q.count===0&&(q.count=1,z.push(()=>{q.count=0}));const ve=K.geometry;ve&&ve.drawRange.count===0&&(ve.drawRange.count=1/0,z.push(()=>{ve.drawRange.count=0})),K.frustumCulled&&(K.frustumCulled=!1,z.push(()=>{K.frustumCulled=!0}))});for(const K of ni.values()){const q=K.mat.map;q&&t.initTexture(q)}await t.compileAsync(i,s.camera),t.render(i,s.camera);for(const K of U)K.visible=!1;for(const K of z)K();S(1)},start(){oa(),Xe.startMusic();const S=Je.snapshot();S.runs===0?(Re="easy",Si()):(Re=["easy","normal","chaos"].find(U=>U===S.difficulty)??"normal",Ui(),Ni()),t.setAnimationLoop(()=>{const U=un.getDelta(),z=Math.min(U,1/20);Ae||(Zt(z),t.render(i,s.camera),o.frame(U),qn.frame(U))})}}}export{c_ as createScene};
