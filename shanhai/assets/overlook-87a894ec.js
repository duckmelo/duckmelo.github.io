/* Three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var O1=Object.defineProperty;var B1=(r,e)=>{for(var t in e)O1(r,t,{get:e[t],enumerable:!0})};var Jr={};B1(Jr,{ACESFilmicToneMapping:()=>bd,AddEquation:()=>Ts,AddOperation:()=>_d,AdditiveAnimationBlendMode:()=>Oh,AdditiveBlending:()=>Eh,AgXToneMapping:()=>wd,AlphaFormat:()=>Nh,AlwaysCompare:()=>kd,AlwaysDepth:()=>Bc,AlwaysStencilFunc:()=>bu,AmbientLight:()=>Tc,AnimationAction:()=>Fc,AnimationClip:()=>ls,AnimationLoader:()=>zu,AnimationMixer:()=>$u,AnimationObjectGroup:()=>Ju,AnimationUtils:()=>ku,ArcCurve:()=>Ka,ArrayCamera:()=>Lc,ArrowHelper:()=>yh,AttachedBindMode:()=>Mu,Audio:()=>Nc,AudioAnalyser:()=>Ku,AudioContext:()=>Zo,AudioListener:()=>Yu,AudioLoader:()=>Xu,AxesHelper:()=>Mh,BackSide:()=>ti,BasicDepthPacking:()=>Id,BasicShadowMap:()=>Qm,BatchedMesh:()=>Ga,Bone:()=>js,BooleanKeyframeTrack:()=>as,Box2:()=>ah,Box3:()=>Un,Box3Helper:()=>_h,BoxGeometry:()=>Js,BoxHelper:()=>xh,BufferAttribute:()=>Wt,BufferGeometry:()=>Lt,BufferGeometryLoader:()=>Pc,ByteType:()=>Ih,Cache:()=>qi,Camera:()=>Ar,CameraHelper:()=>gh,CanvasTexture:()=>er,CapsuleGeometry:()=>Xa,CatmullRomCurve3:()=>rs,CineonToneMapping:()=>Md,CircleGeometry:()=>qa,ClampToEdgeWrapping:()=>ai,Clock:()=>Dc,Color:()=>ft,ColorKeyframeTrack:()=>Wo,ColorManagement:()=>nn,CompressedArrayTexture:()=>Fu,CompressedCubeTexture:()=>Ou,CompressedTexture:()=>Lr,CompressedTextureLoader:()=>Vu,ConeGeometry:()=>Lo,ConstantAlphaFactor:()=>md,ConstantColorFactor:()=>dd,Controls:()=>Sh,CubeCamera:()=>Fa,CubeReflectionMapping:()=>fs,CubeRefractionMapping:()=>Ls,CubeTexture:()=>$s,CubeTextureLoader:()=>Hu,CubeUVReflectionMapping:()=>kr,CubicBezierCurve:()=>Do,CubicBezierCurve3:()=>Ja,CubicInterpolant:()=>yc,CullFaceBack:()=>Th,CullFaceFront:()=>$f,CullFaceFrontBack:()=>jm,CullFaceNone:()=>Jf,Curve:()=>_i,CurvePath:()=>ja,CustomBlending:()=>Qf,CustomToneMapping:()=>Sd,CylinderGeometry:()=>Po,Cylindrical:()=>rh,Data3DTexture:()=>wr,DataArrayTexture:()=>Sr,DataTexture:()=>On,DataTextureLoader:()=>Gu,DataUtils:()=>Tu,DecrementStencilOp:()=>u0,DecrementWrapStencilOp:()=>f0,DefaultLoadingManager:()=>Yd,DepthFormat:()=>yr,DepthStencilFormat:()=>Gr,DepthTexture:()=>tr,DetachedBindMode:()=>Ad,DirectionalLight:()=>Br,DirectionalLightHelper:()=>mh,DiscreteInterpolant:()=>Mc,DodecahedronGeometry:()=>Ya,DoubleSide:()=>Rn,DstAlphaFactor:()=>cd,DstColorFactor:()=>ud,DynamicCopyUsage:()=>A0,DynamicDrawUsage:()=>Ni,DynamicReadUsage:()=>S0,EdgesGeometry:()=>Za,EllipseCurve:()=>Dr,EqualCompare:()=>Ud,EqualDepth:()=>zc,EqualStencilFunc:()=>g0,EquirectangularReflectionMapping:()=>$o,EquirectangularRefractionMapping:()=>jo,Euler:()=>Qn,EventDispatcher:()=>Si,ExternalTexture:()=>Io,ExtrudeGeometry:()=>nc,FileLoader:()=>hi,Float16BufferAttribute:()=>Pu,Float32BufferAttribute:()=>at,FloatType:()=>Yn,Fog:()=>ka,FogExp2:()=>Ba,FramebufferTexture:()=>Uu,FrontSide:()=>Ii,Frustum:()=>Rs,FrustumArray:()=>Ha,GLBufferAttribute:()=>nh,GLSL1:()=>R0,GLSL3:()=>zh,GreaterCompare:()=>Fd,GreaterDepth:()=>Hc,GreaterEqualCompare:()=>Bd,GreaterEqualDepth:()=>Vc,GreaterEqualStencilFunc:()=>y0,GreaterStencilFunc:()=>_0,GridHelper:()=>dh,Group:()=>Tn,HalfFloatType:()=>Vr,HemisphereLight:()=>Sc,HemisphereLightHelper:()=>fh,IcosahedronGeometry:()=>ic,ImageBitmapLoader:()=>Yo,ImageLoader:()=>nr,ImageUtils:()=>Ua,IncrementStencilOp:()=>l0,IncrementWrapStencilOp:()=>h0,InstancedBufferAttribute:()=>gi,InstancedBufferGeometry:()=>Ic,InstancedInterleavedBuffer:()=>th,InstancedMesh:()=>xi,Int16BufferAttribute:()=>Cu,Int32BufferAttribute:()=>Iu,Int8BufferAttribute:()=>Au,IntType:()=>Xc,InterleavedBuffer:()=>ss,InterleavedBufferAttribute:()=>Yi,Interpolant:()=>os,InterpolateDiscrete:()=>Zs,InterpolateLinear:()=>Ks,InterpolateSmooth:()=>Ca,InterpolationSamplingMode:()=>P0,InterpolationSamplingType:()=>I0,InvertStencilOp:()=>d0,KeepStencilOp:()=>Hs,KeyframeTrack:()=>ui,LOD:()=>Va,LatheGeometry:()=>sc,Layers:()=>Tr,LessCompare:()=>Nd,LessDepth:()=>kc,LessEqualCompare:()=>kh,LessEqualDepth:()=>qs,LessEqualStencilFunc:()=>x0,LessStencilFunc:()=>m0,Light:()=>$i,LightProbe:()=>Rc,Line:()=>wi,Line3:()=>ch,LineBasicMaterial:()=>kn,LineCurve:()=>No,LineCurve3:()=>$a,LineDashedMaterial:()=>vc,LineLoop:()=>Ir,LineSegments:()=>li,LinearFilter:()=>pn,LinearInterpolant:()=>Go,LinearMipMapLinearFilter:()=>i0,LinearMipMapNearestFilter:()=>n0,LinearMipmapLinearFilter:()=>zn,LinearMipmapNearestFilter:()=>ir,LinearSRGBColorSpace:()=>qn,LinearToneMapping:()=>vd,LinearTransfer:()=>bo,Loader:()=>Vn,LoaderUtils:()=>Pi,LoadingManager:()=>Xo,LoopOnce:()=>Ed,LoopPingPong:()=>Cd,LoopRepeat:()=>Rd,MOUSE:()=>Jm,Material:()=>En,MaterialLoader:()=>Cc,MathUtils:()=>Vh,Matrix2:()=>oh,Matrix3:()=>Xt,Matrix4:()=>St,MaxEquation:()=>id,Mesh:()=>Kt,MeshBasicMaterial:()=>Zn,MeshDepthMaterial:()=>Vo,MeshDistanceMaterial:()=>Ho,MeshLambertMaterial:()=>xc,MeshMatcapMaterial:()=>_c,MeshNormalMaterial:()=>gc,MeshPhongMaterial:()=>pc,MeshPhysicalMaterial:()=>ei,MeshStandardMaterial:()=>Is,MeshToonMaterial:()=>mc,MinEquation:()=>nd,MirroredRepeatWrapping:()=>Ys,MixOperation:()=>xd,MultiplyBlending:()=>Ch,MultiplyOperation:()=>Jo,NearestFilter:()=>An,NearestMipMapLinearFilter:()=>t0,NearestMipMapNearestFilter:()=>e0,NearestMipmapLinearFilter:()=>Ds,NearestMipmapNearestFilter:()=>Qo,NeutralToneMapping:()=>Td,NeverCompare:()=>Dd,NeverDepth:()=>Oc,NeverStencilFunc:()=>p0,NoBlending:()=>us,NoColorSpace:()=>ds,NoToneMapping:()=>hs,NormalAnimationBlendMode:()=>Tl,NormalBlending:()=>Xs,NotEqualCompare:()=>Od,NotEqualDepth:()=>Gc,NotEqualStencilFunc:()=>v0,NumberKeyframeTrack:()=>Zi,Object3D:()=>un,ObjectLoader:()=>Wu,ObjectSpaceNormalMap:()=>Ld,OctahedronGeometry:()=>ko,OneFactor:()=>rd,OneMinusConstantAlphaFactor:()=>gd,OneMinusConstantColorFactor:()=>pd,OneMinusDstAlphaFactor:()=>ld,OneMinusDstColorFactor:()=>hd,OneMinusSrcAlphaFactor:()=>Na,OneMinusSrcColorFactor:()=>ad,OrthographicCamera:()=>Ps,PCFShadowMap:()=>Ah,PCFSoftShadowMap:()=>jf,PMREMGenerator:()=>El,Path:()=>Nr,PerspectiveCamera:()=>bn,Plane:()=>Gi,PlaneGeometry:()=>Ti,PlaneHelper:()=>vh,PointLight:()=>Or,PointLightHelper:()=>hh,Points:()=>Pr,PointsMaterial:()=>Qs,PolarGridHelper:()=>ph,PolyhedronGeometry:()=>Cs,PositionalAudio:()=>Zu,PropertyBinding:()=>dn,PropertyMixer:()=>Uc,QuadraticBezierCurve:()=>Uo,QuadraticBezierCurve3:()=>Fo,Quaternion:()=>Mn,QuaternionKeyframeTrack:()=>Ki,QuaternionLinearInterpolant:()=>bc,RED_GREEN_RGTC2_Format:()=>Sl,RED_RGTC1_Format:()=>Ml,REVISION:()=>Kf,RGBADepthPacking:()=>Pd,RGBAFormat:()=>Bn,RGBAIntegerFormat:()=>Jc,RGBA_ASTC_10x10_Format:()=>ml,RGBA_ASTC_10x5_Format:()=>fl,RGBA_ASTC_10x6_Format:()=>dl,RGBA_ASTC_10x8_Format:()=>pl,RGBA_ASTC_12x10_Format:()=>gl,RGBA_ASTC_12x12_Format:()=>xl,RGBA_ASTC_4x4_Format:()=>sl,RGBA_ASTC_5x4_Format:()=>rl,RGBA_ASTC_5x5_Format:()=>ol,RGBA_ASTC_6x5_Format:()=>al,RGBA_ASTC_6x6_Format:()=>cl,RGBA_ASTC_8x5_Format:()=>ll,RGBA_ASTC_8x6_Format:()=>ul,RGBA_ASTC_8x8_Format:()=>hl,RGBA_BPTC_Format:()=>_l,RGBA_ETC2_EAC_Format:()=>il,RGBA_PVRTC_2BPPV1_Format:()=>el,RGBA_PVRTC_4BPPV1_Format:()=>Qc,RGBA_S3TC_DXT1_Format:()=>na,RGBA_S3TC_DXT3_Format:()=>ia,RGBA_S3TC_DXT5_Format:()=>sa,RGBDepthPacking:()=>r0,RGBFormat:()=>Uh,RGBIntegerFormat:()=>s0,RGB_BPTC_SIGNED_Format:()=>vl,RGB_BPTC_UNSIGNED_Format:()=>yl,RGB_ETC1_Format:()=>tl,RGB_ETC2_Format:()=>nl,RGB_PVRTC_2BPPV1_Format:()=>jc,RGB_PVRTC_4BPPV1_Format:()=>$c,RGB_S3TC_DXT1_Format:()=>ta,RGDepthPacking:()=>o0,RGFormat:()=>Fh,RGIntegerFormat:()=>Kc,RawShaderMaterial:()=>dc,Ray:()=>As,Raycaster:()=>Ko,RectAreaLight:()=>Ac,RedFormat:()=>Zc,RedIntegerFormat:()=>ea,ReinhardToneMapping:()=>yd,RenderTarget:()=>Ao,RenderTarget3D:()=>ju,RepeatWrapping:()=>Xn,ReplaceStencilOp:()=>c0,ReverseSubtractEquation:()=>td,RingGeometry:()=>rc,SIGNED_RED_GREEN_RGTC2_Format:()=>wl,SIGNED_RED_RGTC1_Format:()=>bl,SRGBColorSpace:()=>Nn,SRGBTransfer:()=>mn,Scene:()=>Es,ShaderChunk:()=>Jt,ShaderLib:()=>Qi,ShaderMaterial:()=>vn,ShadowMaterial:()=>fc,Shape:()=>is,ShapeGeometry:()=>oc,ShapePath:()=>bh,ShapeUtils:()=>Ci,ShortType:()=>Ph,Skeleton:()=>Cr,SkeletonHelper:()=>uh,SkinnedMesh:()=>Rr,Source:()=>Xi,Sphere:()=>Pn,SphereGeometry:()=>zo,Spherical:()=>sh,SphericalHarmonics3:()=>Ec,SplineCurve:()=>Oo,SpotLight:()=>Fr,SpotLightHelper:()=>lh,Sprite:()=>za,SpriteMaterial:()=>Co,SrcAlphaFactor:()=>Da,SrcAlphaSaturateFactor:()=>fd,SrcColorFactor:()=>od,StaticCopyUsage:()=>T0,StaticDrawUsage:()=>So,StaticReadUsage:()=>b0,StereoCamera:()=>qu,StreamCopyUsage:()=>E0,StreamDrawUsage:()=>M0,StreamReadUsage:()=>w0,StringKeyframeTrack:()=>cs,SubtractEquation:()=>ed,SubtractiveBlending:()=>Rh,TOUCH:()=>$m,TangentSpaceNormalMap:()=>Ns,TetrahedronGeometry:()=>ac,Texture:()=>Sn,TextureLoader:()=>qo,TextureUtils:()=>wh,Timer:()=>ih,TimestampQuery:()=>C0,TorusGeometry:()=>cc,TorusKnotGeometry:()=>lc,Triangle:()=>Wi,TriangleFanDrawMode:()=>Wr,TriangleStripDrawMode:()=>ra,TrianglesDrawMode:()=>Bh,TubeGeometry:()=>uc,UVMapping:()=>Wc,Uint16BufferAttribute:()=>Eo,Uint32BufferAttribute:()=>Ro,Uint8BufferAttribute:()=>Eu,Uint8ClampedBufferAttribute:()=>Ru,Uniform:()=>Qu,UniformsGroup:()=>eh,UniformsLib:()=>gt,UniformsUtils:()=>Wd,UnsignedByteType:()=>Li,UnsignedInt101111Type:()=>Dh,UnsignedInt248Type:()=>Hr,UnsignedInt5999Type:()=>Lh,UnsignedIntType:()=>Di,UnsignedShort4444Type:()=>qc,UnsignedShort5551Type:()=>Yc,UnsignedShortType:()=>zr,VSMShadowMap:()=>ji,Vector2:()=>Ve,Vector3:()=>X,Vector4:()=>Qt,VectorKeyframeTrack:()=>Ji,VideoFrameTexture:()=>Nu,VideoTexture:()=>Wa,WebGL3DRenderTarget:()=>wu,WebGLArrayRenderTarget:()=>Su,WebGLCoordinateSystem:()=>mi,WebGLCubeRenderTarget:()=>Oa,WebGLRenderTarget:()=>ci,WebGLRenderer:()=>Rl,WebGLUtils:()=>g1,WebGPUCoordinateSystem:()=>Mr,WebXRController:()=>Er,WireframeGeometry:()=>hc,WrapAroundEnding:()=>Mo,ZeroCurvatureEnding:()=>Gs,ZeroFactor:()=>sd,ZeroSlopeEnding:()=>Ws,ZeroStencilOp:()=>a0,createCanvasElement:()=>Hd});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kf="180",Jm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$m={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jf=0,Th=1,$f=2,jm=3,Qm=0,Ah=1,jf=2,ji=3,Ii=0,ti=1,Rn=2,us=0,Xs=1,Eh=2,Rh=3,Ch=4,Qf=5,Ts=100,ed=101,td=102,nd=103,id=104,sd=200,rd=201,od=202,ad=203,Da=204,Na=205,cd=206,ld=207,ud=208,hd=209,fd=210,dd=211,pd=212,md=213,gd=214,Oc=0,Bc=1,kc=2,qs=3,zc=4,Vc=5,Hc=6,Gc=7,Jo=0,xd=1,_d=2,hs=0,vd=1,yd=2,Md=3,bd=4,Sd=5,wd=6,Td=7,Mu="attached",Ad="detached",Wc=300,fs=301,Ls=302,$o=303,jo=304,kr=306,Xn=1e3,ai=1001,Ys=1002,An=1003,Qo=1004,e0=1004,Ds=1005,t0=1005,pn=1006,ir=1007,n0=1007,zn=1008,i0=1008,Li=1009,Ih=1010,Ph=1011,zr=1012,Xc=1013,Di=1014,Yn=1015,Vr=1016,qc=1017,Yc=1018,Hr=1020,Lh=35902,Dh=35899,Nh=1021,Uh=1022,Bn=1023,yr=1026,Gr=1027,Zc=1028,ea=1029,Fh=1030,Kc=1031,s0=1032,Jc=1033,ta=33776,na=33777,ia=33778,sa=33779,$c=35840,jc=35841,Qc=35842,el=35843,tl=36196,nl=37492,il=37496,sl=37808,rl=37809,ol=37810,al=37811,cl=37812,ll=37813,ul=37814,hl=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,xl=37821,_l=36492,vl=36494,yl=36495,Ml=36283,bl=36284,Sl=36285,wl=36286,Ed=2200,Rd=2201,Cd=2202,Zs=2300,Ks=2301,Ca=2302,Gs=2400,Ws=2401,Mo=2402,Tl=2500,Oh=2501,Bh=0,ra=1,Wr=2,Id=3200,Pd=3201,r0=3202,o0=3203,Ns=0,Ld=1,ds="",Nn="srgb",qn="srgb-linear",bo="linear",mn="srgb",a0=0,Hs=7680,c0=7681,l0=7682,u0=7683,h0=34055,f0=34056,d0=5386,p0=512,m0=513,g0=514,x0=515,_0=516,v0=517,y0=518,bu=519,Dd=512,Nd=513,Ud=514,kh=515,Fd=516,Od=517,Bd=518,kd=519,So=35044,Ni=35048,M0=35040,b0=35045,S0=35049,w0=35041,T0=35046,A0=35050,E0=35042,R0="100",zh="300 es",mi=2e3,Mr=2001,C0={COMPUTE:"compute",RENDER:"render"},I0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},P0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gp=1234567,vr=Math.PI/180,br=180/Math.PI;function bi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[r&255]+Jn[r>>8&255]+Jn[r>>16&255]+Jn[r>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function zt(r,e,t){return Math.max(e,Math.min(t,r))}function zd(r,e){return(r%e+e)%e}function k1(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function z1(r,e,t){return r!==e?(t-r)/(e-r):0}function Ia(r,e,t){return(1-t)*r+t*e}function V1(r,e,t,n){return Ia(r,e,1-Math.exp(-t*n))}function H1(r,e=1){return e-Math.abs(zd(r,e*2)-e)}function G1(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function W1(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function X1(r,e){return r+Math.floor(Math.random()*(e-r+1))}function q1(r,e){return r+Math.random()*(e-r)}function Y1(r){return r*(.5-Math.random())}function Z1(r){r!==void 0&&(Gp=r);let e=Gp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function K1(r){return r*vr}function J1(r){return r*br}function $1(r){return(r&r-1)===0&&r!==0}function j1(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Q1(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function eg(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*u,c*f,a*l);break;case"YZY":r.set(c*f,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*f,a*h,a*l);break;case"XZX":r.set(a*h,c*m,c*d,a*l);break;case"YXY":r.set(c*d,a*h,c*m,a*l);break;case"ZYZ":r.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Zt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Vh={DEG2RAD:vr,RAD2DEG:br,generateUUID:bi,clamp:zt,euclideanModulo:zd,mapLinear:k1,inverseLerp:z1,lerp:Ia,damp:V1,pingpong:H1,smoothstep:G1,smootherstep:W1,randInt:X1,randFloat:q1,randFloatSpread:Y1,seededRandom:Z1,degToRad:K1,radToDeg:J1,isPowerOfTwo:$1,ceilPowerOfTwo:j1,floorPowerOfTwo:Q1,setQuaternionFromProperEuler:eg,normalize:Zt,denormalize:oi},Ve=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let P=Math.sqrt(y),G=Math.atan2(P,p*b);g=Math.sin(g*G)/P,a=Math.sin(a*G)/P}let M=a*b;if(c=c*g+f*M,l=l*g+d*M,h=h*g+m*M,u=u*g+x*M,g===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),f=c(n/2),d=c(i/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jh.copy(this).projectOnVector(e),this.sub(jh)}reflect(e){return this.sub(jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jh=new X,Wp=new Mn,Xt=class r{constructor(e,t,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],b=i[1],y=i[4],M=i[7],P=i[2],G=i[5],O=i[8];return s[0]=o*x+a*b+c*P,s[3]=o*g+a*y+c*G,s[6]=o*p+a*M+c*O,s[1]=l*x+h*b+u*P,s[4]=l*g+h*y+u*G,s[7]=l*p+h*M+u*O,s[2]=f*x+d*b+m*P,s[5]=f*g+d*y+m*G,s[8]=f*p+d*M+m*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qh.makeScale(e,t)),this}rotate(e){return this.premultiply(Qh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qh=new Xt;function Vd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function vo(r,e){return new tg[r](e)}function wo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Hd(){let r=wo("canvas");return r.style.display="block",r}var Xp={};function To(r){r in Xp||(Xp[r]=!0,console.warn(r))}function L0(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var qp=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yp=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ng(){let r={enabled:!0,workingColorSpace:qn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mn&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mn&&(i.r=yo(i.r),i.g=yo(i.g),i.b=yo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ds?bo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return To("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return To("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[qn]:{primaries:e,whitePoint:n,transfer:bo,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:mn,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),r}var nn=ng();function ws(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function yo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var jr,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jr===void 0&&(jr=wo("canvas")),jr.width=e.width,jr.height=e.height;let i=jr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ws(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ws(t[n]/255)*255):t[n]=ws(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ig=0,Xi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ef(i[o].image)):s.push(ef(i[o]))}else s=ef(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ef(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ua.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sg=0,tf=new X,Sn=class r extends Si{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=ai,i=ai,s=pn,o=zn,a=Bn,c=Li,l=r.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=bi(),this.name="",this.source=new Xi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tf).x}get height(){return this.source.getSize(tf).y}get depth(){return this.source.getSize(tf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Wc;Sn.DEFAULT_ANISOTROPY=1;var Qt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(d+1)/2,P=(p+1)/2,G=(h+f)/4,O=(u+x)/4,Q=(m+g)/4;return y>M&&y>P?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=G/n,s=O/n):M>P?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=G/i,s=Q/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=O/s,i=Q/s),this.set(n,i,s,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Sn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xi(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends Sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Su=class extends ci{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Sr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},wr=class extends Sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wu=class extends ci{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new wr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Un=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dl.copy(n.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),Nl.subVectors(this.max,ma),Qr.subVectors(e.a,ma),eo.subVectors(e.b,ma),to.subVectors(e.c,ma),Us.subVectors(eo,Qr),Fs.subVectors(to,eo),or.subVectors(Qr,to);let t=[0,-Us.z,Us.y,0,-Fs.z,Fs.y,0,-or.z,or.y,Us.z,0,-Us.x,Fs.z,0,-Fs.x,or.z,0,-or.x,-Us.y,Us.x,0,-Fs.y,Fs.x,0,-or.y,or.x,0];return!nf(t,Qr,eo,to,Nl)||(t=[1,0,0,0,1,0,0,0,1],!nf(t,Qr,eo,to,Nl))?!1:(Ul.crossVectors(Us,Fs),t=[Ul.x,Ul.y,Ul.z],nf(t,Qr,eo,to,Nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xs=[new X,new X,new X,new X,new X,new X,new X,new X],zi=new X,Dl=new Un,Qr=new X,eo=new X,to=new X,Us=new X,Fs=new X,or=new X,ma=new X,Nl=new X,Ul=new X,ar=new X;function nf(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ar.fromArray(r,s);let a=i.x*Math.abs(ar.x)+i.y*Math.abs(ar.y)+i.z*Math.abs(ar.z),c=e.dot(ar),l=t.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var rg=new Un,ga=new X,sf=new X,Pn=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ga,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(sf)),this.expandByPoint(ga.copy(e.center).sub(sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_s=new X,rf=new X,Fl=new X,Os=new X,of=new X,Ol=new X,af=new X,As=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){rf.copy(e).add(t).multiplyScalar(.5),Fl.copy(t).sub(e).normalize(),Os.copy(this.origin).sub(rf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Fl),a=Os.dot(this.direction),c=-Os.dot(Fl),l=Os.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(rf).addScaledVector(Fl,f),d}intersectSphere(e,t){_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),i=_s.dot(_s)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,n,i,s){of.subVectors(t,e),Ol.subVectors(n,e),af.crossVectors(of,Ol);let o=this.direction.dot(af),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Os.subVectors(this.origin,e);let c=a*this.direction.dot(Ol.crossVectors(Os,Ol));if(c<0)return null;let l=a*this.direction.dot(of.cross(Os));if(l<0||c+l>o)return null;let h=-a*Os.dot(af);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class r{constructor(e,t,n,i,s,o,a,c,l,h,u,f,d,m,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,h,u,f,d,m,x,g)}set(e,t,n,i,s,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/no.setFromMatrixColumn(e,0).length(),s=1/no.setFromMatrixColumn(e,1).length(),o=1/no.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(og,e,ag)}lookAt(e,t,n){let i=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Bs.crossVectors(n,yi),Bs.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Bs.crossVectors(n,yi)),Bs.normalize(),Bl.crossVectors(yi,Bs),i[0]=Bs.x,i[4]=Bl.x,i[8]=yi.x,i[1]=Bs.y,i[5]=Bl.y,i[9]=yi.y,i[2]=Bs.z,i[6]=Bl.z,i[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],y=n[7],M=n[11],P=n[15],G=i[0],O=i[4],Q=i[8],C=i[12],N=i[1],J=i[5],le=i[9],fe=i[13],te=i[2],he=i[6],ae=i[10],Fe=i[14],ye=i[3],nt=i[7],et=i[11],ut=i[15];return s[0]=o*G+a*N+c*te+l*ye,s[4]=o*O+a*J+c*he+l*nt,s[8]=o*Q+a*le+c*ae+l*et,s[12]=o*C+a*fe+c*Fe+l*ut,s[1]=h*G+u*N+f*te+d*ye,s[5]=h*O+u*J+f*he+d*nt,s[9]=h*Q+u*le+f*ae+d*et,s[13]=h*C+u*fe+f*Fe+d*ut,s[2]=m*G+x*N+g*te+p*ye,s[6]=m*O+x*J+g*he+p*nt,s[10]=m*Q+x*le+g*ae+p*et,s[14]=m*C+x*fe+g*Fe+p*ut,s[3]=b*G+y*N+M*te+P*ye,s[7]=b*O+y*J+M*he+P*nt,s[11]=b*Q+y*le+M*ae+P*et,s[15]=b*C+y*fe+M*Fe+P*ut,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*c*u-i*l*u-s*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+s*o*f-i*o*d+i*l*h-s*c*h)+g*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,y=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,M=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,P=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,G=t*b+n*y+i*M+s*P;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/G;return e[0]=b*O,e[1]=(x*f*s-u*g*s-x*i*d+n*g*d+u*i*p-n*f*p)*O,e[2]=(a*g*s-x*c*s+x*i*l-n*g*l-a*i*p+n*c*p)*O,e[3]=(u*c*s-a*f*s-u*i*l+n*f*l+a*i*d-n*c*d)*O,e[4]=y*O,e[5]=(h*g*s-m*f*s+m*i*d-t*g*d-h*i*p+t*f*p)*O,e[6]=(m*c*s-o*g*s-m*i*l+t*g*l+o*i*p-t*c*p)*O,e[7]=(o*f*s-h*c*s+h*i*l-t*f*l-o*i*d+t*c*d)*O,e[8]=M*O,e[9]=(m*u*s-h*x*s-m*n*d+t*x*d+h*n*p-t*u*p)*O,e[10]=(o*x*s-m*a*s+m*n*l-t*x*l-o*n*p+t*a*p)*O,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*O,e[12]=P*O,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*O,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*O,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*O,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,m=s*u,x=o*h,g=o*u,p=a*u,b=c*l,y=c*h,M=c*u,P=n.x,G=n.y,O=n.z;return i[0]=(1-(x+p))*P,i[1]=(d+M)*P,i[2]=(m-y)*P,i[3]=0,i[4]=(d-M)*G,i[5]=(1-(f+p))*G,i[6]=(g+b)*G,i[7]=0,i[8]=(m+y)*O,i[9]=(g-b)*O,i[10]=(1-(f+x))*O,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=no.set(i[0],i[1],i[2]).length(),o=no.set(i[4],i[5],i[6]).length(),a=no.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Vi.copy(this);let l=1/s,h=1/o,u=1/a;return Vi.elements[0]*=l,Vi.elements[1]*=l,Vi.elements[2]*=l,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,t.setFromRotationMatrix(Vi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=mi,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(a===mi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Mr)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=mi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(c)m=1/(o-s),x=o/(o-s);else if(a===mi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Mr)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},no=new X,Vi=new St,og=new X(0,0,0),ag=new X(1,1,1),Bs=new X,Bl=new X,yi=new X,Zp=new St,Kp=new Mn,Qn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cg=0,Jp=new X,io=new Mn,vs=new St,kl=new X,xa=new X,lg=new X,ug=new Mn,$p=new X(1,0,0),jp=new X(0,1,0),Qp=new X(0,0,1),em={type:"added"},hg={type:"removed"},so={type:"childadded",child:null},cf={type:"childremoved",child:null},un=class r extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new X,t=new Qn,n=new Mn,i=new X(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new St},normalMatrix:{value:new Xt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.multiply(io),this}rotateOnWorldAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.premultiply(io),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(jp,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,t){return Jp.copy(e).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(jp,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?kl.copy(e):kl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(xa,kl,this.up):vs.lookAt(kl,xa,this.up),this.quaternion.setFromRotationMatrix(vs),i&&(vs.extractRotation(i.matrixWorld),io.setFromRotationMatrix(vs),this.quaternion.premultiply(io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(em),so.child=e,this.dispatchEvent(so),so.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hg),cf.child=e,this.dispatchEvent(cf),cf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(em),so.child=e,this.dispatchEvent(so),so.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};un.DEFAULT_UP=new X(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=new X,ys=new X,lf=new X,Ms=new X,ro=new X,oo=new X,tm=new X,uf=new X,hf=new X,ff=new X,df=new Qt,pf=new Qt,mf=new Qt,Wi=class r{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hi.subVectors(e,t),i.cross(Hi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Hi.subVectors(i,t),ys.subVectors(n,t),lf.subVectors(e,t);let o=Hi.dot(Hi),a=Hi.dot(ys),c=Hi.dot(lf),l=ys.dot(ys),h=ys.dot(lf),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,Ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ms.x),c.addScaledVector(o,Ms.y),c.addScaledVector(a,Ms.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return df.setScalar(0),pf.setScalar(0),mf.setScalar(0),df.fromBufferAttribute(e,t),pf.fromBufferAttribute(e,n),mf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(df,s.x),o.addScaledVector(pf,s.y),o.addScaledVector(mf,s.z),o}static isFrontFacing(e,t,n,i){return Hi.subVectors(n,t),ys.subVectors(e,t),Hi.cross(ys).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Hi.cross(ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;ro.subVectors(i,n),oo.subVectors(s,n),uf.subVectors(e,n);let c=ro.dot(uf),l=oo.dot(uf);if(c<=0&&l<=0)return t.copy(n);hf.subVectors(e,i);let h=ro.dot(hf),u=oo.dot(hf);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ro,o);ff.subVectors(e,s);let d=ro.dot(ff),m=oo.dot(ff);if(m>=0&&d<=m)return t.copy(s);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(oo,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return tm.subVectors(s,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(tm,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(ro,o).addScaledVector(oo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},D0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},zl={h:0,s:0,l:0};function gf(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nn.workingColorSpace){return this.r=e,this.g=t,this.b=n,nn.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nn.workingColorSpace){if(e=zd(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=gf(o,s,e+1/3),this.g=gf(o,s,e),this.b=gf(o,s,e-1/3)}return nn.colorSpaceToWorking(this,i),this}setStyle(e,t=Nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=D0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return nn.workingToColorSpace($n.copy(this),e),Math.round(zt($n.r*255,0,255))*65536+Math.round(zt($n.g*255,0,255))*256+Math.round(zt($n.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nn.workingColorSpace){nn.workingToColorSpace($n.copy(this),t);let n=$n.r,i=$n.g,s=$n.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nn.workingColorSpace){return nn.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Nn){nn.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,i=$n.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ks),this.setHSL(ks.h+e,ks.s+t,ks.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ks),e.getHSL(zl);let n=Ia(ks.h,zl.h,t),i=Ia(ks.s,zl.s,t),s=Ia(ks.l,zl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new ft;ft.NAMES=D0;var fg=0,En=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Xs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Na,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Na&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zn=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ss=dg();function dg(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function pi(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=zt(r,-65504,65504),Ss.floatView[0]=r;let e=Ss.uint32View[0],t=e>>23&511;return Ss.baseTable[t]+((e&8388607)>>Ss.shiftTable[t])}function Ea(r){let e=r>>10;return Ss.uint32View[0]=Ss.mantissaTable[Ss.offsetTable[e]+(r&1023)]+Ss.exponentTable[e],Ss.floatView[0]}var Tu=class{static toHalfFloat(e){return pi(e)}static fromHalfFloat(e){return Ea(e)}},Fn=new X,Vl=new Ve,pg=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=So,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vl.fromBufferAttribute(this,t),Vl.applyMatrix3(e),this.setXY(t,Vl.x,Vl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix3(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==So&&(e.usage=this.usage),e}},Au=class extends Wt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Eu=class extends Wt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Ru=class extends Wt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Cu=class extends Wt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Eo=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Iu=class extends Wt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ro=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Pu=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Ea(this.array[e*this.itemSize]);return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=pi(t),this}getY(e){let t=Ea(this.array[e*this.itemSize+1]);return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=pi(t),this}getZ(e){let t=Ea(this.array[e*this.itemSize+2]);return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=pi(t),this}getW(e){let t=Ea(this.array[e*this.itemSize+3]);return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=pi(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=pi(t),this.array[e+1]=pi(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),i=Zt(i,this.array)),this.array[e+0]=pi(t),this.array[e+1]=pi(n),this.array[e+2]=pi(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=pi(t),this.array[e+1]=pi(n),this.array[e+2]=pi(i),this.array[e+3]=pi(s),this}},at=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},mg=0,Ri=new St,xf=new un,ao=new X,Mi=new Un,_a=new Un,Wn=new X,Lt=class r extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?Ro:Eo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return xf.lookAt(e),xf.updateMatrix(),this.applyMatrix4(xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Mi.setFromBufferAttribute(s),this.morphTargetsRelative?(Wn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Wn),Wn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Wn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(Wn.addVectors(Mi.min,_a.min),Mi.expandByPoint(Wn),Wn.addVectors(Mi.max,_a.max),Mi.expandByPoint(Wn)):(Mi.expandByPoint(_a.min),Mi.expandByPoint(_a.max))}Mi.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Wn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Wn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wn.fromBufferAttribute(a,l),c&&(ao.fromBufferAttribute(e,l),Wn.add(ao)),i=Math.max(i,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let Q=0;Q<n.count;Q++)a[Q]=new X,c[Q]=new X;let l=new X,h=new X,u=new X,f=new Ve,d=new Ve,m=new Ve,x=new X,g=new X;function p(Q,C,N){l.fromBufferAttribute(n,Q),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),f.fromBufferAttribute(s,Q),d.fromBufferAttribute(s,C),m.fromBufferAttribute(s,N),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let J=1/(d.x*m.y-m.x*d.y);isFinite(J)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(J),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(J),a[Q].add(x),a[C].add(x),a[N].add(x),c[Q].add(g),c[C].add(g),c[N].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let Q=0,C=b.length;Q<C;++Q){let N=b[Q],J=N.start,le=N.count;for(let fe=J,te=J+le;fe<te;fe+=3)p(e.getX(fe+0),e.getX(fe+1),e.getX(fe+2))}let y=new X,M=new X,P=new X,G=new X;function O(Q){P.fromBufferAttribute(i,Q),G.copy(P);let C=a[Q];y.copy(C),y.sub(P.multiplyScalar(P.dot(C))).normalize(),M.crossVectors(G,C);let J=M.dot(c[Q])<0?-1:1;o.setXYZW(Q,y.x,y.y,y.z,J)}for(let Q=0,C=b.length;Q<C;++Q){let N=b[Q],J=N.start,le=N.count;for(let fe=J,te=J+le;fe<te;fe+=3)O(e.getX(fe+0)),O(e.getX(fe+1)),O(e.getX(fe+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new X,s=new X,o=new X,a=new X,c=new X,l=new X,h=new X,u=new X;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nm=new St,cr=new As,Hl=new Pn,im=new X,Gl=new X,Wl=new X,Xl=new X,_f=new X,ql=new X,sm=new X,Yl=new X,Kt=class extends un{constructor(e=new Lt,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ql.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(_f.fromBufferAttribute(u,e),o?ql.addScaledVector(_f,h):ql.addScaledVector(_f.sub(t),h))}t.add(ql)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(s),cr.copy(e.ray).recast(e.near),!(Hl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Hl,im)===null||cr.origin.distanceToSquared(im)>(e.far-e.near)**2))&&(nm.copy(s).invert(),cr.copy(e.ray).applyMatrix4(nm),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=b,P=y;M<P;M+=3){let G=a.getX(M),O=a.getX(M+1),Q=a.getX(M+2);i=Zl(this,p,e,n,l,h,u,G,O,Q),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);i=Zl(this,o,e,n,l,h,u,b,y,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=b,P=y;M<P;M+=3){let G=M,O=M+1,Q=M+2;i=Zl(this,p,e,n,l,h,u,G,O,Q),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=g,y=g+1,M=g+2;i=Zl(this,o,e,n,l,h,u,b,y,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function gg(r,e,t,n,i,s,o,a){let c;if(e.side===ti?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===Ii,a),c===null)return null;Yl.copy(a),Yl.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Yl);return l<t.near||l>t.far?null:{distance:l,point:Yl.clone(),object:r}}function Zl(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,Gl),r.getVertexPosition(c,Wl),r.getVertexPosition(l,Xl);let h=gg(r,e,t,n,Gl,Wl,Xl,sm);if(h){let u=new X;Wi.getBarycoord(sm,Gl,Wl,Xl,u),i&&(h.uv=Wi.getInterpolatedAttribute(i,a,c,l,u,new Ve)),s&&(h.uv1=Wi.getInterpolatedAttribute(s,a,c,l,u,new Ve)),o&&(h.normal=Wi.getInterpolatedAttribute(o,a,c,l,u,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new X,materialIndex:0};Wi.getNormal(Gl,Wl,Xl,f.normal),h.face=f,h.barycoord=u}return h}var Js=class r extends Lt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function m(x,g,p,b,y,M,P,G,O,Q,C){let N=M/O,J=P/Q,le=M/2,fe=P/2,te=G/2,he=O+1,ae=Q+1,Fe=0,ye=0,nt=new X;for(let et=0;et<ae;et++){let ut=et*J-fe;for(let Nt=0;Nt<he;Nt++){let Rt=Nt*N-le;nt[x]=Rt*b,nt[g]=ut*y,nt[p]=te,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[g]=0,nt[p]=G>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Nt/O),u.push(1-et/Q),Fe+=1}}for(let et=0;et<Q;et++)for(let ut=0;ut<O;ut++){let Nt=f+ut+he*et,Rt=f+ut+he*(et+1),Ut=f+(ut+1)+he*(et+1),Ot=f+(ut+1)+he*et;c.push(Nt,Rt,Ot),c.push(Rt,Ut,Ot),ye+=6}a.addGroup(d,ye,C),d+=ye,f+=Fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ni(r){let e={};for(let t=0;t<r.length;t++){let n=Xr(r[t]);for(let i in n)e[i]=n[i]}return e}function xg(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Gd(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nn.workingColorSpace}var Wd={clone:Xr,merge:ni},_g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ar=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zs=new X,rm=new Ve,om=new Ve,bn=class extends Ar{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,rm,om),t.subVectors(om,rm)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},co=-90,lo=1,Fa=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new bn(co,lo,e,t);i.layers=this.layers,this.add(i);let s=new bn(co,lo,e,t);s.layers=this.layers,this.add(s);let o=new bn(co,lo,e,t);o.layers=this.layers,this.add(o);let a=new bn(co,lo,e,t);a.layers=this.layers,this.add(a);let c=new bn(co,lo,e,t);c.layers=this.layers,this.add(c);let l=new bn(co,lo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},$s=class extends Sn{constructor(e=[],t=fs,n,i,s,o,a,c,l,h){super(e,t,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oa=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new $s(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Js(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:us});s.uniforms.tEquirect.value=t;let o=new Kt(i,s),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=pn),new Fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Tn=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ba=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ft(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ka=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ss=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=So,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ri=new X,Yi=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),i=Zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Co=class extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uo,va=new X,ho=new X,fo=new X,po=new Ve,ya=new Ve,N0=new St,Kl=new X,Ma=new X,Jl=new X,am=new Ve,vf=new Ve,cm=new Ve,za=class extends un{constructor(e=new Co){if(super(),this.isSprite=!0,this.type="Sprite",uo===void 0){uo=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ss(t,5);uo.setIndex([0,1,2,0,2,3]),uo.setAttribute("position",new Yi(n,3,0,!1)),uo.setAttribute("uv",new Yi(n,2,3,!1))}this.geometry=uo,this.material=e,this.center=new Ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),N0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-fo.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;$l(Kl.set(-.5,-.5,0),fo,o,ho,i,s),$l(Ma.set(.5,-.5,0),fo,o,ho,i,s),$l(Jl.set(.5,.5,0),fo,o,ho,i,s),am.set(0,0),vf.set(1,0),cm.set(1,1);let a=e.ray.intersectTriangle(Kl,Ma,Jl,!1,va);if(a===null&&($l(Ma.set(-.5,.5,0),fo,o,ho,i,s),vf.set(0,1),a=e.ray.intersectTriangle(Kl,Jl,Ma,!1,va),a===null))return;let c=e.ray.origin.distanceTo(va);c<e.near||c>e.far||t.push({distance:c,point:va.clone(),uv:Wi.getInterpolation(va,Kl,Ma,Jl,am,vf,cm,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $l(r,e,t,n,i,s){po.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(ya.x=s*po.x-i*po.y,ya.y=i*po.x+s*po.y):ya.copy(po),r.copy(e),r.x+=ya.x,r.y+=ya.y,r.applyMatrix4(N0)}var jl=new X,lm=new X,Va=class extends un{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){jl.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(jl);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){jl.setFromMatrixPosition(e.matrixWorld),lm.setFromMatrixPosition(this.matrixWorld);let n=jl.distanceTo(lm)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},um=new X,hm=new Qt,fm=new Qt,Mg=new X,dm=new St,Ql=new X,yf=new Pn,pm=new St,Mf=new As,Rr=class extends Kt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mu,this.bindMatrix=new St,this.bindMatrixInverse=new St,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ql),this.boundingBox.expandByPoint(Ql)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ql),this.boundingSphere.expandByPoint(Ql)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yf.copy(this.boundingSphere),yf.applyMatrix4(i),e.ray.intersectsSphere(yf)!==!1&&(pm.copy(i).invert(),Mf.copy(e.ray).applyMatrix4(pm),!(this.boundingBox!==null&&Mf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;hm.fromBufferAttribute(i.attributes.skinIndex,e),fm.fromBufferAttribute(i.attributes.skinWeight,e),um.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=fm.getComponent(s);if(o!==0){let a=hm.getComponent(s);dm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Mg.copy(um).applyMatrix4(dm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},js=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},On=class extends Sn{constructor(e=null,t=1,n=1,i,s,o,a,c,l=An,h=An,u,f){super(null,o,a,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mm=new St,bg=new St,Cr=class r{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new St)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new St;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:bg;mm.multiplyMatrices(a,t[s]),mm.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new On(t,e,e,Bn,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new js),this.bones.push(o),this.boneInverses.push(new St().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},gi=class extends Wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mo=new St,gm=new St,eu=[],xm=new Un,Sg=new St,ba=new Kt,Sa=new Pn,xi=class extends Kt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),xm.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(xm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),Sa.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),e.ray.intersectsSphere(Sa)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,mo),gm.multiplyMatrices(n,mo),ba.matrixWorld=gm,ba.raycast(e,eu);for(let o=0,a=eu.length;o<a;o++){let c=eu[o];c.instanceId=s,c.object=this,t.push(c)}eu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new On(new Float32Array(i*this.count),i,this.count,Zc,Yn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bf=new X,wg=new X,Tg=new Xt,Gi=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=bf.subVectors(n,t).cross(wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tg.getNormalMatrix(e),i=this.coplanarPoint(bf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},lr=new Pn,Ag=new Ve(.5,.5),tu=new X,Rs=class{constructor(e=new Gi,t=new Gi,n=new Gi,i=new Gi,s=new Gi,o=new Gi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],x=s[9],g=s[10],p=s[11],b=s[12],y=s[13],M=s[14],P=s[15];if(i[0].setComponents(l-o,d-h,p-m,P-b).normalize(),i[1].setComponents(l+o,d+h,p+m,P+b).normalize(),i[2].setComponents(l+a,d+u,p+x,P+y).normalize(),i[3].setComponents(l-a,d-u,p-x,P-y).normalize(),n)i[4].setComponents(c,f,g,M).normalize(),i[5].setComponents(l-c,d-f,p-g,P-M).normalize();else if(i[4].setComponents(l-c,d-f,p-g,P-M).normalize(),t===mi)i[5].setComponents(l+c,d+f,p+g,P+M).normalize();else if(t===Mr)i[5].setComponents(c,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let t=Ag.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(tu.x=i.normal.x>0?e.max.x:e.min.x,tu.y=i.normal.y>0?e.max.y:e.min.y,tu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(tu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ts=new St,ns=new Rs,Ha=class r{constructor(){this.coordinateSystem=mi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(ts.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ns.setFromProjectionMatrix(ts,i.coordinateSystem,i.reversedDepth),ns.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(ts.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ns.setFromProjectionMatrix(ts,i.coordinateSystem,i.reversedDepth),ns.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(ts.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ns.setFromProjectionMatrix(ts,i.coordinateSystem,i.reversedDepth),ns.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(ts.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ns.setFromProjectionMatrix(ts,i.coordinateSystem,i.reversedDepth),ns.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(ts.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ns.setFromProjectionMatrix(ts,i.coordinateSystem,i.reversedDepth),ns.containsPoint(e))return!0}return!1}clone(){return new r}};function Sf(r,e){return r-e}function Eg(r,e){return r.z-e.z}function Rg(r,e){return e.z-r.z}var Of=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},di=new St,Cg=new ft(1,1,1),_m=new Rs,Ig=new Ha,nu=new Un,ur=new Pn,wa=new X,vm=new X,Pg=new X,wf=new Of,jn=new Kt,iu=[];function Lg(r,e,t=0){let n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let o=0;o<n;o++)e.setComponent(s+t,o,r.getComponent(s,o))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function hr(r,e){if(r.constructor!==e.constructor){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{let t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}var Ga=class extends Kt{constructor(e,t,n=t*2,i){super(new Lt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new On(t,e,e,Bn,Yn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new On(t,e,e,ea,Di);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new On(t,e,e,Bn,Yn);n.colorSpace=nn.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(n*c),u=new Wt(h,c,l);t.setAttribute(s,u)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Wt(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,di),this.getBoundingBoxAt(s,nu).applyMatrix4(di),e.union(nu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,di),this.getBoundingSphereAt(s,ur).applyMatrix4(di),e.union(ur)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Sf),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;di.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(Cg.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Sf),c=this._availableGeometryIds.shift(),s[c]=i):(c=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);Lg(u,f,c);let d=u.itemSize;for(let m=u.count,x=l;m<x;m++){let g=c+m;for(let p=0;p<d;p++)f.setComponent(g,p,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)s.setX(h+f,c+o.getX(f));for(let f=o.count,d=u;f<d;f++)s.setX(h+f,c);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=i[o],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=l,d=s.index,m=d.array,x=e-u;for(let g=h;g<h+f;g++)m[g]=m[g]+x;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,f=s.attributes;for(let d in f){let m=f[d],{array:x,itemSize:g}=m;x.copyWithin(e*g,h*g,(h+u)*g),m.addUpdateRange(e*g,u*g)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new Un,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let h=c;o&&(h=o.getX(h)),s.expandByPoint(wa.fromBufferAttribute(a,h))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new Pn;this.getBoundingBoxAt(e,nu),nu.getCenter(s.center);let o=n.index,a=n.attributes.position,c=0;for(let l=i.start,h=i.start+i.count;l<h;l++){let u=l;o&&(u=o.getX(u)),wa.fromBufferAttribute(a,u),c=Math.max(c,s.center.distanceToSquared(wa))}s.radius=Math.sqrt(c),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Sf);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);hr(this._multiDrawCounts,i),hr(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),hr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),hr(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),hr(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Lt,this._initializeGeometry(s));let o=this.geometry;s.index&&hr(s.index.array,o.index.array);for(let a in s.attributes)hr(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,o=this.geometry;jn.material=this.material,jn.geometry.index=o.index,jn.geometry.attributes=o.attributes,jn.geometry.boundingBox===null&&(jn.geometry.boundingBox=new Un),jn.geometry.boundingSphere===null&&(jn.geometry.boundingSphere=new Pn);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,h=i[l];jn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,jn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,jn.geometry.boundingBox),this.getBoundingSphereAt(l,jn.geometry.boundingSphere),jn.raycast(e,iu);for(let u=0,f=iu.length;u<f;u++){let d=iu[u];d.object=this,d.batchId=a,t.push(d)}iu.length=0}jn.material=null,jn.geometry.index=null,jn.geometry.attributes={},jn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data,x=n.isArrayCamera?Ig:_m;f&&!n.isArrayCamera&&(di.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),_m.setFromProjectionMatrix(di,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){di.copy(this.matrixWorld).invert(),wa.setFromMatrixPosition(n.matrixWorld).applyMatrix4(di),vm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(di);for(let y=0,M=c.length;y<M;y++)if(c[y].visible&&c[y].active){let P=c[y].geometryIndex;this.getMatrixAt(y,di),this.getBoundingSphereAt(P,ur).applyMatrix4(di);let G=!1;if(f&&(G=!x.intersectsSphere(ur,n)),!G){let O=u[P],Q=Pg.subVectors(ur.center,wa).dot(vm);wf.push(O.start,O.count,Q,y)}}let p=wf.list,b=this.customSort;b===null?p.sort(s.transparent?Rg:Eg):b.call(this,p,n);for(let y=0,M=p.length;y<M;y++){let P=p[y];l[g]=P.start*a,h[g]=P.count,m[g]=P.index,g++}wf.reset()}else for(let p=0,b=c.length;p<b;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,M=!1;if(f&&(this.getMatrixAt(p,di),this.getBoundingSphereAt(y,ur).applyMatrix4(di),M=!x.intersectsSphere(ur,n)),!M){let P=u[y];l[g]=P.start*a,h[g]=P.count,m[g]=p,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,o){this.onBeforeRender(e,null,i,s,o)}},kn=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lu=new X,Du=new X,ym=new St,Ta=new As,su=new Pn,Tf=new X,Mm=new X,wi=class extends un{constructor(e=new Lt,t=new kn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Lu.fromBufferAttribute(t,i-1),Du.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Lu.distanceTo(Du);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(i),su.radius+=s,e.ray.intersectsSphere(su)===!1)return;ym.copy(i).invert(),Ta.copy(e.ray).applyMatrix4(ym);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),b=h.getX(x+1),y=ru(this,e,Ta,c,p,b,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=ru(this,e,Ta,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=ru(this,e,Ta,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ru(this,e,Ta,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ru(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Lu.fromBufferAttribute(a,i),Du.fromBufferAttribute(a,s),t.distanceSqToSegment(Lu,Du,Tf,Mm)>n)return;Tf.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Tf);if(!(l<e.near||l>e.far))return{distance:l,point:Mm.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var bm=new X,Sm=new X,li=class extends wi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)bm.fromBufferAttribute(t,i),Sm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bm.distanceTo(Sm);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ir=class extends wi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qs=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wm=new St,Bf=new As,ou=new Pn,au=new X,Pr=class extends un{constructor(e=new Lt,t=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ou.copy(n.boundingSphere),ou.applyMatrix4(i),ou.radius+=s,e.ray.intersectsSphere(ou)===!1)return;wm.copy(i).invert(),Bf.copy(e.ray).applyMatrix4(wm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);au.fromBufferAttribute(u,g),Tm(au,g,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)au.fromBufferAttribute(u,m),Tm(au,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Tm(r,e,t,n,i,s,o){let a=Bf.distanceSqToPoint(r);if(a<t){let c=new X;Bf.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Wa=class extends Sn{constructor(e,t,n,i,s=pn,o=pn,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Nu=class extends Wa{constructor(e,t,n,i,s,o,a,c){super({},e,t,n,i,s,o,a,c),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Uu=class extends Sn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=An,this.minFilter=An,this.generateMipmaps=!1,this.needsUpdate=!0}},Lr=class extends Sn{constructor(e,t,n,i,s,o,a,c,l,h,u,f){super(null,o,a,c,l,h,i,s,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Fu=class extends Lr{constructor(e,t,n,i,s,o){super(e,t,n,s,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=ai,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ou=class extends Lr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,fs),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},er=class extends Sn{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},tr=class extends Sn{constructor(e,t,n=Di,i,s,o,a=An,c=An,l,h=yr,u=1){if(h!==yr&&h!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Io=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xa=class r extends Lt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+s,x=i+1,g=new X,p=new X;for(let b=0;b<=m;b++){let y=0,M=0,P=0,G=0;if(b<=n){let C=b/n,N=C*Math.PI/2;M=-h-e*Math.cos(N),P=e*Math.sin(N),G=-e*Math.cos(N),y=C*u}else if(b<=n+s){let C=(b-n)/s;M=-h+C*t,P=e,G=0,y=u+C*f}else{let C=(b-n-s)/n,N=C*Math.PI/2;M=h+e*Math.sin(N),P=e*Math.cos(N),G=e*Math.sin(N),y=u+f+C*u}let O=Math.max(0,Math.min(1,y/d)),Q=0;b===0?Q=.5/i:b===m&&(Q=-.5/i);for(let C=0;C<=i;C++){let N=C/i,J=N*Math.PI*2,le=Math.sin(J),fe=Math.cos(J);p.x=-P*fe,p.y=M,p.z=P*le,a.push(p.x,p.y,p.z),g.set(-P*fe,G,P*le),g.normalize(),c.push(g.x,g.y,g.z),l.push(N+Q,O)}if(b>0){let C=(b-1)*x;for(let N=0;N<i;N++){let J=C+N,le=C+N+1,fe=b*x+N,te=b*x+N+1;o.push(J,le,fe),o.push(le,te,fe)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},qa=class r extends Lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new X,h=new Ve;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Po=class r extends Lt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;b(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function b(){let M=new X,P=new X,G=0,O=(t-e)/n;for(let Q=0;Q<=s;Q++){let C=[],N=Q/s,J=N*(t-e)+e;for(let le=0;le<=i;le++){let fe=le/i,te=fe*c+a,he=Math.sin(te),ae=Math.cos(te);P.x=J*he,P.y=-N*n+g,P.z=J*ae,u.push(P.x,P.y,P.z),M.set(he,O,ae).normalize(),f.push(M.x,M.y,M.z),d.push(fe,1-N),C.push(m++)}x.push(C)}for(let Q=0;Q<i;Q++)for(let C=0;C<s;C++){let N=x[C][Q],J=x[C+1][Q],le=x[C+1][Q+1],fe=x[C][Q+1];(e>0||C!==0)&&(h.push(N,J,fe),G+=3),(t>0||C!==s-1)&&(h.push(J,le,fe),G+=3)}l.addGroup(p,G,0),p+=G}function y(M){let P=m,G=new Ve,O=new X,Q=0,C=M===!0?e:t,N=M===!0?1:-1;for(let le=1;le<=i;le++)u.push(0,g*N,0),f.push(0,N,0),d.push(.5,.5),m++;let J=m;for(let le=0;le<=i;le++){let te=le/i*c+a,he=Math.cos(te),ae=Math.sin(te);O.x=C*ae,O.y=g*N,O.z=C*he,u.push(O.x,O.y,O.z),f.push(0,N,0),G.x=he*.5+.5,G.y=ae*.5*N+.5,d.push(G.x,G.y),m++}for(let le=0;le<i;le++){let fe=P+le,te=J+le;M===!0?h.push(te,te+1,fe):h.push(te+1,te,fe),Q+=3}l.addGroup(p,Q,M===!0?1:2),p+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lo=class r extends Po{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class r extends Lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new X,M=new X,P=new X;for(let G=0;G<t.length;G+=3)d(t[G+0],y),d(t[G+1],M),d(t[G+2],P),c(y,M,P,b)}function c(b,y,M,P){let G=P+1,O=[];for(let Q=0;Q<=G;Q++){O[Q]=[];let C=b.clone().lerp(M,Q/G),N=y.clone().lerp(M,Q/G),J=G-Q;for(let le=0;le<=J;le++)le===0&&Q===G?O[Q][le]=C:O[Q][le]=C.clone().lerp(N,le/J)}for(let Q=0;Q<G;Q++)for(let C=0;C<2*(G-Q)-1;C++){let N=Math.floor(C/2);C%2===0?(f(O[Q][N+1]),f(O[Q+1][N]),f(O[Q][N])):(f(O[Q][N+1]),f(O[Q+1][N+1]),f(O[Q+1][N]))}}function l(b){let y=new X;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(b),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function h(){let b=new X;for(let y=0;y<s.length;y+=3){b.x=s[y+0],b.y=s[y+1],b.z=s[y+2];let M=g(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;o.push(M,1-P)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let y=o[b+0],M=o[b+2],P=o[b+4],G=Math.max(y,M,P),O=Math.min(y,M,P);G>.9&&O<.1&&(y<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,y){let M=b*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function m(){let b=new X,y=new X,M=new X,P=new X,G=new Ve,O=new Ve,Q=new Ve;for(let C=0,N=0;C<s.length;C+=9,N+=6){b.set(s[C+0],s[C+1],s[C+2]),y.set(s[C+3],s[C+4],s[C+5]),M.set(s[C+6],s[C+7],s[C+8]),G.set(o[N+0],o[N+1]),O.set(o[N+2],o[N+3]),Q.set(o[N+4],o[N+5]),P.copy(b).add(y).add(M).divideScalar(3);let J=g(P);x(G,N+0,b,J),x(O,N+2,y,J),x(Q,N+4,M,J)}}function x(b,y,M,P){P<0&&b.x===1&&(o[y]=b.x-1),M.x===0&&M.z===0&&(o[y]=P/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Ya=class r extends Cs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cu=new X,lu=new X,Af=new X,uu=new Wi,Za=class extends Lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(vr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=uu;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),uu.getNormal(Af),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let y=(b+1)%3,M=u[b],P=u[y],G=uu[h[b]],O=uu[h[y]],Q=`${M}_${P}`,C=`${P}_${M}`;C in f&&f[C]?(Af.dot(f[C].normal)<=s&&(d.push(G.x,G.y,G.z),d.push(O.x,O.y,O.z)),f[C]=null):Q in f||(f[Q]={index0:l[b],index1:l[y],normal:Af.clone()})}}for(let m in f)if(f[m]){let{index0:x,index1:g}=f[m];cu.fromBufferAttribute(a,x),lu.fromBufferAttribute(a,g),d.push(cu.x,cu.y,cu.z),d.push(lu.x,lu.y,lu.z)}this.setAttribute("position",new at(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),c=t||(o.isVector2?new Ve:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,i=[],s=[],o=[],a=new X,c=new St;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new X)}s[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(zt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(zt(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dr=class extends _i{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ve){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ka=class extends Dr{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xd(){let r=0,e=0,t=0,n=0;function i(s,o,a,c){r=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var hu=new X,Ef=new Xd,Rf=new Xd,Cf=new Xd,rs=class extends _i{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new X){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(hu.subVectors(i[0],i[1]).add(i[0]),l=hu);let u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(hu.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=hu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ef.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Rf.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Cf.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ef.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Rf.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Cf.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ef.calc(c),Rf.calc(c),Cf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new X().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Am(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,c=r*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*r+t}function Dg(r,e){let t=1-r;return t*t*e}function Ng(r,e){return 2*(1-r)*r*e}function Ug(r,e){return r*r*e}function Pa(r,e,t,n){return Dg(r,e)+Ng(r,t)+Ug(r,n)}function Fg(r,e){let t=1-r;return t*t*t*e}function Og(r,e){let t=1-r;return 3*t*t*r*e}function Bg(r,e){return 3*(1-r)*r*r*e}function kg(r,e){return r*r*r*e}function La(r,e,t,n,i){return Fg(r,e)+Og(r,t)+Bg(r,n)+kg(r,i)}var Do=class extends _i{constructor(e=new Ve,t=new Ve,n=new Ve,i=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ve){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(La(e,i.x,s.x,o.x,a.x),La(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ja=class extends _i{constructor(e=new X,t=new X,n=new X,i=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new X){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(La(e,i.x,s.x,o.x,a.x),La(e,i.y,s.y,o.y,a.y),La(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends _i{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends _i{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends _i{constructor(e=new Ve,t=new Ve,n=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ve){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Pa(e,i.x,s.x,o.x),Pa(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends _i{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Pa(e,i.x,s.x,o.x),Pa(e,i.y,s.y,o.y),Pa(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Am(a,c.x,l.x,h.x,u.x),Am(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ve().fromArray(i))}return this}},Bu=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:rs,CubicBezierCurve:Do,CubicBezierCurve3:Ja,EllipseCurve:Dr,LineCurve:No,LineCurve3:$a,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Fo,SplineCurve:Oo}),ja=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Bu[i.type]().fromJSON(i))}return this}},Nr=class extends ja{constructor(e){super(),this.type="Path",this.currentPoint=new Ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new No(this.currentPoint.clone(),new Ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Uo(this.currentPoint.clone(),new Ve(e,t),new Ve(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Do(this.currentPoint.clone(),new Ve(e,t),new Ve(n,i),new Ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Oo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,o,a,c),this}absellipse(e,t,n,i,s,o,a,c){let l=new Dr(e,t,n,i,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},is=class extends Nr{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Nr().fromJSON(i))}return this}};function zg(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=U0(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Xg(r,e,s,t)),r.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=r[f],m=r[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Qa(s,o,t,a,c,l,0),o}function U0(r,e,t,n,i){let s;if(i===nx(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Em(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Em(o/n|0,r[o],r[o+1],s);return s&&Bo(s,s.next)&&(tc(s),s=s.next),s}function Ur(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Bo(t,t.next)||wn(t.prev,t,t.next)===0)){if(tc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qa(r,e,t,n,i,s,o){if(!r)return;!o&&s&&Jg(r,n,i,s);let a=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?Hg(r,n,i,s):Vg(r)){e.push(c.i,r.i,l.i),tc(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=Gg(Ur(r),e),Qa(r,e,t,n,i,s,2)):o===2&&Wg(r,e,t,n,i,s):Qa(Ur(r),e,t,n,i,s,1);break}}}function Vg(r){let e=r.prev,t=r,n=r.next;if(wn(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,s,o),u=Math.min(a,c,l),f=Math.max(i,s,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ra(i,a,s,c,o,l,m.x,m.y)&&wn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hg(r,e,t,n){let i=r.prev,s=r,o=r.next;if(wn(i,s,o)>=0)return!1;let a=i.x,c=s.x,l=o.x,h=i.y,u=s.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=kf(d,m,e,t,n),b=kf(x,g,e,t,n),y=r.prevZ,M=r.nextZ;for(;y&&y.z>=p&&M&&M.z<=b;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ra(a,h,c,u,l,f,y.x,y.y)&&wn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&Ra(a,h,c,u,l,f,M.x,M.y)&&wn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ra(a,h,c,u,l,f,y.x,y.y)&&wn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=b;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&Ra(a,h,c,u,l,f,M.x,M.y)&&wn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Gg(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Bo(n,i)&&O0(n,t,t.next,i)&&ec(n,i)&&ec(i,n)&&(e.push(n.i,t.i,i.i),tc(t),tc(t.next),t=r=i),t=t.next}while(t!==r);return Ur(t)}function Wg(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qg(o,a)){let c=B0(o,a);o=Ur(o,o.next),c=Ur(c,c.next),Qa(o,e,t,n,i,s,0),Qa(c,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Xg(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:r.length,l=U0(r,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(jg(l))}i.sort(qg);for(let s=0;s<i.length;s++)t=Yg(i[s],t);return t}function qg(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Yg(r,e){let t=Zg(r,e);if(!t)return e;let n=B0(t,r);return Ur(n,n.next),Ur(t,t.next)}function Zg(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(Bo(r,t))return t;do{if(Bo(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&F0(i<l?n:s,i,c,l,i<l?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ec(t,r)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Kg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Kg(r,e){return wn(r.prev,r,e.prev)<0&&wn(e.next,r,r.next)<0}function Jg(r,e,t,n){let i=r;do i.z===0&&(i.z=kf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,$g(i)}function $g(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function kf(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function jg(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function F0(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function Ra(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&F0(r,e,t,n,i,s,o,a)}function Qg(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!ex(r,e)&&(ec(r,e)&&ec(e,r)&&tx(r,e)&&(wn(r.prev,r,e.prev)||wn(r,e.prev,e))||Bo(r,e)&&wn(r.prev,r,r.next)>0&&wn(e.prev,e,e.next)>0)}function wn(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Bo(r,e){return r.x===e.x&&r.y===e.y}function O0(r,e,t,n){let i=du(wn(r,e,t)),s=du(wn(r,e,n)),o=du(wn(t,n,r)),a=du(wn(t,n,e));return!!(i!==s&&o!==a||i===0&&fu(r,t,e)||s===0&&fu(r,n,e)||o===0&&fu(t,r,n)||a===0&&fu(t,e,n))}function fu(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function du(r){return r>0?1:r<0?-1:0}function ex(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&O0(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function ec(r,e){return wn(r.prev,r,r.next)<0?wn(r,e,r.next)>=0&&wn(r,r.prev,e)>=0:wn(r,e,r.prev)<0||wn(r,r.next,e)<0}function tx(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function B0(r,e){let t=zf(r.i,r.x,r.y),n=zf(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Em(r,e,t,n){let i=zf(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function tc(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function zf(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nx(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Vf=class{static triangulate(e,t,n=2){return zg(e,t,n)}},Ci=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Rm(e),Cm(n,e);let o=e.length;t.forEach(Rm);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Cm(n,t[c]);let a=Vf.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Rm(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Cm(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var nc=class r extends Lt{constructor(e=new is([new Ve(.5,.5),new Ve(-.5,.5),new Ve(-.5,-.5),new Ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:ix,y,M=!1,P,G,O,Q;p&&(y=p.getSpacedPoints(h),M=!0,f=!1,P=p.computeFrenetFrames(h,!1),G=new X,O=new X,Q=new X),f||(g=0,d=0,m=0,x=0);let C=a.extractPoints(l),N=C.shape,J=C.holes;if(!Ci.isClockWise(N)){N=N.reverse();for(let Ee=0,Le=J.length;Ee<Le;Ee++){let Re=J[Ee];Ci.isClockWise(Re)&&(J[Ee]=Re.reverse())}}function fe(Ee){let Re=10000000000000001e-36,Te=Ee[0];for(let Ke=1;Ke<=Ee.length;Ke++){let He=Ke%Ee.length,it=Ee[He],ht=it.x-Te.x,Ct=it.y-Te.y,W=ht*ht+Ct*Ct,w=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(Te.x),Math.abs(Te.y)),ue=Re*w*w;if(W<=ue){Ee.splice(He,1),Ke--;continue}Te=it}}fe(N),J.forEach(fe);let te=J.length,he=N;for(let Ee=0;Ee<te;Ee++){let Le=J[Ee];N=N.concat(Le)}function ae(Ee,Le,Re){return Le||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ee.clone().addScaledVector(Le,Re)}let Fe=N.length;function ye(Ee,Le,Re){let Te,Ke,He,it=Ee.x-Le.x,ht=Ee.y-Le.y,Ct=Re.x-Ee.x,W=Re.y-Ee.y,w=it*it+ht*ht,ue=it*W-ht*Ct;if(Math.abs(ue)>Number.EPSILON){let Me=Math.sqrt(w),Oe=Math.sqrt(Ct*Ct+W*W),Se=Le.x-ht/Me,ct=Le.y+it/Me,Ye=Re.x-W/Oe,mt=Re.y+Ct/Oe,vt=((Ye-Se)*W-(mt-ct)*Ct)/(it*W-ht*Ct);Te=Se+it*vt-Ee.x,Ke=ct+ht*vt-Ee.y;let Be=Te*Te+Ke*Ke;if(Be<=2)return new Ve(Te,Ke);He=Math.sqrt(Be/2)}else{let Me=!1;it>Number.EPSILON?Ct>Number.EPSILON&&(Me=!0):it<-Number.EPSILON?Ct<-Number.EPSILON&&(Me=!0):Math.sign(ht)===Math.sign(W)&&(Me=!0),Me?(Te=-ht,Ke=it,He=Math.sqrt(w)):(Te=it,Ke=ht,He=Math.sqrt(w/2))}return new Ve(Te/He,Ke/He)}let nt=[];for(let Ee=0,Le=he.length,Re=Le-1,Te=Ee+1;Ee<Le;Ee++,Re++,Te++)Re===Le&&(Re=0),Te===Le&&(Te=0),nt[Ee]=ye(he[Ee],he[Re],he[Te]);let et=[],ut,Nt=nt.concat();for(let Ee=0,Le=te;Ee<Le;Ee++){let Re=J[Ee];ut=[];for(let Te=0,Ke=Re.length,He=Ke-1,it=Te+1;Te<Ke;Te++,He++,it++)He===Ke&&(He=0),it===Ke&&(it=0),ut[Te]=ye(Re[Te],Re[He],Re[it]);et.push(ut),Nt=Nt.concat(ut)}let Rt;if(g===0)Rt=Ci.triangulateShape(he,J);else{let Ee=[],Le=[];for(let Re=0;Re<g;Re++){let Te=Re/g,Ke=d*Math.cos(Te*Math.PI/2),He=m*Math.sin(Te*Math.PI/2)+x;for(let it=0,ht=he.length;it<ht;it++){let Ct=ae(he[it],nt[it],He);qe(Ct.x,Ct.y,-Ke),Te===0&&Ee.push(Ct)}for(let it=0,ht=te;it<ht;it++){let Ct=J[it];ut=et[it];let W=[];for(let w=0,ue=Ct.length;w<ue;w++){let Me=ae(Ct[w],ut[w],He);qe(Me.x,Me.y,-Ke),Te===0&&W.push(Me)}Te===0&&Le.push(W)}}Rt=Ci.triangulateShape(Ee,Le)}let Ut=Rt.length,Ot=m+x;for(let Ee=0;Ee<Fe;Ee++){let Le=f?ae(N[Ee],Nt[Ee],Ot):N[Ee];M?(O.copy(P.normals[0]).multiplyScalar(Le.x),G.copy(P.binormals[0]).multiplyScalar(Le.y),Q.copy(y[0]).add(O).add(G),qe(Q.x,Q.y,Q.z)):qe(Le.x,Le.y,0)}for(let Ee=1;Ee<=h;Ee++)for(let Le=0;Le<Fe;Le++){let Re=f?ae(N[Le],Nt[Le],Ot):N[Le];M?(O.copy(P.normals[Ee]).multiplyScalar(Re.x),G.copy(P.binormals[Ee]).multiplyScalar(Re.y),Q.copy(y[Ee]).add(O).add(G),qe(Q.x,Q.y,Q.z)):qe(Re.x,Re.y,u/h*Ee)}for(let Ee=g-1;Ee>=0;Ee--){let Le=Ee/g,Re=d*Math.cos(Le*Math.PI/2),Te=m*Math.sin(Le*Math.PI/2)+x;for(let Ke=0,He=he.length;Ke<He;Ke++){let it=ae(he[Ke],nt[Ke],Te);qe(it.x,it.y,u+Re)}for(let Ke=0,He=J.length;Ke<He;Ke++){let it=J[Ke];ut=et[Ke];for(let ht=0,Ct=it.length;ht<Ct;ht++){let W=ae(it[ht],ut[ht],Te);M?qe(W.x,W.y+y[h-1].y,y[h-1].x+Re):qe(W.x,W.y,u+Re)}}}Ce(),ze();function Ce(){let Ee=i.length/3;if(f){let Le=0,Re=Fe*Le;for(let Te=0;Te<Ut;Te++){let Ke=Rt[Te];Ze(Ke[2]+Re,Ke[1]+Re,Ke[0]+Re)}Le=h+g*2,Re=Fe*Le;for(let Te=0;Te<Ut;Te++){let Ke=Rt[Te];Ze(Ke[0]+Re,Ke[1]+Re,Ke[2]+Re)}}else{for(let Le=0;Le<Ut;Le++){let Re=Rt[Le];Ze(Re[2],Re[1],Re[0])}for(let Le=0;Le<Ut;Le++){let Re=Rt[Le];Ze(Re[0]+Fe*h,Re[1]+Fe*h,Re[2]+Fe*h)}}n.addGroup(Ee,i.length/3-Ee,0)}function ze(){let Ee=i.length/3,Le=0;pe(he,Le),Le+=he.length;for(let Re=0,Te=J.length;Re<Te;Re++){let Ke=J[Re];pe(Ke,Le),Le+=Ke.length}n.addGroup(Ee,i.length/3-Ee,1)}function pe(Ee,Le){let Re=Ee.length;for(;--Re>=0;){let Te=Re,Ke=Re-1;Ke<0&&(Ke=Ee.length-1);for(let He=0,it=h+g*2;He<it;He++){let ht=Fe*He,Ct=Fe*(He+1),W=Le+Te+ht,w=Le+Ke+ht,ue=Le+Ke+Ct,Me=Le+Te+Ct;It(W,w,ue,Me)}}}function qe(Ee,Le,Re){c.push(Ee),c.push(Le),c.push(Re)}function Ze(Ee,Le,Re){qt(Ee),qt(Le),qt(Re);let Te=i.length/3,Ke=b.generateTopUV(n,i,Te-3,Te-2,Te-1);j(Ke[0]),j(Ke[1]),j(Ke[2])}function It(Ee,Le,Re,Te){qt(Ee),qt(Le),qt(Te),qt(Le),qt(Re),qt(Te);let Ke=i.length/3,He=b.generateSideWallUV(n,i,Ke-6,Ke-3,Ke-2,Ke-1);j(He[0]),j(He[1]),j(He[3]),j(He[1]),j(He[2]),j(He[3])}function qt(Ee){i.push(c[Ee*3+0]),i.push(c[Ee*3+1]),i.push(c[Ee*3+2])}function j(Ee){s.push(Ee.x),s.push(Ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sx(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Bu[i.type]().fromJSON(i)),new r(n,e.options)}},ix={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new Ve(s,o),new Ve(a,c),new Ve(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ve(o,1-c),new Ve(l,1-u),new Ve(f,1-m),new Ve(x,1-p)]:[new Ve(a,1-c),new Ve(h,1-u),new Ve(d,1-m),new Ve(g,1-p)]}};function sx(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ic=class r extends Cs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},sc=class r extends Lt{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=zt(i,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new X,f=new Ve,d=new X,m=new X,x=new X,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let b=0;b<=t;b++){let y=n+b*h*i,M=Math.sin(y),P=Math.cos(y);for(let G=0;G<=e.length-1;G++){u.x=e[G].x*M,u.y=e[G].y,u.z=e[G].x*P,o.push(u.x,u.y,u.z),f.x=b/t,f.y=G/(e.length-1),a.push(f.x,f.y);let O=c[3*G+0]*M,Q=c[3*G+1],C=c[3*G+0]*P;l.push(O,Q,C)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let M=y+b*e.length,P=M,G=M+e.length,O=M+e.length+1,Q=M+1;s.push(P,G,Q),s.push(O,Q,G)}this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ko=class r extends Cs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ti=class r extends Lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*f-o;for(let y=0;y<l;y++){let M=y*u-s;m.push(M,-b,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let y=b+l*p,M=b+l*(p+1),P=b+1+l*(p+1),G=b+1+l*p;d.push(y,M,G),d.push(M,P,G)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},rc=class r extends Lt{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/i,d=new X,m=new Ve;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=s+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let b=p+g,y=b,M=b+n+1,P=b+n+2,G=b+1;a.push(y,M,G),a.push(M,P,G)}}this.setIndex(a),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},oc=class r extends Lt{constructor(e=new is([new Ve(0,.5),new Ve(-.5,-.5),new Ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new at(i,3)),this.setAttribute("normal",new at(s,3)),this.setAttribute("uv",new at(o,2));function l(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Ci.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];Ci.isClockWise(b)===!0&&(m[g]=b.reverse())}let x=Ci.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];d=d.concat(b)}for(let g=0,p=d.length;g<p;g++){let b=d[g];i.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=x.length;g<p;g++){let b=x[g],y=b[0]+u,M=b[1]+u,P=b[2]+u;n.push(y,M,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return rx(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};function rx(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var zo=class r extends Lt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new X,f=new X,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],y=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let G=P/t;u.x=-e*Math.cos(i+G*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+G*s)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(G+M,1-y),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let y=h[p][b+1],M=h[p][b],P=h[p+1][b],G=h[p+1][b+1];(p!==0||o>0)&&d.push(y,M,G),(p!==n-1||c<Math.PI)&&d.push(M,P,G)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ac=class r extends Cs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cc=class r extends Lt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new X,u=new X,f=new X;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*s,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,b=(i+1)*d+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},lc=class r extends Lt{constructor(e=1,t=.4,n=64,i=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],l=[],h=[],u=new X,f=new X,d=new X,m=new X,x=new X,g=new X,p=new X;for(let y=0;y<=n;++y){let M=y/n*s*Math.PI*2;b(M,s,o,e,d),b(M+.01,s,o,e,m),g.subVectors(m,d),p.addVectors(m,d),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let P=0;P<=i;++P){let G=P/i*Math.PI*2,O=-t*Math.cos(G),Q=t*Math.sin(G);u.x=d.x+(O*p.x+Q*x.x),u.y=d.y+(O*p.y+Q*x.y),u.z=d.z+(O*p.z+Q*x.z),c.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),h.push(y/n),h.push(P/i)}}for(let y=1;y<=n;y++)for(let M=1;M<=i;M++){let P=(i+1)*(y-1)+(M-1),G=(i+1)*y+(M-1),O=(i+1)*y+M,Q=(i+1)*(y-1)+M;a.push(P,G,Q),a.push(G,O,Q)}this.setIndex(a),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2));function b(y,M,P,G,O){let Q=Math.cos(y),C=Math.sin(y),N=P/M*y,J=Math.cos(N);O.x=G*(2+J)*.5*Q,O.y=G*(2+J)*C*.5,O.z=G*Math.sin(N)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},uc=class r extends Lt{constructor(e=new Fo(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,c=new X,l=new Ve,h=new X,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function x(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),b(),p()}function g(y){h=e.getPointAt(y/t,h);let M=o.normals[y],P=o.binormals[y];for(let G=0;G<=i;G++){let O=G/i*Math.PI*2,Q=Math.sin(O),C=-Math.cos(O);c.x=C*M.x+Q*P.x,c.y=C*M.y+Q*P.y,c.z=C*M.z+Q*P.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=i;M++){let P=(i+1)*(y-1)+(M-1),G=(i+1)*y+(M-1),O=(i+1)*y+M,Q=(i+1)*(y-1)+M;m.push(P,G,Q),m.push(G,O,Q)}}function b(){for(let y=0;y<=t;y++)for(let M=0;M<=i;M++)l.x=y/t,l.y=M/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Bu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},hc=class extends Lt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new X,s=new X;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],f=u.start,d=u.count;for(let m=f,x=f+d;m<x;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),b=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),s.fromBufferAttribute(o,b),Im(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;i.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),Im(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new at(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Im(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Pm=Object.freeze({__proto__:null,BoxGeometry:Js,CapsuleGeometry:Xa,CircleGeometry:qa,ConeGeometry:Lo,CylinderGeometry:Po,DodecahedronGeometry:Ya,EdgesGeometry:Za,ExtrudeGeometry:nc,IcosahedronGeometry:ic,LatheGeometry:sc,OctahedronGeometry:ko,PlaneGeometry:Ti,PolyhedronGeometry:Cs,RingGeometry:rc,ShapeGeometry:oc,SphereGeometry:zo,TetrahedronGeometry:ac,TorusGeometry:cc,TorusKnotGeometry:lc,TubeGeometry:uc,WireframeGeometry:hc}),fc=class extends En{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ft(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},dc=class extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Is=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ei=class extends Is{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pc=class extends En{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ft(16777215),this.specular=new ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mc=class extends En{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ft(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gc=class extends En{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},xc=class extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vo=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_c=class extends En{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ft(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},vc=class extends kn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function _r(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function k0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function z0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Hf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function qd(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}function ox(r,e,t,n,i=30){let s=r.clone();s.name=e;let o=[];for(let c=0;c<s.tracks.length;++c){let l=s.tracks[c],h=l.getValueSize(),u=[],f=[];for(let d=0;d<l.times.length;++d){let m=l.times[d]*i;if(!(m<t||m>=n)){u.push(l.times[d]);for(let x=0;x<h;++x)f.push(l.values[d*h+x])}}u.length!==0&&(l.times=_r(u,l.times.constructor),l.values=_r(f,l.values.constructor),o.push(l))}s.tracks=o;let a=1/0;for(let c=0;c<s.tracks.length;++c)a>s.tracks[c].times[0]&&(a=s.tracks[c].times[0]);for(let c=0;c<s.tracks.length;++c)s.tracks[c].shift(-1*a);return s.resetDuration(),s}function ax(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;let l=r.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===c});if(l===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=a.times.length-1,x;if(s<=a.times[0]){let p=h,b=u-h;x=a.values.slice(p,b)}else if(s>=a.times[m]){let p=m*u+h,b=p+u-h;x=a.values.slice(p,b)}else{let p=a.createInterpolant(),b=h,y=u-h;p.evaluate(s),x=p.resultBuffer.slice(b,y)}c==="quaternion"&&new Mn().fromArray(x).normalize().conjugate().toArray(x);let g=l.times.length;for(let p=0;p<g;++p){let b=p*d+f;if(c==="quaternion")Mn.multiplyQuaternionsFlat(l.values,b,x,0,l.values,b);else{let y=d-f*2;for(let M=0;M<y;++M)l.values[b+M]-=x[M]}}}return r.blendMode=Oh,r}var ku=class{static convertArray(e,t){return _r(e,t)}static isTypedArray(e){return k0(e)}static getKeyframeOrder(e){return z0(e)}static sortedArray(e,t,n){return Hf(e,t,n)}static flattenJSON(e,t,n,i){qd(e,t,n,i)}static subclip(e,t,n,i,s=30){return ox(e,t,n,i,s)}static makeClipAdditive(e,t=0,n=e,i=30){return ax(e,t,n,i)}},os=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends os{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gs,endingEnd:Gs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ws:s=e,a=2*t-n;break;case Mo:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ws:o=e,c=2*n-t;break;case Mo:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,M=d*g-d*x;for(let P=0;P!==a;++P)s[P]=p*o[h+P]+b*o[l+P]+y*o[c+P]+M*o[u+P];return s}},Go=class extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Mc=class extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ui=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&k0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ca,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Ks;var as=class extends ui{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Zs;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}};Wo.prototype.ValueTypeName="color";var Zi=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}};Zi.prototype.ValueTypeName="number";var bc=class extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Mn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ki=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends ui{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Zs;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}};Ji.prototype.ValueTypeName="vector";var ls=class{constructor(e="",t=-1,n=[],i=Tl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(lx(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(ui.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=z0(c);c=Hf(c,1,h),l=Hf(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Zi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];qd(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let b=0;b!==f[m].morphTargets.length;++b){let y=f[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new Zi(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ji,d+".position",f,"pos",i),n(Ki,d+".quaternion",f,"rot",i),n(Ji,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function cx(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return Wo;case"quaternion":return Ki;case"bool":case"boolean":return as;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function lx(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=cx(r.type);if(r.times===void 0){let t=[],n=[];qd(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var qi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Xo=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yd=new Xo,Vn=class{constructor(e){this.manager=e!==void 0?e:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs={},Gf=class extends Error{constructor(e,t){super(e),this.response=t}},hi=class extends Vn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=qi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(bs[e]!==void 0){bs[e].push({onLoad:t,onProgress:n,onError:i});return}bs[e]=[],bs[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=bs[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){b();function b(){u.read().then(({done:y,value:M})=>{if(y)p.close();else{x+=M.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let G=0,O=h.length;G<O;G++){let Q=h[G];Q.onProgress&&Q.onProgress(P)}p.enqueue(M),b()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Gf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{qi.add(`file:${e}`,l);let h=bs[e];delete bs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=bs[e];if(h===void 0)throw this.manager.itemError(e),l;delete bs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},zu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new hi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=ls.parse(e[n]);t.push(i)}return t}},Vu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=[],a=new Lr,c=new hi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(s.withCredentials);let l=0;function h(u){c.load(e[u],function(f){let d=s.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(a.minFilter=pn),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else c.load(e,function(u){let f=s.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){o[m]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)o[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+x]),o[m].format=f.format,o[m].width=f.width,o[m].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=pn),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},go=new WeakMap,nr=class extends Vn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=qi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=go.get(o);u===void 0&&(u=[],go.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=wo("img");function c(){h(),t&&t(this);let u=go.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}go.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),qi.remove(`image:${e}`);let f=go.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}go.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),qi.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}},Hu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let s=new $s;s.colorSpace=Nn;let o=new nr(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(h){s.images[l]=h,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return s}},Gu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new On,a=new hi(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(c){let l;try{l=s.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:ai,o.wrapT=l.wrapT!==void 0?l.wrapT:ai,o.magFilter=l.magFilter!==void 0?l.magFilter:pn,o.minFilter=l.minFilter!==void 0?l.minFilter:pn,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=zn),l.mipmapCount===1&&(o.minFilter=pn),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},qo=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let s=new Sn,o=new nr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},$i=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sc=class extends $i{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},If=new St,Lm=new X,Dm=new X,wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lm),Dm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dm),t.updateMatrixWorld(),If.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(If,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(If)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wf=class extends wc{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=br*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Fr=class extends $i{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Wf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Nm=new St,Aa=new X,Pf=new X,Xf=class extends wc{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Aa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Aa),Pf.copy(n.position),Pf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pf),n.updateMatrixWorld(),i.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Nm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nm,n.coordinateSystem,n.reversedDepth)}},Or=class extends $i{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ps=class extends Ar{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qf=class extends wc{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends $i{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new qf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Tc=class extends $i{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Ac=class extends $i{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Ec=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new X)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}},Rc=class extends $i{constructor(e=new Ec,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Cc=class r extends Vn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let s=this,o=new hi(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let s in e.uniforms){let o=e.uniforms[s];switch(i.uniforms[s]={},o.type){case"t":i.uniforms[s].value=n(o.value);break;case"c":i.uniforms[s].value=new ft().setHex(o.value);break;case"v2":i.uniforms[s].value=new Ve().fromArray(o.value);break;case"v3":i.uniforms[s].value=new X().fromArray(o.value);break;case"v4":i.uniforms[s].value=new Qt().fromArray(o.value);break;case"m3":i.uniforms[s].value=new Xt().fromArray(o.value);break;case"m4":i.uniforms[s].value=new St().fromArray(o.value);break;default:i.uniforms[s].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)i.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),i.normalScale=new Ve().fromArray(s)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return r.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:fc,SpriteMaterial:Co,RawShaderMaterial:dc,ShaderMaterial:vn,PointsMaterial:Qs,MeshPhysicalMaterial:ei,MeshStandardMaterial:Is,MeshPhongMaterial:pc,MeshToonMaterial:mc,MeshNormalMaterial:gc,MeshLambertMaterial:xc,MeshDepthMaterial:Vo,MeshDistanceMaterial:Ho,MeshBasicMaterial:Zn,MeshMatcapMaterial:_c,LineDashedMaterial:vc,LineBasicMaterial:kn,Material:En};return new t[e]}},Pi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ic=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Pc=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new hi(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,m){if(t[m]!==void 0)return t[m];let g=d.interleavedBuffers[m],p=s(d,g.buffer),b=vo(g.type,p),y=new ss(b,g.stride);return y.uuid=g.uuid,t[m]=y,y}function s(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=e.isInstancedBufferGeometry?new Ic:new Lt,a=e.data.index;if(a!==void 0){let d=vo(a.type,a.array);o.setIndex(new Wt(d,1))}let c=e.data.attributes;for(let d in c){let m=c[d],x;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);x=new Yi(g,m.itemSize,m.offset,m.normalized)}else{let g=vo(m.type,m.array),p=m.isInstancedBufferAttribute?gi:Wt;x=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(x.name=m.name),m.usage!==void 0&&x.setUsage(m.usage),o.setAttribute(d,x)}let l=e.data.morphAttributes;if(l)for(let d in l){let m=l[d],x=[];for(let g=0,p=m.length;g<p;g++){let b=m[g],y;if(b.isInterleavedBufferAttribute){let M=i(e.data,b.data);y=new Yi(M,b.itemSize,b.offset,b.normalized)}else{let M=vo(b.type,b.array);y=new Wt(M,b.itemSize,b.normalized)}b.name!==void 0&&(y.name=b.name),x.push(y)}o.morphAttributes[d]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){let x=u[d];o.addGroup(x.start,x.count,x.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new Pn().fromJSON(f)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},Wu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=this.path===""?Pi.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new hi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}s.parse(l,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Pi.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let s=new hi(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);let o=await s.loadAsync(e,t),a=JSON.parse(o),c=a.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(l)}),a=this.parseTextures(e.textures,o),c=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,s,c,a,n),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,s),a=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,a,o,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let s=new is().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,o=e.length;s<o;s++){let a=new Cr().fromJSON(e[s],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Pc;for(let s=0,o=e.length;s<o;s++){let a,c=e[s];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(c);break;default:c.type in Pm?a=Pm[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}a.uuid=c.uuid,c.name!==void 0&&(a.name=c.name),c.userData!==void 0&&(a.userData=c.userData),n[c.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let s=new Cc;s.setTextures(t);for(let o=0,a=e.length;o<a;o++){let c=e[o];n[c.uuid]===void 0&&(n[c.uuid]=s.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],s=ls.parse(i);t[s.uuid]=s}return t}parseImages(e,t){let n=this,i={},s;function o(c){return n.manager.itemStart(c),s.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function a(c){if(typeof c=="string"){let l=c,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return o(h)}else return c.data?{data:vo(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new Xo(t);s=new nr(c),s.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){let u=e[l],f=u.url;if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new On(p.data,p.width,p.height)))}i[u.uuid]=new Xi(d)}else{let d=a(u.url);i[u.uuid]=new Xi(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function s(o){if(typeof o=="string"){let a=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(c)}else return o.data?{data:vo(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new nr(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.url;if(Array.isArray(l)){let h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u],m=await s(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new On(m.data,m.width,m.height)))}n[c.uuid]=new Xi(h)}else{let h=await s(c.url);n[c.uuid]=new Xi(h)}}}return n}parseTextures(e,t){function n(s,o){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),o[s])}let i={};if(e!==void 0)for(let s=0,o=e.length;s<o;s++){let a=e[s];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let c=t[a.image],l=c.data,h;Array.isArray(l)?(h=new $s,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new On:h=new Sn,l&&(h.needsUpdate=!0)),h.source=c,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,ux)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],Um),h.wrapT=n(a.wrap[1],Um)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,Fm)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,Fm)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,s){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function c(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function l(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":o=new Es,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new ft(e.background):o.background=l(e.background)),e.environment!==void 0&&(o.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new ka(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new Ba(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new bn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new Ps(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new Tc(e.color,e.intensity);break;case"DirectionalLight":o=new Br(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new Or(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new Ac(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new Fr(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new Sc(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Rc().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=c(e.material),o=new Rr(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=c(e.material),o=new Kt(h,u);break;case"InstancedMesh":h=a(e.geometry),u=c(e.material);let f=e.count,d=e.instanceMatrix,m=e.instanceColor;o=new xi(h,u,f),o.instanceMatrix=new gi(new Float32Array(d.array),16),m!==void 0&&(o.instanceColor=new gi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=c(e.material),o=new Ga(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(x=>{let g=null,p=null;return x.boundingBox!==void 0&&(g=new Un().fromJSON(x.boundingBox)),x.boundingSphere!==void 0&&(p=new Pn().fromJSON(x.boundingSphere)),{...x,boundingBox:g,boundingSphere:p}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=l(e.matricesTexture.uuid),o._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new Pn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new Un().fromJSON(e.boundingBox));break;case"LOD":o=new Va;break;case"Line":o=new wi(a(e.geometry),c(e.material));break;case"LineLoop":o=new Ir(a(e.geometry),c(e.material));break;case"LineSegments":o=new li(a(e.geometry),c(e.material));break;case"PointCloud":case"Points":o=new Pr(a(e.geometry),c(e.material));break;case"Sprite":o=new za(c(e.material));break;case"Group":o=new Tn;break;case"Bone":o=new js;break;default:o=new un}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,s))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let m=f[d];o.animations.push(s[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let m=f[d],x=o.getObjectByProperty("uuid",m.object);x!==void 0&&o.addLevel(x,m.distance,m.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new un}})}},ux={UVMapping:Wc,CubeReflectionMapping:fs,CubeRefractionMapping:Ls,EquirectangularReflectionMapping:$o,EquirectangularRefractionMapping:jo,CubeUVReflectionMapping:kr},Um={RepeatWrapping:Xn,ClampToEdgeWrapping:ai,MirroredRepeatWrapping:Ys},Fm={NearestFilter:An,NearestMipmapNearestFilter:Qo,NearestMipmapLinearFilter:Ds,LinearFilter:pn,LinearMipmapNearestFilter:ir,LinearMipmapLinearFilter:zn},Lf=new WeakMap,Yo=class extends Vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=qi.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(Lf.has(o)===!0)i&&i(Lf.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return qi.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Lf.set(c,l),qi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});qi.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},pu,Zo=class{static getContext(){return pu===void 0&&(pu=new(window.AudioContext||window.webkitAudioContext)),pu}static setContext(e){pu=e}},Xu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new hi(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{let l=c.slice(0);Zo.getContext().decodeAudioData(l,function(u){t(u)}).catch(a)}catch(l){a(l)}},n,i);function a(c){i?i(c):console.error(c),s.manager.itemError(e)}}},Om=new St,Bm=new St,fr=new St,qu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new bn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new bn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,fr.copy(e.projectionMatrix);let i=t.eyeSep/2,s=i*t.near/t.focus,o=t.near*Math.tan(vr*t.fov*.5)/t.zoom,a,c;Bm.elements[12]=-i,Om.elements[12]=i,a=-o*t.aspect+s,c=o*t.aspect+s,fr.elements[0]=2*t.near/(c-a),fr.elements[8]=(c+a)/(c-a),this.cameraL.projectionMatrix.copy(fr),a=-o*t.aspect-s,c=o*t.aspect-s,fr.elements[0]=2*t.near/(c-a),fr.elements[8]=(c+a)/(c-a),this.cameraR.projectionMatrix.copy(fr)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Bm),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Om)}},Lc=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Dc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},dr=new X,Df=new Mn,hx=new X,pr=new X,mr=new X,Yu=class extends un{constructor(){super(),this.type="AudioListener",this.context=Zo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Dc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(dr,Df,hx),pr.set(0,0,-1).applyQuaternion(Df),mr.set(0,1,0).applyQuaternion(Df),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(dr.x,n),t.positionY.linearRampToValueAtTime(dr.y,n),t.positionZ.linearRampToValueAtTime(dr.z,n),t.forwardX.linearRampToValueAtTime(pr.x,n),t.forwardY.linearRampToValueAtTime(pr.y,n),t.forwardZ.linearRampToValueAtTime(pr.z,n),t.upX.linearRampToValueAtTime(mr.x,n),t.upY.linearRampToValueAtTime(mr.y,n),t.upZ.linearRampToValueAtTime(mr.z,n)}else t.setPosition(dr.x,dr.y,dr.z),t.setOrientation(pr.x,pr.y,pr.z,mr.x,mr.y,mr.z)}},Nc=class extends un{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},gr=new X,km=new Mn,fx=new X,xr=new X,Zu=class extends Nc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(gr,km,fx),xr.set(0,0,1).applyQuaternion(km);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(gr.x,n),t.positionY.linearRampToValueAtTime(gr.y,n),t.positionZ.linearRampToValueAtTime(gr.z,n),t.orientationX.linearRampToValueAtTime(xr.x,n),t.orientationY.linearRampToValueAtTime(xr.y,n),t.orientationZ.linearRampToValueAtTime(xr.z,n)}else t.setPosition(gr.x,gr.y,gr.z),t.setOrientation(xr.x,xr.y,xr.z)}},Ku=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Uc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Mn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;Mn.multiplyQuaternionsFlat(e,o,e,t,e,n),Mn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Zd="\\[\\]\\.:\\/",dx=new RegExp("["+Zd+"]","g"),Kd="[^"+Zd+"]",px="[^"+Zd.replace("\\.","")+"]",mx=/((?:WC+[\/:])*)/.source.replace("WC",Kd),gx=/(WCOD+)?/.source.replace("WCOD",px),xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kd),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kd),vx=new RegExp("^"+mx+gx+xx+_x+"$"),yx=["material","materials","bones","map"],Yf=class{constructor(e,t,n){let i=n||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dn=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(e){let t=vx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);yx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Yf;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ju=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=bi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,o=s.length,a,c=e.length,l=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,m=t[d];if(m===void 0){m=c++,t[d]=m,e.push(f);for(let x=0,g=o;x!==g;++x)s[x].push(new dn(f,n[x],i[x]))}else if(m<l){a=e[m];let x=--l,g=e[x];t[g.uuid]=m,e[m]=g,t[d]=x,e[x]=f;for(let p=0,b=o;p!==b;++p){let y=s[p],M=y[x],P=y[m];y[m]=M,P===void 0&&(P=new dn(f,n[p],i[p])),y[x]=P}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let c=arguments[o],l=c.uuid,h=t[l];if(h!==void 0&&h>=s){let u=s++,f=e[u];t[f.uuid]=h,e[h]=f,t[l]=u,e[u]=c;for(let d=0,m=i;d!==m;++d){let x=n[d],g=x[u],p=x[h];x[h]=g,x[u]=p}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,o=e.length;for(let a=0,c=arguments.length;a!==c;++a){let l=arguments[a],h=l.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<s){let f=--s,d=e[f],m=--o,x=e[m];t[d.uuid]=u,e[u]=d,t[x.uuid]=f,e[f]=x,e.pop();for(let g=0,p=i;g!==p;++g){let b=n[g],y=b[f],M=b[m];b[u]=y,b[f]=M,b.pop()}}else{let f=--o,d=e[f];f>0&&(t[d.uuid]=u),e[u]=d,e.pop();for(let m=0,x=i;m!==x;++m){let g=n[m];g[u]=g[f],g.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let o=this._paths,a=this._parsedPaths,c=this._objects,l=c.length,h=this.nCachedObjects_,u=new Array(l);i=s.length,n[e]=i,o.push(e),a.push(t),s.push(u);for(let f=h,d=c.length;f!==d;++f){let m=c[f];u[f]=new dn(m,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,o=this._bindings,a=o.length-1,c=o[a],l=e[a];t[l]=n,o[n]=c,o.pop(),s[n]=s[a],s.pop(),i[n]=i[a],i.pop()}}},Fc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),c={endingStart:Gs,endingEnd:Gs};for(let l=0;l!==o;++l){let h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Rd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Oh:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Tl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===Cd;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===Ed){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ws,i.endingEnd=Ws):(e?i.endingStart=this.zeroSlopeAtStart?Ws:Gs:i.endingStart=Mo,t?i.endingEnd=this.zeroSlopeAtEnd?Ws:Gs:i.endingEnd=Mo)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}},Mx=new Float32Array(1),$u=class extends Si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){let f=i[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new Uc(dn.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Go(new Float32Array(2),new Float32Array(2),1,Mx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?ls.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Tl),c!==void 0){let u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Fc(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?ls.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ju=class extends Ao{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new wr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Qu=class r{constructor(e){this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},bx=0,eh=class extends Si{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:bx++}),this.name="",this.usage=So,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let s=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<s.length;o++)this.uniforms.push(s[o].clone())}return this}clone(){return new this.constructor().copy(this)}},th=class extends ss{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},nh=class{constructor(e,t,n,i,s,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},zm=new St,Ko=class{constructor(e,t,n=0,i=1/0){this.ray=new As(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zm),this}intersectObject(e,t=!0,n=[]){return Zf(e,this,n,t),n.sort(Vm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Zf(e[i],this,n,t);return n.sort(Vm),n}};function Vm(r,e){return r.distance-e.distance}function Zf(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)Zf(s[o],e,t,!0)}}var ih=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Sx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Sx(){this._document.hidden===!1&&this.reset()}var sh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(zt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},rh=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},oh=class r{constructor(e,t,n,i){r.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}},Hm=new Ve,ah=class{constructor(e=new Ve(1/0,1/0),t=new Ve(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gm=new X,mu=new X,xo=new X,_o=new X,Nf=new X,wx=new X,Tx=new X,ch=class{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Gm.subVectors(e,this.start),mu.subVectors(this.end,this.start);let n=mu.dot(mu),s=mu.dot(Gm)/n;return t&&(s=zt(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=wx,n=Tx){let i=10000000000000001e-32,s,o,a=this.start,c=e.start,l=this.end,h=e.end;xo.subVectors(l,a),_o.subVectors(h,c),Nf.subVectors(a,c);let u=xo.dot(xo),f=_o.dot(_o),d=_o.dot(Nf);if(u<=i&&f<=i)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(u<=i)s=0,o=d/f,o=zt(o,0,1);else{let m=xo.dot(Nf);if(f<=i)o=0,s=zt(-m/u,0,1);else{let x=xo.dot(_o),g=u*f-x*x;g!==0?s=zt((x*d-m*f)/g,0,1):s=0,o=(x*s+d)/f,o<0?(o=0,s=zt(-m/u,0,1)):o>1&&(o=1,s=zt((x-m)/u,0,1))}}return t.copy(a).add(xo.multiplyScalar(s)),n.copy(c).add(_o.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Wm=new X,lh=class extends un{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Lt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,c=32;o<c;o++,a++){let l=o/c*Math.PI*2,h=a/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new at(i,3));let s=new kn({fog:!1,toneMapped:!1});this.cone=new li(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Wm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Wm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Vs=new X,gu=new St,Uf=new St,uh=class extends li{constructor(e){let t=V0(e),n=new Lt,i=[],s=[];for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new at(i,3)),n.setAttribute("color",new at(s,3));let o=new kn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new ft(255),c=new ft(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Uf.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){let a=t[s];a.parent&&a.parent.isBone&&(gu.multiplyMatrices(Uf,a.matrixWorld),Vs.setFromMatrixPosition(gu),i.setXYZ(o,Vs.x,Vs.y,Vs.z),gu.multiplyMatrices(Uf,a.parent.matrixWorld),Vs.setFromMatrixPosition(gu),i.setXYZ(o+1,Vs.x,Vs.y,Vs.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,e.r,e.g,e.b),i.setXYZ(s+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function V0(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push(...V0(r.children[t]));return e}var hh=class extends Kt{constructor(e,t,n){let i=new zo(t,4,2),s=new Zn({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Ax=new X,Xm=new ft,qm=new ft,fh=class extends un{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new ko(t);i.rotateY(Math.PI*.5),this.material=new Zn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=i.getAttribute("position"),o=new Float32Array(s.count*3);i.setAttribute("color",new Wt(o,3)),this.add(new Kt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Xm.copy(this.light.color),qm.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let s=n<i/2?Xm:qm;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Ax.setFromMatrixPosition(this.light.matrixWorld).negate())}},dh=class extends li{constructor(e=10,t=10,n=4473924,i=8947848){n=new ft(n),i=new ft(i);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let x=f===s?n:i;x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3}let h=new Lt;h.setAttribute("position",new at(c,3)),h.setAttribute("color",new at(l,3));let u=new kn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},ph=class extends li{constructor(e=10,t=16,n=8,i=64,s=4473924,o=8947848){s=new ft(s),o=new ft(o);let a=[],c=[];if(t>1)for(let u=0;u<t;u++){let f=u/t*(Math.PI*2),d=Math.sin(f)*e,m=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,m);let x=u&1?s:o;c.push(x.r,x.g,x.b),c.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?s:o,d=e-e/n*u;for(let m=0;m<i;m++){let x=m/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d;a.push(g,0,p),c.push(f.r,f.g,f.b),x=(m+1)/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d,a.push(g,0,p),c.push(f.r,f.g,f.b)}}let l=new Lt;l.setAttribute("position",new at(a,3)),l.setAttribute("color",new at(c,3));let h=new kn({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Ym=new X,xu=new X,Zm=new X,mh=class extends un{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Lt;i.setAttribute("position",new at([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new kn({fog:!1,toneMapped:!1});this.lightPlane=new wi(i,s),this.add(this.lightPlane),i=new Lt,i.setAttribute("position",new at([0,0,0,0,0,1],3)),this.targetLine=new wi(i,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Ym.setFromMatrixPosition(this.light.matrixWorld),xu.setFromMatrixPosition(this.light.target.matrixWorld),Zm.subVectors(xu,Ym),this.lightPlane.lookAt(xu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(xu),this.targetLine.scale.z=Zm.length()}},_u=new X,In=new Ar,gh=class extends li{constructor(e){let t=new Lt,n=new kn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,x){c(m),c(x)}function c(m){i.push(0,0,0),s.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}t.setAttribute("position",new at(i,3)),t.setAttribute("color",new at(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let l=new ft(16755200),h=new ft(16711680),u=new ft(43775),f=new ft(16777215),d=new ft(3355443);this.setColors(l,h,u,f,d)}setColors(e,t,n,i,s){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,s.r,s.g,s.b),a.setXYZ(41,s.r,s.g,s.b),a.setXYZ(42,s.r,s.g,s.b),a.setXYZ(43,s.r,s.g,s.b),a.setXYZ(44,s.r,s.g,s.b),a.setXYZ(45,s.r,s.g,s.b),a.setXYZ(46,s.r,s.g,s.b),a.setXYZ(47,s.r,s.g,s.b),a.setXYZ(48,s.r,s.g,s.b),a.setXYZ(49,s.r,s.g,s.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,s,o;if(In.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)s=1,o=0;else if(this.camera.coordinateSystem===mi)s=-1,o=1;else if(this.camera.coordinateSystem===Mr)s=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Dn("c",t,e,In,0,0,s),Dn("t",t,e,In,0,0,o),Dn("n1",t,e,In,-n,-i,s),Dn("n2",t,e,In,n,-i,s),Dn("n3",t,e,In,-n,i,s),Dn("n4",t,e,In,n,i,s),Dn("f1",t,e,In,-n,-i,o),Dn("f2",t,e,In,n,-i,o),Dn("f3",t,e,In,-n,i,o),Dn("f4",t,e,In,n,i,o),Dn("u1",t,e,In,n*.7,i*1.1,s),Dn("u2",t,e,In,-n*.7,i*1.1,s),Dn("u3",t,e,In,0,i*2,s),Dn("cf1",t,e,In,-n,0,o),Dn("cf2",t,e,In,n,0,o),Dn("cf3",t,e,In,0,-i,o),Dn("cf4",t,e,In,0,i,o),Dn("cn1",t,e,In,-n,0,s),Dn("cn2",t,e,In,n,0,s),Dn("cn3",t,e,In,0,-i,s),Dn("cn4",t,e,In,0,i,s),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Dn(r,e,t,n,i,s,o){_u.set(i,s,o).unproject(n);let a=e[r];if(a!==void 0){let c=t.getAttribute("position");for(let l=0,h=a.length;l<h;l++)c.setXYZ(a[l],_u.x,_u.y,_u.z)}}var vu=new Un,xh=class extends li{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),s=new Lt;s.setIndex(new Wt(n,1)),s.setAttribute("position",new Wt(i,3)),super(s,new kn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&vu.setFromObject(this.object),vu.isEmpty())return;let e=vu.min,t=vu.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},_h=class extends li{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Lt;s.setIndex(new Wt(n,1)),s.setAttribute("position",new at(i,3)),super(s,new kn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},vh=class extends wi{constructor(e,t=1,n=16776960){let i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Lt;o.setAttribute("position",new at(s,3)),o.computeBoundingSphere(),super(o,new kn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new Lt;c.setAttribute("position",new at(a,3)),c.computeBoundingSphere(),this.add(new Kt(c,new Zn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Km=new X,yu,Ff,yh=class extends un{constructor(e=new X(0,0,1),t=new X(0,0,0),n=1,i=16776960,s=n*.2,o=s*.2){super(),this.type="ArrowHelper",yu===void 0&&(yu=new Lt,yu.setAttribute("position",new at([0,0,0,0,1,0],3)),Ff=new Lo(.5,1,5,1),Ff.translate(0,-.5,0)),this.position.copy(t),this.line=new wi(yu,new kn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Kt(Ff,new Zn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Km.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Km,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Mh=class extends li{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Lt;i.setAttribute("position",new at(t,3)),i.setAttribute("color",new at(n,3));let s=new kn({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(e,t,n){let i=new ft,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},bh=class{constructor(){this.type="ShapePath",this.color=new ft,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Nr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,o){return this.currentPath.bezierCurveTo(e,t,n,i,s,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let b=[];for(let y=0,M=p.length;y<M;y++){let P=p[y],G=new is;G.curves=P.curves,b.push(G)}return b}function n(p,b){let y=b.length,M=!1;for(let P=y-1,G=0;G<y;P=G++){let O=b[P],Q=b[G],C=Q.x-O.x,N=Q.y-O.y;if(Math.abs(N)>Number.EPSILON){if(N<0&&(O=b[G],C=-C,Q=b[P],N=-N),p.y<O.y||p.y>Q.y)continue;if(p.y===O.y){if(p.x===O.x)return!0}else{let J=N*(p.x-O.x)-C*(p.y-O.y);if(J===0)return!0;if(J<0)continue;M=!M}}else{if(p.y!==O.y)continue;if(Q.x<=p.x&&p.x<=O.x||O.x<=p.x&&p.x<=Q.x)return!0}}return M}let i=Ci.isClockWise,s=this.subPaths;if(s.length===0)return[];let o,a,c,l=[];if(s.length===1)return a=s[0],c=new is,c.curves=a.curves,l.push(c),l;let h=!i(s[0].getPoints());h=e?!h:h;let u=[],f=[],d=[],m=0,x;f[m]=void 0,d[m]=[];for(let p=0,b=s.length;p<b;p++)a=s[p],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!h&&f[m]&&m++,f[m]={s:new is,p:x},f[m].s.curves=a.curves,h&&m++,d[m]=[]):d[m].push({h:a,p:x[0]});if(!f[0])return t(s);if(f.length>1){let p=!1,b=0;for(let y=0,M=f.length;y<M;y++)u[y]=[];for(let y=0,M=f.length;y<M;y++){let P=d[y];for(let G=0;G<P.length;G++){let O=P[G],Q=!0;for(let C=0;C<f.length;C++)n(O.p,f[C].p)&&(y!==C&&b++,Q?(Q=!1,u[C].push(O)):p=!0);Q&&u[y].push(O)}}b>0&&p===!1&&(d=u)}let g;for(let p=0,b=f.length;p<b;p++){c=f[p].s,l.push(c),g=d[p];for(let y=0,M=g.length;y<M;y++)c.holes.push(g[y].h)}return l}},Sh=class extends Si{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ex(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2):(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0),r}function Rx(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0):(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2),r}function Cx(r){return r.repeat.x=1,r.repeat.y=1,r.offset.x=0,r.offset.y=0,r}function Hh(r,e,t,n){let i=Ix(n);switch(t){case Nh:return r*e;case Zc:return r*e/i.components*i.byteLength;case ea:return r*e/i.components*i.byteLength;case Fh:return r*e*2/i.components*i.byteLength;case Kc:return r*e*2/i.components*i.byteLength;case Uh:return r*e*3/i.components*i.byteLength;case Bn:return r*e*4/i.components*i.byteLength;case Jc:return r*e*4/i.components*i.byteLength;case ta:case na:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case jc:case el:return Math.max(r,16)*Math.max(e,8)/4;case $c:case Qc:return Math.max(r,8)*Math.max(e,8)/2;case tl:case nl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case il:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case _l:case vl:case yl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ml:case bl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Sl:case wl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ix(r){switch(r){case Li:case Ih:return{byteLength:1,components:1};case zr:case Ph:case Vr:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Di:case Xc:case Yn:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}var wh=class{static contain(e,t){return Ex(e,t)}static cover(e,t){return Rx(e,t)}static fill(e){return Cx(e)}static getByteLength(e,t,n,i){return Hh(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function h1(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Px(r){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dx=`#ifdef USE_ALPHAHASH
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
#endif`,Nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bx=`#ifdef USE_AOMAP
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
#endif`,kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zx=`#ifdef USE_BATCHING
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
#endif`,Vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,t_=`#define PI 3.141592653589793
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
} // validated`,n_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i_=`vec3 transformedNormal = objectNormal;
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
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c_="gl_FragColor = linearToOutputTexel( gl_FragColor );",l_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,__=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v_=`#ifdef USE_GRADIENTMAP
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
}`,y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S_=`uniform bool receiveShadow;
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
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C_=`PhysicalMaterial material;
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
#endif`,I_=`struct PhysicalMaterial {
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
}`,P_=`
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
#endif`,L_=`#if defined( RE_IndirectDiffuse )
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V_=`#if defined( USE_POINTS_UV )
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
#endif`,H_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`#ifdef USE_MORPHTARGETS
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
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e2=`#ifdef USE_NORMALMAP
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
#endif`,t2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g2=`float getShadowMask() {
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
}`,x2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,v2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y2=`#ifdef USE_SKINNING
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
#endif`,M2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T2=`#ifdef USE_TRANSMISSION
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
#endif`,A2=`#ifdef USE_TRANSMISSION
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L2=`uniform sampler2D t2D;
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`#include <common>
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
}`,B2=`#if DEPTH_PACKING == 3200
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
}`,k2=`#define DISTANCE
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
}`,z2=`#define DISTANCE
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
}`,V2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G2=`uniform float scale;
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#include <common>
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
}`,q2=`uniform vec3 diffuse;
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
}`,Y2=`#define LAMBERT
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
}`,Z2=`#define LAMBERT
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
}`,K2=`#define MATCAP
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
}`,J2=`#define MATCAP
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
}`,$2=`#define NORMAL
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
}`,j2=`#define NORMAL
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
}`,Q2=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,tv=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Lx,alphahash_pars_fragment:Dx,alphamap_fragment:Nx,alphamap_pars_fragment:Ux,alphatest_fragment:Fx,alphatest_pars_fragment:Ox,aomap_fragment:Bx,aomap_pars_fragment:kx,batching_pars_vertex:zx,batching_vertex:Vx,begin_vertex:Hx,beginnormal_vertex:Gx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Yx,clipping_planes_pars_fragment:Zx,clipping_planes_pars_vertex:Kx,clipping_planes_vertex:Jx,color_fragment:$x,color_pars_fragment:jx,color_pars_vertex:Qx,color_vertex:e_,common:t_,cube_uv_reflection_fragment:n_,defaultnormal_vertex:i_,displacementmap_pars_vertex:s_,displacementmap_vertex:r_,emissivemap_fragment:o_,emissivemap_pars_fragment:a_,colorspace_fragment:c_,colorspace_pars_fragment:l_,envmap_fragment:u_,envmap_common_pars_fragment:h_,envmap_pars_fragment:f_,envmap_pars_vertex:d_,envmap_physical_pars_fragment:w_,envmap_vertex:p_,fog_vertex:m_,fog_pars_vertex:g_,fog_fragment:x_,fog_pars_fragment:__,gradientmap_pars_fragment:v_,lightmap_pars_fragment:y_,lights_lambert_fragment:M_,lights_lambert_pars_fragment:b_,lights_pars_begin:S_,lights_toon_fragment:T_,lights_toon_pars_fragment:A_,lights_phong_fragment:E_,lights_phong_pars_fragment:R_,lights_physical_fragment:C_,lights_physical_pars_fragment:I_,lights_fragment_begin:P_,lights_fragment_maps:L_,lights_fragment_end:D_,logdepthbuf_fragment:N_,logdepthbuf_pars_fragment:U_,logdepthbuf_pars_vertex:F_,logdepthbuf_vertex:O_,map_fragment:B_,map_pars_fragment:k_,map_particle_fragment:z_,map_particle_pars_fragment:V_,metalnessmap_fragment:H_,metalnessmap_pars_fragment:G_,morphinstance_vertex:W_,morphcolor_vertex:X_,morphnormal_vertex:q_,morphtarget_pars_vertex:Y_,morphtarget_vertex:Z_,normal_fragment_begin:K_,normal_fragment_maps:J_,normal_pars_fragment:$_,normal_pars_vertex:j_,normal_vertex:Q_,normalmap_pars_fragment:e2,clearcoat_normal_fragment_begin:t2,clearcoat_normal_fragment_maps:n2,clearcoat_pars_fragment:i2,iridescence_pars_fragment:s2,opaque_fragment:r2,packing:o2,premultiplied_alpha_fragment:a2,project_vertex:c2,dithering_fragment:l2,dithering_pars_fragment:u2,roughnessmap_fragment:h2,roughnessmap_pars_fragment:f2,shadowmap_pars_fragment:d2,shadowmap_pars_vertex:p2,shadowmap_vertex:m2,shadowmask_pars_fragment:g2,skinbase_vertex:x2,skinning_pars_vertex:_2,skinning_vertex:v2,skinnormal_vertex:y2,specularmap_fragment:M2,specularmap_pars_fragment:b2,tonemapping_fragment:S2,tonemapping_pars_fragment:w2,transmission_fragment:T2,transmission_pars_fragment:A2,uv_pars_fragment:E2,uv_pars_vertex:R2,uv_vertex:C2,worldpos_vertex:I2,background_vert:P2,background_frag:L2,backgroundCube_vert:D2,backgroundCube_frag:N2,cube_vert:U2,cube_frag:F2,depth_vert:O2,depth_frag:B2,distanceRGBA_vert:k2,distanceRGBA_frag:z2,equirect_vert:V2,equirect_frag:H2,linedashed_vert:G2,linedashed_frag:W2,meshbasic_vert:X2,meshbasic_frag:q2,meshlambert_vert:Y2,meshlambert_frag:Z2,meshmatcap_vert:K2,meshmatcap_frag:J2,meshnormal_vert:$2,meshnormal_frag:j2,meshphong_vert:Q2,meshphong_frag:ev,meshphysical_vert:tv,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:ov,shadow_vert:av,shadow_frag:cv,sprite_vert:lv,sprite_frag:uv},gt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Qi={basic:{uniforms:ni([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ni([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ni([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ni([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ni([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ni([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ni([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ni([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ni([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ni([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ni([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:ni([gt.common,gt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:ni([gt.lights,gt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Qi.physical={uniforms:ni([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Gh={r:0,b:0,g:0},qr=new Qn,hv=new St;function fv(r,e,t,n,i,s,o){let a=new ft(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function x(y){let M=!1,P=m(y);P===null?p(a,c):P&&P.isColor&&(p(P,1),M=!0);let G=r.xr.getEnvironmentBlendMode();G==="additive"?n.buffers.color.setClear(0,0,0,1,o):G==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,M){let P=m(M);P&&(P.isCubeTexture||P.mapping===kr)?(h===void 0&&(h=new Kt(new Js(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Xr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(G,O,Q){this.matrixWorld.copyPosition(Q.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qr.copy(M.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hv.makeRotationFromEuler(qr)),h.material.toneMapped=nn.getTransfer(P.colorSpace)!==mn,(u!==P||f!==P.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=P,f=P.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Kt(new Ti(2,2),new vn({name:"BackgroundMaterial",uniforms:Xr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=nn.getTransfer(P.colorSpace)!==mn,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=P,f=P.version,d=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Gh,Gd(r)),n.buffers.color.setClear(Gh.r,Gh.g,Gh.b,M,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g,dispose:b}}function dv(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(N,J,le,fe,te){let he=!1,ae=u(fe,le,J);s!==ae&&(s=ae,l(s.object)),he=d(N,fe,le,te),he&&m(N,fe,le,te),te!==null&&e.update(te,r.ELEMENT_ARRAY_BUFFER),(he||o)&&(o=!1,M(N,J,le,fe),te!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function c(){return r.createVertexArray()}function l(N){return r.bindVertexArray(N)}function h(N){return r.deleteVertexArray(N)}function u(N,J,le){let fe=le.wireframe===!0,te=n[N.id];te===void 0&&(te={},n[N.id]=te);let he=te[J.id];he===void 0&&(he={},te[J.id]=he);let ae=he[fe];return ae===void 0&&(ae=f(c()),he[fe]=ae),ae}function f(N){let J=[],le=[],fe=[];for(let te=0;te<t;te++)J[te]=0,le[te]=0,fe[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:le,attributeDivisors:fe,object:N,attributes:{},index:null}}function d(N,J,le,fe){let te=s.attributes,he=J.attributes,ae=0,Fe=le.getAttributes();for(let ye in Fe)if(Fe[ye].location>=0){let et=te[ye],ut=he[ye];if(ut===void 0&&(ye==="instanceMatrix"&&N.instanceMatrix&&(ut=N.instanceMatrix),ye==="instanceColor"&&N.instanceColor&&(ut=N.instanceColor)),et===void 0||et.attribute!==ut||ut&&et.data!==ut.data)return!0;ae++}return s.attributesNum!==ae||s.index!==fe}function m(N,J,le,fe){let te={},he=J.attributes,ae=0,Fe=le.getAttributes();for(let ye in Fe)if(Fe[ye].location>=0){let et=he[ye];et===void 0&&(ye==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),ye==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));let ut={};ut.attribute=et,et&&et.data&&(ut.data=et.data),te[ye]=ut,ae++}s.attributes=te,s.attributesNum=ae,s.index=fe}function x(){let N=s.newAttributes;for(let J=0,le=N.length;J<le;J++)N[J]=0}function g(N){p(N,0)}function p(N,J){let le=s.newAttributes,fe=s.enabledAttributes,te=s.attributeDivisors;le[N]=1,fe[N]===0&&(r.enableVertexAttribArray(N),fe[N]=1),te[N]!==J&&(r.vertexAttribDivisor(N,J),te[N]=J)}function b(){let N=s.newAttributes,J=s.enabledAttributes;for(let le=0,fe=J.length;le<fe;le++)J[le]!==N[le]&&(r.disableVertexAttribArray(le),J[le]=0)}function y(N,J,le,fe,te,he,ae){ae===!0?r.vertexAttribIPointer(N,J,le,te,he):r.vertexAttribPointer(N,J,le,fe,te,he)}function M(N,J,le,fe){x();let te=fe.attributes,he=le.getAttributes(),ae=J.defaultAttributeValues;for(let Fe in he){let ye=he[Fe];if(ye.location>=0){let nt=te[Fe];if(nt===void 0&&(Fe==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),Fe==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),nt!==void 0){let et=nt.normalized,ut=nt.itemSize,Nt=e.get(nt);if(Nt===void 0)continue;let Rt=Nt.buffer,Ut=Nt.type,Ot=Nt.bytesPerElement,Ce=Ut===r.INT||Ut===r.UNSIGNED_INT||nt.gpuType===Xc;if(nt.isInterleavedBufferAttribute){let ze=nt.data,pe=ze.stride,qe=nt.offset;if(ze.isInstancedInterleavedBuffer){for(let Ze=0;Ze<ye.locationSize;Ze++)p(ye.location+Ze,ze.meshPerAttribute);N.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=ze.meshPerAttribute*ze.count)}else for(let Ze=0;Ze<ye.locationSize;Ze++)g(ye.location+Ze);r.bindBuffer(r.ARRAY_BUFFER,Rt);for(let Ze=0;Ze<ye.locationSize;Ze++)y(ye.location+Ze,ut/ye.locationSize,Ut,et,pe*Ot,(qe+ut/ye.locationSize*Ze)*Ot,Ce)}else{if(nt.isInstancedBufferAttribute){for(let ze=0;ze<ye.locationSize;ze++)p(ye.location+ze,nt.meshPerAttribute);N.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ze=0;ze<ye.locationSize;ze++)g(ye.location+ze);r.bindBuffer(r.ARRAY_BUFFER,Rt);for(let ze=0;ze<ye.locationSize;ze++)y(ye.location+ze,ut/ye.locationSize,Ut,et,ut*Ot,ut/ye.locationSize*ze*Ot,Ce)}}else if(ae!==void 0){let et=ae[Fe];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(ye.location,et);break;case 3:r.vertexAttrib3fv(ye.location,et);break;case 4:r.vertexAttrib4fv(ye.location,et);break;default:r.vertexAttrib1fv(ye.location,et)}}}}b()}function P(){Q();for(let N in n){let J=n[N];for(let le in J){let fe=J[le];for(let te in fe)h(fe[te].object),delete fe[te];delete J[le]}delete n[N]}}function G(N){if(n[N.id]===void 0)return;let J=n[N.id];for(let le in J){let fe=J[le];for(let te in fe)h(fe[te].object),delete fe[te];delete J[le]}delete n[N.id]}function O(N){for(let J in n){let le=n[J];if(le[N.id]===void 0)continue;let fe=le[N.id];for(let te in fe)h(fe[te].object),delete fe[te];delete le[N.id]}}function Q(){C(),o=!0,s!==i&&(s=i,l(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:Q,resetDefaultState:C,dispose:P,releaseStatesOfGeometry:G,releaseStatesOfProgram:O,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function pv(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mv(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let O=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(O){return!(O!==Bn&&n.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){let Q=O===Vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Li&&n.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Yn&&!Q)}function c(O){if(O==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,G=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:P,maxSamples:G}}function gv(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Gi,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{let b=s?0:n,y=b*4,M=p.clippingState||null;c.value=M,M=h(m,f,y,d);for(let P=0;P!==y;++P)M[P]=t[P];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=d;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function xv(r){let e=new WeakMap;function t(o,a){return a===$o?o.mapping=fs:a===jo&&(o.mapping=Ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$o||a===jo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Oa(c.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var aa=4,H0=[.125,.215,.35,.446,.526,.582],Kr=20,Jd=new Ps,G0=new ft,$d=null,jd=0,Qd=0,ep=!1,Zr=(1+Math.sqrt(5))/2,oa=1/Zr,W0=[new X(-Zr,oa,0),new X(Zr,oa,0),new X(-oa,0,Zr),new X(oa,0,Zr),new X(0,Zr,-oa),new X(0,Zr,oa),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],_v=new X,El=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=_v}=s;$d=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($d,jd,Qd),this._renderer.xr.enabled=ep,e.scissorTest=!1,Wh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$d=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Vr,format:Bn,colorSpace:qn,depthBuffer:!1},i=X0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=X0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(s)),this._blurMaterial=yv(s,e,t)}return i}_compileMaterial(e){let t=new Kt(this._lodPlanes[0],e);this._renderer.compile(t,Jd)}_sceneToCubeUV(e,t,n,i,s){let c=new bn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(G0),u.toneMapping=hs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Zn({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),g=new Kt(new Js,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(G0),p=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let P=this._cubeSize;Wh(i,M*P,y>2?P:0,P,P),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===fs||e.mapping===Ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=q0());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Wh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Jd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=W0[(i-s-1)%W0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Kt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Kr-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Kr;g>Kr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Kr}`);let p=[],b=0;for(let O=0;O<Kr;++O){let Q=O/x,C=Math.exp(-Q*Q/2);p.push(C),O===0?b+=C:O<g&&(b+=2*C)}for(let O=0;O<p.length;O++)p[O]=p[O]/b;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let M=this._sizeLods[i],P=3*M*(i>y-aa?i-y+aa:0),G=4*(this._cubeSize-M);Wh(t,P,G,3*M,2*M),c.setRenderTarget(t),c.render(u,Jd)}};function vv(r){let e=[],t=[],n=[],i=r,s=r-aa+1+H0.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>r-aa?c=H0[o-r+aa-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),y=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let G=0;G<d;G++){let O=G%3*2/3-1,Q=G>2?0:-1,C=[O,Q,0,O+2/3,Q,0,O+2/3,Q+1,0,O,Q,0,O+2/3,Q+1,0,O,Q+1,0];b.set(C,x*m*G),y.set(f,g*m*G);let N=[G,G,G,G,G,G];M.set(N,p*m*G)}let P=new Lt;P.setAttribute("position",new Wt(b,x)),P.setAttribute("uv",new Wt(y,g)),P.setAttribute("faceIndex",new Wt(M,p)),e.push(P),i>aa&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function X0(r,e,t){let n=new ci(r,e,t);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wh(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function yv(r,e,t){let n=new Float32Array(Kr),i=new X(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:up(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function q0(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:up(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Y0(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function up(){return`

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
	`}function Mv(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===$o||c===jo,h=c===fs||c===Ls;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new El(r)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new El(r)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function bv(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&To("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Sv(r,e,t,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],r.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let y=0,M=b.length;y<M;y+=3){let P=b[y+0],G=b[y+1],O=b[y+2];f.push(P,G,G,O,O,P)}}else if(m!==void 0){let b=m.array;x=m.version;for(let y=0,M=b.length/3-1;y<M;y+=3){let P=y+0,G=y+1,O=y+2;f.push(P,G,G,O,O,P)}}else return;let g=new(Vd(f)?Ro:Eo)(f,1);g.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function wv(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){r.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tv(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Av(r,e,t){let n=new WeakMap,i=new Qt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let C=function(){O.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let M=a.attributes.position.count*y,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let G=new Float32Array(M*P*4*u),O=new Sr(G,M,P,u);O.type=Yn,O.needsUpdate=!0;let Q=y*4;for(let N=0;N<u;N++){let J=g[N],le=p[N],fe=b[N],te=M*P*4*N;for(let he=0;he<J.count;he++){let ae=he*Q;d===!0&&(i.fromBufferAttribute(J,he),G[te+ae+0]=i.x,G[te+ae+1]=i.y,G[te+ae+2]=i.z,G[te+ae+3]=0),m===!0&&(i.fromBufferAttribute(le,he),G[te+ae+4]=i.x,G[te+ae+5]=i.y,G[te+ae+6]=i.z,G[te+ae+7]=0),x===!0&&(i.fromBufferAttribute(fe,he),G[te+ae+8]=i.x,G[te+ae+9]=i.y,G[te+ae+10]=i.z,G[te+ae+11]=fe.itemSize===4?i.w:1)}}f={count:u,texture:O,size:new Ve(M,P)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Ev(r,e,t,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var f1=new Sn,Z0=new tr(1,1),d1=new Sr,p1=new wr,m1=new $s,K0=[],J0=[],$0=new Float32Array(16),j0=new Float32Array(9),Q0=new Float32Array(4);function la(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=K0[i];if(s===void 0&&(s=new Float32Array(i),K0[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Hn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Gn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function qh(r,e){let t=J0[e];t===void 0&&(t=new Int32Array(e),J0[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Rv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Cv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;r.uniform2fv(this.addr,e),Gn(t,e)}}function Iv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Hn(t,e))return;r.uniform3fv(this.addr,e),Gn(t,e)}}function Pv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;r.uniform4fv(this.addr,e),Gn(t,e)}}function Lv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Gn(t,e)}else{if(Hn(t,n))return;Q0.set(n),r.uniformMatrix2fv(this.addr,!1,Q0),Gn(t,n)}}function Dv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Gn(t,e)}else{if(Hn(t,n))return;j0.set(n),r.uniformMatrix3fv(this.addr,!1,j0),Gn(t,n)}}function Nv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Gn(t,e)}else{if(Hn(t,n))return;$0.set(n),r.uniformMatrix4fv(this.addr,!1,$0),Gn(t,n)}}function Uv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Fv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;r.uniform2iv(this.addr,e),Gn(t,e)}}function Ov(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;r.uniform3iv(this.addr,e),Gn(t,e)}}function Bv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;r.uniform4iv(this.addr,e),Gn(t,e)}}function kv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function zv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;r.uniform2uiv(this.addr,e),Gn(t,e)}}function Vv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;r.uniform3uiv(this.addr,e),Gn(t,e)}}function Hv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;r.uniform4uiv(this.addr,e),Gn(t,e)}}function Gv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Z0.compareFunction=kh,s=Z0):s=f1,t.setTexture2D(e||s,i)}function Wv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||p1,i)}function Xv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||m1,i)}function qv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||d1,i)}function Yv(r){switch(r){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return zv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Zv(r,e){r.uniform1fv(this.addr,e)}function Kv(r,e){let t=la(e,this.size,2);r.uniform2fv(this.addr,t)}function Jv(r,e){let t=la(e,this.size,3);r.uniform3fv(this.addr,t)}function $v(r,e){let t=la(e,this.size,4);r.uniform4fv(this.addr,t)}function jv(r,e){let t=la(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Qv(r,e){let t=la(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ey(r,e){let t=la(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ty(r,e){r.uniform1iv(this.addr,e)}function ny(r,e){r.uniform2iv(this.addr,e)}function iy(r,e){r.uniform3iv(this.addr,e)}function sy(r,e){r.uniform4iv(this.addr,e)}function ry(r,e){r.uniform1uiv(this.addr,e)}function oy(r,e){r.uniform2uiv(this.addr,e)}function ay(r,e){r.uniform3uiv(this.addr,e)}function cy(r,e){r.uniform4uiv(this.addr,e)}function ly(r,e,t){let n=this.cache,i=e.length,s=qh(t,i);Hn(n,s)||(r.uniform1iv(this.addr,s),Gn(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||f1,s[o])}function uy(r,e,t){let n=this.cache,i=e.length,s=qh(t,i);Hn(n,s)||(r.uniform1iv(this.addr,s),Gn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||p1,s[o])}function hy(r,e,t){let n=this.cache,i=e.length,s=qh(t,i);Hn(n,s)||(r.uniform1iv(this.addr,s),Gn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||m1,s[o])}function fy(r,e,t){let n=this.cache,i=e.length,s=qh(t,i);Hn(n,s)||(r.uniform1iv(this.addr,s),Gn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||d1,s[o])}function dy(r){switch(r){case 5126:return Zv;case 35664:return Kv;case 35665:return Jv;case 35666:return $v;case 35674:return jv;case 35675:return Qv;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return fy}}var np=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},ip=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},sp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},tp=/(\w+)(\])?(\[|\.)?/g;function e1(r,e){r.seq.push(e),r.map[e.id]=e}function py(r,e,t){let n=r.name,i=n.length;for(tp.lastIndex=0;;){let s=tp.exec(n),o=tp.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){e1(t,l===void 0?new np(a,r,e):new ip(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new sp(a),e1(t,u)),t=u}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);py(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function t1(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var my=37297,gy=0;function xy(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var n1=new Xt;function _y(r){nn._getMatrix(n1,nn.workingColorSpace,r);let e=`mat3( ${n1.elements.map(t=>t.toFixed(4))} )`;switch(nn.getTransfer(r)){case bo:return[e,"LinearTransferOETF"];case mn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function i1(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+xy(r.getShaderSource(e),a)}else return s}function vy(r,e){let t=_y(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yy(r,e){let t;switch(e){case vd:t="Linear";break;case yd:t="Reinhard";break;case Md:t="Cineon";break;case bd:t="ACESFilmic";break;case wd:t="AgX";break;case Td:t="Neutral";break;case Sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xh=new X;function My(){nn.getLuminanceCoefficients(Xh);let r=Xh.x.toFixed(4),e=Xh.y.toFixed(4),t=Xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function Sy(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wy(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Al(r){return r!==""}function s1(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function r1(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function rp(r){return r.replace(Ty,Ey)}var Ay=new Map;function Ey(r,e){let t=Jt[e];if(t===void 0){let n=Ay.get(e);if(n!==void 0)t=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rp(t)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o1(r){return r.replace(Ry,Cy)}function Cy(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function a1(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Iy(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ah?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===jf?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function Py(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case fs:case Ls:e="ENVMAP_TYPE_CUBE";break;case kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ly(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function Dy(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Jo:e="ENVMAP_BLENDING_MULTIPLY";break;case xd:e="ENVMAP_BLENDING_MIX";break;case _d:e="ENVMAP_BLENDING_ADD";break}return e}function Ny(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Uy(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Iy(t),l=Py(t),h=Ly(t),u=Dy(t),f=Ny(t),d=by(t),m=Sy(s),x=i.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Al).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Al).join(`
`),p.length>0&&(p+=`
`)):(g=[a1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),p=[a1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?Jt.tonemapping_pars_fragment:"",t.toneMapping!==hs?yy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,vy("linearToOutputTexel",t.outputColorSpace),My(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Al).join(`
`)),o=rp(o),o=s1(o,t),o=r1(o,t),a=rp(a),a=s1(a,t),a=r1(a,t),o=o1(o),a=o1(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+g+o,M=b+p+a,P=t1(i,i.VERTEX_SHADER,y),G=t1(i,i.FRAGMENT_SHADER,M);i.attachShader(x,P),i.attachShader(x,G),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function O(J){if(r.debug.checkShaderErrors){let le=i.getProgramInfoLog(x)||"",fe=i.getShaderInfoLog(P)||"",te=i.getShaderInfoLog(G)||"",he=le.trim(),ae=fe.trim(),Fe=te.trim(),ye=!0,nt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(ye=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,P,G);else{let et=i1(i,P,"vertex"),ut=i1(i,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+J.name+`
Material Type: `+J.type+`

Program Info Log: `+he+`
`+et+`
`+ut)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(ae===""||Fe==="")&&(nt=!1);nt&&(J.diagnostics={runnable:ye,programLog:he,vertexShader:{log:ae,prefix:g},fragmentShader:{log:Fe,prefix:p}})}i.deleteShader(P),i.deleteShader(G),Q=new ca(i,x),C=wy(i,x)}let Q;this.getUniforms=function(){return Q===void 0&&O(this),Q};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(x,my)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=G,this}var Fy=0,op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ap(e),t.set(e,n)),n}},ap=class{constructor(e){this.id=Fy++,this.code=e,this.usedTimes=0}};function Oy(r,e,t,n,i,s,o){let a=new Tr,c=new op,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(C){return l.add(C),C===0?"uv":`uv${C}`}function g(C,N,J,le,fe){let te=le.fog,he=fe.geometry,ae=C.isMeshStandardMaterial?le.environment:null,Fe=(C.isMeshStandardMaterial?t:e).get(C.envMap||ae),ye=Fe&&Fe.mapping===kr?Fe.image.height:null,nt=m[C.type];C.precision!==null&&(d=i.getMaxPrecision(C.precision),d!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",d,"instead."));let et=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,ut=et!==void 0?et.length:0,Nt=0;he.morphAttributes.position!==void 0&&(Nt=1),he.morphAttributes.normal!==void 0&&(Nt=2),he.morphAttributes.color!==void 0&&(Nt=3);let Rt,Ut,Ot,Ce;if(nt){let Yt=Qi[nt];Rt=Yt.vertexShader,Ut=Yt.fragmentShader}else Rt=C.vertexShader,Ut=C.fragmentShader,c.update(C),Ot=c.getVertexShaderID(C),Ce=c.getFragmentShaderID(C);let ze=r.getRenderTarget(),pe=r.state.buffers.depth.getReversed(),qe=fe.isInstancedMesh===!0,Ze=fe.isBatchedMesh===!0,It=!!C.map,qt=!!C.matcap,j=!!Fe,Ee=!!C.aoMap,Le=!!C.lightMap,Re=!!C.bumpMap,Te=!!C.normalMap,Ke=!!C.displacementMap,He=!!C.emissiveMap,it=!!C.metalnessMap,ht=!!C.roughnessMap,Ct=C.anisotropy>0,W=C.clearcoat>0,w=C.dispersion>0,ue=C.iridescence>0,Me=C.sheen>0,Oe=C.transmission>0,Se=Ct&&!!C.anisotropyMap,ct=W&&!!C.clearcoatMap,Ye=W&&!!C.clearcoatNormalMap,mt=W&&!!C.clearcoatRoughnessMap,vt=ue&&!!C.iridescenceMap,Be=ue&&!!C.iridescenceThicknessMap,tt=Me&&!!C.sheenColorMap,Pt=Me&&!!C.sheenRoughnessMap,yt=!!C.specularMap,ot=!!C.specularColorMap,Vt=!!C.specularIntensityMap,re=Oe&&!!C.transmissionMap,st=Oe&&!!C.thicknessMap,lt=!!C.gradientMap,wt=!!C.alphaMap,Je=C.alphaTest>0,Ge=!!C.alphaHash,Tt=!!C.extensions,Bt=hs;C.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(Bt=r.toneMapping);let on={shaderID:nt,shaderType:C.type,shaderName:C.name,vertexShader:Rt,fragmentShader:Ut,defines:C.defines,customVertexShaderID:Ot,customFragmentShaderID:Ce,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:d,batching:Ze,batchingColor:Ze&&fe._colorsTexture!==null,instancing:qe,instancingColor:qe&&fe.instanceColor!==null,instancingMorph:qe&&fe.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ze===null?r.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:qn,alphaToCoverage:!!C.alphaToCoverage,map:It,matcap:qt,envMap:j,envMapMode:j&&Fe.mapping,envMapCubeUVHeight:ye,aoMap:Ee,lightMap:Le,bumpMap:Re,normalMap:Te,displacementMap:f&&Ke,emissiveMap:He,normalMapObjectSpace:Te&&C.normalMapType===Ld,normalMapTangentSpace:Te&&C.normalMapType===Ns,metalnessMap:it,roughnessMap:ht,anisotropy:Ct,anisotropyMap:Se,clearcoat:W,clearcoatMap:ct,clearcoatNormalMap:Ye,clearcoatRoughnessMap:mt,dispersion:w,iridescence:ue,iridescenceMap:vt,iridescenceThicknessMap:Be,sheen:Me,sheenColorMap:tt,sheenRoughnessMap:Pt,specularMap:yt,specularColorMap:ot,specularIntensityMap:Vt,transmission:Oe,transmissionMap:re,thicknessMap:st,gradientMap:lt,opaque:C.transparent===!1&&C.blending===Xs&&C.alphaToCoverage===!1,alphaMap:wt,alphaTest:Je,alphaHash:Ge,combine:C.combine,mapUv:It&&x(C.map.channel),aoMapUv:Ee&&x(C.aoMap.channel),lightMapUv:Le&&x(C.lightMap.channel),bumpMapUv:Re&&x(C.bumpMap.channel),normalMapUv:Te&&x(C.normalMap.channel),displacementMapUv:Ke&&x(C.displacementMap.channel),emissiveMapUv:He&&x(C.emissiveMap.channel),metalnessMapUv:it&&x(C.metalnessMap.channel),roughnessMapUv:ht&&x(C.roughnessMap.channel),anisotropyMapUv:Se&&x(C.anisotropyMap.channel),clearcoatMapUv:ct&&x(C.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&x(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&x(C.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(C.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&x(C.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&x(C.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(C.sheenRoughnessMap.channel),specularMapUv:yt&&x(C.specularMap.channel),specularColorMapUv:ot&&x(C.specularColorMap.channel),specularIntensityMapUv:Vt&&x(C.specularIntensityMap.channel),transmissionMapUv:re&&x(C.transmissionMap.channel),thicknessMapUv:st&&x(C.thicknessMap.channel),alphaMapUv:wt&&x(C.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(Te||Ct),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:fe.isPoints===!0&&!!he.attributes.uv&&(It||wt),fog:!!te,useFog:C.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:fe.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Nt,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:r.shadowMap.enabled&&J.length>0,shadowMapType:r.shadowMap.type,toneMapping:Bt,decodeVideoTexture:It&&C.map.isVideoTexture===!0&&nn.getTransfer(C.map.colorSpace)===mn,decodeVideoTextureEmissive:He&&C.emissiveMap.isVideoTexture===!0&&nn.getTransfer(C.emissiveMap.colorSpace)===mn,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Rn,flipSided:C.side===ti,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Tt&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&C.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return on.vertexUv1s=l.has(1),on.vertexUv2s=l.has(2),on.vertexUv3s=l.has(3),l.clear(),on}function p(C){let N=[];if(C.shaderID?N.push(C.shaderID):(N.push(C.customVertexShaderID),N.push(C.customFragmentShaderID)),C.defines!==void 0)for(let J in C.defines)N.push(J),N.push(C.defines[J]);return C.isRawShaderMaterial===!1&&(b(N,C),y(N,C),N.push(r.outputColorSpace)),N.push(C.customProgramCacheKey),N.join()}function b(C,N){C.push(N.precision),C.push(N.outputColorSpace),C.push(N.envMapMode),C.push(N.envMapCubeUVHeight),C.push(N.mapUv),C.push(N.alphaMapUv),C.push(N.lightMapUv),C.push(N.aoMapUv),C.push(N.bumpMapUv),C.push(N.normalMapUv),C.push(N.displacementMapUv),C.push(N.emissiveMapUv),C.push(N.metalnessMapUv),C.push(N.roughnessMapUv),C.push(N.anisotropyMapUv),C.push(N.clearcoatMapUv),C.push(N.clearcoatNormalMapUv),C.push(N.clearcoatRoughnessMapUv),C.push(N.iridescenceMapUv),C.push(N.iridescenceThicknessMapUv),C.push(N.sheenColorMapUv),C.push(N.sheenRoughnessMapUv),C.push(N.specularMapUv),C.push(N.specularColorMapUv),C.push(N.specularIntensityMapUv),C.push(N.transmissionMapUv),C.push(N.thicknessMapUv),C.push(N.combine),C.push(N.fogExp2),C.push(N.sizeAttenuation),C.push(N.morphTargetsCount),C.push(N.morphAttributeCount),C.push(N.numDirLights),C.push(N.numPointLights),C.push(N.numSpotLights),C.push(N.numSpotLightMaps),C.push(N.numHemiLights),C.push(N.numRectAreaLights),C.push(N.numDirLightShadows),C.push(N.numPointLightShadows),C.push(N.numSpotLightShadows),C.push(N.numSpotLightShadowsWithMaps),C.push(N.numLightProbes),C.push(N.shadowMapType),C.push(N.toneMapping),C.push(N.numClippingPlanes),C.push(N.numClipIntersection),C.push(N.depthPacking)}function y(C,N){a.disableAll(),N.supportsVertexTextures&&a.enable(0),N.instancing&&a.enable(1),N.instancingColor&&a.enable(2),N.instancingMorph&&a.enable(3),N.matcap&&a.enable(4),N.envMap&&a.enable(5),N.normalMapObjectSpace&&a.enable(6),N.normalMapTangentSpace&&a.enable(7),N.clearcoat&&a.enable(8),N.iridescence&&a.enable(9),N.alphaTest&&a.enable(10),N.vertexColors&&a.enable(11),N.vertexAlphas&&a.enable(12),N.vertexUv1s&&a.enable(13),N.vertexUv2s&&a.enable(14),N.vertexUv3s&&a.enable(15),N.vertexTangents&&a.enable(16),N.anisotropy&&a.enable(17),N.alphaHash&&a.enable(18),N.batching&&a.enable(19),N.dispersion&&a.enable(20),N.batchingColor&&a.enable(21),N.gradientMap&&a.enable(22),C.push(a.mask),a.disableAll(),N.fog&&a.enable(0),N.useFog&&a.enable(1),N.flatShading&&a.enable(2),N.logarithmicDepthBuffer&&a.enable(3),N.reversedDepthBuffer&&a.enable(4),N.skinning&&a.enable(5),N.morphTargets&&a.enable(6),N.morphNormals&&a.enable(7),N.morphColors&&a.enable(8),N.premultipliedAlpha&&a.enable(9),N.shadowMapEnabled&&a.enable(10),N.doubleSided&&a.enable(11),N.flipSided&&a.enable(12),N.useDepthPacking&&a.enable(13),N.dithering&&a.enable(14),N.transmission&&a.enable(15),N.sheen&&a.enable(16),N.opaque&&a.enable(17),N.pointsUvs&&a.enable(18),N.decodeVideoTexture&&a.enable(19),N.decodeVideoTextureEmissive&&a.enable(20),N.alphaToCoverage&&a.enable(21),C.push(a.mask)}function M(C){let N=m[C.type],J;if(N){let le=Qi[N];J=Wd.clone(le.uniforms)}else J=C.uniforms;return J}function P(C,N){let J;for(let le=0,fe=h.length;le<fe;le++){let te=h[le];if(te.cacheKey===N){J=te,++J.usedTimes;break}}return J===void 0&&(J=new Uy(r,N,C,s),h.push(J)),J}function G(C){if(--C.usedTimes===0){let N=h.indexOf(C);h[N]=h[h.length-1],h.pop(),C.destroy()}}function O(C){c.remove(C)}function Q(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:G,releaseShaderCache:O,programs:h,dispose:Q}}function By(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function ky(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function c1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function l1(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},r[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||ky),n.length>1&&n.sort(f||c1),i.length>1&&i.sort(f||c1)}function h(){for(let u=e,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function zy(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new l1,r.set(n,[o])):i>=s.length?(o=new l1,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Vy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new ft};break;case"SpotLight":t={position:new X,direction:new X,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new X,halfWidth:new X,halfHeight:new X};break}return r[e.id]=t,t}}}function Hy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Gy=0;function Wy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Xy(r){let e=new Vy,t=Hy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let i=new X,s=new St,o=new St;function a(l){let h=0,u=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,y=0,M=0,P=0,G=0,O=0;l.sort(Wy);for(let C=0,N=l.length;C<N;C++){let J=l[C],le=J.color,fe=J.intensity,te=J.distance,he=J.shadow&&J.shadow.map?J.shadow.map.texture:null;if(J.isAmbientLight)h+=le.r*fe,u+=le.g*fe,f+=le.b*fe;else if(J.isLightProbe){for(let ae=0;ae<9;ae++)n.probe[ae].addScaledVector(J.sh.coefficients[ae],fe);O++}else if(J.isDirectionalLight){let ae=e.get(J);if(ae.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let Fe=J.shadow,ye=t.get(J);ye.shadowIntensity=Fe.intensity,ye.shadowBias=Fe.bias,ye.shadowNormalBias=Fe.normalBias,ye.shadowRadius=Fe.radius,ye.shadowMapSize=Fe.mapSize,n.directionalShadow[d]=ye,n.directionalShadowMap[d]=he,n.directionalShadowMatrix[d]=J.shadow.matrix,b++}n.directional[d]=ae,d++}else if(J.isSpotLight){let ae=e.get(J);ae.position.setFromMatrixPosition(J.matrixWorld),ae.color.copy(le).multiplyScalar(fe),ae.distance=te,ae.coneCos=Math.cos(J.angle),ae.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),ae.decay=J.decay,n.spot[x]=ae;let Fe=J.shadow;if(J.map&&(n.spotLightMap[P]=J.map,P++,Fe.updateMatrices(J),J.castShadow&&G++),n.spotLightMatrix[x]=Fe.matrix,J.castShadow){let ye=t.get(J);ye.shadowIntensity=Fe.intensity,ye.shadowBias=Fe.bias,ye.shadowNormalBias=Fe.normalBias,ye.shadowRadius=Fe.radius,ye.shadowMapSize=Fe.mapSize,n.spotShadow[x]=ye,n.spotShadowMap[x]=he,M++}x++}else if(J.isRectAreaLight){let ae=e.get(J);ae.color.copy(le).multiplyScalar(fe),ae.halfWidth.set(J.width*.5,0,0),ae.halfHeight.set(0,J.height*.5,0),n.rectArea[g]=ae,g++}else if(J.isPointLight){let ae=e.get(J);if(ae.color.copy(J.color).multiplyScalar(J.intensity),ae.distance=J.distance,ae.decay=J.decay,J.castShadow){let Fe=J.shadow,ye=t.get(J);ye.shadowIntensity=Fe.intensity,ye.shadowBias=Fe.bias,ye.shadowNormalBias=Fe.normalBias,ye.shadowRadius=Fe.radius,ye.shadowMapSize=Fe.mapSize,ye.shadowCameraNear=Fe.camera.near,ye.shadowCameraFar=Fe.camera.far,n.pointShadow[m]=ye,n.pointShadowMap[m]=he,n.pointShadowMatrix[m]=J.shadow.matrix,y++}n.point[m]=ae,m++}else if(J.isHemisphereLight){let ae=e.get(J);ae.skyColor.copy(J.color).multiplyScalar(fe),ae.groundColor.copy(J.groundColor).multiplyScalar(fe),n.hemi[p]=ae,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let Q=n.hash;(Q.directionalLength!==d||Q.pointLength!==m||Q.spotLength!==x||Q.rectAreaLength!==g||Q.hemiLength!==p||Q.numDirectionalShadows!==b||Q.numPointShadows!==y||Q.numSpotShadows!==M||Q.numSpotMaps!==P||Q.numLightProbes!==O)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+P-G,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=O,Q.directionalLength=d,Q.pointLength=m,Q.spotLength=x,Q.rectAreaLength=g,Q.hemiLength=p,Q.numDirectionalShadows=b,Q.numPointShadows=y,Q.numSpotShadows=M,Q.numSpotMaps=P,Q.numLightProbes=O,n.version=Gy++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let y=l[p];if(y.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),u++}else if(y.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function u1(r){let e=new Xy(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function qy(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new u1(r),e.set(i,[a])):s>=o.length?(a=new u1(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`;function Ky(r,e,t){let n=new Rs,i=new Ve,s=new Ve,o=new Qt,a=new Vo({depthPacking:Pd}),c=new Ho,l={},h=t.maxTextureSize,u={[Ii]:ti,[ti]:Ii,[Rn]:Rn},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Yy,fragmentShader:Zy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Lt;m.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Kt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ah;let p=this.type;this.render=function(G,O,Q){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||G.length===0)return;let C=r.getRenderTarget(),N=r.getActiveCubeFace(),J=r.getActiveMipmapLevel(),le=r.state;le.setBlending(us),le.buffers.depth.getReversed()===!0?le.buffers.color.setClear(0,0,0,0):le.buffers.color.setClear(1,1,1,1),le.buffers.depth.setTest(!0),le.setScissorTest(!1);let fe=p!==ji&&this.type===ji,te=p===ji&&this.type!==ji;for(let he=0,ae=G.length;he<ae;he++){let Fe=G[he],ye=Fe.shadow;if(ye===void 0){console.warn("THREE.WebGLShadowMap:",Fe,"has no shadow.");continue}if(ye.autoUpdate===!1&&ye.needsUpdate===!1)continue;i.copy(ye.mapSize);let nt=ye.getFrameExtents();if(i.multiply(nt),s.copy(ye.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/nt.x),i.x=s.x*nt.x,ye.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/nt.y),i.y=s.y*nt.y,ye.mapSize.y=s.y)),ye.map===null||fe===!0||te===!0){let ut=this.type!==ji?{minFilter:An,magFilter:An}:{};ye.map!==null&&ye.map.dispose(),ye.map=new ci(i.x,i.y,ut),ye.map.texture.name=Fe.name+".shadowMap",ye.camera.updateProjectionMatrix()}r.setRenderTarget(ye.map),r.clear();let et=ye.getViewportCount();for(let ut=0;ut<et;ut++){let Nt=ye.getViewport(ut);o.set(s.x*Nt.x,s.y*Nt.y,s.x*Nt.z,s.y*Nt.w),le.viewport(o),ye.updateMatrices(Fe,ut),n=ye.getFrustum(),M(O,Q,ye.camera,Fe,this.type)}ye.isPointLightShadow!==!0&&this.type===ji&&b(ye,Q),ye.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(C,N,J)};function b(G,O){let Q=e.update(x);f.defines.VSM_SAMPLES!==G.blurSamples&&(f.defines.VSM_SAMPLES=G.blurSamples,d.defines.VSM_SAMPLES=G.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new ci(i.x,i.y)),f.uniforms.shadow_pass.value=G.map.texture,f.uniforms.resolution.value=G.mapSize,f.uniforms.radius.value=G.radius,r.setRenderTarget(G.mapPass),r.clear(),r.renderBufferDirect(O,null,Q,f,x,null),d.uniforms.shadow_pass.value=G.mapPass.texture,d.uniforms.resolution.value=G.mapSize,d.uniforms.radius.value=G.radius,r.setRenderTarget(G.map),r.clear(),r.renderBufferDirect(O,null,Q,d,x,null)}function y(G,O,Q,C){let N=null,J=Q.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(J!==void 0)N=J;else if(N=Q.isPointLight===!0?c:a,r.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let le=N.uuid,fe=O.uuid,te=l[le];te===void 0&&(te={},l[le]=te);let he=te[fe];he===void 0&&(he=N.clone(),te[fe]=he,O.addEventListener("dispose",P)),N=he}if(N.visible=O.visible,N.wireframe=O.wireframe,C===ji?N.side=O.shadowSide!==null?O.shadowSide:O.side:N.side=O.shadowSide!==null?O.shadowSide:u[O.side],N.alphaMap=O.alphaMap,N.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,N.map=O.map,N.clipShadows=O.clipShadows,N.clippingPlanes=O.clippingPlanes,N.clipIntersection=O.clipIntersection,N.displacementMap=O.displacementMap,N.displacementScale=O.displacementScale,N.displacementBias=O.displacementBias,N.wireframeLinewidth=O.wireframeLinewidth,N.linewidth=O.linewidth,Q.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let le=r.properties.get(N);le.light=Q}return N}function M(G,O,Q,C,N){if(G.visible===!1)return;if(G.layers.test(O.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&N===ji)&&(!G.frustumCulled||n.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,G.matrixWorld);let fe=e.update(G),te=G.material;if(Array.isArray(te)){let he=fe.groups;for(let ae=0,Fe=he.length;ae<Fe;ae++){let ye=he[ae],nt=te[ye.materialIndex];if(nt&&nt.visible){let et=y(G,nt,C,N);G.onBeforeShadow(r,G,O,Q,fe,et,ye),r.renderBufferDirect(Q,null,fe,et,G,ye),G.onAfterShadow(r,G,O,Q,fe,et,ye)}}}else if(te.visible){let he=y(G,te,C,N);G.onBeforeShadow(r,G,O,Q,fe,he,null),r.renderBufferDirect(Q,null,fe,he,G,null),G.onAfterShadow(r,G,O,Q,fe,he,null)}}let le=G.children;for(let fe=0,te=le.length;fe<te;fe++)M(le[fe],O,Q,C,N)}function P(G){G.target.removeEventListener("dispose",P);for(let Q in l){let C=l[Q],N=G.target.uuid;N in C&&(C[N].dispose(),delete C[N])}}}var Jy={[Oc]:Bc,[kc]:Hc,[zc]:Gc,[qs]:Vc,[Bc]:Oc,[Hc]:kc,[Gc]:zc,[Vc]:qs};function $y(r,e){function t(){let re=!1,st=new Qt,lt=null,wt=new Qt(0,0,0,0);return{setMask:function(Je){lt!==Je&&!re&&(r.colorMask(Je,Je,Je,Je),lt=Je)},setLocked:function(Je){re=Je},setClear:function(Je,Ge,Tt,Bt,on){on===!0&&(Je*=Bt,Ge*=Bt,Tt*=Bt),st.set(Je,Ge,Tt,Bt),wt.equals(st)===!1&&(r.clearColor(Je,Ge,Tt,Bt),wt.copy(st))},reset:function(){re=!1,lt=null,wt.set(-1,0,0,0)}}}function n(){let re=!1,st=!1,lt=null,wt=null,Je=null;return{setReversed:function(Ge){if(st!==Ge){let Tt=e.get("EXT_clip_control");Ge?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),st=Ge;let Bt=Je;Je=null,this.setClear(Bt)}},getReversed:function(){return st},setTest:function(Ge){Ge?ze(r.DEPTH_TEST):pe(r.DEPTH_TEST)},setMask:function(Ge){lt!==Ge&&!re&&(r.depthMask(Ge),lt=Ge)},setFunc:function(Ge){if(st&&(Ge=Jy[Ge]),wt!==Ge){switch(Ge){case Oc:r.depthFunc(r.NEVER);break;case Bc:r.depthFunc(r.ALWAYS);break;case kc:r.depthFunc(r.LESS);break;case qs:r.depthFunc(r.LEQUAL);break;case zc:r.depthFunc(r.EQUAL);break;case Vc:r.depthFunc(r.GEQUAL);break;case Hc:r.depthFunc(r.GREATER);break;case Gc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}wt=Ge}},setLocked:function(Ge){re=Ge},setClear:function(Ge){Je!==Ge&&(st&&(Ge=1-Ge),r.clearDepth(Ge),Je=Ge)},reset:function(){re=!1,lt=null,wt=null,Je=null,st=!1}}}function i(){let re=!1,st=null,lt=null,wt=null,Je=null,Ge=null,Tt=null,Bt=null,on=null;return{setTest:function(Yt){re||(Yt?ze(r.STENCIL_TEST):pe(r.STENCIL_TEST))},setMask:function(Yt){st!==Yt&&!re&&(r.stencilMask(Yt),st=Yt)},setFunc:function(Yt,Ln,si){(lt!==Yt||wt!==Ln||Je!==si)&&(r.stencilFunc(Yt,Ln,si),lt=Yt,wt=Ln,Je=si)},setOp:function(Yt,Ln,si){(Ge!==Yt||Tt!==Ln||Bt!==si)&&(r.stencilOp(Yt,Ln,si),Ge=Yt,Tt=Ln,Bt=si)},setLocked:function(Yt){re=Yt},setClear:function(Yt){on!==Yt&&(r.clearStencil(Yt),on=Yt)},reset:function(){re=!1,st=null,lt=null,wt=null,Je=null,Ge=null,Tt=null,Bt=null,on=null}}}let s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,y=null,M=null,P=null,G=null,O=new ft(0,0,0),Q=0,C=!1,N=null,J=null,le=null,fe=null,te=null,he=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,Fe=0,ye=r.getParameter(r.VERSION);ye.indexOf("WebGL")!==-1?(Fe=parseFloat(/^WebGL (\d)/.exec(ye)[1]),ae=Fe>=1):ye.indexOf("OpenGL ES")!==-1&&(Fe=parseFloat(/^OpenGL ES (\d)/.exec(ye)[1]),ae=Fe>=2);let nt=null,et={},ut=r.getParameter(r.SCISSOR_BOX),Nt=r.getParameter(r.VIEWPORT),Rt=new Qt().fromArray(ut),Ut=new Qt().fromArray(Nt);function Ot(re,st,lt,wt){let Je=new Uint8Array(4),Ge=r.createTexture();r.bindTexture(re,Ge),r.texParameteri(re,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(re,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Tt=0;Tt<lt;Tt++)re===r.TEXTURE_3D||re===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,wt,0,r.RGBA,r.UNSIGNED_BYTE,Je):r.texImage2D(st+Tt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Je);return Ge}let Ce={};Ce[r.TEXTURE_2D]=Ot(r.TEXTURE_2D,r.TEXTURE_2D,1),Ce[r.TEXTURE_CUBE_MAP]=Ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[r.TEXTURE_2D_ARRAY]=Ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ce[r.TEXTURE_3D]=Ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ze(r.DEPTH_TEST),o.setFunc(qs),Re(!1),Te(Th),ze(r.CULL_FACE),Ee(us);function ze(re){h[re]!==!0&&(r.enable(re),h[re]=!0)}function pe(re){h[re]!==!1&&(r.disable(re),h[re]=!1)}function qe(re,st){return u[re]!==st?(r.bindFramebuffer(re,st),u[re]=st,re===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=st),re===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=st),!0):!1}function Ze(re,st){let lt=d,wt=!1;if(re){lt=f.get(st),lt===void 0&&(lt=[],f.set(st,lt));let Je=re.textures;if(lt.length!==Je.length||lt[0]!==r.COLOR_ATTACHMENT0){for(let Ge=0,Tt=Je.length;Ge<Tt;Ge++)lt[Ge]=r.COLOR_ATTACHMENT0+Ge;lt.length=Je.length,wt=!0}}else lt[0]!==r.BACK&&(lt[0]=r.BACK,wt=!0);wt&&r.drawBuffers(lt)}function It(re){return m!==re?(r.useProgram(re),m=re,!0):!1}let qt={[Ts]:r.FUNC_ADD,[ed]:r.FUNC_SUBTRACT,[td]:r.FUNC_REVERSE_SUBTRACT};qt[nd]=r.MIN,qt[id]=r.MAX;let j={[sd]:r.ZERO,[rd]:r.ONE,[od]:r.SRC_COLOR,[Da]:r.SRC_ALPHA,[fd]:r.SRC_ALPHA_SATURATE,[ud]:r.DST_COLOR,[cd]:r.DST_ALPHA,[ad]:r.ONE_MINUS_SRC_COLOR,[Na]:r.ONE_MINUS_SRC_ALPHA,[hd]:r.ONE_MINUS_DST_COLOR,[ld]:r.ONE_MINUS_DST_ALPHA,[dd]:r.CONSTANT_COLOR,[pd]:r.ONE_MINUS_CONSTANT_COLOR,[md]:r.CONSTANT_ALPHA,[gd]:r.ONE_MINUS_CONSTANT_ALPHA};function Ee(re,st,lt,wt,Je,Ge,Tt,Bt,on,Yt){if(re===us){x===!0&&(pe(r.BLEND),x=!1);return}if(x===!1&&(ze(r.BLEND),x=!0),re!==Qf){if(re!==g||Yt!==C){if((p!==Ts||M!==Ts)&&(r.blendEquation(r.FUNC_ADD),p=Ts,M=Ts),Yt)switch(re){case Xs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Eh:r.blendFunc(r.ONE,r.ONE);break;case Rh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ch:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",re);break}else switch(re){case Xs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Eh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",re);break}b=null,y=null,P=null,G=null,O.set(0,0,0),Q=0,g=re,C=Yt}return}Je=Je||st,Ge=Ge||lt,Tt=Tt||wt,(st!==p||Je!==M)&&(r.blendEquationSeparate(qt[st],qt[Je]),p=st,M=Je),(lt!==b||wt!==y||Ge!==P||Tt!==G)&&(r.blendFuncSeparate(j[lt],j[wt],j[Ge],j[Tt]),b=lt,y=wt,P=Ge,G=Tt),(Bt.equals(O)===!1||on!==Q)&&(r.blendColor(Bt.r,Bt.g,Bt.b,on),O.copy(Bt),Q=on),g=re,C=!1}function Le(re,st){re.side===Rn?pe(r.CULL_FACE):ze(r.CULL_FACE);let lt=re.side===ti;st&&(lt=!lt),Re(lt),re.blending===Xs&&re.transparent===!1?Ee(us):Ee(re.blending,re.blendEquation,re.blendSrc,re.blendDst,re.blendEquationAlpha,re.blendSrcAlpha,re.blendDstAlpha,re.blendColor,re.blendAlpha,re.premultipliedAlpha),o.setFunc(re.depthFunc),o.setTest(re.depthTest),o.setMask(re.depthWrite),s.setMask(re.colorWrite);let wt=re.stencilWrite;a.setTest(wt),wt&&(a.setMask(re.stencilWriteMask),a.setFunc(re.stencilFunc,re.stencilRef,re.stencilFuncMask),a.setOp(re.stencilFail,re.stencilZFail,re.stencilZPass)),He(re.polygonOffset,re.polygonOffsetFactor,re.polygonOffsetUnits),re.alphaToCoverage===!0?ze(r.SAMPLE_ALPHA_TO_COVERAGE):pe(r.SAMPLE_ALPHA_TO_COVERAGE)}function Re(re){N!==re&&(re?r.frontFace(r.CW):r.frontFace(r.CCW),N=re)}function Te(re){re!==Jf?(ze(r.CULL_FACE),re!==J&&(re===Th?r.cullFace(r.BACK):re===$f?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):pe(r.CULL_FACE),J=re}function Ke(re){re!==le&&(ae&&r.lineWidth(re),le=re)}function He(re,st,lt){re?(ze(r.POLYGON_OFFSET_FILL),(fe!==st||te!==lt)&&(r.polygonOffset(st,lt),fe=st,te=lt)):pe(r.POLYGON_OFFSET_FILL)}function it(re){re?ze(r.SCISSOR_TEST):pe(r.SCISSOR_TEST)}function ht(re){re===void 0&&(re=r.TEXTURE0+he-1),nt!==re&&(r.activeTexture(re),nt=re)}function Ct(re,st,lt){lt===void 0&&(nt===null?lt=r.TEXTURE0+he-1:lt=nt);let wt=et[lt];wt===void 0&&(wt={type:void 0,texture:void 0},et[lt]=wt),(wt.type!==re||wt.texture!==st)&&(nt!==lt&&(r.activeTexture(lt),nt=lt),r.bindTexture(re,st||Ce[re]),wt.type=re,wt.texture=st)}function W(){let re=et[nt];re!==void 0&&re.type!==void 0&&(r.bindTexture(re.type,null),re.type=void 0,re.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function ue(){try{r.compressedTexImage3D(...arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function Me(){try{r.texSubImage2D(...arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function Oe(){try{r.texSubImage3D(...arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function Se(){try{r.compressedTexSubImage2D(...arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function ct(){try{r.compressedTexSubImage3D(...arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function Ye(){try{r.texStorage2D(...arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function mt(){try{r.texStorage3D(...arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function vt(){try{r.texImage2D(...arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function Be(){try{r.texImage3D(...arguments)}catch(re){console.error("THREE.WebGLState:",re)}}function tt(re){Rt.equals(re)===!1&&(r.scissor(re.x,re.y,re.z,re.w),Rt.copy(re))}function Pt(re){Ut.equals(re)===!1&&(r.viewport(re.x,re.y,re.z,re.w),Ut.copy(re))}function yt(re,st){let lt=l.get(st);lt===void 0&&(lt=new WeakMap,l.set(st,lt));let wt=lt.get(re);wt===void 0&&(wt=r.getUniformBlockIndex(st,re.name),lt.set(re,wt))}function ot(re,st){let wt=l.get(st).get(re);c.get(st)!==wt&&(r.uniformBlockBinding(st,wt,re.__bindingPointIndex),c.set(st,wt))}function Vt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},nt=null,et={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,y=null,M=null,P=null,G=null,O=new ft(0,0,0),Q=0,C=!1,N=null,J=null,le=null,fe=null,te=null,Rt.set(0,0,r.canvas.width,r.canvas.height),Ut.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ze,disable:pe,bindFramebuffer:qe,drawBuffers:Ze,useProgram:It,setBlending:Ee,setMaterial:Le,setFlipSided:Re,setCullFace:Te,setLineWidth:Ke,setPolygonOffset:He,setScissorTest:it,activeTexture:ht,bindTexture:Ct,unbindTexture:W,compressedTexImage2D:w,compressedTexImage3D:ue,texImage2D:vt,texImage3D:Be,updateUBOMapping:yt,uniformBlockBinding:ot,texStorage2D:Ye,texStorage3D:mt,texSubImage2D:Me,texSubImage3D:Oe,compressedTexSubImage2D:Se,compressedTexSubImage3D:ct,scissor:tt,viewport:Pt,reset:Vt}}function jy(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(W,w){return d?new OffscreenCanvas(W,w):wo("canvas")}function x(W,w,ue){let Me=1,Oe=Ct(W);if((Oe.width>ue||Oe.height>ue)&&(Me=ue/Math.max(Oe.width,Oe.height)),Me<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let Se=Math.floor(Me*Oe.width),ct=Math.floor(Me*Oe.height);u===void 0&&(u=m(Se,ct));let Ye=w?m(Se,ct):u;return Ye.width=Se,Ye.height=ct,Ye.getContext("2d").drawImage(W,0,0,Se,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Oe.width+"x"+Oe.height+") to ("+Se+"x"+ct+")."),Ye}else return"data"in W&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Oe.width+"x"+Oe.height+")."),W;return W}function g(W){return W.generateMipmaps}function p(W){r.generateMipmap(W)}function b(W){return W.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?r.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(W,w,ue,Me,Oe=!1){if(W!==null){if(r[W]!==void 0)return r[W];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Se=w;if(w===r.RED&&(ue===r.FLOAT&&(Se=r.R32F),ue===r.HALF_FLOAT&&(Se=r.R16F),ue===r.UNSIGNED_BYTE&&(Se=r.R8)),w===r.RED_INTEGER&&(ue===r.UNSIGNED_BYTE&&(Se=r.R8UI),ue===r.UNSIGNED_SHORT&&(Se=r.R16UI),ue===r.UNSIGNED_INT&&(Se=r.R32UI),ue===r.BYTE&&(Se=r.R8I),ue===r.SHORT&&(Se=r.R16I),ue===r.INT&&(Se=r.R32I)),w===r.RG&&(ue===r.FLOAT&&(Se=r.RG32F),ue===r.HALF_FLOAT&&(Se=r.RG16F),ue===r.UNSIGNED_BYTE&&(Se=r.RG8)),w===r.RG_INTEGER&&(ue===r.UNSIGNED_BYTE&&(Se=r.RG8UI),ue===r.UNSIGNED_SHORT&&(Se=r.RG16UI),ue===r.UNSIGNED_INT&&(Se=r.RG32UI),ue===r.BYTE&&(Se=r.RG8I),ue===r.SHORT&&(Se=r.RG16I),ue===r.INT&&(Se=r.RG32I)),w===r.RGB_INTEGER&&(ue===r.UNSIGNED_BYTE&&(Se=r.RGB8UI),ue===r.UNSIGNED_SHORT&&(Se=r.RGB16UI),ue===r.UNSIGNED_INT&&(Se=r.RGB32UI),ue===r.BYTE&&(Se=r.RGB8I),ue===r.SHORT&&(Se=r.RGB16I),ue===r.INT&&(Se=r.RGB32I)),w===r.RGBA_INTEGER&&(ue===r.UNSIGNED_BYTE&&(Se=r.RGBA8UI),ue===r.UNSIGNED_SHORT&&(Se=r.RGBA16UI),ue===r.UNSIGNED_INT&&(Se=r.RGBA32UI),ue===r.BYTE&&(Se=r.RGBA8I),ue===r.SHORT&&(Se=r.RGBA16I),ue===r.INT&&(Se=r.RGBA32I)),w===r.RGB&&(ue===r.UNSIGNED_INT_5_9_9_9_REV&&(Se=r.RGB9_E5),ue===r.UNSIGNED_INT_10F_11F_11F_REV&&(Se=r.R11F_G11F_B10F)),w===r.RGBA){let ct=Oe?bo:nn.getTransfer(Me);ue===r.FLOAT&&(Se=r.RGBA32F),ue===r.HALF_FLOAT&&(Se=r.RGBA16F),ue===r.UNSIGNED_BYTE&&(Se=ct===mn?r.SRGB8_ALPHA8:r.RGBA8),ue===r.UNSIGNED_SHORT_4_4_4_4&&(Se=r.RGBA4),ue===r.UNSIGNED_SHORT_5_5_5_1&&(Se=r.RGB5_A1)}return(Se===r.R16F||Se===r.R32F||Se===r.RG16F||Se===r.RG32F||Se===r.RGBA16F||Se===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Se}function M(W,w){let ue;return W?w===null||w===Di||w===Hr?ue=r.DEPTH24_STENCIL8:w===Yn?ue=r.DEPTH32F_STENCIL8:w===zr&&(ue=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Di||w===Hr?ue=r.DEPTH_COMPONENT24:w===Yn?ue=r.DEPTH_COMPONENT32F:w===zr&&(ue=r.DEPTH_COMPONENT16),ue}function P(W,w){return g(W)===!0||W.isFramebufferTexture&&W.minFilter!==An&&W.minFilter!==pn?Math.log2(Math.max(w.width,w.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?w.mipmaps.length:1}function G(W){let w=W.target;w.removeEventListener("dispose",G),Q(w),w.isVideoTexture&&h.delete(w)}function O(W){let w=W.target;w.removeEventListener("dispose",O),N(w)}function Q(W){let w=n.get(W);if(w.__webglInit===void 0)return;let ue=W.source,Me=f.get(ue);if(Me){let Oe=Me[w.__cacheKey];Oe.usedTimes--,Oe.usedTimes===0&&C(W),Object.keys(Me).length===0&&f.delete(ue)}n.remove(W)}function C(W){let w=n.get(W);r.deleteTexture(w.__webglTexture);let ue=W.source,Me=f.get(ue);delete Me[w.__cacheKey],o.memory.textures--}function N(W){let w=n.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),n.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(w.__webglFramebuffer[Me]))for(let Oe=0;Oe<w.__webglFramebuffer[Me].length;Oe++)r.deleteFramebuffer(w.__webglFramebuffer[Me][Oe]);else r.deleteFramebuffer(w.__webglFramebuffer[Me]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[Me])}else{if(Array.isArray(w.__webglFramebuffer))for(let Me=0;Me<w.__webglFramebuffer.length;Me++)r.deleteFramebuffer(w.__webglFramebuffer[Me]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Me=0;Me<w.__webglColorRenderbuffer.length;Me++)w.__webglColorRenderbuffer[Me]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[Me]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ue=W.textures;for(let Me=0,Oe=ue.length;Me<Oe;Me++){let Se=n.get(ue[Me]);Se.__webglTexture&&(r.deleteTexture(Se.__webglTexture),o.memory.textures--),n.remove(ue[Me])}n.remove(W)}let J=0;function le(){J=0}function fe(){let W=J;return W>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+W+" texture units while this GPU supports only "+i.maxTextures),J+=1,W}function te(W){let w=[];return w.push(W.wrapS),w.push(W.wrapT),w.push(W.wrapR||0),w.push(W.magFilter),w.push(W.minFilter),w.push(W.anisotropy),w.push(W.internalFormat),w.push(W.format),w.push(W.type),w.push(W.generateMipmaps),w.push(W.premultiplyAlpha),w.push(W.flipY),w.push(W.unpackAlignment),w.push(W.colorSpace),w.join()}function he(W,w){let ue=n.get(W);if(W.isVideoTexture&&it(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&ue.__version!==W.version){let Me=W.image;if(Me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(ue,W,w);return}}else W.isExternalTexture&&(ue.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,ue.__webglTexture,r.TEXTURE0+w)}function ae(W,w){let ue=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ue.__version!==W.version){Ce(ue,W,w);return}t.bindTexture(r.TEXTURE_2D_ARRAY,ue.__webglTexture,r.TEXTURE0+w)}function Fe(W,w){let ue=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ue.__version!==W.version){Ce(ue,W,w);return}t.bindTexture(r.TEXTURE_3D,ue.__webglTexture,r.TEXTURE0+w)}function ye(W,w){let ue=n.get(W);if(W.version>0&&ue.__version!==W.version){ze(ue,W,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,ue.__webglTexture,r.TEXTURE0+w)}let nt={[Xn]:r.REPEAT,[ai]:r.CLAMP_TO_EDGE,[Ys]:r.MIRRORED_REPEAT},et={[An]:r.NEAREST,[Qo]:r.NEAREST_MIPMAP_NEAREST,[Ds]:r.NEAREST_MIPMAP_LINEAR,[pn]:r.LINEAR,[ir]:r.LINEAR_MIPMAP_NEAREST,[zn]:r.LINEAR_MIPMAP_LINEAR},ut={[Dd]:r.NEVER,[kd]:r.ALWAYS,[Nd]:r.LESS,[kh]:r.LEQUAL,[Ud]:r.EQUAL,[Bd]:r.GEQUAL,[Fd]:r.GREATER,[Od]:r.NOTEQUAL};function Nt(W,w){if(w.type===Yn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===pn||w.magFilter===ir||w.magFilter===Ds||w.magFilter===zn||w.minFilter===pn||w.minFilter===ir||w.minFilter===Ds||w.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(W,r.TEXTURE_WRAP_S,nt[w.wrapS]),r.texParameteri(W,r.TEXTURE_WRAP_T,nt[w.wrapT]),(W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY)&&r.texParameteri(W,r.TEXTURE_WRAP_R,nt[w.wrapR]),r.texParameteri(W,r.TEXTURE_MAG_FILTER,et[w.magFilter]),r.texParameteri(W,r.TEXTURE_MIN_FILTER,et[w.minFilter]),w.compareFunction&&(r.texParameteri(W,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(W,r.TEXTURE_COMPARE_FUNC,ut[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===An||w.minFilter!==Ds&&w.minFilter!==zn||w.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");r.texParameterf(W,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Rt(W,w){let ue=!1;W.__webglInit===void 0&&(W.__webglInit=!0,w.addEventListener("dispose",G));let Me=w.source,Oe=f.get(Me);Oe===void 0&&(Oe={},f.set(Me,Oe));let Se=te(w);if(Se!==W.__cacheKey){Oe[Se]===void 0&&(Oe[Se]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,ue=!0),Oe[Se].usedTimes++;let ct=Oe[W.__cacheKey];ct!==void 0&&(Oe[W.__cacheKey].usedTimes--,ct.usedTimes===0&&C(w)),W.__cacheKey=Se,W.__webglTexture=Oe[Se].texture}return ue}function Ut(W,w,ue){return Math.floor(Math.floor(W/ue)/w)}function Ot(W,w,ue,Me){let Se=W.updateRanges;if(Se.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,ue,Me,w.data);else{Se.sort((Be,tt)=>Be.start-tt.start);let ct=0;for(let Be=1;Be<Se.length;Be++){let tt=Se[ct],Pt=Se[Be],yt=tt.start+tt.count,ot=Ut(Pt.start,w.width,4),Vt=Ut(tt.start,w.width,4);Pt.start<=yt+1&&ot===Vt&&Ut(Pt.start+Pt.count-1,w.width,4)===ot?tt.count=Math.max(tt.count,Pt.start+Pt.count-tt.start):(++ct,Se[ct]=Pt)}Se.length=ct+1;let Ye=r.getParameter(r.UNPACK_ROW_LENGTH),mt=r.getParameter(r.UNPACK_SKIP_PIXELS),vt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Be=0,tt=Se.length;Be<tt;Be++){let Pt=Se[Be],yt=Math.floor(Pt.start/4),ot=Math.ceil(Pt.count/4),Vt=yt%w.width,re=Math.floor(yt/w.width),st=ot,lt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Vt),r.pixelStorei(r.UNPACK_SKIP_ROWS,re),t.texSubImage2D(r.TEXTURE_2D,0,Vt,re,st,lt,ue,Me,w.data)}W.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Ye),r.pixelStorei(r.UNPACK_SKIP_PIXELS,mt),r.pixelStorei(r.UNPACK_SKIP_ROWS,vt)}}function Ce(W,w,ue){let Me=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Me=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Me=r.TEXTURE_3D);let Oe=Rt(W,w),Se=w.source;t.bindTexture(Me,W.__webglTexture,r.TEXTURE0+ue);let ct=n.get(Se);if(Se.version!==ct.__version||Oe===!0){t.activeTexture(r.TEXTURE0+ue);let Ye=nn.getPrimaries(nn.workingColorSpace),mt=w.colorSpace===ds?null:nn.getPrimaries(w.colorSpace),vt=w.colorSpace===ds||Ye===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Be=x(w.image,!1,i.maxTextureSize);Be=ht(w,Be);let tt=s.convert(w.format,w.colorSpace),Pt=s.convert(w.type),yt=y(w.internalFormat,tt,Pt,w.colorSpace,w.isVideoTexture);Nt(Me,w);let ot,Vt=w.mipmaps,re=w.isVideoTexture!==!0,st=ct.__version===void 0||Oe===!0,lt=Se.dataReady,wt=P(w,Be);if(w.isDepthTexture)yt=M(w.format===Gr,w.type),st&&(re?t.texStorage2D(r.TEXTURE_2D,1,yt,Be.width,Be.height):t.texImage2D(r.TEXTURE_2D,0,yt,Be.width,Be.height,0,tt,Pt,null));else if(w.isDataTexture)if(Vt.length>0){re&&st&&t.texStorage2D(r.TEXTURE_2D,wt,yt,Vt[0].width,Vt[0].height);for(let Je=0,Ge=Vt.length;Je<Ge;Je++)ot=Vt[Je],re?lt&&t.texSubImage2D(r.TEXTURE_2D,Je,0,0,ot.width,ot.height,tt,Pt,ot.data):t.texImage2D(r.TEXTURE_2D,Je,yt,ot.width,ot.height,0,tt,Pt,ot.data);w.generateMipmaps=!1}else re?(st&&t.texStorage2D(r.TEXTURE_2D,wt,yt,Be.width,Be.height),lt&&Ot(w,Be,tt,Pt)):t.texImage2D(r.TEXTURE_2D,0,yt,Be.width,Be.height,0,tt,Pt,Be.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){re&&st&&t.texStorage3D(r.TEXTURE_2D_ARRAY,wt,yt,Vt[0].width,Vt[0].height,Be.depth);for(let Je=0,Ge=Vt.length;Je<Ge;Je++)if(ot=Vt[Je],w.format!==Bn)if(tt!==null)if(re){if(lt)if(w.layerUpdates.size>0){let Tt=Hh(ot.width,ot.height,w.format,w.type);for(let Bt of w.layerUpdates){let on=ot.data.subarray(Bt*Tt/ot.data.BYTES_PER_ELEMENT,(Bt+1)*Tt/ot.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Je,0,0,Bt,ot.width,ot.height,1,tt,on)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Je,0,0,0,ot.width,ot.height,Be.depth,tt,ot.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Je,yt,ot.width,ot.height,Be.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?lt&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Je,0,0,0,ot.width,ot.height,Be.depth,tt,Pt,ot.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Je,yt,ot.width,ot.height,Be.depth,0,tt,Pt,ot.data)}else{re&&st&&t.texStorage2D(r.TEXTURE_2D,wt,yt,Vt[0].width,Vt[0].height);for(let Je=0,Ge=Vt.length;Je<Ge;Je++)ot=Vt[Je],w.format!==Bn?tt!==null?re?lt&&t.compressedTexSubImage2D(r.TEXTURE_2D,Je,0,0,ot.width,ot.height,tt,ot.data):t.compressedTexImage2D(r.TEXTURE_2D,Je,yt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?lt&&t.texSubImage2D(r.TEXTURE_2D,Je,0,0,ot.width,ot.height,tt,Pt,ot.data):t.texImage2D(r.TEXTURE_2D,Je,yt,ot.width,ot.height,0,tt,Pt,ot.data)}else if(w.isDataArrayTexture)if(re){if(st&&t.texStorage3D(r.TEXTURE_2D_ARRAY,wt,yt,Be.width,Be.height,Be.depth),lt)if(w.layerUpdates.size>0){let Je=Hh(Be.width,Be.height,w.format,w.type);for(let Ge of w.layerUpdates){let Tt=Be.data.subarray(Ge*Je/Be.data.BYTES_PER_ELEMENT,(Ge+1)*Je/Be.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ge,Be.width,Be.height,1,tt,Pt,Tt)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Be.width,Be.height,Be.depth,tt,Pt,Be.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,yt,Be.width,Be.height,Be.depth,0,tt,Pt,Be.data);else if(w.isData3DTexture)re?(st&&t.texStorage3D(r.TEXTURE_3D,wt,yt,Be.width,Be.height,Be.depth),lt&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Be.width,Be.height,Be.depth,tt,Pt,Be.data)):t.texImage3D(r.TEXTURE_3D,0,yt,Be.width,Be.height,Be.depth,0,tt,Pt,Be.data);else if(w.isFramebufferTexture){if(st)if(re)t.texStorage2D(r.TEXTURE_2D,wt,yt,Be.width,Be.height);else{let Je=Be.width,Ge=Be.height;for(let Tt=0;Tt<wt;Tt++)t.texImage2D(r.TEXTURE_2D,Tt,yt,Je,Ge,0,tt,Pt,null),Je>>=1,Ge>>=1}}else if(Vt.length>0){if(re&&st){let Je=Ct(Vt[0]);t.texStorage2D(r.TEXTURE_2D,wt,yt,Je.width,Je.height)}for(let Je=0,Ge=Vt.length;Je<Ge;Je++)ot=Vt[Je],re?lt&&t.texSubImage2D(r.TEXTURE_2D,Je,0,0,tt,Pt,ot):t.texImage2D(r.TEXTURE_2D,Je,yt,tt,Pt,ot);w.generateMipmaps=!1}else if(re){if(st){let Je=Ct(Be);t.texStorage2D(r.TEXTURE_2D,wt,yt,Je.width,Je.height)}lt&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,tt,Pt,Be)}else t.texImage2D(r.TEXTURE_2D,0,yt,tt,Pt,Be);g(w)&&p(Me),ct.__version=Se.version,w.onUpdate&&w.onUpdate(w)}W.__version=w.version}function ze(W,w,ue){if(w.image.length!==6)return;let Me=Rt(W,w),Oe=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+ue);let Se=n.get(Oe);if(Oe.version!==Se.__version||Me===!0){t.activeTexture(r.TEXTURE0+ue);let ct=nn.getPrimaries(nn.workingColorSpace),Ye=w.colorSpace===ds?null:nn.getPrimaries(w.colorSpace),mt=w.colorSpace===ds||ct===Ye?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,Be=w.image[0]&&w.image[0].isDataTexture,tt=[];for(let Ge=0;Ge<6;Ge++)!vt&&!Be?tt[Ge]=x(w.image[Ge],!0,i.maxCubemapSize):tt[Ge]=Be?w.image[Ge].image:w.image[Ge],tt[Ge]=ht(w,tt[Ge]);let Pt=tt[0],yt=s.convert(w.format,w.colorSpace),ot=s.convert(w.type),Vt=y(w.internalFormat,yt,ot,w.colorSpace),re=w.isVideoTexture!==!0,st=Se.__version===void 0||Me===!0,lt=Oe.dataReady,wt=P(w,Pt);Nt(r.TEXTURE_CUBE_MAP,w);let Je;if(vt){re&&st&&t.texStorage2D(r.TEXTURE_CUBE_MAP,wt,Vt,Pt.width,Pt.height);for(let Ge=0;Ge<6;Ge++){Je=tt[Ge].mipmaps;for(let Tt=0;Tt<Je.length;Tt++){let Bt=Je[Tt];w.format!==Bn?yt!==null?re?lt&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Tt,0,0,Bt.width,Bt.height,yt,Bt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Tt,Vt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?lt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Tt,0,0,Bt.width,Bt.height,yt,ot,Bt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Tt,Vt,Bt.width,Bt.height,0,yt,ot,Bt.data)}}}else{if(Je=w.mipmaps,re&&st){Je.length>0&&wt++;let Ge=Ct(tt[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,wt,Vt,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(Be){re?lt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,tt[Ge].width,tt[Ge].height,yt,ot,tt[Ge].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Vt,tt[Ge].width,tt[Ge].height,0,yt,ot,tt[Ge].data);for(let Tt=0;Tt<Je.length;Tt++){let on=Je[Tt].image[Ge].image;re?lt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Tt+1,0,0,on.width,on.height,yt,ot,on.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Tt+1,Vt,on.width,on.height,0,yt,ot,on.data)}}else{re?lt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,yt,ot,tt[Ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Vt,yt,ot,tt[Ge]);for(let Tt=0;Tt<Je.length;Tt++){let Bt=Je[Tt];re?lt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Tt+1,0,0,yt,ot,Bt.image[Ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Tt+1,Vt,yt,ot,Bt.image[Ge])}}}g(w)&&p(r.TEXTURE_CUBE_MAP),Se.__version=Oe.version,w.onUpdate&&w.onUpdate(w)}W.__version=w.version}function pe(W,w,ue,Me,Oe,Se){let ct=s.convert(ue.format,ue.colorSpace),Ye=s.convert(ue.type),mt=y(ue.internalFormat,ct,Ye,ue.colorSpace),vt=n.get(w),Be=n.get(ue);if(Be.__renderTarget=w,!vt.__hasExternalTextures){let tt=Math.max(1,w.width>>Se),Pt=Math.max(1,w.height>>Se);Oe===r.TEXTURE_3D||Oe===r.TEXTURE_2D_ARRAY?t.texImage3D(Oe,Se,mt,tt,Pt,w.depth,0,ct,Ye,null):t.texImage2D(Oe,Se,mt,tt,Pt,0,ct,Ye,null)}t.bindFramebuffer(r.FRAMEBUFFER,W),He(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Me,Oe,Be.__webglTexture,0,Ke(w)):(Oe===r.TEXTURE_2D||Oe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Oe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Me,Oe,Be.__webglTexture,Se),t.bindFramebuffer(r.FRAMEBUFFER,null)}function qe(W,w,ue){if(r.bindRenderbuffer(r.RENDERBUFFER,W),w.depthBuffer){let Me=w.depthTexture,Oe=Me&&Me.isDepthTexture?Me.type:null,Se=M(w.stencilBuffer,Oe),ct=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ye=Ke(w);He(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ye,Se,w.width,w.height):ue?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye,Se,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Se,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,W)}else{let Me=w.textures;for(let Oe=0;Oe<Me.length;Oe++){let Se=Me[Oe],ct=s.convert(Se.format,Se.colorSpace),Ye=s.convert(Se.type),mt=y(Se.internalFormat,ct,Ye,Se.colorSpace),vt=Ke(w);ue&&He(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,vt,mt,w.width,w.height):He(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,vt,mt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,mt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ze(W,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,W),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Me=n.get(w.depthTexture);Me.__renderTarget=w,(!Me.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),he(w.depthTexture,0);let Oe=Me.__webglTexture,Se=Ke(w);if(w.depthTexture.format===yr)He(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Oe,0,Se):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Oe,0);else if(w.depthTexture.format===Gr)He(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Oe,0,Se):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Oe,0);else throw new Error("Unknown depthTexture format")}function It(W){let w=n.get(W),ue=W.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==W.depthTexture){let Me=W.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Me){let Oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Me.removeEventListener("dispose",Oe)};Me.addEventListener("dispose",Oe),w.__depthDisposeCallback=Oe}w.__boundDepthTexture=Me}if(W.depthTexture&&!w.__autoAllocateDepthBuffer){if(ue)throw new Error("target.depthTexture not supported in Cube render targets");let Me=W.texture.mipmaps;Me&&Me.length>0?Ze(w.__webglFramebuffer[0],W):Ze(w.__webglFramebuffer,W)}else if(ue){w.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[Me]),w.__webglDepthbuffer[Me]===void 0)w.__webglDepthbuffer[Me]=r.createRenderbuffer(),qe(w.__webglDepthbuffer[Me],W,!1);else{let Oe=W.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer[Me];r.bindRenderbuffer(r.RENDERBUFFER,Se),r.framebufferRenderbuffer(r.FRAMEBUFFER,Oe,r.RENDERBUFFER,Se)}}else{let Me=W.texture.mipmaps;if(Me&&Me.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),qe(w.__webglDepthbuffer,W,!1);else{let Oe=W.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Se),r.framebufferRenderbuffer(r.FRAMEBUFFER,Oe,r.RENDERBUFFER,Se)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function qt(W,w,ue){let Me=n.get(W);w!==void 0&&pe(Me.__webglFramebuffer,W,W.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ue!==void 0&&It(W)}function j(W){let w=W.texture,ue=n.get(W),Me=n.get(w);W.addEventListener("dispose",O);let Oe=W.textures,Se=W.isWebGLCubeRenderTarget===!0,ct=Oe.length>1;if(ct||(Me.__webglTexture===void 0&&(Me.__webglTexture=r.createTexture()),Me.__version=w.version,o.memory.textures++),Se){ue.__webglFramebuffer=[];for(let Ye=0;Ye<6;Ye++)if(w.mipmaps&&w.mipmaps.length>0){ue.__webglFramebuffer[Ye]=[];for(let mt=0;mt<w.mipmaps.length;mt++)ue.__webglFramebuffer[Ye][mt]=r.createFramebuffer()}else ue.__webglFramebuffer[Ye]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ue.__webglFramebuffer=[];for(let Ye=0;Ye<w.mipmaps.length;Ye++)ue.__webglFramebuffer[Ye]=r.createFramebuffer()}else ue.__webglFramebuffer=r.createFramebuffer();if(ct)for(let Ye=0,mt=Oe.length;Ye<mt;Ye++){let vt=n.get(Oe[Ye]);vt.__webglTexture===void 0&&(vt.__webglTexture=r.createTexture(),o.memory.textures++)}if(W.samples>0&&He(W)===!1){ue.__webglMultisampledFramebuffer=r.createFramebuffer(),ue.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglMultisampledFramebuffer);for(let Ye=0;Ye<Oe.length;Ye++){let mt=Oe[Ye];ue.__webglColorRenderbuffer[Ye]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ue.__webglColorRenderbuffer[Ye]);let vt=s.convert(mt.format,mt.colorSpace),Be=s.convert(mt.type),tt=y(mt.internalFormat,vt,Be,mt.colorSpace,W.isXRRenderTarget===!0),Pt=Ke(W);r.renderbufferStorageMultisample(r.RENDERBUFFER,Pt,tt,W.width,W.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.RENDERBUFFER,ue.__webglColorRenderbuffer[Ye])}r.bindRenderbuffer(r.RENDERBUFFER,null),W.depthBuffer&&(ue.__webglDepthRenderbuffer=r.createRenderbuffer(),qe(ue.__webglDepthRenderbuffer,W,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Se){t.bindTexture(r.TEXTURE_CUBE_MAP,Me.__webglTexture),Nt(r.TEXTURE_CUBE_MAP,w);for(let Ye=0;Ye<6;Ye++)if(w.mipmaps&&w.mipmaps.length>0)for(let mt=0;mt<w.mipmaps.length;mt++)pe(ue.__webglFramebuffer[Ye][mt],W,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,mt);else pe(ue.__webglFramebuffer[Ye],W,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0);g(w)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ct){for(let Ye=0,mt=Oe.length;Ye<mt;Ye++){let vt=Oe[Ye],Be=n.get(vt),tt=r.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(tt=W.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(tt,Be.__webglTexture),Nt(tt,vt),pe(ue.__webglFramebuffer,W,vt,r.COLOR_ATTACHMENT0+Ye,tt,0),g(vt)&&p(tt)}t.unbindTexture()}else{let Ye=r.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(Ye=W.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ye,Me.__webglTexture),Nt(Ye,w),w.mipmaps&&w.mipmaps.length>0)for(let mt=0;mt<w.mipmaps.length;mt++)pe(ue.__webglFramebuffer[mt],W,w,r.COLOR_ATTACHMENT0,Ye,mt);else pe(ue.__webglFramebuffer,W,w,r.COLOR_ATTACHMENT0,Ye,0);g(w)&&p(Ye),t.unbindTexture()}W.depthBuffer&&It(W)}function Ee(W){let w=W.textures;for(let ue=0,Me=w.length;ue<Me;ue++){let Oe=w[ue];if(g(Oe)){let Se=b(W),ct=n.get(Oe).__webglTexture;t.bindTexture(Se,ct),p(Se),t.unbindTexture()}}}let Le=[],Re=[];function Te(W){if(W.samples>0){if(He(W)===!1){let w=W.textures,ue=W.width,Me=W.height,Oe=r.COLOR_BUFFER_BIT,Se=W.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=n.get(W),Ye=w.length>1;if(Ye)for(let vt=0;vt<w.length;vt++)t.bindFramebuffer(r.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ct.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer);let mt=W.texture.mipmaps;mt&&mt.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(Oe|=r.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(Oe|=r.STENCIL_BUFFER_BIT)),Ye){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ct.__webglColorRenderbuffer[vt]);let Be=n.get(w[vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Be,0)}r.blitFramebuffer(0,0,ue,Me,0,0,ue,Me,Oe,r.NEAREST),c===!0&&(Le.length=0,Re.length=0,Le.push(r.COLOR_ATTACHMENT0+vt),W.depthBuffer&&W.resolveDepthBuffer===!1&&(Le.push(Se),Re.push(Se),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Re)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ye)for(let vt=0;vt<w.length;vt++){t.bindFramebuffer(r.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,ct.__webglColorRenderbuffer[vt]);let Be=n.get(w[vt]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ct.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,Be,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.resolveDepthBuffer===!1&&c){let w=W.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Ke(W){return Math.min(i.maxSamples,W.samples)}function He(W){let w=n.get(W);return W.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function it(W){let w=o.render.frame;h.get(W)!==w&&(h.set(W,w),W.update())}function ht(W,w){let ue=W.colorSpace,Me=W.format,Oe=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||ue!==qn&&ue!==ds&&(nn.getTransfer(ue)===mn?(Me!==Bn||Oe!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ue)),w}function Ct(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(l.width=W.naturalWidth||W.width,l.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(l.width=W.displayWidth,l.height=W.displayHeight):(l.width=W.width,l.height=W.height),l}this.allocateTextureUnit=fe,this.resetTextureUnits=le,this.setTexture2D=he,this.setTexture2DArray=ae,this.setTexture3D=Fe,this.setTextureCube=ye,this.rebindTextures=qt,this.setupRenderTarget=j,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=He}function g1(r,e){function t(n,i=ds){let s,o=nn.getTransfer(i);if(n===Li)return r.UNSIGNED_BYTE;if(n===qc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ih)return r.BYTE;if(n===Ph)return r.SHORT;if(n===zr)return r.UNSIGNED_SHORT;if(n===Xc)return r.INT;if(n===Di)return r.UNSIGNED_INT;if(n===Yn)return r.FLOAT;if(n===Vr)return r.HALF_FLOAT;if(n===Nh)return r.ALPHA;if(n===Uh)return r.RGB;if(n===Bn)return r.RGBA;if(n===yr)return r.DEPTH_COMPONENT;if(n===Gr)return r.DEPTH_STENCIL;if(n===Zc)return r.RED;if(n===ea)return r.RED_INTEGER;if(n===Fh)return r.RG;if(n===Kc)return r.RG_INTEGER;if(n===Jc)return r.RGBA_INTEGER;if(n===ta||n===na||n===ia||n===sa)if(o===mn)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ta)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ta)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$c||n===jc||n===Qc||n===el)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$c)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===nl||n===il)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===tl||n===nl)return o===mn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===il)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===sl)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return o===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===vl||n===yl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===_l)return o===mn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===bl||n===Sl||n===wl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ml)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e3=`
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

}`,cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:Qy,fragmentShader:e3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lp=class extends Si{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new cp,p={},b=t.getContextAttributes(),y=null,M=null,P=[],G=[],O=new Ve,Q=null,C=new bn;C.viewport=new Qt;let N=new bn;N.viewport=new Qt;let J=[C,N],le=new Lc,fe=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ce){let ze=P[Ce];return ze===void 0&&(ze=new Er,P[Ce]=ze),ze.getTargetRaySpace()},this.getControllerGrip=function(Ce){let ze=P[Ce];return ze===void 0&&(ze=new Er,P[Ce]=ze),ze.getGripSpace()},this.getHand=function(Ce){let ze=P[Ce];return ze===void 0&&(ze=new Er,P[Ce]=ze),ze.getHandSpace()};function he(Ce){let ze=G.indexOf(Ce.inputSource);if(ze===-1)return;let pe=P[ze];pe!==void 0&&(pe.update(Ce.inputSource,Ce.frame,l||o),pe.dispatchEvent({type:Ce.type,data:Ce.inputSource}))}function ae(){i.removeEventListener("select",he),i.removeEventListener("selectstart",he),i.removeEventListener("selectend",he),i.removeEventListener("squeeze",he),i.removeEventListener("squeezestart",he),i.removeEventListener("squeezeend",he),i.removeEventListener("end",ae),i.removeEventListener("inputsourceschange",Fe);for(let Ce=0;Ce<P.length;Ce++){let ze=G[Ce];ze!==null&&(G[Ce]=null,P[Ce].disconnect(ze))}fe=null,te=null,g.reset();for(let Ce in p)delete p[Ce];e.setRenderTarget(y),d=null,f=null,u=null,i=null,M=null,Ot.stop(),n.isPresenting=!1,e.setPixelRatio(Q),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ce){s=Ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ce){a=Ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Ce){l=Ce},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Ce){if(i=Ce,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",he),i.addEventListener("selectstart",he),i.addEventListener("selectend",he),i.addEventListener("squeeze",he),i.addEventListener("squeezestart",he),i.addEventListener("squeezeend",he),i.addEventListener("end",ae),i.addEventListener("inputsourceschange",Fe),b.xrCompatible!==!0&&await t.makeXRCompatible(),Q=e.getPixelRatio(),e.getSize(O),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,qe=null,Ze=null;b.depth&&(Ze=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=b.stencil?Gr:yr,qe=b.stencil?Hr:Di);let It={colorFormat:t.RGBA8,depthFormat:Ze,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(It),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ci(f.textureWidth,f.textureHeight,{format:Bn,type:Li,depthTexture:new tr(f.textureWidth,f.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ci(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ot.setContext(i),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Fe(Ce){for(let ze=0;ze<Ce.removed.length;ze++){let pe=Ce.removed[ze],qe=G.indexOf(pe);qe>=0&&(G[qe]=null,P[qe].disconnect(pe))}for(let ze=0;ze<Ce.added.length;ze++){let pe=Ce.added[ze],qe=G.indexOf(pe);if(qe===-1){for(let It=0;It<P.length;It++)if(It>=G.length){G.push(pe),qe=It;break}else if(G[It]===null){G[It]=pe,qe=It;break}if(qe===-1)break}let Ze=P[qe];Ze&&Ze.connect(pe)}}let ye=new X,nt=new X;function et(Ce,ze,pe){ye.setFromMatrixPosition(ze.matrixWorld),nt.setFromMatrixPosition(pe.matrixWorld);let qe=ye.distanceTo(nt),Ze=ze.projectionMatrix.elements,It=pe.projectionMatrix.elements,qt=Ze[14]/(Ze[10]-1),j=Ze[14]/(Ze[10]+1),Ee=(Ze[9]+1)/Ze[5],Le=(Ze[9]-1)/Ze[5],Re=(Ze[8]-1)/Ze[0],Te=(It[8]+1)/It[0],Ke=qt*Re,He=qt*Te,it=qe/(-Re+Te),ht=it*-Re;if(ze.matrixWorld.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.translateX(ht),Ce.translateZ(it),Ce.matrixWorld.compose(Ce.position,Ce.quaternion,Ce.scale),Ce.matrixWorldInverse.copy(Ce.matrixWorld).invert(),Ze[10]===-1)Ce.projectionMatrix.copy(ze.projectionMatrix),Ce.projectionMatrixInverse.copy(ze.projectionMatrixInverse);else{let Ct=qt+it,W=j+it,w=Ke-ht,ue=He+(qe-ht),Me=Ee*j/W*Ct,Oe=Le*j/W*Ct;Ce.projectionMatrix.makePerspective(w,ue,Me,Oe,Ct,W),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert()}}function ut(Ce,ze){ze===null?Ce.matrixWorld.copy(Ce.matrix):Ce.matrixWorld.multiplyMatrices(ze.matrixWorld,Ce.matrix),Ce.matrixWorldInverse.copy(Ce.matrixWorld).invert()}this.updateCamera=function(Ce){if(i===null)return;let ze=Ce.near,pe=Ce.far;g.texture!==null&&(g.depthNear>0&&(ze=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),le.near=N.near=C.near=ze,le.far=N.far=C.far=pe,(fe!==le.near||te!==le.far)&&(i.updateRenderState({depthNear:le.near,depthFar:le.far}),fe=le.near,te=le.far),le.layers.mask=Ce.layers.mask|6,C.layers.mask=le.layers.mask&3,N.layers.mask=le.layers.mask&5;let qe=Ce.parent,Ze=le.cameras;ut(le,qe);for(let It=0;It<Ze.length;It++)ut(Ze[It],qe);Ze.length===2?et(le,C,N):le.projectionMatrix.copy(C.projectionMatrix),Nt(Ce,le,qe)};function Nt(Ce,ze,pe){pe===null?Ce.matrix.copy(ze.matrixWorld):(Ce.matrix.copy(pe.matrixWorld),Ce.matrix.invert(),Ce.matrix.multiply(ze.matrixWorld)),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.updateMatrixWorld(!0),Ce.projectionMatrix.copy(ze.projectionMatrix),Ce.projectionMatrixInverse.copy(ze.projectionMatrixInverse),Ce.isPerspectiveCamera&&(Ce.fov=br*2*Math.atan(1/Ce.projectionMatrix.elements[5]),Ce.zoom=1)}this.getCamera=function(){return le},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Ce){c=Ce,f!==null&&(f.fixedFoveation=Ce),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Ce)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(le)},this.getCameraTexture=function(Ce){return p[Ce]};let Rt=null;function Ut(Ce,ze){if(h=ze.getViewerPose(l||o),m=ze,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let qe=!1;pe.length!==le.cameras.length&&(le.cameras.length=0,qe=!0);for(let j=0;j<pe.length;j++){let Ee=pe[j],Le=null;if(d!==null)Le=d.getViewport(Ee);else{let Te=u.getViewSubImage(f,Ee);Le=Te.viewport,j===0&&(e.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(M))}let Re=J[j];Re===void 0&&(Re=new bn,Re.layers.enable(j),Re.viewport=new Qt,J[j]=Re),Re.matrix.fromArray(Ee.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ee.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Le.x,Le.y,Le.width,Le.height),j===0&&(le.matrix.copy(Re.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale)),qe===!0&&le.cameras.push(Re)}let Ze=i.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let j=u.getDepthInformation(pe[0]);j&&j.isValid&&j.texture&&g.init(j,i.renderState)}if(Ze&&Ze.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let j=0;j<pe.length;j++){let Ee=pe[j].camera;if(Ee){let Le=p[Ee];Le||(Le=new Io,p[Ee]=Le);let Re=u.getCameraImage(Ee);Le.sourceTexture=Re}}}}for(let pe=0;pe<P.length;pe++){let qe=G[pe],Ze=P[pe];qe!==null&&Ze!==void 0&&Ze.update(qe,ze,l||o)}Rt&&Rt(Ce,ze),ze.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ze}),m=null}let Ot=new h1;Ot.setAnimationLoop(Ut),this.setAnimationLoop=function(Ce){Rt=Ce},this.dispose=function(){}}},Yr=new Qn,t3=new St;function n3(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Gd(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,b,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ti&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ti&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),y=b.envMap,M=b.envMapRotation;y&&(g.envMap.value=y,Yr.copy(M),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),g.envMapRotation.value.setFromMatrix4(t3.makeRotationFromEuler(Yr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ti&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function i3(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let M=y.program;n.uniformBlockBinding(b,M)}function l(b,y){let M=i[b.id];M===void 0&&(m(b),M=h(b),i[b.id]=M,b.addEventListener("dispose",g));let P=y.program;n.updateUBOMapping(b,P);let G=e.render.frame;s[b.id]!==G&&(f(b),s[b.id]=G)}function h(b){let y=u();b.__bindingPointIndex=y;let M=r.createBuffer(),P=b.__size,G=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,P,G),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,M),M}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=i[b.id],M=b.uniforms,P=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let G=0,O=M.length;G<O;G++){let Q=Array.isArray(M[G])?M[G]:[M[G]];for(let C=0,N=Q.length;C<N;C++){let J=Q[C];if(d(J,G,C,P)===!0){let le=J.__offset,fe=Array.isArray(J.value)?J.value:[J.value],te=0;for(let he=0;he<fe.length;he++){let ae=fe[he],Fe=x(ae);typeof ae=="number"||typeof ae=="boolean"?(J.__data[0]=ae,r.bufferSubData(r.UNIFORM_BUFFER,le+te,J.__data)):ae.isMatrix3?(J.__data[0]=ae.elements[0],J.__data[1]=ae.elements[1],J.__data[2]=ae.elements[2],J.__data[3]=0,J.__data[4]=ae.elements[3],J.__data[5]=ae.elements[4],J.__data[6]=ae.elements[5],J.__data[7]=0,J.__data[8]=ae.elements[6],J.__data[9]=ae.elements[7],J.__data[10]=ae.elements[8],J.__data[11]=0):(ae.toArray(J.__data,te),te+=Fe.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,le,J.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(b,y,M,P){let G=b.value,O=y+"_"+M;if(P[O]===void 0)return typeof G=="number"||typeof G=="boolean"?P[O]=G:P[O]=G.clone(),!0;{let Q=P[O];if(typeof G=="number"||typeof G=="boolean"){if(Q!==G)return P[O]=G,!0}else if(Q.equals(G)===!1)return Q.copy(G),!0}return!1}function m(b){let y=b.uniforms,M=0,P=16;for(let O=0,Q=y.length;O<Q;O++){let C=Array.isArray(y[O])?y[O]:[y[O]];for(let N=0,J=C.length;N<J;N++){let le=C[N],fe=Array.isArray(le.value)?le.value:[le.value];for(let te=0,he=fe.length;te<he;te++){let ae=fe[te],Fe=x(ae),ye=M%P,nt=ye%Fe.boundary,et=ye+nt;M+=nt,et!==0&&P-et<Fe.storage&&(M+=P-et),le.__data=new Float32Array(Fe.storage/Float32Array.BYTES_PER_ELEMENT),le.__offset=M,M+=Fe.storage}}}let G=M%P;return G>0&&(M+=P-G),b.__size=M,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(let b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}var Rl=class{constructor(e={}){let{canvas:t=Hd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,P=!1;this._outputColorSpace=Nn;let G=0,O=0,Q=null,C=-1,N=null,J=new Qt,le=new Qt,fe=null,te=new ft(0),he=0,ae=t.width,Fe=t.height,ye=1,nt=null,et=null,ut=new Qt(0,0,ae,Fe),Nt=new Qt(0,0,ae,Fe),Rt=!1,Ut=new Rs,Ot=!1,Ce=!1,ze=new St,pe=new X,qe=new Qt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function qt(){return Q===null?ye:1}let j=n;function Ee(A,q){return t.getContext(A,q)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",wt,!1),t.addEventListener("webglcontextcreationerror",Je,!1),j===null){let q="webgl2";if(j=Ee(q,A),j===null)throw Ee(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Le,Re,Te,Ke,He,it,ht,Ct,W,w,ue,Me,Oe,Se,ct,Ye,mt,vt,Be,tt,Pt,yt,ot,Vt;function re(){Le=new bv(j),Le.init(),yt=new g1(j,Le),Re=new mv(j,Le,e,yt),Te=new $y(j,Le),Re.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),Ke=new Tv(j),He=new By,it=new jy(j,Le,Te,He,Re,yt,Ke),ht=new xv(M),Ct=new Mv(M),W=new Px(j),ot=new dv(j,W),w=new Sv(j,W,Ke,ot),ue=new Ev(j,w,W,Ke),Be=new Av(j,Re,it),Ye=new gv(He),Me=new Oy(M,ht,Ct,Le,Re,ot,Ye),Oe=new n3(M,He),Se=new zy,ct=new qy(Le),vt=new fv(M,ht,Ct,Te,ue,d,c),mt=new Ky(M,ue,Re),Vt=new i3(j,Ke,Re,Te),tt=new pv(j,Le,Ke),Pt=new wv(j,Le,Ke),Ke.programs=Me.programs,M.capabilities=Re,M.extensions=Le,M.properties=He,M.renderLists=Se,M.shadowMap=mt,M.state=Te,M.info=Ke}re();let st=new lp(M,j);this.xr=st,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let A=Le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(A){A!==void 0&&(ye=A,this.setSize(ae,Fe,!1))},this.getSize=function(A){return A.set(ae,Fe)},this.setSize=function(A,q,ee=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=A,Fe=q,t.width=Math.floor(A*ye),t.height=Math.floor(q*ye),ee===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(ae*ye,Fe*ye).floor()},this.setDrawingBufferSize=function(A,q,ee){ae=A,Fe=q,ye=ee,t.width=Math.floor(A*ee),t.height=Math.floor(q*ee),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(ut)},this.setViewport=function(A,q,ee,v){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,q,ee,v),Te.viewport(J.copy(ut).multiplyScalar(ye).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,q,ee,v){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,q,ee,v),Te.scissor(le.copy(Nt).multiplyScalar(ye).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(A){Te.setScissorTest(Rt=A)},this.setOpaqueSort=function(A){nt=A},this.setTransparentSort=function(A){et=A},this.getClearColor=function(A){return A.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,ee=!0){let v=0;if(A){let _=!1;if(Q!==null){let E=Q.texture.format;_=E===Jc||E===Kc||E===ea}if(_){let E=Q.texture.type,I=E===Li||E===Di||E===zr||E===Hr||E===qc||E===Yc,R=vt.getClearColor(),F=vt.getClearAlpha(),T=R.r,L=R.g,U=R.b;I?(m[0]=T,m[1]=L,m[2]=U,m[3]=F,j.clearBufferuiv(j.COLOR,0,m)):(x[0]=T,x[1]=L,x[2]=U,x[3]=F,j.clearBufferiv(j.COLOR,0,x))}else v|=j.COLOR_BUFFER_BIT}q&&(v|=j.DEPTH_BUFFER_BIT),ee&&(v|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),vt.dispose(),Se.dispose(),ct.dispose(),He.dispose(),ht.dispose(),Ct.dispose(),ue.dispose(),ot.dispose(),Vt.dispose(),Me.dispose(),st.dispose(),st.removeEventListener("sessionstart",si),st.removeEventListener("sessionend",en),Ai.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let A=Ke.autoReset,q=mt.enabled,ee=mt.autoUpdate,v=mt.needsUpdate,_=mt.type;re(),Ke.autoReset=A,mt.enabled=q,mt.autoUpdate=ee,mt.needsUpdate=v,mt.type=_}function Je(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ge(A){let q=A.target;q.removeEventListener("dispose",Ge),Tt(q)}function Tt(A){Bt(A),He.remove(A)}function Bt(A){let q=He.get(A).programs;q!==void 0&&(q.forEach(function(ee){Me.releaseProgram(ee)}),A.isShaderMaterial&&Me.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,ee,v,_,E){q===null&&(q=Ze);let I=_.isMesh&&_.matrixWorld.determinant()<0,R=We(A,q,ee,v,_);Te.setMaterial(v,I);let F=ee.index,T=1;if(v.wireframe===!0){if(F=w.getWireframeAttribute(ee),F===void 0)return;T=2}let L=ee.drawRange,U=ee.attributes.position,H=L.start*T,S=(L.start+L.count)*T;E!==null&&(H=Math.max(H,E.start*T),S=Math.min(S,(E.start+E.count)*T)),F!==null?(H=Math.max(H,0),S=Math.min(S,F.count)):U!=null&&(H=Math.max(H,0),S=Math.min(S,U.count));let D=S-H;if(D<0||D===1/0)return;ot.setup(_,v,R,ee,F);let B,V=tt;if(F!==null&&(B=W.get(F),V=Pt,V.setIndex(B)),_.isMesh)v.wireframe===!0?(Te.setLineWidth(v.wireframeLinewidth*qt()),V.setMode(j.LINES)):V.setMode(j.TRIANGLES);else if(_.isLine){let z=v.linewidth;z===void 0&&(z=1),Te.setLineWidth(z*qt()),_.isLineSegments?V.setMode(j.LINES):_.isLineLoop?V.setMode(j.LINE_LOOP):V.setMode(j.LINE_STRIP)}else _.isPoints?V.setMode(j.POINTS):_.isSprite&&V.setMode(j.TRIANGLES);if(_.isBatchedMesh)if(_._multiDrawInstances!==null)To("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),V.renderMultiDrawInstances(_._multiDrawStarts,_._multiDrawCounts,_._multiDrawCount,_._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))V.renderMultiDraw(_._multiDrawStarts,_._multiDrawCounts,_._multiDrawCount);else{let z=_._multiDrawStarts,Y=_._multiDrawCounts,k=_._multiDrawCount,Z=F?W.get(F).bytesPerElement:1,K=He.get(v).currentProgram.getUniforms();for(let $=0;$<k;$++)K.setValue(j,"_gl_DrawID",$),V.render(z[$]/Z,Y[$])}else if(_.isInstancedMesh)V.renderInstances(H,D,_.count);else if(ee.isInstancedBufferGeometry){let z=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Y=Math.min(ee.instanceCount,z);V.renderInstances(H,D,Y)}else V.render(H,D)};function on(A,q,ee){A.transparent===!0&&A.side===Rn&&A.forceSinglePass===!1?(A.side=ti,A.needsUpdate=!0,Pe(A,q,ee),A.side=Ii,A.needsUpdate=!0,Pe(A,q,ee),A.side=Rn):Pe(A,q,ee)}this.compile=function(A,q,ee=null){ee===null&&(ee=A),p=ct.get(ee),p.init(q),y.push(p),ee.traverseVisible(function(_){_.isLight&&_.layers.test(q.layers)&&(p.pushLight(_),_.castShadow&&p.pushShadow(_))}),A!==ee&&A.traverseVisible(function(_){_.isLight&&_.layers.test(q.layers)&&(p.pushLight(_),_.castShadow&&p.pushShadow(_))}),p.setupLights();let v=new Set;return A.traverse(function(_){if(!(_.isMesh||_.isPoints||_.isLine||_.isSprite))return;let E=_.material;if(E)if(Array.isArray(E))for(let I=0;I<E.length;I++){let R=E[I];on(R,ee,_),v.add(R)}else on(E,ee,_),v.add(E)}),p=y.pop(),v},this.compileAsync=function(A,q,ee=null){let v=this.compile(A,q,ee);return new Promise(_=>{function E(){if(v.forEach(function(I){He.get(I).currentProgram.isReady()&&v.delete(I)}),v.size===0){_(A);return}setTimeout(E,10)}Le.get("KHR_parallel_shader_compile")!==null?E():setTimeout(E,10)})};let Yt=null;function Ln(A){Yt&&Yt(A)}function si(){Ai.stop()}function en(){Ai.start()}let Ai=new h1;Ai.setAnimationLoop(Ln),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){Yt=A,st.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},st.addEventListener("sessionstart",si),st.addEventListener("sessionend",en),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(q),q=st.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,q,Q),p=ct.get(A,y.length),p.init(q),y.push(p),ze.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Ut.setFromProjectionMatrix(ze,mi,q.reversedDepth),Ce=this.localClippingEnabled,Ot=Ye.init(this.clippingPlanes,Ce),g=Se.get(A,b.length),g.init(),b.push(g),st.enabled===!0&&st.isPresenting===!0){let E=M.xr.getDepthSensingMesh();E!==null&&Ei(E,q,-1/0,M.sortObjects)}Ei(A,q,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(nt,et),It=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,It&&vt.addToRenderList(g,A),this.info.render.frame++,Ot===!0&&Ye.beginShadows();let ee=p.state.shadowsArray;mt.render(ee,A,q),Ot===!0&&Ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let v=g.opaque,_=g.transmissive;if(p.setupLights(),q.isArrayCamera){let E=q.cameras;if(_.length>0)for(let I=0,R=E.length;I<R;I++){let F=E[I];rr(v,_,A,F)}It&&vt.render(A);for(let I=0,R=E.length;I<R;I++){let F=E[I];ms(g,A,F,F.viewport)}}else _.length>0&&rr(v,_,A,q),It&&vt.render(A),ms(g,A,q);Q!==null&&O===0&&(it.updateMultisampleRenderTarget(Q),it.updateRenderTargetMipmap(Q)),A.isScene===!0&&A.onAfterRender(M,A,q),ot.resetDefaultState(),C=-1,N=null,y.pop(),y.length>0?(p=y[y.length-1],Ot===!0&&Ye.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ei(A,q,ee,v){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ut.intersectsSprite(A)){v&&qe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ze);let I=ue.update(A),R=A.material;R.visible&&g.push(A,I,R,ee,qe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ut.intersectsObject(A))){let I=ue.update(A),R=A.material;if(v&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qe.copy(A.boundingSphere.center)):(I.boundingSphere===null&&I.computeBoundingSphere(),qe.copy(I.boundingSphere.center)),qe.applyMatrix4(A.matrixWorld).applyMatrix4(ze)),Array.isArray(R)){let F=I.groups;for(let T=0,L=F.length;T<L;T++){let U=F[T],H=R[U.materialIndex];H&&H.visible&&g.push(A,I,H,ee,qe.z,U)}}else R.visible&&g.push(A,I,R,ee,qe.z,null)}}let E=A.children;for(let I=0,R=E.length;I<R;I++)Ei(E[I],q,ee,v)}function ms(A,q,ee,v){let _=A.opaque,E=A.transmissive,I=A.transparent;p.setupLightsView(ee),Ot===!0&&Ye.setGlobalState(M.clippingPlanes,ee),v&&Te.viewport(J.copy(v)),_.length>0&&se(_,q,ee),E.length>0&&se(E,q,ee),I.length>0&&se(I,q,ee),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function rr(A,q,ee,v){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[v.id]===void 0&&(p.state.transmissionRenderTarget[v.id]=new ci(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Vr:Li,minFilter:zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nn.workingColorSpace}));let E=p.state.transmissionRenderTarget[v.id],I=v.viewport||J;E.setSize(I.z*M.transmissionResolutionScale,I.w*M.transmissionResolutionScale);let R=M.getRenderTarget(),F=M.getActiveCubeFace(),T=M.getActiveMipmapLevel();M.setRenderTarget(E),M.getClearColor(te),he=M.getClearAlpha(),he<1&&M.setClearColor(16777215,.5),M.clear(),It&&vt.render(ee);let L=M.toneMapping;M.toneMapping=hs;let U=v.viewport;if(v.viewport!==void 0&&(v.viewport=void 0),p.setupLightsView(v),Ot===!0&&Ye.setGlobalState(M.clippingPlanes,v),se(A,ee,v),it.updateMultisampleRenderTarget(E),it.updateRenderTargetMipmap(E),Le.has("WEBGL_multisampled_render_to_texture")===!1){let H=!1;for(let S=0,D=q.length;S<D;S++){let B=q[S],V=B.object,z=B.geometry,Y=B.material,k=B.group;if(Y.side===Rn&&V.layers.test(v.layers)){let Z=Y.side;Y.side=ti,Y.needsUpdate=!0,De(V,ee,v,z,Y,k),Y.side=Z,Y.needsUpdate=!0,H=!0}}H===!0&&(it.updateMultisampleRenderTarget(E),it.updateRenderTargetMipmap(E))}M.setRenderTarget(R,F,T),M.setClearColor(te,he),U!==void 0&&(v.viewport=U),M.toneMapping=L}function se(A,q,ee){let v=q.isScene===!0?q.overrideMaterial:null;for(let _=0,E=A.length;_<E;_++){let I=A[_],R=I.object,F=I.geometry,T=I.group,L=I.material;L.allowOverride===!0&&v!==null&&(L=v),R.layers.test(ee.layers)&&De(R,q,ee,F,L,T)}}function De(A,q,ee,v,_,E){A.onBeforeRender(M,q,ee,v,_,E),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),_.onBeforeRender(M,q,ee,v,A,E),_.transparent===!0&&_.side===Rn&&_.forceSinglePass===!1?(_.side=ti,_.needsUpdate=!0,M.renderBufferDirect(ee,q,v,_,A,E),_.side=Ii,_.needsUpdate=!0,M.renderBufferDirect(ee,q,v,_,A,E),_.side=Rn):M.renderBufferDirect(ee,q,v,_,A,E),A.onAfterRender(M,q,ee,v,_,E)}function Pe(A,q,ee){q.isScene!==!0&&(q=Ze);let v=He.get(A),_=p.state.lights,E=p.state.shadowsArray,I=_.state.version,R=Me.getParameters(A,_.state,E,q,ee),F=Me.getProgramCacheKey(R),T=v.programs;v.environment=A.isMeshStandardMaterial?q.environment:null,v.fog=q.fog,v.envMap=(A.isMeshStandardMaterial?Ct:ht).get(A.envMap||v.environment),v.envMapRotation=v.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,T===void 0&&(A.addEventListener("dispose",Ge),T=new Map,v.programs=T);let L=T.get(F);if(L!==void 0){if(v.currentProgram===L&&v.lightsStateVersion===I)return Ie(A,R),L}else R.uniforms=Me.getUniforms(A),A.onBeforeCompile(R,M),L=Me.acquireProgram(R,F),T.set(F,L),v.uniforms=R.uniforms;let U=v.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(U.clippingPlanes=Ye.uniform),Ie(A,R),v.needsLights=ke(A),v.lightsStateVersion=I,v.needsLights&&(U.ambientLightColor.value=_.state.ambient,U.lightProbe.value=_.state.probe,U.directionalLights.value=_.state.directional,U.directionalLightShadows.value=_.state.directionalShadow,U.spotLights.value=_.state.spot,U.spotLightShadows.value=_.state.spotShadow,U.rectAreaLights.value=_.state.rectArea,U.ltc_1.value=_.state.rectAreaLTC1,U.ltc_2.value=_.state.rectAreaLTC2,U.pointLights.value=_.state.point,U.pointLightShadows.value=_.state.pointShadow,U.hemisphereLights.value=_.state.hemi,U.directionalShadowMap.value=_.state.directionalShadowMap,U.directionalShadowMatrix.value=_.state.directionalShadowMatrix,U.spotShadowMap.value=_.state.spotShadowMap,U.spotLightMatrix.value=_.state.spotLightMatrix,U.spotLightMap.value=_.state.spotLightMap,U.pointShadowMap.value=_.state.pointShadowMap,U.pointShadowMatrix.value=_.state.pointShadowMatrix),v.currentProgram=L,v.uniformsList=null,L}function me(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=ca.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Ie(A,q){let ee=He.get(A);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.batchingColor=q.batchingColor,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.instancingMorph=q.instancingMorph,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}function We(A,q,ee,v,_){q.isScene!==!0&&(q=Ze),it.resetTextureUnits();let E=q.fog,I=v.isMeshStandardMaterial?q.environment:null,R=Q===null?M.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:qn,F=(v.isMeshStandardMaterial?Ct:ht).get(v.envMap||I),T=v.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,L=!!ee.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),U=!!ee.morphAttributes.position,H=!!ee.morphAttributes.normal,S=!!ee.morphAttributes.color,D=hs;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(D=M.toneMapping);let B=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,V=B!==void 0?B.length:0,z=He.get(v),Y=p.state.lights;if(Ot===!0&&(Ce===!0||A!==N)){let we=A===N&&v.id===C;Ye.setState(v,A,we)}let k=!1;v.version===z.__version?(z.needsLights&&z.lightsStateVersion!==Y.state.version||z.outputColorSpace!==R||_.isBatchedMesh&&z.batching===!1||!_.isBatchedMesh&&z.batching===!0||_.isBatchedMesh&&z.batchingColor===!0&&_.colorTexture===null||_.isBatchedMesh&&z.batchingColor===!1&&_.colorTexture!==null||_.isInstancedMesh&&z.instancing===!1||!_.isInstancedMesh&&z.instancing===!0||_.isSkinnedMesh&&z.skinning===!1||!_.isSkinnedMesh&&z.skinning===!0||_.isInstancedMesh&&z.instancingColor===!0&&_.instanceColor===null||_.isInstancedMesh&&z.instancingColor===!1&&_.instanceColor!==null||_.isInstancedMesh&&z.instancingMorph===!0&&_.morphTexture===null||_.isInstancedMesh&&z.instancingMorph===!1&&_.morphTexture!==null||z.envMap!==F||v.fog===!0&&z.fog!==E||z.numClippingPlanes!==void 0&&(z.numClippingPlanes!==Ye.numPlanes||z.numIntersection!==Ye.numIntersection)||z.vertexAlphas!==T||z.vertexTangents!==L||z.morphTargets!==U||z.morphNormals!==H||z.morphColors!==S||z.toneMapping!==D||z.morphTargetsCount!==V)&&(k=!0):(k=!0,z.__version=v.version);let Z=z.currentProgram;k===!0&&(Z=Pe(v,q,_));let K=!1,$=!1,ie=!1,ne=Z.getUniforms(),oe=z.uniforms;if(Te.useProgram(Z.program)&&(K=!0,$=!0,ie=!0),v.id!==C&&(C=v.id,$=!0),K||N!==A){Te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ne.setValue(j,"projectionMatrix",A.projectionMatrix),ne.setValue(j,"viewMatrix",A.matrixWorldInverse);let de=ne.map.cameraPosition;de!==void 0&&de.setValue(j,pe.setFromMatrixPosition(A.matrixWorld)),Re.logarithmicDepthBuffer&&ne.setValue(j,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)&&ne.setValue(j,"isOrthographic",A.isOrthographicCamera===!0),N!==A&&(N=A,$=!0,ie=!0)}if(_.isSkinnedMesh){ne.setOptional(j,_,"bindMatrix"),ne.setOptional(j,_,"bindMatrixInverse");let we=_.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),ne.setValue(j,"boneTexture",we.boneTexture,it))}_.isBatchedMesh&&(ne.setOptional(j,_,"batchingTexture"),ne.setValue(j,"batchingTexture",_._matricesTexture,it),ne.setOptional(j,_,"batchingIdTexture"),ne.setValue(j,"batchingIdTexture",_._indirectTexture,it),ne.setOptional(j,_,"batchingColorTexture"),_._colorsTexture!==null&&ne.setValue(j,"batchingColorTexture",_._colorsTexture,it));let ge=ee.morphAttributes;if((ge.position!==void 0||ge.normal!==void 0||ge.color!==void 0)&&Be.update(_,ee,Z),($||z.receiveShadow!==_.receiveShadow)&&(z.receiveShadow=_.receiveShadow,ne.setValue(j,"receiveShadow",_.receiveShadow)),v.isMeshGouraudMaterial&&v.envMap!==null&&(oe.envMap.value=F,oe.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1),v.isMeshStandardMaterial&&v.envMap===null&&q.environment!==null&&(oe.envMapIntensity.value=q.environmentIntensity),$&&(ne.setValue(j,"toneMappingExposure",M.toneMappingExposure),z.needsLights&&xe(oe,ie),E&&v.fog===!0&&Oe.refreshFogUniforms(oe,E),Oe.refreshMaterialUniforms(oe,v,ye,Fe,p.state.transmissionRenderTarget[A.id]),ca.upload(j,me(z),oe,it)),v.isShaderMaterial&&v.uniformsNeedUpdate===!0&&(ca.upload(j,me(z),oe,it),v.uniformsNeedUpdate=!1),v.isSpriteMaterial&&ne.setValue(j,"center",_.center),ne.setValue(j,"modelViewMatrix",_.modelViewMatrix),ne.setValue(j,"normalMatrix",_.normalMatrix),ne.setValue(j,"modelMatrix",_.matrixWorld),v.isShaderMaterial||v.isRawShaderMaterial){let we=v.uniformsGroups;for(let de=0,ve=we.length;de<ve;de++){let Ne=we[de];Vt.update(Ne,Z),Vt.bind(Ne,Z)}}return Z}function xe(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function ke(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,q,ee){let v=He.get(A);v.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,v.__autoAllocateDepthBuffer===!1&&(v.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=q,He.get(A.depthTexture).__webglTexture=v.__autoAllocateDepthBuffer?void 0:ee,v.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let ee=He.get(A);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0};let $e=j.createFramebuffer();this.setRenderTarget=function(A,q=0,ee=0){Q=A,G=q,O=ee;let v=!0,_=null,E=!1,I=!1;if(A){let F=He.get(A);if(F.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(j.FRAMEBUFFER,null),v=!1;else if(F.__webglFramebuffer===void 0)it.setupRenderTarget(A);else if(F.__hasExternalTextures)it.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let U=A.depthTexture;if(F.__boundDepthTexture!==U){if(U!==null&&He.has(U)&&(A.width!==U.image.width||A.height!==U.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(A)}}let T=A.texture;(T.isData3DTexture||T.isDataArrayTexture||T.isCompressedArrayTexture)&&(I=!0);let L=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(L[q])?_=L[q][ee]:_=L[q],E=!0):A.samples>0&&it.useMultisampledRTT(A)===!1?_=He.get(A).__webglMultisampledFramebuffer:Array.isArray(L)?_=L[ee]:_=L,J.copy(A.viewport),le.copy(A.scissor),fe=A.scissorTest}else J.copy(ut).multiplyScalar(ye).floor(),le.copy(Nt).multiplyScalar(ye).floor(),fe=Rt;if(ee!==0&&(_=$e),Te.bindFramebuffer(j.FRAMEBUFFER,_)&&v&&Te.drawBuffers(A,_),Te.viewport(J),Te.scissor(le),Te.setScissorTest(fe),E){let F=He.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,F.__webglTexture,ee)}else if(I){let F=q;for(let T=0;T<A.textures.length;T++){let L=He.get(A.textures[T]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+T,L.__webglTexture,ee,F)}}else if(A!==null&&ee!==0){let F=He.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,F.__webglTexture,ee)}C=-1},this.readRenderTargetPixels=function(A,q,ee,v,_,E,I,R=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let F=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&I!==void 0&&(F=F[I]),F){Te.bindFramebuffer(j.FRAMEBUFFER,F);try{let T=A.textures[R],L=T.format,U=T.type;if(!Re.textureFormatReadable(L)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(U)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-v&&ee>=0&&ee<=A.height-_&&(A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+R),j.readPixels(q,ee,v,_,yt.convert(L),yt.convert(U),E))}finally{let T=Q!==null?He.get(Q).__webglFramebuffer:null;Te.bindFramebuffer(j.FRAMEBUFFER,T)}}},this.readRenderTargetPixelsAsync=async function(A,q,ee,v,_,E,I,R=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let F=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&I!==void 0&&(F=F[I]),F)if(q>=0&&q<=A.width-v&&ee>=0&&ee<=A.height-_){Te.bindFramebuffer(j.FRAMEBUFFER,F);let T=A.textures[R],L=T.format,U=T.type;if(!Re.textureFormatReadable(L))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(U))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let H=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,H),j.bufferData(j.PIXEL_PACK_BUFFER,E.byteLength,j.STREAM_READ),A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+R),j.readPixels(q,ee,v,_,yt.convert(L),yt.convert(U),0);let S=Q!==null?He.get(Q).__webglFramebuffer:null;Te.bindFramebuffer(j.FRAMEBUFFER,S);let D=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await L0(j,D,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,H),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,E),j.deleteBuffer(H),j.deleteSync(D),E}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,ee=0){let v=Math.pow(2,-ee),_=Math.floor(A.image.width*v),E=Math.floor(A.image.height*v),I=q!==null?q.x:0,R=q!==null?q.y:0;it.setTexture2D(A,0),j.copyTexSubImage2D(j.TEXTURE_2D,ee,0,0,I,R,_,E),Te.unbindTexture()};let rt=j.createFramebuffer(),_e=j.createFramebuffer();this.copyTextureToTexture=function(A,q,ee=null,v=null,_=0,E=null){E===null&&(_!==0?(To("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),E=_,_=0):E=0);let I,R,F,T,L,U,H,S,D,B=A.isCompressedTexture?A.mipmaps[E]:A.image;if(ee!==null)I=ee.max.x-ee.min.x,R=ee.max.y-ee.min.y,F=ee.isBox3?ee.max.z-ee.min.z:1,T=ee.min.x,L=ee.min.y,U=ee.isBox3?ee.min.z:0;else{let ge=Math.pow(2,-_);I=Math.floor(B.width*ge),R=Math.floor(B.height*ge),A.isDataArrayTexture?F=B.depth:A.isData3DTexture?F=Math.floor(B.depth*ge):F=1,T=0,L=0,U=0}v!==null?(H=v.x,S=v.y,D=v.z):(H=0,S=0,D=0);let V=yt.convert(q.format),z=yt.convert(q.type),Y;q.isData3DTexture?(it.setTexture3D(q,0),Y=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(it.setTexture2DArray(q,0),Y=j.TEXTURE_2D_ARRAY):(it.setTexture2D(q,0),Y=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);let k=j.getParameter(j.UNPACK_ROW_LENGTH),Z=j.getParameter(j.UNPACK_IMAGE_HEIGHT),K=j.getParameter(j.UNPACK_SKIP_PIXELS),$=j.getParameter(j.UNPACK_SKIP_ROWS),ie=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,B.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,B.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,T),j.pixelStorei(j.UNPACK_SKIP_ROWS,L),j.pixelStorei(j.UNPACK_SKIP_IMAGES,U);let ne=A.isDataArrayTexture||A.isData3DTexture,oe=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let ge=He.get(A),we=He.get(q),de=He.get(ge.__renderTarget),ve=He.get(we.__renderTarget);Te.bindFramebuffer(j.READ_FRAMEBUFFER,de.__webglFramebuffer),Te.bindFramebuffer(j.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ne=0;Ne<F;Ne++)ne&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,He.get(A).__webglTexture,_,U+Ne),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,He.get(q).__webglTexture,E,D+Ne)),j.blitFramebuffer(T,L,I,R,H,S,I,R,j.DEPTH_BUFFER_BIT,j.NEAREST);Te.bindFramebuffer(j.READ_FRAMEBUFFER,null),Te.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(_!==0||A.isRenderTargetTexture||He.has(A)){let ge=He.get(A),we=He.get(q);Te.bindFramebuffer(j.READ_FRAMEBUFFER,rt),Te.bindFramebuffer(j.DRAW_FRAMEBUFFER,_e);for(let de=0;de<F;de++)ne?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ge.__webglTexture,_,U+de):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ge.__webglTexture,_),oe?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,we.__webglTexture,E,D+de):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,we.__webglTexture,E),_!==0?j.blitFramebuffer(T,L,I,R,H,S,I,R,j.COLOR_BUFFER_BIT,j.NEAREST):oe?j.copyTexSubImage3D(Y,E,H,S,D+de,T,L,I,R):j.copyTexSubImage2D(Y,E,H,S,T,L,I,R);Te.bindFramebuffer(j.READ_FRAMEBUFFER,null),Te.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else oe?A.isDataTexture||A.isData3DTexture?j.texSubImage3D(Y,E,H,S,D,I,R,F,V,z,B.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(Y,E,H,S,D,I,R,F,V,B.data):j.texSubImage3D(Y,E,H,S,D,I,R,F,V,z,B):A.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,E,H,S,I,R,V,z,B.data):A.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,E,H,S,B.width,B.height,V,B.data):j.texSubImage2D(j.TEXTURE_2D,E,H,S,I,R,V,z,B);j.pixelStorei(j.UNPACK_ROW_LENGTH,k),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Z),j.pixelStorei(j.UNPACK_SKIP_PIXELS,K),j.pixelStorei(j.UNPACK_SKIP_ROWS,$),j.pixelStorei(j.UNPACK_SKIP_IMAGES,ie),E===0&&q.generateMipmaps&&j.generateMipmap(Y),Te.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&it.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?it.setTextureCube(A,0):A.isData3DTexture?it.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?it.setTexture2DArray(A,0):it.setTexture2D(A,0),Te.unbindTexture()},this.resetState=function(){G=0,O=0,Q=null,Te.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=nn._getUnpackColorSpace()}};function hp(r,e){if(e===Bh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Wr||e===ra){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Wr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Yh=class extends Vn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _p(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Lp(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Pi.extractUrlBase(e);o=Pi.resolveURL(l,this.path)}else o=Pi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new hi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===M1){try{o[rn.KHR_BINARY_GLTF]=new Dp(e)}catch(u){i&&i(u);return}s=JSON.parse(o[rn.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new zp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case rn.KHR_MATERIALS_UNLIT:o[u]=new gp;break;case rn.KHR_DRACO_MESH_COMPRESSION:o[u]=new Np(s,this.dracoLoader);break;case rn.KHR_TEXTURE_TRANSFORM:o[u]=new Up;break;case rn.KHR_MESH_QUANTIZATION:o[u]=new Fp;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function s3(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var rn={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mp=class{constructor(e){this.parser=e,this.name=rn.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new ft(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],qn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Br(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Or(h),l.distance=u;break;case"spot":l=new Fr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ps(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},gp=class{constructor(){this.name=rn.KHR_MATERIALS_UNLIT}getMaterialType(){return Zn}extendParams(e,t,n){let i=[];e.color=new ft(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Nn))}return Promise.all(i)}},xp=class{constructor(e){this.parser=e,this.name=rn.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},_p=class{constructor(e){this.parser=e,this.name=rn.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(a,a)}return Promise.all(s)}},vp=class{constructor(e){this.parser=e,this.name=rn.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},yp=class{constructor(e){this.parser=e,this.name=rn.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Mp=class{constructor(e){this.parser=e,this.name=rn.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ft(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Nn)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},bp=class{constructor(e){this.parser=e,this.name=rn.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Sp=class{constructor(e){this.parser=e,this.name=rn.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ft().setRGB(a[0],a[1],a[2],qn),Promise.all(s)}},wp=class{constructor(e){this.parser=e,this.name=rn.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=rn.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ft().setRGB(a[0],a[1],a[2],qn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Nn)),Promise.all(s)}},Ap=class{constructor(e){this.parser=e,this.name=rn.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Ep=class{constructor(e){this.parser=e,this.name=rn.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Rp=class{constructor(e){this.parser=e,this.name=rn.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Cp=class{constructor(e){this.parser=e,this.name=rn.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Ip=class{constructor(e){this.parser=e,this.name=rn.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Pp=class{constructor(e){this.name=rn.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Lp=class{constructor(e){this.name=rn.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Ui.TRIANGLES&&l.mode!==Ui.TRIANGLE_STRIP&&l.mode!==Ui.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new St,g=new X,p=new Mn,b=new X(1,1,1),y=new xi(m.geometry,m.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&b.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,x.compose(g,p,b));for(let M in c)if(M==="_COLOR_0"){let P=c[M];y.instanceColor=new gi(P.array,P.itemSize,P.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,c[M]);un.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},M1="glTF",Cl=12,x1={JSON:1313821514,BIN:5130562},Dp=class{constructor(e){this.name=rn.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Cl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==M1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Cl,s=new DataView(e,Cl),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===x1.JSON){let l=new Uint8Array(e,Cl+o,a);this.content=n.decode(l)}else if(c===x1.BIN){let l=Cl+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Np=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rn.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Bp[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Bp[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=ua[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,qn,f)})})}},Up=class{constructor(){this.name=rn.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fp=class{constructor(){this.name=rn.KHR_MESH_QUANTIZATION}},Zh=class extends os{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,b=1-g,y=p-f+u;for(let M=0;M!==a;M++){let P=o[x+M+a],G=o[x+M+c]*h,O=o[m+M+a],Q=o[m+M]*h;s[M]=b*P+y*G+g*O+p*Q}return s}},r3=new Mn,Op=class extends Zh{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return r3.fromArray(s).normalize().toArray(s),s}},Ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_1={9728:An,9729:pn,9984:Qo,9985:ir,9986:Ds,9987:zn},v1={33071:ai,33648:Ys,10497:Xn},fp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},sr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},o3={CUBICSPLINE:void 0,LINEAR:Ks,STEP:Zs},dp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function a3(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Is({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),r.DefaultMaterial}function $r(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ps(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function c3(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function l3(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function u3(r){let e,t=r.extensions&&r.extensions[rn.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pp(t.attributes):e=r.indices+":"+pp(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+pp(r.targets[n]);return e}function pp(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function kp(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h3(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var f3=new St,zp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new s3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new qo(this.options.manager):this.textureLoader=new Yo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return $r(s,a,i),ps(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rn.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Pi.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=fp[i.type],a=ua[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Wt(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=fp[i.type],l=ua[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(b);y||(x=new l(a,p*d,i.count*d/h),y=new ss(x,d/h),t.cache.add(b,y)),g=new Yi(y,c,f%d/h,m)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),g=new Wt(x,c,m);if(i.sparse!==void 0){let p=fp.SCALAR,b=ua[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,P=new b(o[1],y,i.sparse.count*p),G=new l(o[2],M,i.sparse.count*c);a!==null&&(g=new Wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let O=0,Q=P.length;O<Q;O++){let C=P[O];if(g.setX(C,G[O*c]),c>=2&&g.setY(C,G[O*c+1]),c>=3&&g.setZ(C,G[O*c+2]),c>=4&&g.setW(C,G[O*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=_1[f.magFilter]||pn,h.minFilter=_1[f.minFilter]||zn,h.wrapS=v1[f.wrapS]||Xn,h.wrapT=v1[f.wrapT]||Xn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==An&&h.minFilter!==pn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Sn(x);g.needsUpdate=!0,f(g)}),t.load(Pi.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ps(u,o),u.userData.mimeType=o.mimeType||h3(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[rn.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rn.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[rn.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Qs,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new kn,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Is}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[rn.KHR_MATERIALS_UNLIT]){let u=i[rn.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new ft(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],qn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Nn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Rn);let h=s.alphaMode||dp.OPAQUE;if(h===dp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===dp.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Zn&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ve(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Zn&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Zn){let u=s.emissiveFactor;a.emissive=new ft().setRGB(u[0],u[1],u[2],qn)}return s.emissiveTexture!==void 0&&o!==Zn&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Nn)),Promise.all(l).then(function(){let u=new o(a);return s.name&&(u.name=s.name),ps(u,s),t.associations.set(u,{materials:e}),s.extensions&&$r(i,u,s),u})}createUniqueName(e){let t=dn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[rn.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return y1(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=u3(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[rn.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=y1(new Lt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?a3(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,b=l[d];if(g.mode===Ui.TRIANGLES||g.mode===Ui.TRIANGLE_STRIP||g.mode===Ui.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Rr(x,b):new Kt(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Ui.TRIANGLE_STRIP?p.geometry=hp(p.geometry,ra):g.mode===Ui.TRIANGLE_FAN&&(p.geometry=hp(p.geometry,Wr));else if(g.mode===Ui.LINES)p=new li(x,b);else if(g.mode===Ui.LINE_STRIP)p=new wi(x,b);else if(g.mode===Ui.LINE_LOOP)p=new Ir(x,b);else if(g.mode===Ui.POINTS)p=new Pr(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&l3(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),ps(p,s),g.extensions&&$r(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&$r(i,u[0],s),u[0];let f=new Tn;s.extensions&&$r(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new bn(Vh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ps(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ps(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new St;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Cr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,b=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,M=f.length;y<M;y++){let P=f[y],G=d[y],O=m[y],Q=x[y],C=g[y];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let N=n._createAnimationTracks(P,G,O,Q,C);if(N)for(let J=0;J<N.length;J++)p.push(N[J])}let b=new ls(s,void 0,p);return ps(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,f3)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new js:l.length>1?h=new Tn:l.length===1?h=l[0]:h=new un,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),ps(h,s),s.extensions&&$r(n,h,s),s.matrix!==void 0){let u=new St;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Tn;n.name&&(s.name=i.createUniqueName(n.name)),ps(s,n),n.extensions&&$r(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof En||f instanceof Sn)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,c=[];sr[s.path]===sr.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(sr[s.path]){case sr.weights:l=Zi;break;case sr.rotation:l=Ki;break;case sr.translation:case sr.scale:l=Ji;break;default:switch(n.itemSize){case 1:l=Zi;break;case 2:case 3:default:l=Ji;break}break}let h=i.interpolation!==void 0?o3[i.interpolation]:Ks,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+sr[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=kp(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ki?Op:Zh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function d3(r,e,t){let n=e.attributes,i=new Un;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new X(c[0],c[1],c[2]),new X(l[0],l[1],l[2])),a.normalized){let h=kp(ua[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new X,c=new X;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=kp(ua[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function y1(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=Bp[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return nn.workingColorSpace!==qn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nn.workingColorSpace}" not supported.`),ps(r,e),d3(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?c3(r,e.targets,t):r})}var ii={solar:{value:new X(.43,.057,-.9)},paws:{value:[0,1,2,3].map(()=>new X)},inkNoise:{value:null},clock:{value:0},invP:{value:new St},worldCam:{value:new St},res:{value:new Ve(1,1)},nearFar:{value:new Ve(.14,900)}};function b1(){let e=new Float32Array(262144),t=new Uint8Array(4*512*512),n=16;for(let o=0;o<e.length;o++)e[o]=(n=1664525*n+1013904223>>>0)/4294967296;function i(o,a){let c=o|0,l=a|0,h=o-c,u=a-l,f=h*h*(3-2*h),d=u*u*(3-2*u),m=l*512,x=(l+1)%512*512,g=(c+1)%512;return(e[m+c]*(1-f)+e[m+g]*f)*(1-d)+(e[x+c]*(1-f)+e[x+g]*f)*d}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=o*512+a,l=c*4,h=i(a/32,o/32),u=i(a/16,o/16),f=i(a/8,o/8),d=i(a/4,o/4),m=i(a/2,o/2),x=e[c];t[l]=Math.floor(x*255),t[l+1]=Math.floor((h*.42+u*.25+f*.15+d*.096+m*.058+x*.026)*255),t[l+2]=Math.floor((u*.31+f*.27+d*.19+m*.14+x*.09)*255),t[l+3]=Math.floor((Math.abs(h-.5)*.8+Math.abs(u-.5)*.55+Math.abs(f-.5)*.38+Math.abs(d-.5)*.24)*255)}let s=new On(t,512,512,Bn);s.magFilter=pn,s.minFilter=zn,s.wrapS=s.wrapT=Xn,s.generateMipmaps=!0,s.needsUpdate=!0,ii.inkNoise.value=s}var Kh=`
  uniform vec3 solar,paws[4]; uniform sampler2D inkNoise;
  uniform float clock;
  uniform vec2 res;
  uniform mat4 invP,worldCam;
  float sat(float a){return clamp(a,0.,1.);}
  const vec3 paper=vec3(.985,.965,.929);
  const vec3 soot=vec3(.088,.082,.094);
  const vec3 jade=vec3(.174,.295,.256);
  const vec3 light=vec3(-.84,.49,.22);
  float wash(vec2 p){return texture2D(inkNoise,p).g;}
  float dry(vec2 p){return texture2D(inkNoise,p).b;}
  // A continuous pale silhouette on the horizon, sampled by direction
  // so distant peaks do not cut holes in the haze when orbiting.
  vec3 horizon(vec3 color,vec3 dir,float strength){
    if(dir.y<-.17||dir.y>.10)return color;
    for(int i=0;i<3;i++){
      float k=float(i);
      vec2 a=normalize(dir.xz+vec2(.0001))*(.49+k*.088)+k*.217;
      float swell=textureLod(inkNoise,a*.26,0.).g;
      float h=.015+.089*(textureLod(inkNoise,a,0.).g-.49)+.076*(swell-.46)-.023*k;
      h+=.024*(textureLod(inkNoise,a*1.72,0.).b-.51)+.0016*(textureLod(inkNoise,a*2.9,0.).b-.4);
      float f=smoothstep(h-.064,h,dir.y)*(1.-smoothstep(h-.0016,h+.0002,dir.y));
      color=mix(color,vec3(.401,.462,.454),f*(.175+.064*k)*strength);
    }
    return color;
  }
  float fogLevel(vec3 p,float d){
    float distFog=1.-exp(-.0049*max(0.,d-24.)-.007*max(0.,d-117.));
    float low=1.-smoothstep(-2.,21.,p.y+11.*(wash(p.xz*.011)-.51));
    return sat(distFog+.21*low*smoothstep(29.,92.,d)*(1.-distFog)+.68*smoothstep(202.,378.,d));
  }
  vec3 air(vec3 color,vec3 p,float d){
    float fog=fogLevel(p,d);
    return mix(color,mix(vec3(.91,.934,.913),paper,smoothstep(.22,.80,fog)),fog);
  }
`,S1=`
  varying vec2 v;
  void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}
`;function w1(){let r=new Kt(new Ti(2,2),new vn({uniforms:ii,depthTest:!1,depthWrite:!1,vertexShader:S1,fragmentShader:Kh+`
    varying vec2 v;
    void main(){
      vec3 dir=normalize(mat3(worldCam)*(invP*vec4(v*2.-1.,1.,1.)).xyz);
      vec2 s=vec2(atan(dir.x,-dir.z),dir.y);
      float layer=wash(s*vec2(.73,2.2));
      float cirrus=wash(s*vec2(.64,5.3)+layer*.26+clock*.00068);
      vec3 color=paper-(.57-layer)*.061;
      color-=vec3(.06,.046,.023)*smoothstep(.06,.72,dir.y);
      float disc=distance(dir,normalize(solar))+.0013*(dry(s*4.)-.5);
      float sun=(1.-smoothstep(.0239,.0251,disc))*smoothstep(.024,.081,dir.y+.011);
      color=mix(color,vec3(.917,.309,.205)+.024*layer,sun);
      float w=smoothstep(.03,.055,dir.y)*(1.-smoothstep(.22,.40,dir.y));
      color=mix(color,vec3(.79,.768,.731),w*smoothstep(.55,.79,cirrus)*.55);
      color=mix(color,paper,.85*smoothstep(.63,.77,cirrus)*w);
      color=horizon(color,dir,1.08);
      gl_FragColor=vec4(color,1.);
    }`}));return r.frustumCulled=!1,r.renderOrder=-50,r}var p3=`
  varying vec3 P;
  varying vec3 N;
  varying vec2 coords;
  varying float tint;
  uniform float clock;
  #ifdef GROVE
    attribute float pigment;
  #endif
  void main(){
    coords=uv;
    vec4 p=vec4(position,1.);
    tint=0.;
    #ifdef GROVE
      tint=pigment;
      p=instanceMatrix*p;
      p.x+=.014*position.y*sin(clock*.81+p.x*1.35+p.z);
    #endif
    P=(modelMatrix*p).xyz;
    N=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }
`,m3=Kh+`
  varying vec3 P;
  varying vec3 N;
  varying vec2 coords;
  varying float tint;
  void main(){
    vec3 n=normalize(N);
    vec3 eye=cameraPosition-P;
    float d=length(eye);
    vec2 q=vec2(P.x+.61*P.z-.123*P.y,P.y-.17*P.z+.17*P.x);
    vec3 color=soot;
    #if defined(ROCK)
      vec3 facet=normalize(cross(dFdx(P),dFdy(P)));
      if(dot(n,eye)<.0)n=-n;
      n=normalize(mix(n,facet,.29));
      float up=n.y;
      float illum=dot(n,light);
      vec3 blend=pow(abs(n),vec3(3.));
      blend/=max(.01,blend.x+blend.y+blend.z);
      float coarse=wash(q*.0101);
      vec2 p=vec2(P.x-P.y*.102,P.y)*vec2(.068,.012);
      vec2 p2=vec2(P.z+.109*P.y,-P.y)*vec2(.069,.014);
      vec2 p3=P.xz*vec2(.092,.066);
      vec4 grooves=texture2D(inkNoise,p+.14*coarse)*blend.z+texture2D(inkNoise,p2-.15*coarse)*blend.x+texture2D(inkNoise,p3)*blend.y;
      float flank=wash(p*vec2(.54,.65)+grooves.g*.092)*blend.z+wash(p2*.47+grooves.g*.07)*blend.x+wash(p3*.41)*blend.y;
      float bristles=dry((P.xz+P.yy*vec2(.5,.71))*.25+.29*flank);
      float crack=grooves.w;
      float paint=flank*.69+grooves.g*.48+.28*coarse+.42*bristles-1.;
      float dd=illum*.56+paint*2.35;
      float broken=smoothstep(.21,.32,grooves.b+paint*.26);
      float dryEdge=smoothstep(.54,.70,bristles+.19*paint);
      float t=.135+.25*smoothstep(-.73,.54,dd)+.48*smoothstep(-.09,.035,dd)+.17*dd;
      t+=dryEdge*.18-.29*(1.-broken)-.14*smoothstep(.47,.67,crack);
      t-=.24*smoothstep(.54,.95,1.-dot(n,normalize(eye)));
      t*=.95+.05*smoothstep(13.,35.,d);
      vec3 foundation=mix(vec3(.122,.123,.132),vec3(.966,.906,.831),sat(t));
      float moss=smoothstep(.126,.316,up*.52+.67*paint+.37*(coarse-.53));
      moss*=smoothstep(.2,.53,grooves.b+.26*(coarse-.5));
      vec3 green=mix(vec3(.041,.183,.16),vec3(.485,.618,.51),sat(t*1.06));
      color=mix(foundation,green,moss*(.23+.72*smoothstep(18.,57.,d)));
      color=mix(color,soot,.084*(1.-smoothstep(8.,32.,d)));
      color+=.13*(dryEdge-.4);for(int i=0;i<4;i++){vec3 b=P-paws[i];color*=1.-.49*exp(-dot(b,b)*23.)-.11*exp(-dot(b,b)*3.3);}
      float closeUp=1.-smoothstep(20.,36.,d);
        vec2 st=(P.xz+P.yy*vec2(.31,-.27))*vec2(.41,.19);
        float swept=wash(st+vec2(.57,.4)*dry(st*.61)*.046);
        vec2 stria=vec2(dot(P,vec3(.62,-.13,.37)),P.y*.098+P.z*.036);
        float vein=dry(stria*.84+wash(stria*.175)*.139);
        float slate=vein*.42+swept*.29+dry(st*3.)*.28;
        color=mix(color,vec3(.238,.26,.234),closeUp*.105);
        color+=(.43*(slate-.48)-.16*(1.-smoothstep(.365,.43,slate))+.03*smoothstep(.57,.63,slate))*closeUp;
        color=air(color,P,d);
    #elif defined(BANK)
      float a=wash(P.xz*.024);
      float b=dry(P.xz*.28);
      float band=wash(P.xz*.089);
      float l=dot(n,light);
      float f=smoothstep(.22,.57,a+.46*band+.36*b-.42+.1*l);
      color=mix(vec3(.154,.32,.249),vec3(.589,.725,.594),f);
      color=mix(color,vec3(.917,.858,.774),1.-smoothstep(.09,.86,P.y+.70*(b-.5)));
      color+=.27*(b-.5)+.28*(band-.56);
      color=air(color,P,d);
    #elif defined(RIVER)
      
      float side=abs(coords.x-.5)*2.;
      vec2 world=P.xz;
      float beds=wash(world*.021+vec2(.3,.01));
      float shoal=wash(world*.066+vec2(.21,-clock*.0014));
      float spark=dry(world*vec2(.033,.15)+vec2(.3,-clock*.0091));
      vec2 qFlow=vec2(coords.x*.49,(P.z-clock*.32)*.017);
      qFlow.x+=.043*(beds-.52)+.034*(shoal-.48)+.018*sin(P.z*.53+1.9*coords.x)+.026*sin(P.z*.233-2.2*coords.x);
      float washout=wash(qFlow*vec2(1.05,.46)+shoal*.031);
      float threads=dry(qFlow*vec2(1.33,.81)+.024*washout);
      float run=wash(qFlow*vec2(2.61,.91)+.12*washout+vec2(.63,.91));
      float sun=smoothstep(.43,.71,spark)*smoothstep(.41,.74,shoal);
      float ink=sat(.47+1.52*(beds-.50)+1.2*(shoal-.48)+1.31*(washout-.50)+.59*(run-.48));
      color=mix(vec3(.157,.531,.418),vec3(.669,.843,.711),ink);
      float shore=smoothstep(.51,.96,side+.29*(washout-.48)+.35*(shoal-.52));
      color=mix(color,paper,.93*shore);
      float bend=smoothstep(.47,.67,threads+.22*(spark-.51)+.38*(shoal-.53)+.32*(run-.55));
      color=mix(color,paper,sat(bend*(.36+.5*side)+.62*sun+.24*smoothstep(.53,.69,run)));
      color=mix(color,paper,sat(.65*fogLevel(P,d)+.47*smoothstep(170.,359.,d)));
    #elif defined(GROVE)
      float speck=dry(q*.71);
      #ifdef LEAVES
        if(speck<.427)discard;
        vec3 base=mix(jade,vec3(.053,.133,.122),.36);
        if(tint>.5)base=vec3(.665,.181,.093);
        color=base+vec3(.32,.32,.294)*(.08+2.3*(speck-.5)+fract(tint*2.)-.46);
      #else
        color=vec3(.118,.104,.101)+.17*(speck-.47);
      #endif
      color=air(color,P,d);
    #elif defined(BARK)
      vec2 branch=vec2(P.x+.31*P.z+P.y*.18,P.y+.12*P.z-P.x*.16);
     vec2 bark=abs(n.x)>.43?branch*vec2(.97,.235):branch*vec2(.29,.83);
     float striation=dry(bark+wash(.24*branch)*.071);
      float l=dot(n,light)+.95*(striation-.5);
      float detail=wash(branch*.31)+.75*(dry(branch*.43)-.53);
     float chip=smoothstep(.52,.72,detail+.42*(striation-.46)+.085*n.y);
     color=mix(vec3(.065,.067,.078),vec3(.568,.524,.479),.18*detail+.23*chip+.16*smoothstep(.07,.34,l)*wash(1.1*bark)+.31*smoothstep(.56,.71,striation)*chip);
      color=air(color,P,d);
    #elif defined(NEEDLE)
      color=air(soot+.08*wash(P.xy*.49),P,d);
    #elif defined(FALL)
      float v=coords.y;
      float a=coords.x;
      float splashes=wash(vec2(a*.86,v*.66+clock*.42));
      float stream=dry(vec2(a*.61,v*.19+clock*.21));
      float space=abs(a-.5)*2.;
      if(space>1.-.46*stream || (stream<.415&&splashes<.49))discard;
      color=mix(vec3(.661,.792,.758),paper*1.05,smoothstep(.42,.7,stream+splashes*.31));
    #endif
    if(d>139.)color=horizon(color,-eye/d,.93*smoothstep(139.,244.,d));
    gl_FragColor=vec4(color,1.);
  }
`;function Il(r,e={}){return new vn({vertexShader:p3,fragmentShader:m3,uniforms:ii,side:Rn,defines:{[r]:1,...e}})}function T1(){return new vn({uniforms:ii,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      varying vec2 data;
      varying vec2 phase;
      varying float mist;
      uniform float clock;
      void main(){
        data=uv;
        vec3 p=instanceMatrix[3].xyz;
        vec4 mv=viewMatrix*vec4(p,1.);
        phase=p.xz*.08;
        vec2 wh=vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        float d=distance(cameraPosition,p);
        mist=smoothstep(8.,30.,d)*(1.-smoothstep(134.,288.,d));
        mv.xy+=wh*position.xy+vec2(sin(clock*.062+phase.x)*1.5,.38*sin(clock*.099+phase.y));
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:Kh+`
      varying vec2 data;
      varying vec2 phase;
      varying float mist;
      void main(){
        vec2 c=data*2.-1.;
        float f=max(0.,1.-dot(c,c));
        vec2 p=data*vec2(.51,.22)+phase+vec2(-.0038,.0018)*clock;
        float a=wash(p);
        float b=dry(p*vec2(1.76,1.31)+a*.13-clock*.0032);
        float t=smoothstep(.15,.80,a*.89+.63*b+.57*f-.69);
        gl_FragColor=vec4(paper+vec3(.014,.019,.024),mist*t*min(1.,f*2.15)*.79);
      }`})}function A1(r){let e=new Es,t=new vn({uniforms:{...ii,col:{value:r.texture},dep:{value:r.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:S1,fragmentShader:Kh+`
      varying vec2 v;
      uniform sampler2D col,dep;
      uniform vec2 nearFar;
      float z(vec2 p){
        float a=texture2D(dep,p).x;
        return nearFar.x/(1.-a*(1.-nearFar.x/nearFar.y));
      }
      void main(){
        vec2 px=1./res;
        vec2 q=gl_FragCoord.xy;
        // coarse rice paper sizing and imperfect pigment boundaries
        vec4 n=texture2D(inkNoise,q/512.);
        vec4 fibre=texture2D(inkNoise,q*vec2(.0006,.00147)+.48);
        vec2 uv=v+px*vec2((n.b-.5)*3.42,(n.a-.38)*2.65);
        vec3 c=texture2D(col,uv).rgb;
        float centre=z(uv);
        vec2 dx=vec2(px.x,0.)*1.22;
        vec2 dy=vec2(0.,px.y)*1.22;
        float f=max(max(z(uv+dx),z(uv-dx)),max(z(uv+dy),z(uv-dy)));
        float edge=smoothstep(.018,.19,(f-centre)/centre);
        float w=1.-smoothstep(55.,204.,centre);
        float value=dot(c,vec3(.28,.64,.08));
        float outLine=.69*edge*w*smoothstep(.19,.62,n.b)*(1.-smoothstep(.72,.975,value));
        c=mix(c,soot,outLine);
        vec3 bleed=texture2D(col,uv+px*(n.gb-.5)*10.).rgb;
        c=mix(c,bleed,.11);
        c+=.032*(n.x-.5)+.047*(fibre.b-.5)+.027*(fibre.a-.41);
        c+=.092*(n.b-.49)*(1.-smoothstep(.62,.95,value));
        c=mix(c,paper,.12*smoothstep(.62,.8,n.a)*w);
        gl_FragColor=vec4(c,1.);
      }
    `}),n=new Kt(new Ti(2,2),t);return n.frustumCulled=!1,e.add(n),e}var Vp=139;function gn(r=0,e=1){return Vp=Math.imul(1664525,Vp)+1013904223>>>0,r+(e-r)*Vp/4294967296}var{sin:ha,cos:E1,PI:g3}=Math,Fi=X;function x3(r){let e=[],t=[];function n(c,l,h,u){c.push(...l.toArray(),...h.toArray(),...u.toArray())}function i(c,l,h,u){for(let f=0;f<2;f++){let d=new Fi(f,0,1-f),m=c.clone().addScaledVector(d,-h),x=c.clone().addScaledVector(d,h),g=l.clone().addScaledVector(d,-u),p=l.clone().addScaledVector(d,u);n(e,m,x,g),n(e,g,x,p)}}function s(c,l){let h=r===2?9:r===1?6:5,u=r===2?10:r===1?2:1;for(let f=0;f<u;f++){let d=c.clone();f&&d.addScaledVector(new Fi(gn(-.93,.93),gn(-.19,.28),gn(-.73,.73)),l);let m=f?l*gn(.17,.48):l*(r===2?.7:1),x=d.clone().add(new Fi(.03,m*.48,0)),g=d.clone().add(new Fi(0,-m*.24,0)),p=[];for(let b=0;b<h;b++){let y=b*2*g3/h;p.push(d.clone().addScaledVector(new Fi(E1(y)*gn(.64,1.34),gn(-.22,.16),ha(y)*gn(.65,1.18)),m))}p.forEach((b,y)=>{let M=p[(y+1)%h];if(n(t,x,b,M),(r||f===0)&&n(t,g,b,M),r===2){let P=b.clone().addScaledVector(new Fi(gn(-.53,.53),gn(-.07,.42),gn(-.53,.53)),m);n(t,b,P,b.clone().lerp(M,.59))}})}}let o=r===2?7:r===1?5:3,a=new Fi(0,-.17,0);for(let c=0;c<o;c++){let l=c/(o-1),h=new Fi(.31*l+.077*ha(7*l),.29+.72*l,ha(l*4)*.078);i(a,h,.046-.029*l,.035-.031*l),a=h;let u=Math.sign(c%2-.5),f=(1-.64*l)*(.28+.31*l),d=h.clone().add(new Fi(u*f,.13,E1(c*3+.4)*.15));if(r>0){let m=h.clone().lerp(d,.6);if(m.y-=.088,i(h,m,.019,.011),i(m,d,.013,.004),r===2){let x=m.clone().add(new Fi(u*.037,.108,.188*u));i(m,x,.01,.004),s(x,.108)}}else i(h,d,.022,.006);s(d,(.235-.079*l)*(r===2?.88:1))}return[e,t]}function R1(r,e){let t=[[],[],[]];for(let n of e){let[i,s,o,a]=n,c=Math.hypot(i,o-73);t[c<22&&a>1.05||a>2.12?2:a>1.26&&c<140||c<40?1:0].push(n)}t.forEach((n,i)=>{let s=x3(i),o=new Float32Array(n.length),a=[];n.forEach(([c,l,h,u,f,d],m)=>{let x=d===1?gn(-.83,.83):d===-1?gn(2.4,3.8):gn(0,6.28),g=new St().makeRotationY(x);g.scale(new Fi(u*gn(1.05,1.52),u*gn(.7,1.11),u*gn(.91,1.47))),g.setPosition(c,l-u*.152,h),o[m]=gn(.01,.46)+.5*f,a.push(g)}),s.forEach((c,l)=>{let h=new Lt;h.setAttribute("position",new at(c,3)),h.setAttribute("pigment",new gi(o,1));let u=new xi(h,Il("GROVE",l?{LEAVES:1}:{}),n.length);a.forEach((f,d)=>u.setMatrixAt(d,f)),u.name="Grove"+i+l,r.add(u)})})}function C1(r){let e=[];for(let n=0;n<175;n++){let i=gn(0,Math.PI*2),s=gn(15,192),o=Math.cos(i)*s,a=Math.sin(i)*s,c=gn(4,22);Math.abs(o)<20&&a>8&&a<93||Math.abs(o+14)<12&&a<-10||e.push([o,c,a,gn(24,62),gn(6,17)])}e.push([-21,8,19,29,9],[-30,8.2,15,37,8.9],[-28,8,14,24,7],[-25,5.1,29,41,9],[-12,8,42,18,6],[9,9,38,19,7],[15,11,25,33,8.1],[28,22,4,43,9],[26,19,4,39,14],[-39,20,-7,24,9],[31,22,-18,36,9],[29,23,9,38,12],[39,24,17,48,17],[21,13,16,30,12],[0,16,52,17,6.6],[-39,14,15,29,9],[-30,7.9,10,26,8.2],[-25,12.1,14,27,5],[-36,22,-28,39,9],[-42,15,-51,49,12],[9,15,-28,22,7],[48,28,-47,43,14]);let t=new xi(new Ti(1,1),T1(),e.length);e.forEach(([n,i,s,o,a],c)=>t.setMatrixAt(c,new St().makeScale(o,a,1).setPosition(n,i,s))),t.frustumCulled=!1,t.name="Passing mist",t.renderOrder=5,r.add(t)}function I1(r){let e=Il("FALL");function t(i,s,o,a){let c=new rs(i.map(([u,f,d])=>new Fi(u,f,d))),l=new Ti(1,1,1,43);for(let u=0;u<44;u++){let f=u/43,d=c.getPointAt(f),m=s*(1+.2*ha(f*16)+f*f*.51+.1*ha(f*13)),x=a*(.66+f)+.061*ha(f*23+a);l.attributes.position.setXYZ(u*2,d.x+x-m,d.y,d.z+.22*x+o*m),l.attributes.position.setXYZ(u*2+1,d.x+x+m,d.y,d.z+.22*x-o*m)}let h=new Kt(l,e);h.name="Cascade",r.add(h)}let n=[[-31.1,20.52,0],[-31.11,21.27,2.1],[-31.14,20.55,4.62],[-31.1,18.55,5.69],[-31.2,17.29,6.13],[-31,16.9,6.94],[-30.9,15.8,7.32],[-30.75,10,7.86],[-30.71,1.2,8.36]];t(n,.64,.26,0),t(n,.125,.11,.73),t(n,.126,.31,-.77)}function P1(r){let e=new Lt;e.setAttribute("position",new at([-1,0,0,-.1,.19,.41,1,.26,0,-1,0,0,-.1,.19,-.41,1,.26,0,-.1,.19,-.41,0,0,0,1,.26,0,-.1,.19,.41,0,0,0,1,.26,0],3));let t=new vn({side:Rn,uniforms:ii,vertexShader:`
      uniform float clock;
      varying float tone;
      void main(){
        vec3 p=instanceMatrix[3].xyz;
        float s=instanceMatrix[0].x;
        float a=fract(.076*clock+p.x*1.72+p.z);
        float t=clock*1.24+p.x*3.;
        float w=sin(a*3.14159);
        p+=vec3(-a*7.+.82*sin(t),-a*4.6-.41*sin(t*1.6)+w*1.55,cos(t*.83)*1.48);
        vec3 leaf=position;
        leaf.xz=mat2(cos(t),sin(t),-sin(t),cos(t))*leaf.xz;
        leaf.xy=mat2(cos(t*.57),sin(t*.57),-sin(t*.57),cos(t*.57))*leaf.xy;
        tone=.17*sin(t);
        gl_Position=projectionMatrix*viewMatrix*vec4(p+s*w*leaf,1.);
      }`,fragmentShader:`
      varying float tone;
      void main(){gl_FragColor=vec4(.80+tone,.19+.42*tone,.072,1.);}
    `}),n=new xi(e,t,24);for(let i=0;i<24;i++){let s=new St().makeScale(gn(.048,.159),1,1);i<15?s.setPosition(gn(2,7.26),gn(32.7,36.1),gn(59,67)):s.setPosition(gn(-8,-2.5),gn(31,35.6),gn(58,65)),n.setMatrixAt(i,s)}n.frustumCulled=!1,r.add(n)}function Hp(){let r=new Tn,e=new Tn;r.name="九尾狐",r.add(e),e.scale.setScalar(.001),e.position.set(.1285,.4,0);let{sin:t,cos:n,PI:i,pow:s,min:o,max:a,floor:c}=Math,l=2*i,h=X,u=920461;function f(se=0,De=1){return u=Math.imul(u,1664525)+1013904223>>>0,se+(De-se)*u/4294967296}function d(){let se=new Uint8Array(1048576);for(let Pe=0;Pe<se.length;Pe++)se[Pe]=f(0,256);let De=new On(se,512,512);return De.wrapS=De.wrapT=Xn,De.magFilter=pn,De.minFilter=zn,De.generateMipmaps=!0,De.needsUpdate=!0,De}function m(){let se=document.createElement("canvas"),De=se.width=2048,Pe=se.height=1024,me=se.getContext("2d");me.fillStyle="#808080",me.fillRect(0,0,De,Pe);function Ie(xe,ke,$e,rt,_e,A,q,ee){let v=[],_=[],E=2+Math.ceil($e/f(4.5,13)),I=f(0,l),R=1;for(let T=0;T<=E;T++){let L=T/E,U=xe+$e*L,H=ke+_e*L*(.3+L)+.14*rt*t(I+L*7)+f(-1,1);f()<ee?R=f(.01,.19):R=o(1,R+f(.2,.8));let S=R*rt*s(t(Math.PI*L),.58)*f(.62,1.22)*(1.2-.55*L);v.push([U,H-S]),_.unshift([U,H+S*.8])}let F=v.concat(_);me.globalAlpha=A,me.fillStyle=q;for(let T=ke>Pe-110?-1:0;T<=(ke<110?1:0);T++){me.beginPath();for(let L of F)me.lineTo(L[0],L[1]+Pe*T);me.closePath(),me.fill()}}for(let xe=0;xe<245;xe++){let ke=f(-240,De),$e=f(0,Pe),rt=f(78,710),_e=f(-28,28),A=f(6,47),q=f()<.52?"#000":"#fff";Ie(ke,$e,rt,A,_e,f(.08,.38),q,.035);for(let ee=0;ee<13;ee++)Ie(ke+f(-35,rt*.7),$e+f(-A,A),rt*f(.12,.79),f(.25,5.4),_e*.68,f(.05,.4),q,.16)}for(let xe=0;xe<870;xe++){let ke=f(-130,De),$e=f(0,Pe),rt=f(20,295),_e=f(-9,9),A=f()<.6?"#000":"#fff";for(let q=0;q<5;q++)Ie(ke+f(-.12,.24)*rt,$e+f(-3.2,3.2),rt*f(.28,1.1),f(.18,1.65),_e,f(.09,.74),A,.25)}let We=new er(se);return We.wrapT=Xn,We.anisotropy=4,We}let x={beat:{value:0},leap:{value:100},collapse:{value:new Float32Array(9)},pace:{value:0},tm:{value:0},ink:{value:m()},dust:{value:d()},bare:{value:0},night:{value:0}},g=new vn({uniforms:x,side:Rn,vertexShader:`
 attribute vec3 info, spine;
 uniform highp sampler2D tailField;
 uniform float collapse[9]; uniform vec4 tailFloor[9];
 varying vec3 N;varying vec2 st;varying vec3 id;
 uniform float tm,pace,beat,leap;
 void main(){
   int idTail=int(info.x+.5);
   float f=collapse[idTail],u=uv.x;
   float ring=u*88.;int l=min(87,int(ring));
   vec4 axis=mix(texelFetch(tailField,ivec2(l,idTail),0),texelFetch(tailField,ivec2(l+1,idTail),0),ring-float(l));
   float az=axis.w;
   mat2 rot=mat2(cos(az),sin(az),-sin(az),cos(az));
   vec3 off=position-spine;
   float tuft=1.-.17*f*smoothstep(.03,.25,u)*(1.-smoothstep(.72,.94,u));
   vec3 p=axis.xyz+vec3(rot*off.xy,off.z)*tuft;
   // 离地不足一段毛厚时渐缓压低的趋势，散锋同样计算，以免切出平底。
   float ground=dot(tailFloor[idTail],vec4(p,1.));
   if(ground<26.)p+=tailFloor[idTail].xyz
                             *(26.*exp((ground-26.)/26.)-ground);
   N=normalMatrix*vec3(rot*normal.xy,normal.z);st=uv;id=info;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:`
 varying vec3 N;varying vec2 st;varying vec3 id;
 uniform sampler2D ink,dust;uniform float bare,night;
 
 void main(){
   vec3 norm=normalize(N);float light=dot(norm,normalize(vec3(-.32,.93,.12)));
   if(bare>.5){gl_FragColor=vec4(vec3(.51,.48,.434)+.29*light+.12*abs(norm.z),1.);return;}
   float u=st.x;float v=st.y+id.x*.137;
   vec2 px=vec2(u*753.,v*344.);
   vec4 p=texture2D(dust,px/512.);
   vec4 b=texture2D(dust,px*vec2(.09,.158)/512.);
   vec4 c=texture2D(dust,px*vec2(.023,.042)/512.);
   float wash=b.r*.32+c.r*.52+p.b*.16-.5;
   vec2 uv=vec2(.07+u*.82+.038*sin(4.5+id.x),v+.017*sin(6.*u+id.x*.79)+.0045*(b.r-.5)+.0023*(p.r-.5));
   float stroke=texture2D(ink,uv).r-.5;
   float stria=texture2D(ink,vec2(uv.x,uv.y*1.96+.12)).r-.5;
   float flow=stroke*.196+stria*.052+wash*.28;
   float broken=texture2D(ink,vec2(uv.x*1.52,uv.y*1.57+.413)).r;
   float chips=smoothstep(.61,.76,broken+wash*.14+p.r*.038);
   float big=smoothstep(.49,.65,texture2D(ink,vec2(uv.x*.81+.125,uv.y*.73+id.x*.071)).r+wash*.16);
   flow+=.044*big+.067*chips-.054*smoothstep(.66,.8,1.-broken+.1*wash);
   float patches=smoothstep(.43,.64,c.r+b.b*.24+stroke*.15);
   flow+=.044*(patches-.5);
   float n=light+flow*1.35;
   float lobe=smoothstep(.24,.91,n);
   float dark=smoothstep(.32,.68,-n);
   float tip=smoothstep(.728,.894,u+stroke*.235+stria*.077+wash*.12+.028*sin(23.*v+id.x)+.018*sin(v*54.+b.r*.72));
   tip=mix(tip,tip*tip*(3.-2.*tip),.78);
   vec3 color=vec3(.215,.204,.2)+vec3(.143,.132,.128)*lobe+vec3(.04,.058,.06)*dark
     + vec3(-.014,.016,.018)*smoothstep(.0,.32,c.g-.5);
   vec3 red=vec3(.765,.264,.198)+vec3(.135,.153,.135)*lobe+vec3(.088,.098,.077)*dark;
   color=mix(color,red,tip)+flow*vec3(1.,.91,.88)+id.y;
   float rim=1.-abs(norm.z);
   float side=smoothstep(.27,.75,light+.16*wash);
   float cut=rim+.77*stroke+wash*.44+.091*(p.a-.5);
   float top=smoothstep(.13,.78,light);
   float bristle=texture2D(ink,vec2(uv.x,uv.y*1.58+.45)).r;
   float cut2=rim+.43*stroke+.48*stria+.25*(bristle-.5)+wash*.31;
   float thick=smoothstep(.435,.70,cut2+.12*big)*top;
   float dry=smoothstep(.46,.694,cut+.14*chips+.155*big)*top;
   float wet=smoothstep(.70,.886,rim*.84+wash*.8+stroke*.53+.10*big);
   dry=max(dry,wet*.89);
   float ragged=smoothstep(.67,.87,rim+stroke*.3+.26*wash);
   dry=max(dry,ragged*smoothstep(.24,.57,light+wash*.35)*.97);
   color+=vec3(.122,.108,.082)*thick+.028*dry;
   color+=.048*sin(6.7*u+v*6.283+id.x)*(.75-.6*tip);
   color+=vec3(.054,.062,.06)*smoothstep(.2,.8,-light)*(.2+patches*.8)*(1.-tip);
   float lift=smoothstep(.50,.87,cut)*(.35+.65*side);
   float split=smoothstep(.755,.94,cut+.25*stria)*(.34+.66*side);
   color=mix(color,vec3(.82,.756,.68),lift*.41*(1.-.78*tip));
   color=mix(color,vec3(.985,.936,.87),max(split*.92,dry*.95)*(1.-.322*tip)*(1.-.35*night));
   color+=.026*(texture2D(dust,gl_FragCoord.xy/512.).b-.5);
   if (id.z>.01) {
     if(p.g*.19+b.b*.386+stroke*.55+id.z>.969)discard;
     color=mix(color, mix(vec3(.249,.219,.206),vec3(.89,.30,.20),tip),.58);
   }
   float root=1.-smoothstep(.034,.267,u+.041*stroke+.016*wash);
   vec3 rump=vec3(.215,.204,.207)+.088*light+.76*flow+.052*big+.018*id.y;
   color=mix(color,rump,root*.94);
   color=mix(color,color*vec3(.70,.82,.91)+vec3(.02,.036,.05),night*.8);
   gl_FragColor=vec4(color,1.);
 }`}),p=[[[400,488],[392,340],[468,257],[574,194],[609,100],[529,45],[425,94]],[[409,492],[445,361],[518,290],[655,229],[741,173],[744,110],[658,85]],[[414,497],[479,375],[613,294],[756,288],[870,240],[878,164],[807,120]],[[416,502],[536,372],[660,331],[800,332],[996,284],[1067,210],[1012,145]],[[419,507],[545,422],[664,393],[782,407],[875,370],[933,373],[980,425]],[[422,517],[562,482],[676,461],[802,501],[908,490],[972,479],[1012,531]],[[419,527],[565,532],[678,564],[802,632],[932,641],[1065,568],[1130,619]],[[406,541],[518,600],[591,677],[680,749],[786,751],[872,733],[931,770]],[[401,548],[488,644],[508,749],[596,838],[719,850],[855,804],[926,849]]],b=new Tn,y=new Tn;e.add(b),b.add(y),y.name="九尾";let M=[168,-62,64,-163,176,-59,52,-172,178],P=[];function G(se){let De=M[se],Pe=4-se,me=new h(-6,-11+3.2*Pe,.05*De),Ie=new h(39+(se===8?6:0),-5+9*Pe+(se===8?15:0),(se===8?.29:.253)*De),We=p[se].map(([B,V],z)=>new h(B-390,512-V,De*[0,.82,1,1,1,.95,.94][z]+6*t(se+z)));We[0]=me,We[1].x=[19,57,95,136,148,159,172,155,134][se],se===8&&(We[1].y+=12,We[1].x+=6,We[2].x+=39,We[3].x+=12,We[4].y+=9),se===7&&(We[2].x+=14),We.splice(1,0,Ie);let xe=new rs(We,!1,"catmullrom",.57),ke=88,$e=26,rt=[546,666,603,732,553,691,612,647,509][se],_e=Pe*44,A=t(se*1.38),q=[me,Ie,new h(121,_e*.57+8,De*.74),new h(rt*.42,_e-18,De*1.04),new h(rt*.67,_e-39+24*A,De*1.08),new h(rt*.88,_e+7+26*A,De*1.1),new h(rt,_e-2-36*n(se*1.69+.67),De*1.14)],ee=new rs(q,!1,"catmullrom",.57),v=[],_=0;for(let B=0;B<=ke;B++){let V=B/ke,z=xe.getPointAt(V),Y=ee.getPointAt(V),k=xe.getTangentAt(V),Z=ee.getTangentAt(V),K=Math.atan2(Z.y,Z.x)-Math.atan2(k.y,k.x);for(;K>_+i;)K-=l;for(;K<_-i;)K+=l;v.push([z,Y,K]),_=K}let E=xe.computeFrenetFrames(ke,!1),I=E.normals[0],R=E.binormals[0],F=Math.atan2(R.z,I.z);function T(B){let V=o(ke-1,c(B*ke)),z=B*ke-V,Y=k=>k[V].clone().lerp(k[V+1],z).normalize();return[xe.getPointAt(B),Y(E.normals),Y(E.binormals)]}let L=[18,23,37,48,51,48,48,43,33,12,.2],U=[.95,.96,1.04,.87,.86,1,1.03,.96,1.07][se];function H(B,V,z,Y){let[k,Z,K]=Y,$=V*l+F,ie=o(9,c(B*10)),ne=B*10-ie,oe=(L[ie]*(1-ne)+L[ie+1]*ne)*U;if(se>=7){let Ne=a(0,o(1,(B-.082)/.155));oe*=1-(se===8?.345:.113)*(1-Ne*Ne*(3-2*Ne))}B>.79&&(oe*=1-.15*s((B-.79)/.21,.68));let ge=.038*n($*3+B*9+se)+t(7*$+B*7+.78*se)*.042+t(11*$-3*B+se)*.021+.014*n(4*$+11*B),we=Z.clone().multiplyScalar(n($)).addScaledVector(K,t($)),de=1-.19*o(1,B*7,(1-B)*3.1),ve=we.clone().multiplyScalar(oe*(1+ge+z));return ve.z*=de,we.z/=de,[k.clone().add(ve),we.normalize()]}function S(B){let V=[],z=[],Y=[],k=[],Z=[],K=[],$=[],ie=[];function ne(de,ve,Ne,Ae,Ue,Qe){let[dt,be]=H(de,ve,Ne,Qe),ce=o(ke-1,c(de*ke)),Xe=de*ke-ce,xt=v[ce],_t=v[ce+1];K.push(...Qe[0].toArray()),$.push(...xt[1].clone().lerp(_t[1],Xe).toArray()),ie.push(xt[2]+(_t[2]-xt[2])*Xe),V.push(...dt.toArray()),z.push(...be.toArray()),Y.push(de,ve),k.push(se,Ae,Ue)}function oe(de,ve){Z.push(de,ve,de+1,ve,ve+1,de+1)}if(B){for(let de=0;de<=ke;de++){let ve=de/ke,Ne=T(ve);for(let Ae=0;Ae<=$e;Ae++){let Ue=V.length/3;ne(ve,Ae/$e,0,0,0,Ne),de>0&&Ae<$e&&oe(Ue-$e-1,Ue)}}for(let de=1;de<$e-1;de++)Z.push(0,de,de+1)}else for(let de=0;de<166;de++){let ve=de<43,Ne=ve?f(.718,.927):f(.012,.845),Ae=f(),Ue=o(.997-Ne,ve?f(.064,.196):f(.052,.227)),Qe=f(.002,.027),dt=de<100,be=ve?f(.18,.67):dt?f(.068,.207):f(.028,.12),ce=f(-.047,.047),Xe=f(-.063,.055),xt=f(.388,.684);for(let _t=0;_t<=8;_t++){let je=_t/8,pt=Ne+je*Ue,bt=T(pt),At=(dt?1.4:1)*Qe*s(t(.01+je*3.12),.68)*(1.3-.89*je),Et=-.099*(1-je)+be*s(je,1.3)+.028*t(je*i),Dt=V.length/3;for(let Mt of[-1,1])ne(pt,Ae+ce*je+Mt*At,Et+Mt*.012,Xe,xt,bt);_t&&oe(Dt-2,Dt)}}let ge=new Lt;for(let[de,ve,Ne]of[["position",V,3],["normal",z,3],["uv",Y,2],["info",k,3],["spine",K,3],["tucked",$,3],["twist",ie,1]])ge.setAttribute(de,new at(ve,Ne));ge.setIndex(Z);let we=new Kt(ge,g);return we.frustumCulled=!1,we}let D=new Tn;D.add(S(!0),S(!1)),D.name="尾"+(se+1),D.children[0].name="尾"+(se+1)+"·主笔",D.children[1].name="尾"+(se+1)+"·散锋",y.add(D),P.push(D)}for(let se=0;se<9;se++)G(se);let O=682,Q=.602,C=[0,.107,.602,.705],N=[.244,.236,.277,.267],J={shoulders:[[0,-19,-278],[.108,-34],[.286,0,131],[.417,7],[.552,12,119],[.727,33],[.873,17,-234],[1,-19,-278]],pelvis:[[0,16,-123],[.163,2,-86],[.38,-26,-109],[.475,-32],[.604,-10,277],[.815,31],[1,16,-123]],length:[[0,17,-96],[.125,2,-104],[.291,-12],[.474,1,92],[.655,24,90],[.79,31],[1,17,-96]],flex:[[0,-4,115],[.12,12,112],[.26,30],[.433,17,-135],[.662,-9,-41],[.777,-12],[1,-4,115]],gaze:[[0,-3,-134],[.161,-18],[.34,2,103],[.55,9],[.72,18],[.822,16,-53],[1,-3,-134]]},le=se=>Math.min(1,Math.max(0,se)),fe=(se,De,Pe)=>se+(De-se)*Pe;function te(se,De,Pe){let me=le((Pe-se)/(De-se));return me*me*(3-2*me)}function he(se,De,Pe,me){return te(De,Pe,se)*(1-te(Pe,me,se))}function ae(se,De){if(se<=De[0][0])return De[0][1];for(let Pe=1;Pe<De.length;Pe++){let[me,Ie,We=0]=De[Pe];if(se>me)continue;let[xe,ke,$e=0]=De[Pe-1],rt=me-xe,_e=(se-xe)/rt;return fe(ke,Ie,_e*_e*(3-2*_e))+rt*_e*(1-_e)*($e*(1-_e)-We*_e)}return De[De.length-1][1]}function Fe(se){return ae(se,[[0,0],[.22,0],[.4,57,750],[.84,387,750],[1.09,476]])}function ye(se,De,Pe,me,Ie=!1){let We=me>=0&&me<1.53,xe=We&&Ie,ke=De*Math.PI*2,$e=We?he(me,0,.25,.42):0,rt=We?ae(me,[[0,0],[.242,-63],[.418,64,960],[.631,163],[.838,61,-946],[.975,-58],[1.163,11],[1.355,-2],[1.5,0]]):0,_e=We?ae(me,[[0,0],[.17,-14],[.374,33],[.538,12,-133],[.785,-35],[.926,-20],[1.086,13],[1.27,0]]):0,A=We?he(me,.93,1.04,1.27):0,q=We?he(me,.24,.53,1.08):0,ee=We?he(me,.33,.638,.939):0,v=We?he(me,.825,.963,1.165):0,_=Pe,E=We&&!xe,I=_*(1-(xe?he(me,.045,.367,1.235):0)),R=ae(De,J.shoulders)*I,F=ae(De,J.pelvis)*I,T=rt+_e+R,L=rt-_e+F,U=I*ae(De,J.length)+ee*34-$e*8-A*6+9*(_-I),H=I*ae(De,J.flex),S=H/27+$e+v;return{cycle:De,run:_,gait:I,rib:R,pelvic:F,lumbar:H,bounding:xe,P:ke,shoulder:T,hip:L,stretch:U,press:S,air:q,load:$e,impact:v,reach:ee,depth:A,arc:rt,pitch:_e,jumping:E,jt:me,travel:Fe(me)}}let nt=.86,et=.9,ut=.515;function Nt(se,De){let Pe=De?nt:et,me=le(se/Pe),Ie=Pe*me*me*me*(1-.5*me)+Math.max(0,se-Pe);return O*(De?Ie:se-Ie)}function Rt(se,De,Pe,me,Ie,We,xe,ke){let{up:$e,x:rt}=se,_e=rt-De,A=Nt(rt,$e);function q(I){let R=I+Pe*.5;if($e)return I<.04?Ie:We-Nt(R,!0);let F=I<=.003?0:te(.003,.051,I)*te(0,Math.min(.35,I),rt),T=We-fe(O*R,Nt(R,!1),F),L=te(.22,ut,I)*(I>.63?1:I>0?te(0,Math.min(I,.47),rt):0);return fe(T,Ie-Nt(et,!1),L)}let ee=le(De-Pe*.5-me/O),v=$e?te(0,.35,rt):1-te(0,ut,_e),_=$e?te(0,.28,rt):1-te(0,ut,_e),E=ee*($e&&_e<0?te(0,.18,rt):1);return{x:A+fe(q(_e),q(_e+1),E),h:xe*v,theta:ke*v,w:_}}function Ut(se,De,Pe){let me=se<2,Ie=se%2===0,We=Ie?1:-1,{run:xe,P:ke,cycle:$e,shoulder:rt,hip:_e,jumping:A,jt:q,travel:ee,stretch:v,press:_,load:E,reach:I,impact:R}=De,F=C[se],T=($e+F)%1,L=N[se],U=le((T-L)/(1-L)),H=O*L*.5,S=O*(1-L),D=T<L?-H+O*T:ae(U,me?[[0,H,S],[.118,H+28],[.332,59,-348],[.554,-49,-547],[.767,-H-86],[.937,-H-31,453],[1,-H,S]]:[[0,H,S],[.205,H+80],[.36,H+53,-371],[.626,-13,-575],[.843,-H-17],[1,-H,S]]),B=me?ae(U,[[0,0],[.093,19,295],[.303,87,162],[.452,97],[.709,83,-191],[.923,13,-252],[1,0]]):ae(U,[[0,0],[.14,55,441],[.307,96],[.58,58,-114],[.793,29,-160],[.945,6,-160],[1,0]]),V=ae(U,me?[[0,0],[.102,.374,5.1],[.29,1.21],[.457,1.046,-2.36],[.727,-.174,-.9],[.811,-.248],[.907,-.166,1.5],[1,0]]:[[0,0],[.127,.534,4.7],[.318,.897],[.549,.539,-2.9],[.824,-.158],[.908,-.105,1.29],[1,0]]),z=fe(Pe,(me?-270:-3)+D,xe),Y=-400+xe*B,k=xe*V,Z=We*((me?45:44)-xe*(9+2*Math.sin(Math.PI*U))),K=xe;if(De.change&&!De.jumping){let Ae=Rt(De.change,T,L,D,Pe,me?-270:-3,B,V);z=Ae.x,Y=-400+Ae.h,k=Ae.theta,K=Math.max(Ae.w,xe);let Ue=te(0,1,U),Qe=De.change.up?te(.02,.426,De.change.x-T+Ue):1-te(.015,ut,De.change.x-T+Ue);Z=We*((me?45:44)-Qe*(9+2*Math.sin(Math.PI*U)))}let $=me?Ie?.228:.264:Ie?.384:.407,ie=me?Ie?.827:.862:Ie?.94:.986,ne=le((q-$)/(ie-$));if(A){let Ae=Pe+Fe($),Ue=Pe+Fe(ie)-476,Qe=Ie?-503:-434,dt=Ie?279:177;z=q<$?Pe+ee:q>ie?Pe+ee-476:ae(ne,me?[[0,Ae],[.24,Ae+24],[.57,Qe],[.77,Qe+29,243],[1,Ue,(ie-$)*750]]:[[0,Ae,(ie-$)*710],[.35,dt],[.584,dt-48,-690],[.89,Ue-17],[1,Ue,(ie-$)*417]]);let be=me?Ie?284:242:Ie?201:221,ce=ae(ne,me?[[0,0],[.16,89,1013],[.423,be-38,396],[.612,be],[.825,156,-1291],[1,0]]:[[0,0],[.17,135,804],[.421,be],[.68,163,-668],[.87,54,-777],[1,0]]);Y=-400+Math.max(0,ce),k=ae(ne,me?[[0,0],[.206,1.06],[.53,.022],[.703,-.21],[1,0]]:[[0,0],[.29,1.045],[.55,.57],[.774,.13],[1,0]]),Z=We*((me?45:44)-7*Math.sin(Math.PI*ne))}if(De.bounding){let Ae=me?Ie?.242:.269:Ie?.369:.401,Ue=me?Ie?.812:.854:Ie?.915:.949,Qe=le((q-Ae)/(Ue-Ae)),dt=te(0,me?.31:.37,Qe)*(1-te(.624,1,Qe)),be=me?ae(Qe,[[0,-231],[.173,-217],[.572,Ie?-521:-462],[.779,-442,398],[1,-295]]):ae(Qe,[[0,18],[.349,Ie?269:203],[.55,Ie?237:159,-553],[.81,-18,-362],[1,-47]]),ce=me?ae(Qe,[[0,0],[.22,141,871],[.516,Ie?277:246],[.748,202,-733],[1,0]]):ae(Qe,[[0,0],[.18,102,786],[.443,Ie?192:213],[.672,146,-423],[1,0]]);z=fe(z,be,dt),Y+=ce-dt*(Y+400),k=fe(k,me?ae(Qe,[[0,.03],[.229,1.02],[.593,-.115],[1,0]]):ae(Qe,[[0,.12],[.28,1.07],[.69,.55],[1,0]]),dt),Z=fe(Z,We*38,dt)}let oe=Math.sin(Math.PI*2*(T-.134)),ge=De.gait,we=(me?-224:-33)+(me?-1:1)*v+We*(me?-11:5)*(1-xe)+ge*((me?33:24)*oe)+(me?-1:1)*(me?14:7)*I,de=(me?-30+rt:-34+_e)+ge*(me?6:5)*Math.cos(2*Math.PI*(T-.195)),ve=Math.sin(Math.PI*ne),Ne=me?.082+xe*(-.228*D/H-.61*he(U,.016,.316,.72)+.073*V+.137*he(U,.5,.789,.99))+Math.min(0,_)*.025+.21*(E+R)+(A?ve*(-.44+.96*te(.22,.62,ne)):0):.248+xe*(.016-.262*D/H+.251*Math.sin(U*Math.PI)**2)+.16*(E+R)+(A?ve*(-.11-.48*Math.cos(Math.PI*ne)):0);if(De.bounding){let Ae=te(.22,.443,q)*(1-te(.736,1.037,q)),Ue=me?ae(q,[[.228,-.21],[.372,-.61],[.565,.641],[.784,.261],[.941,.108]]):ae(q,[[.358,.154],[.553,-.301],[.766,.65],[.947,.313]]);Ne=fe(Ne,Ue,Ae)}return{tx:z,ty:Y,tz:Z,theta:k,sy:de,sx:we,wrist:Ne,k:U,support:K,stance:T<L}}function Ot(se,De,Pe,me){let Ie=1-te(-232,-40,De),We=4*Ie*(1-Ie),xe=se.gait*7.7*t(se.P*1-1.6)*(2*Ie-1),ke=We*(se.lumbar+16.5*(se.load+se.impact)+xe-12*se.reach),$e=se.sway||0;return me.set(De+(1-2*Ie)*se.stretch+3.1*$e*Ie,Ie*Pe*1.8+fe(se.hip,se.shoulder,Ie)+ke+2.7*$e*Ie,se.gait*((Ie-.5)*20*t(se.P-.86+.68*Ie)+4.8*We*t(se.P-.39))+$e*(14*Ie-4))}Object.assign(x,{blink:{value:0},gaze:{value:0}});function Ce(se="HAIR"){return new vn({uniforms:x,side:Rn,defines:se==="BODY"?{BODY:1,HAIR:1}:se==="QUILL"?{QUILL:1,HAIR:1}:{[se]:1},vertexShader:`
 attribute float tone;
 #ifdef HAIR
   attribute float furFlex;
   uniform float tm,beat,pace,leap;
 #endif
 attribute vec3 shaft;
 varying float along;
 #ifdef EYES
   attribute vec3 lid;
   uniform float blink;
 #endif
 varying vec3 N,loc;varying vec2 st;varying float val;
 void main(){
   vec3 axis=normalMatrix*shaft;along=length(shaft)*abs(axis.z)/max(length(axis),1.e-9);
   st=uv;loc=position;N=normalMatrix*normal;val=tone;
   vec3 finalPoint=position;
   #ifdef EYES
     finalPoint=mix(position,lid,blink);
   #endif
   #ifdef HAIR
     // 毛根贴住皮肤。分锋随气流向后，在着地时余摆。
     float phase=3.4*tm+.018*position.y+st.y*.75;
     float lag=.066*furFlex;
     float spring=exp(-pow(abs((leap-lag-.611)/.185),2.));
     float recoil=exp(-pow(abs((leap-lag-.992)/.115),2.));
     float wave=sin(beat-.37-1.67*furFlex+.012*position.y);
     finalPoint+=furFlex*vec3(1.7*sin(phase)+pace*(7.1+2.6*wave)+7.4*spring-4.1*recoil,
       1.8*cos(phase)+3.6*pace*wave-4.3*spring+5.9*recoil,
       sin(phase+.54)+pace*2.7*sin(beat-1.6*furFlex));
   #endif
   gl_Position=projectionMatrix*modelViewMatrix*vec4(finalPoint,1.);
 }`,fragmentShader:`
 varying vec3 N,loc;varying vec2 st;varying float val;
 varying float along;
 uniform sampler2D ink,dust;
 uniform float bare,night,blink,gaze;
 float sat(float a){return clamp(a,0.,1.);}
 float sm(float center,float blur,float x){return smoothstep(center-blur,center+blur,x);}
 void main(){
   vec3 norm=normalize(N);
   float lum=dot(norm,normalize(vec3(-.44,.86,.27)));
   float rim=(1.-abs(norm.z))*(1.-smoothstep(.42,.91,along));
   if(bare>.5){gl_FragColor=vec4(vec3(.51,.48,.434)+.29*lum+.12*abs(norm.z),1.);return;}
   vec2 px=st*vec2(318.,351.);
   vec4 p=texture2D(dust,px/512.),a=texture2D(dust,px*.091/512.),b=texture2D(dust,px*.026/512.);
   float wash=b.r*.44+a.g*.35+p.b*.21-.5;
   vec2 uv=vec2(.068+st.x*.81,st.y+.012*sin(6.*st.x+st.y*7.)+.004*wash+.0017*(p.r-.5));
   float swipe=texture2D(ink,uv).r-.5;
   float fleck=texture2D(ink,uv*vec2(.9,1.81)+vec2(.04,.31)).r-.5;
   float paint=wash*.25+swipe*.32+fleck*.147;
   float x=loc.x,y=loc.y,z=abs(loc.z);
   float value=val;
   #ifdef SKULL
     // 暖白从鼻侧向颧骨舒展。灰墨沿鼻梁往内眦变深，再让出眼下的纸白。
     float offset=paint*6.6+(a.r-.5)*3.;
     float cheek=-35.6+17.1*smoothstep(-106.,-59.,x)+14.4*smoothstep(-56.,-19.,x);
     float cream=(1.-sm(cheek+offset,5.6,y))*(1.-sm(17.,21.,x));
     float yEye=.553*(x+56.)-8.6;
     float mask=sm(9.,6.,z)*sm(-68.,8.,x)*(1.-sm(-22.,15.,x))*(1.-sm(6.,4.7,abs(y-yEye)));
     float brow=sm(9.,6.,z)*sm(-64.,5.,x)*(1.-sm(-22.,12.,x))*(1.-sm(4.5,4.,abs(y-yEye-7.+offset)));
     float ridge=1.-sm(5.5,6.6,z);
     value=.135+.039*sin(14.*st.y)+.089*(1.-sm(-68.,26.,x))-.04*ridge;
     float under=sm(11.,5.,z)*sm(-55.,11.,x)*(1.-sm(-19.,12.,x))*(1.-sm(3.,4.,abs(y-yEye+6.6)));
     value+=.291*brow-.102*mask+.123*under;
     value=mix(value,.928-.136*sm(-64.,25.,x)*sm(34.,11.,-y),cream);
   #endif
   float v=clamp(value+.21*paint,0.,1.);
   vec3 k=mix(vec3(.149,.141,.15),vec3(.946,.893,.815),v);
   float band=smoothstep(.22,.88,lum+paint);
   float dim=smoothstep(.04,.81,-lum);
   vec3 col=k+(.13*band-.082*dim)*vec3(1.,.96,.97)+paint*mix(1.05,.48,v);
   col+=vec3(-.021,.001,.010)*dim;
   float line=rim+.69*swipe+.42*wash+.23*fleck;
   float dry=sm(.735,.146,line)*smoothstep(.05,.81,lum)*(1.-smoothstep(.52,.92,along));
   col=mix(col,vec3(.954,.90,.833),dry*.89*(1.-v*.64));
   #ifdef HAIR
     float sf=swipe*.44+wash*.38;
     float broken=sm(.63,.08,texture2D(ink,uv*vec2(1.05,1.66)).r+.34*sf);
     col+=.071*broken+.024*sm(.2,.06,fleck);
     col-=.091*(1.-sm(-.17,.08,fleck+sf*.41))*(.33+.67*dim);
     col*=1.-.145*sm(.66,.32,v)*dim;
     col=mix(col,vec3(.879,.82,.751),sm(.68,.135,rim+.57*sf+.15*broken)*band*.53);
   #endif
   #ifdef BODY
     // 脊背和四肢也使用与披肩相同的灰墨，减轻旧截面接缝上的黑环。
     float washBody=.19+.36*val+.092*lum+.12*paint;
     vec3 slate=vec3(.16,.15,.15)+vec3(.30,.298,.29)*smoothstep(-.105,.59,washBody);
     float shade=smoothstep(.33,.86,val+.58*paint);
     slate=mix(slate,vec3(.748,.696,.632),shade*.81);
     float feather=smoothstep(.158,.33,paint+.138*swipe+.08*wash);
     slate+=.52*paint+.084*wash+.068*feather;
     col=mix(col,slate,.57)+.011*broken;
   #endif
   #ifdef SKULL
     col=mix(col,mix(vec3(.129,.125,.133),vec3(.966,.904,.822),v)+.062*lum+paint*.72,.78);
     col+=.048*cream+.052*brow;
     col-=.022*mask;
   #endif
   #ifdef QUILL
     float root=smoothstep(.02,.49,st.x);
     float stain=texture2D(ink,uv*vec2(.82,.74)+.05).r-.5;
     vec3 pool=mix(vec3(.172,.159,.154),vec3(.984,.917,.837),v);
     pool+=vec3(.029,.031,.033)*smoothstep(.06,.206,v)*(1.-sm(.34,.18,v));
     pool+=(.063*lum+.028*root-.039)*(1.-.33*v);
     pool+=vec3(.74*paint+.21*stain+wash*.176)+vec3(-.011,.003,.022)*dim;
     pool=mix(pool,vec3(.955,.884,.803),.54*sm(.804,.16,rim+.66*paint+.34*stain)*sm(.37,.27,lum));
     col=mix(col,pool,.81);
     float lost=sm(.252,.057,.342*swipe+.351*fleck+.32*wash+.47*stain);
     col=mix(col,vec3(.987,.931,.875),lost*(.37+.17*band)*(1.-.55*v));
     col+=.089*sm(.256,.069,stain+.46*wash+.31*swipe);
   #endif
   col*=1.-.22*smoothstep(.78,.97,line)*dim;
   #ifdef EAR
     float d=abs(st.y-.577)*2.+.401*wash+.149*swipe+.085*fleck;
     float inside=(1.-sm(.452-.081*st.x,.092,d))*sm(.265,.085,st.x)*(1.-sm(.773,.079,st.x));
     vec3 red=mix(vec3(.355,.235,.189),vec3(.814,.402,.285),sat(.209+st.x+.61*swipe))+paint*.83;
     col=mix(col,red,inside);
     col+=.14*sm(.16,.06,fleck+paint)*inside;
   #endif
   #ifdef NOSE
      col=vec3(.066,.06,.061)+paint*.17+smoothstep(.42,1.,lum)*.093;
      float ridge=1.-sm(.241,.273,abs(y-(-36.84+(x+107.)*.34+.008*z*z)));
      col+=ridge*.43*sm(-108.5,.57,x)*(1.-sm(-102.4,1.32,x));
   #endif
   #ifdef INK
      col=mix(vec3(.068,.054,.047),vec3(.991,.934,.849),val)+paint*.52;
   #endif
   #ifdef EYES
     // 虹膜被上睑遮住一截，赤赭由下往上压暗，瞳仁与白点保留清楚的边缘。
     float u=st.x,h=st.y;
     float dx=(u-.454-gaze)*3.55;
     float dy=(h+.011)*.708+dx*.61;
     float rad=length(vec2(dx,dy));
     float edge=clamp(.68*fwidth(rad),.048,.17);
     vec3 red=mix(vec3(.795,.313,.141),vec3(.322,.076,.045),sm(.06,.586,dy));
     red+=.19*vec3(1.,.52,.24)*(1.-sm(.078,.06,abs(rad-.535)))*(1.-sm(-.14,.28,dy));
     red=mix(red,vec3(.105,.048,.03),sm(.69,edge,rad));
     float pupil=length(vec2(dx*1.51,dy-.119));
     red=mix(vec3(.097,.058,.044),red,sm(.302,edge,pupil));
     vec3 umber=vec3(.089,.055,.047)+.174*paint;
     float lid=(1.-sm(.649,.11,h)) * sm(-.78,.083,h)*sm(.148,.107,u)*(1.-sm(.826,.089,u));
     float glint=1.-sm(.087,edge*.52,length(vec2(dx-.134,dy-.232)));
     col=mix(umber,mix(red,vec3(1.,.942,.809),glint),lid*(1.-blink*blink));
     col+=vec3(.066,.065,.044)*sm(.72,.19,-h);
   #endif
   col=mix(col,col*vec3(.63,.77,.886)+vec3(.026,.043,.063)+rim*.067,night*.78);
   col+=.024*(texture2D(dust,gl_FragCoord.xy/512.).a-.5);
   gl_FragColor=vec4(col,1.);
 }`})}let ze=Ce("BODY"),pe=Ce("QUILL"),qe=Ce(),Ze=Ce("SKULL"),It=Ce("EAR"),qt=Ce("NOSE"),j=Ce("INK"),Ee=Ce("EYES");function Le(se){return new vn({uniforms:x,defines:se?{FIBRE:1}:{},side:Rn,transparent:se,depthWrite:!se,depthTest:!0,forceSinglePass:!0,vertexShader:`
    attribute float tone,furFlex;
    attribute vec3 rest;
    attribute vec4 brushInfo;
    uniform float tm,beat,pace,leap;
    varying vec2 st;
    varying vec3 N,loc;
    varying vec4 meta;
    varying float pigment;
    void main(){
      meta=brushInfo;st=uv;N=normalMatrix*normal;loc=rest;pigment=tone;
      vec3 p=position;
      float w=furFlex,phase=3.4*tm+.018*position.y+st.y*.75;
      float jt=leap-.066*w;
      float rise=exp(-pow(abs((jt-.611)/.185),2.));
      float recoil=exp(-pow(abs((jt-.992)/.115),2.));
      float wave=sin(beat-.37-1.67*w+.012*rest.y);
      p+=w*vec3(1.7*sin(phase)+pace*(7.1+2.6*wave)+7.4*rise-4.1*recoil,
          1.8*cos(phase)+4.8*pace*wave-4.3*rise+5.9*recoil,
          sin(phase+.54)+pace*2.7*sin(beat-1.6*w));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }
   `,fragmentShader:`
    varying vec2 st;
    varying vec3 N,loc;
    varying vec4 meta;
    varying float pigment;
    uniform float bare,night;
    uniform sampler2D ink,dust;
    float bell(float v,float c,float w){float f=(v-c)/w;return exp(-f*f);}
    vec3 paperInk(float d){
      vec3 ash=mix(vec3(.168,.155,.15),vec3(.439,.42,.415),smoothstep(-.076,.496,d));
      vec3 ivory=mix(vec3(.654,.597,.544),vec3(1.,.959,.909),smoothstep(.535,1.02,d));
      return mix(ash,ivory,smoothstep(.363,.648,d));
    }
    void main(){
       vec3 n=N/max(length(N),.0001);
       float lum=dot(n,normalize(vec3(-.38,.83,.4)));
       float u=st.x,v=st.y;
       float a=1.,d=pigment,extra=0.;
       vec2 q=vec2(dot(loc,vec3(.83,.19,.54)),dot(loc,vec3(-.21,.92,.35)));
       vec3 wet=texture2D(dust,q*.000095+.318).rgb-.5;
       vec3 fleck=texture2D(dust,q*.00058+.113).rgb-.5;
       vec3 dry=texture2D(dust,q*.00194+.712).rgb-.5;
       float soften=wet.r*.129+fleck.g*.087+dry.b*.051;
       #ifdef FIBRE
         // 局部笔迹两端提起，墨量沿横向不规则断开，不为每一笔另画一圈高光。
         vec2 p=vec2(.045+u*.88,meta.x+v*meta.y+.008*fleck.g+.007*sin(u*4.+meta.x*11.));
         float br=texture2D(ink,p).r-.5;
         float hair=texture2D(ink,p*vec2(.72,1.91)+vec2(.147,.313)).r-.5;
         float b=abs(2.*v-1.+.213*fleck.g+.088*dry.r+.318*hair);
         float ragged=.66*br+.42*hair+.243*fleck.r+.131*dry.r;
         float runOut=u+(.25+.86*u)*ragged;
         float margin=1.-smoothstep(meta.w,.998,b+.47*br);
         a=meta.z*margin*smoothstep(-.03,.22,u+.43*ragged)*(1.-smoothstep(.674,1.04,runOut));
         a*=mix(.25,1.,smoothstep(-.176,.059,ragged+.073));
         d+=.183*br+.111*hair+.97*soften;
         #ifndef INK_BAKE
           // 很斜的曲带会在反面投出针状细线，随视线自然消隐。
           a*=smoothstep(.194,.531,abs(n.z));
           if(a<.008)discard;
         #endif
       #else
         float cheek=meta.x;
         float drain=sin(u*8.46+v*14.5+wet.r)*.0085+sin(u*3.4-v*20.)*.008;
         float span=v+drain+wet.g*.025+fleck.b*.008+dry.g*.0022;
         vec2 p=vec2(.04+.86*u,span*(1.79-.585*cheek)+meta.y);
         float stroke=texture2D(ink,p).r-.5;
         float br=texture2D(ink,p*vec2(.741,2.4)+vec2(.15,.16)).r-.5;
         float tip=span+.078*stroke+.041*br+.028*fleck.g;
         if(cheek>.5){
           // 白颊向下压入暖灰，眼下的亮面沿颧弓逐渐消失。
           float edge=.428+.077*smoothstep(.2,.8,u)+.238*smoothstep(.715,1.,u);
           float base=mix(.088,.185,bell(tip,.241,.077))-.057*bell(tip,.404,.048);
           float milk=mix(.951,.477,smoothstep(.702,.994,tip));
           milk-=.38*smoothstep(.51,.91,u)+.13*bell(u,.61,.09)*smoothstep(.69,.85,tip);
           d=mix(base,milk,smoothstep(edge-.062,edge+.054,tip));
           d=mix(d,.236,smoothstep(.773,.96,u));
         }else{
           // 白喉由一笔连到胸腹，外围炭灰色过渡由同一个曲面上的色带完成。
           float ar=.225-.083*smoothstep(.69,.909,u)-.042*bell(u,.57,.175)+.029*sin(9.*u-1.66);
           float milk=.937-.491*bell(u,.143,.117)-.46*smoothstep(.67,.902,u);
           float mantle=.082+.174*bell(tip,ar+.122,.079)+.102*bell(tip,.69,.106);
           mantle+=.123*bell(tip,ar+.181,.041)*bell(u,.555,.183)-.088*bell(tip,.556,.08);
           d=mix(milk,mantle,smoothstep(ar-.079,ar+.081,tip));
           d=mix(d,.438+.071*stroke,.81*bell(u,.144,.135)*(1.-smoothstep(.235,.554,tip)));
           d-=.039*bell(u,.14,.132)+.131*smoothstep(.74,.97,u);
         }
         d+=soften*.91+.194*stroke+.112*br;
         extra=.39*smoothstep(.136,.274,.63*br+.67*stroke+.141*dry.r)*smoothstep(.13,.493,u);
       #endif
       // 纸白区域压低细纹，保留面上和纸张一致的水痕。
       float pale=smoothstep(.525,.877,d);
       vec3 col=paperInk(mix(d,.918,.406*pale))+.024*lum+(.048*wet.r+.059*fleck.b+.057*dry.g)*(1.-.38*pale);
       col=mix(col,vec3(.995,.944,.865),extra);
       col=mix(col,col*vec3(.65,.79,.862)+vec3(.021,.035,.046),night*.79);
       if(bare>.5)col=vec3(.517,.486,.439)+lum*.296;
       gl_FragColor=vec4(col,a);
    }`})}let Re=Le(!1),Te=Le(!0);function Ke(se,De,Pe){let me=[[[-20,21,0],[4,32,0],[30,31,0],[55,21,0],[71,4,0],[75,-19,0],[52,-54,0]],[[-25,17,14],[-1,27,24],[25,28,30],[48,17,29],[69,2,25],[74,-25,19],[56,-55,16]],[[-27,10,26],[-7,17,39],[15,17,45],[40,11,45],[61,-4,40],[70,-30,37],[53,-59,28]],[[-35,3,28],[-15,6,42],[10,7,48],[32,2,53],[51,-11,52],[64,-33,45],[52,-62,33]],[[-37,-5,30],[-22,-4,41],[-1,-1,48],[22,-6,53],[43,-17,54],[55,-37,49],[42,-65,38]],[[-49,-15,22],[-30,-12,39],[-8,-10,49],[11,-13,55],[30,-24,56],[39,-43,51],[30,-66,40]],[[-54,-21,17],[-31,-18,38],[-10,-18,51],[7,-21,57],[21,-29,57],[29,-44,50],[21,-66,41]],[[-51,-26,20],[-33,-25,36],[-14,-25,48],[1,-28,55],[13,-36,55],[20,-48,47],[10,-66,36]],[[-48,-32,17],[-31,-31,31],[-16,-32,42],[-3,-36,49],[7,-44,49],[10,-54,39],[5,-68,27]],[[-45,-37,10],[-33,-37,22],[-21,-38,30],[-8,-42,34],[1,-51,32],[5,-60,24],[3,-68,14]],[[-40,-38,0],[-29,-39,0],[-17,-39,0],[-7,-43,0],[1,-51,0],[3,-59,0],[3,-65,0]]],Ie=[[[-16,164,0],[-31,133,0],[-21,106,0],[-39,81,0],[-76,56,0],[-99,24,0],[-95,-11,0],[-69,-56,0],[-30,-76,0]],[[-15,163,9],[-27,132,17],[-16,104,19],[-34,80,27],[-71,53,28],[-94,21,27],[-92,-12,22],[-66,-58,17],[-29,-76,11]],[[-12,166,19],[-22,132,30],[-10,105,34],[-28,77,43],[-63,48,48],[-85,14,47],[-81,-20,42],[-61,-60,33],[-26,-77,23]],[[-5,167,23],[-12,131,41],[1,103,49],[-12,75,56],[-48,45,63],[-68,9,65],[-65,-25,55],[-48,-62,44],[-22,-77,31]],[[1,165,27],[-1,130,45],[13,103,55],[6,74,63],[-22,42,72],[-43,7,72],[-45,-32,61],[-32,-65,49],[-16,-77,36]],[[6,166,29],[18,135,49],[35,103,58],[27,74,66],[3,40,74],[-16,4,73],[-20,-35,60],[-14,-67,50],[-6,-77,34]],[[17,165,23],[36,135,45],[51,106,52],[50,76,61],[32,41,70],[14,9,69],[3,-35,58],[1,-62,44],[4,-72,30]],[[23,163,22],[52,138,39],[73,106,47],[71,79,56],[58,48,60],[41,13,57],[28,-30,49],[21,-59,37],[9,-70,24]],[[30,164,15],[61,136,28],[83,110,33],[92,80,40],[80,46,43],[64,14,43],[46,-23,38],[34,-48,27],[15,-65,16]],[[36,162,9],[65,135,13],[89,111,19],[99,79,24],[93,45,26],[77,17,23],[58,-20,20],[39,-44,16],[22,-60,9]],[[38,160,0],[67,134,0],[94,109,0],[101,78,0],[96,49,0],[81,13,0],[61,-19,0],[44,-42,0],[26,-57,0]]];function We(){let xe={position:[],uv:[],normal:[],tone:[],furFlex:[],brushInfo:[]},ke=[];return{grid($e,rt,_e,A=!1){let q=xe.tone.length;for(let ee=0;ee<=$e;ee++)for(let v=0;v<=rt;v++,q++){let[_,E,I,R,F]=_e(ee/$e,v/rt);if(xe.position.push(_.x,_.y,_.z),xe.normal.push(E.x,E.y,E.z),xe.tone.push(I),xe.uv.push(ee/$e,v/rt),xe.furFlex.push(R),xe.brushInfo.push(...F),ee<$e&&v<rt){let T=q+rt+1,L=q+1,U=T+1;A?ke.push(q,L,T,T,L,U):ke.push(q,T,L,L,T,U)}}},build($e,rt,_e,A){if(!ke.length)return;let q=new Lt;for(let[v,_]of Object.entries({position:3,normal:3,uv:2,tone:1,furFlex:1,brushInfo:4}))q.setAttribute(v,new at(xe[v],_));q.setAttribute("rest",q.attributes.position.clone()),q.setIndex(ke);let ee=new Kt(q,rt);return ee.name=_e,ee.renderOrder=A,$e.add(ee),ee}}}for(let xe of[!1,!0]){let ke=xe?se:De,$e=We(),rt=We(),_e=We(),A=xe?me:Ie;for(let ee of[1,-1]){let v=ee===1?0:.4626,_=new Map,E=(R,F)=>{let T=a(0,o(9,c(10*F))),L=_.get(R);L||(L=A.map(S=>Pe(S,R)),_.set(R,L));let U=[T-1,T,T+1,T+2].map(S=>L[o(10,a(0,S))]),H=Pe(U,(1+10*F-T)/3);if(xe){H[2]*=1-.11*te(.71,1,F),H[0]-=te(.3,.9,R)*te(19,73,H[0])*9,H[1]+=14*te(.44,.9,R)*te(.5,.96,F);let S=te(.707,1,R);H[0]+=(12-H[0])*S,H[1]+=(-18-H[1])*S,H[2]*=1-S}else{H[0]+=he(H[1],43,107,149)*(1-te(-22,12,H[0]))*7.7,H[0]-=te(23,105,H[0])*(6+17*he(H[1],27,91,151)),H[2]*=1-.136*he(H[1],18,78,149)-.206*he(H[1],82,138,178),H[0]+=11*he(H[1],76,126,167)*(1-te(-21,20,H[0]));let S=te(.773,1,R);H[0]+=S*(-14-H[0])*.61,H[1]+=S*20,H[2]*=1-.67*S}return new h(H[0],H[1],ee*H[2])},I=(R,F)=>{let T=E(R,F),L=E(o(1,R+.006),F).sub(E(a(0,R-.006),F)),U=E(R,o(1,F+.006)).sub(E(R,a(0,F-.006))),H=new h().crossVectors(L,U).normalize().multiplyScalar(xe?-ee:ee),S=(xe?1.14:2.33)*t(i*R)*t(i*F);return T.addScaledVector(H,S*(.59*t(F*37+R*6)+.28*t(F*84-R*9)+.14*t(F*137+R*11))),[T,H]};$e.grid(xe?66:76,72,(R,F)=>{let[T,L]=I(R,F);return[T,L,.16,0,[xe?1:0,v,0,0]]},xe?ee>0:ee<0),He({root:ke,isFace:xe,s:ee,surface:I,anchor:E,curve:Pe,accents:rt,outline:_e})}let q=xe?"颊毛":"颈毛";$e.build(ke,Re,q+"·底墨",0),rt.build(ke,Te,q+"·渗色",6),_e.build(ke,Te,q+"·飞白",xe?9:8)}}function He({root:se,isFace:De,s:Pe,surface:me,anchor:Ie,curve:We,accents:xe,outline:ke}){function $e(ee,v,_,E={}){let{edge:I=.38,flex:R=.3,dim:F=0,scatter:T=.075,roll:L=.15,spare:U=!1,depth:H=0,width:S=1,slide:D=0,split:B=0,short:V=1,change:z=0,wiggle:Y=0,body:k=ke}=E,Z=f(.01,.952),K=f(.135,.354),$=f(0,20),ie=a(...ee.map(Ue=>Ue[3])),ne=We(ee,.999),oe=new h(...ne.slice(0,3)).sub(new h(...We(ee,.947).slice(0,3))),ge=-1,we,de,ve,Ne,Ae;k.grid(U?7:18,U?2:4,(Ue,Qe)=>{if(Ue!==ge){ge=Ue;let xt=V*Ue,_t=We(ee,o(1,xt)),je=new h(_t[0],_t[1],_t[2]);xt>1&&je.addScaledVector(oe,(xt-1)*19);let pt=We(ee,o(.99999,xt+.012)),bt=We(ee,o(.967,a(0,xt-.012))),At=xt>=1?oe.clone().normalize():new h(pt[0]-bt[0],pt[1]-bt[1],pt[2]-bt[2]).normalize();ve=new h().crossVectors(new h(0,L,1),At).normalize(),de=new h().crossVectors(At,ve).normalize();let Et=t(i*Ue),Dt=a(0,_t[3]),Mt=f(-1,1);Ne=S*Dt*(1+T*(Mt+.47*t(17*Ue+$))),U&&(Ne+=ie*S*.29*s(a(0,Et),.48)),we=je.addScaledVector(ve,Dt*D+ie*(B*Ue*Ue+Y*Et*t(Ue*6+$))),we.z+=H+(U?.45:0),Ae=T*.423*ie*Mt*Et}let dt=2*Qe-1,be=dt*Ne+Ae,ce=we.clone().addScaledVector(ve,be).addScaledVector(de,Ne*(1-dt*dt)*.23);ce.z*=Pe;let Xe=new h(de.x,de.y,de.z*Pe);return[ce,Xe,le(v+F*(dt*dt-.25)+z*Ue+T*.12*t(23*Qe+Ue*6+$)),R*Ue*Ue,[Z,K,_,I]]},Pe<0)}function rt(ee,v,_,E=1,I=.5){$e(ee,v,_,{width:E,edge:.09,flex:I,scatter:.096,dim:-.027,body:xe})}function _e(ee,v,_=.9,E=7,I=.58,R=.57){let F=a(...ee.map(U=>U[3])),T=v>.65;$e(ee,v,_*.84,{width:1.04,edge:.13,flex:R,scatter:.103,depth:-.41,dim:-.081,change:.052}),$e(ee,v,_,{width:.833,edge:.54,flex:R,scatter:.074,change:T?.047:.021});for(let U=0;U<E;U++){let H=f(-.88,.88),S=f(-.26,.26)+.43*H,D=f(.043,.142)*(U%3===0?.548:1),B=U%6===1?f(.082,.182):U%5===0?-.097:f(-.038,.073);$e(ee,le(v+B),_*f(.458,.89),{spare:!0,edge:f(.21,.8),flex:R*f(.94,1.112),depth:F*f(.04,.27),slide:H,split:S*I,width:D,short:f(.62,1.109),roll:f(-.14,.33),scatter:f(.022,.082),wiggle:f(.017,.097),change:.035})}let L=u;for(let U=0;U<a(4,E+3);U++){let H=U%5===0,S=f(.108,.815),D=f(.052,.274),B=(U%2?1:-1)*f(.22,.905),V=f(.039,.25)*F,z=f(-.15,.18),Y=[],k=H?T?.671:.731:T?f(.647,.963):f(.062,.336),Z=f(.048,.15)*F*(U%3===1?.48:.895);for(let K=0;K<6;K++){let $=K/5,ie=S+$*D,ne=We(ee,o(.99999,ie)),oe=We(ee,o(.99999,ie+.011)),ge=We(ee,o(.966,ie-.012)),we=new h(oe[0]-ge[0],oe[1]-ge[1],oe[2]-ge[2]),de=new h(-we.y,we.x,.08*we.z).normalize(),ve=new h(ne[0],ne[1],ne[2]+V);ie>1&&ve.addScaledVector(we,(ie-1)*29),ve.addScaledVector(de,ne[3]*B+F*($*z+.063*f(-1,1))),Y.push([...ve.toArray(),a(.012,Z*t(i*$)*f(.48,1.41))])}$e(Y,k,f(.39,.892),{spare:!0,edge:f(.29,.83),scatter:f(.042,.137),flex:R*S*S,depth:.17})}for(let U=0;U<3;U++){let H=f(-.98,.97),S=f(.37,.655),D=f(.85,1.13),B=[],V=f(.02,.076)*F,z=f(-.38,.46);for(let Y=0;Y<=7;Y++){let k=Y/7,Z=S+(D-S)*k,K=We(ee,o(.99999,Z)),$=We(ee,o(.99999,Z+.013)),ie=We(ee,o(.946,Z-.012)),ne=new h($[0]-ie[0],$[1]-ie[1],$[2]-ie[2]),oe=new h(-ne.y,ne.x,0).normalize(),ge=new h(K[0],K[1],K[2]+.16*F);Z>1&&ge.addScaledVector(ne,(Z-1)*18),ge.addScaledVector(oe,K[3]*H+F*k*k*z),B.push([...ge.toArray(),a(.016,V*s(t(i*k),.57)*f(.61,1.238))])}$e(B,U===0?a(0,v-.128):o(1,v+.151),f(.45,.755),{spare:!0,edge:.65,scatter:.074,flex:R*.94})}u=L}function A(ee,v,_,E,I,R,F,T=0){let L=f(.44,1.81),U=f(-.018,.018),H=[];for(let S=0;S<10;S++){let D=S/9,B=ee+(v-ee)*D,V=_+(E-_)*D+U*t(i*D),[z,Y]=me(B,V);z.addScaledVector(Y,L),z.z*=Pe,H.push([...z.toArray(),a(.01,I*s(t(i*D),.64)*f(.7,1.24))])}$e(H,R,F,{body:xe,edge:f(.24,.681),scatter:f(.042,.146),flex:0,spare:!0,change:T})}function q(ee,v,_,E=.45,I=.38){let R=u,F=a(...ee.map(T=>T[3]));for(let T=0;T<16;T++){let L=[],U=T<2?0:f(.084,.862),H=T<2?1:f(.057,.341),S=T<2?.13*T:f(-.92,1.08),D=f(-.26,.26),B=T<2?f(.72,1.1):f(.038,.286),V=le(v+(T<2?0:f(-.107,.145)));for(let z=0;z<=5;z++){let Y=z/5,k=o(.9999,U+Y*H),[Z,K,$,ie]=We(ee,k),ne=We(ee,o(.9999,k+.012)),oe=We(ee,a(0,k-.012)),ge=new h(-(ne[1]-oe[1]),ne[0]-oe[0],0).normalize(),we=(S+D*Y)*ie+F*f(-.07,.07)*E;L.push([Z+we*ge.x,K+we*ge.y,$+f(.15,.43),a(.01,ie*s(t(i*Y),.48)*B*f(.65,1.23))])}$e(L,V,_*f(.63,1),{spare:!0,edge:T<2?.29:.72,scatter:f(.065,.204),flex:I*U*U})}u=R}if(De){rt([[-54,-22,21,2],[-38,-19,36,6.1],[-20,-16,48,10],[0,-17,56,10],[20,-25,59,5],[34,-41,57,.2]],.888,.91,1.33,.12),rt([[-48,-30,20,2],[-32,-26,38,7],[-13,-28,50,10],[5,-34,57,9],[17,-48,56,4],[16,-57,51,.1]],.812,.83,1.16,.19),rt([[-21,-32,23,1],[-5,-34,35,5],[6,-41,39,6],[14,-46,37,5],[19,-53,33,.02]],.535,.88,1.39,.16),rt([[-43,-9,29,.1],[-22,1,42,5],[-3,7,49,8],[21,12,52,5],[51,19,46,.04]],.089,.84,1.35,.17);for(let ee=0;ee<130;ee++){let v=f(.044,.923),_=f(.095,.68),E=o(.94,_+f(.065,.361)),I=v<.41?f(.01,.292):v<.492?f(.128,.471):v<.78?f(.73,.97):f(.347,.688);A(_,E,v,le(v+f(-.068,.064)),f(.25,2.13),I,f(.26,.712))}_e([[-35,3,33,.2],[-12,12,46,4],[13,15,51,6],[38,14,54,4],[59,18,51,2.4],[75,30,48,.03]],.127,.87,6,.47,.23),_e([[-21,2,43,.4],[6,9,50,6],[34,10,52,10],[63,4,50,9],[86,-9,46,4],[93,-27,43,.03]],.194,.97,9,.53,.42),_e([[4,4,47,2],[36,3,52,9],[60,-3,52,9],[80,-16,49,5],[89,-31,45,.11]],.089,.88,6,.38,.48),_e([[0,-5,50,.4],[20,-9,56,10],[43,-12,56,11],[63,-25,54,9],[85,-46,48,4],[93,-63,41,.03]],.159,.93,7,.6,.51),_e([[12,-4,45,.11],[38,-12,53,7],[59,-30,55,10],[81,-40,49,7],[97,-42,49,3],[114,-36,41,.02]],.155,.96,8,.39,.61),_e([[24,-11,52,1],[43,-21,56,10],[68,-40,54,14],[89,-51,49,9],[107,-67,44,4],[111,-83,37,.03]],.094,.93,9,.4,.7),_e([[0,-17,50,1],[31,-29,55,12],[50,-43,51,11],[59,-56,46,6],[59,-73,39,.024]],.131,.91,7,.73,.45),_e([[4,-6,39,.2],[32,-14,50,12],[53,-25,54,10],[76,-36,49,5],[91,-58,43,.02]],.083,.98,9,.9,.51),_e([[32,-16,48,1],[62,-39,56,10],[80,-53,51,8],[94,-69,45,4],[97,-88,36,.01]],.239,.91,8,.52,.67),_e([[22,-19,52,1],[41,-30,56,10],[50,-46,53,11],[57,-58,45,5],[49,-79,36,.03]],.153,.875,7,.6,.51),_e([[21,-9,47,1],[48,-17,53,9],[68,-32,51,6],[99,-43,48,4],[119,-32,38,.02]],.196,.96,8,.47,.54),_e([[-5,-7,44,.3],[23,-13,52,9],[45,-26,56,14],[57,-42,55,9],[60,-60,54,.01]],.216,.99,7,.62,.51),_e([[3,-24,50,.3],[20,-34,52,7],[35,-43,52,8],[40,-52,47,5],[36,-67,38,.025]],.154,.74,7,.57,.44),_e([[-47,-20,25,.07],[-29,-15,41,4],[-14,-10,49,6],[3,-9,55,3.8],[15,-10,57,1.6],[30,-15,57,.02]],.876,.94,5,.56,.14),_e([[-37,-23,34,.5],[-16,-17,48,6.5],[1,-15,56,9],[18,-18,59,6],[32,-23,60,3.1],[43,-31,59,.03]],.898,.94,7,.62,.22),_e([[-45,-25,27,.02],[-31,-21,39,5.2],[-16,-18,51,6],[-4,-17,55,4],[15,-22,58,.04]],.904,.97,7,.62,.18),_e([[-17,-18,49,.33],[9,-13,56,5.1],[23,-16,57,4.2],[42,-24,60,.014]],.793,.88,6,.47,.23),_e([[-35,-21,32,1],[-15,-20,48,9],[4,-23,58,8.5],[21,-28,62,5.6],[33,-37,61,3],[39,-48,60,.02]],.909,.941,8,.61,.28),_e([[-33,-28,32,1],[-16,-27,46,6],[2,-31,57,9],[13,-38,61,6.4],[21,-48,60,3.4],[21,-55,57,.01]],.837,.918,6,.38,.32),_e([[-22,-32,34,.1],[-12,-34,44,5],[1,-39,49,5],[8,-46,49,3.8],[11,-52,45,.012]],.68,.74,6,.52,.33),_e([[-19,-32,29,.1],[-5,-36,38,3],[7,-42,41,5],[12,-48,42,2],[15,-52,41,.02]],.538,.69,4,.48,.34),q([[-4,-27,48,.04],[13,-25,54,3.4],[30,-31,63,1.9],[48,-43,61,.025]],.827,.91),q([[-15,-31,42,.01],[-2,-31,54,3.5],[10,-35,62,3],[20,-46,62,.02]],.864,.843),q([[5,-26,45,.03],[22,-26,58,1.8],[29,-26,60,.77],[37,-29,60,.01]],.444,.698),q([[-44,-22,27,.02],[-30,-18,40,4],[-10,-11,52,4],[11,-12,56,.02]],.96,.79),q([[-31,-29,38,.01],[-16,-26,48,3],[-2,-28,59,2],[8,-35,62,.01]],.805,.81),q([[-30,-14,38,.2],[-15,-10,49,3],[0,-9,53,2.8],[21,-16,57,.04]],.946,.92),q([[-16,-26,49,.16],[-1,-23,59,3.6],[14,-24,61,2.3],[36,-32,62,.03]],.677,.736),q([[0,-24,53,.13],[9,-22,58,2.4],[25,-23,60,2],[36,-29,61,.03]],.924,.99),q([[-25,-33,41,.03],[-5,-31,55,3.8],[10,-35,60,2],[23,-47,61,.03]],.753,.805),q([[17,-17,48,.04],[37,-11,56,4.2],[51,-15,56,2],[65,-26,57,.03]],.051,.635),q([[9,11,45,.05],[30,11,52,2.3],[54,8,56,3],[81,-6,55,.01]],.352,.766),q([[24,5,50,.01],[45,3,55,5],[65,-4,52,4],[81,-19,50,.03]],.24,.792),q([[6,9,48,.02],[18,11,49,1.4],[30,10,55,1.34],[43,10,54,.01]],.693,.61),q([[20,-24,50,.01],[42,-31,57,3],[58,-38,55,1],[66,-46,54,.03]],.353,.71),q([[50,-29,48,.1],[68,-39,58,2],[86,-43,54,1.1],[107,-43,47,.01]],.459,.76)}else{for(let ee=0;ee<175;ee++){let v=f(.01,.985),_=f(.122,.764),E=o(.956,_+f(.053,.42));A(_,E,v,le(v+f(-.069,.063)),f(.39,3.73),v<.318?f(.652,.92):f(.068,.343),f(.25,.68))}rt([[-19,146,17,1],[-8,122,34,13],[-6,103,43,13],[-34,74,50,5],[-56,62,54,.01]],.573,.86,1.52,.23),rt([[13,142,38,2],[26,113,52,14],[18,87,64,15],[-5,62,70,12],[-52,31,74,.12]],.163,.81,1.36),_e([[-15,143,24,1],[-2,127,45,7],[2,104,50,8],[-15,85,54,6],[-42,74,59,.02]],.577,.72,5,.65,.36),_e([[-12,139,32,1],[9,125,41,10],[10,104,54,8],[1,89,61,6],[-26,73,62,.02]],.284,.85,6,.73,.37),_e([[-15,144,31,1],[-7,132,44,7],[-8,114,49,7],[-19,93,54,4],[-37,82,57,.03]],.561,.75,6,.52,.33),_e([[-9,137,19,1],[1,118,36,9],[-8,97,47,8],[-38,73,49,5],[-66,65,41,.03]],.835,.568,6,.68,.44),_e([[-19,136,28,2],[-4,118,40,9],[-7,96,46,11],[-25,78,53,7],[-56,62,55,.01]],.653,.625,6,.42,.27),_e([[-18,130,13,1],[-4,100,24,9],[-23,78,34,10],[-63,64,33,7],[-84,56,28,4],[-101,42,24,.02]],.634,.866,8,.82),_e([[-5,122,34,1],[8,99,51,11],[-10,75,60,9],[-40,60,61,8],[-71,41,62,4],[-88,20,61,.03]],.817,.57,7,.52),_e([[16,125,44,1],[23,100,58,13],[13,76,64,14],[-9,56,74,9],[-44,39,75,4],[-60,25,73,.02]],.314,.72,10,.53),_e([[23,121,42,1],[32,93,61,11],[16,70,69,11],[-14,51,73,5],[-38,39,76,.02]],.323,.613,6,.42),_e([[6,103,50,2],[-7,74,61,8],[-28,61,67,6],[-49,50,66,2],[-62,41,66,.02]],.719,.43,5,.47),_e([[25,107,48,1],[47,83,60,14],[38,58,68,17],[16,34,73,15],[-9,13,72,8],[-18,-9,68,.03]],.128,.801,8,.59),_e([[42,117,43,1],[57,89,54,16],[57,65,58,17],[41,38,71,11],[15,11,76,9],[-1,-13,70,.01]],.132,.79,8,.47),_e([[-46,78,33,.1],[-74,55,40,10],[-91,32,36,7],[-100,9,26,6],[-101,-13,18,.03]],.705,.83,7,.75),_e([[-38,70,32,.1],[-63,52,42,9],[-79,34,55,12],[-94,9,52,8],[-96,-16,46,3.2],[-95,-30,44,.03]],.498,.53,6,.57),_e([[-27,63,46,.13],[-53,38,60,11],[-78,16,63,11],[-87,-8,57,6],[-90,-34,48,.01]],.802,.57,8,.57),_e([[6,54,60,1],[-34,28,73,11],[-53,1,70,9],[-62,-23,64,7],[-63,-46,60,.03]],.274,.832,8,.53),_e([[32,142,24,2],[53,120,43,11],[73,100,44,9],[91,82,39,5],[97,62,34,.042]],.167,.85,6,.63),_e([[43,125,21,1],[69,103,48,14],[94,82,46,11],[109,61,38,6],[113,43,36,.01]],.189,.872,10,.58),_e([[56,107,40,2],[71,82,51,19],[91,60,48,13],[98,34,41,8],[94,13,32,.01]],.141,.93,7,.49),_e([[37,104,48,2],[55,78,60,18],[79,56,61,11],[86,27,51,7],[78,3,50,.02]],.238,.89,8,.54),_e([[9,113,48,.1],[32,91,67,9],[25,68,71,12],[6,49,73,4],[-18,34,72,.01]],.172,.941,8,.61),_e([[24,112,41,.3],[39,92,62,12],[38,72,73,11],[23,53,73,8],[-1,33,76,.01]],.218,.94,7,.54),_e([[12,87,52,.1],[7,72,66,8],[-17,56,71,5],[-42,49,75,3],[-54,43,73,.02]],.39,.67,7,.73),_e([[1,52,58,1],[-24,32,70,19],[-52,9,64,17],[-64,-24,61,9],[-56,-59,58,.02]],.284,.87,10,.61),_e([[-34,41,52,.1],[-51,27,64,11],[-66,6,63,8],[-72,-19,61,3],[-71,-42,58,.02]],.449,.57,9,.51),_e([[-19,38,62,.12],[-39,21,68,9],[-51,2,69,6],[-57,-28,67,.03]],.219,.95,6,.72),_e([[57,81,39,.2],[75,55,53,12],[79,29,44,9],[72,6,40,.02]],.211,.72,7,.55),rt([[-14,103,16,.5],[-39,79,39,10],[-62,56,47,13],[-74,32,53,14],[-99,3,44,.03]],.881,.763,1.38,.25),rt([[-8,89,29,1],[-28,66,50,12],[-53,47,57,18],[-79,24,61,9],[-91,3,57,.04]],.881,.693,1.04,.33),_e([[-5,77,49,1],[-23,58,66,10],[-52,44,64,7],[-78,28,67,.03]],.755,.47,5,.58,.44),_e([[-17,73,55,.7],[-45,61,61,7],[-68,44,62,7],[-89,25,61,3],[-97,14,54,.01]],.885,.43,6,.54,.56),_e([[3,132,36,2],[22,104,55,16],[22,84,66,13],[10,70,69,6],[-16,56,71,.013]],.173,.931,7,.43,.42),_e([[8,84,55,.01],[-9,66,62,6],[-31,54,67,4],[-44,43,69,.03]],.57,.58,5,.64,.31),_e([[-4,53,56,.1],[-28,35,71,11],[-49,15,68,14],[-62,-7,65,6],[-62,-23,60,.02]],.192,.852,8,.63),_e([[21,67,60,.03],[4,47,74,13],[-23,29,74,10],[-47,12,76,.01]],.131,.91,8,.37),_e([[31,76,58,.1],[10,58,71,9],[-17,44,76,8],[-35,30,75,.01]],.276,.796,6,.45),_e([[47,113,41,.04],[66,89,54,14],[80,69,55,13],[84,44,49,7],[79,26,43,.01]],.132,.926,7,.57),rt([[-4,137,19,1],[5,119,38,12],[4,106,52,13],[-12,88,54,7],[-25,78,59,.02]],.358,.72,1.27,.23),_e([[-3,138,29,1],[1,117,43,9],[0,101,49,9],[-7,88,56,4],[-21,79,63,.02]],.509,.698,4,.54,.31),_e([[14,124,39,.13],[15,111,53,8],[11,90,61,7],[-1,72,65,4],[-29,62,70,.01]],.274,.788,5,.51,.42),_e([[6,114,42,1],[11,95,55,7],[2,81,63,5],[-23,65,66,.08]],.584,.63,4,.58,.39),_e([[27,94,58,.01],[18,73,71,9],[-9,55,77,6],[-31,45,78,.02]],.417,.705,6,.71,.51),_e([[-20,60,21,.14],[-48,48,36,7],[-70,30,51,8],[-95,6,47,6],[-99,-12,42,.02]],.484,.651,5,.58,.44),_e([[-36,70,25,.1],[-68,56,35,6],[-81,49,32,5],[-100,36,28,4],[-101,19,21,.04]],.594,.642,6,.74,.57),_e([[-89,43,29,.1],[-99,29,34,6],[-100,9,38,5],[-100,-6,32,2],[-101,-28,23,.02]],.412,.61,6,.69,.63),_e([[53,135,31,.1],[73,117,48,8],[82,101,48,8],[88,86,42,5],[83,73,44,.03]],.152,.963,6,.56,.52),rt([[-44,73,28,1],[-68,49,47,12],[-82,28,57,9],[-99,2,47,.02]],.81,.65,1.19,.4),q([[-39,63,40,.01],[-62,53,53,6],[-79,43,54,4.7],[-99,29,49,.03]],.89,.948),q([[-49,47,60,.02],[-59,39,66,4],[-78,20,67,3],[-91,2,62,.02]],.733,.83),q([[-28,14,66,.05],[-41,0,71,7],[-46,-21,68,3],[-46,-35,64,.04]],.466,.84),q([[-63,57,38,.16],[-84,47,45,3.8],[-98,40,44,2],[-101,31,42,.014]],.943,.919),q([[-74,32,50,.14],[-90,23,55,4.3],[-97,14,54,4],[-98,0,49,.03]],.627,.707),q([[-26,62,53,.13],[-47,52,63,4.3],[-58,44,62,3],[-73,34,61,.03]],.908,.97),q([[7,105,53,.03],[3,86,60,6],[-12,70,65,4],[-35,57,66,.01]],.814,.834),q([[25,85,62,.01],[19,70,75,7],[-8,53,80,4],[-28,47,76,.02]],.493,.74),q([[-20,60,65,.02],[-42,49,73,3],[-59,42,72,3],[-69,35,71,.01]],.924,.96),q([[8,39,71,.13],[-6,28,78,3],[-21,22,78,2.72],[-36,11,76,.04]],.718,.81),q([[30,58,64,.1],[19,39,79,8],[-7,23,81,4],[-19,15,80,.02]],.406,.72),q([[16,49,66,.1],[-6,39,77,6],[-29,22,79,5],[-41,9,79,.02]],.018,.87),q([[75,92,42,.13],[78,64,57,3],[84,38,56,3],[77,21,54,.02]],.503,.75),q([[-34,41,66,.1],[-49,34,72,3.78],[-61,19,68,5.4],[-69,-1,65,.01]],.286,.741),q([[-62,46,43,.1],[-82,34,45,4],[-99,20,47,3],[-99,6,43,.02]],.491,.589),q([[-74,34,43,.03],[-87,15,51,5],[-95,2,50,5],[-99,-14,48,.01]],.789,.854)}}function it(){let se=(I,R)=>{let F=new Tn;return F.name=R,I.add(F),F},De=se(b,"披肩"),Pe=se(b,"头颅"),me=[],Ie=(I,R,F)=>o(F,a(R,I)),We=(I,R,F)=>I+(R-I)*F;function xe(I,R){let F=Ie(R,0,.999999)*(I.length-1),T=c(F),L=F-T,U=I[a(T-1,0)],H=I[T],S=I[T+1],D=I[o(T+2,I.length-1)];return H.map((B,V)=>B+.5*L*(S[V]-U[V]+L*(2*U[V]-5*B+4*S[V]-D[V]+L*(-U[V]+3*B-3*S[V]+D[V]))))}function ke(I,R,F,T,L,U,H=!1){let S=[],D=[],B=[],V=[],z=[],Y=[];for(let K=0;K<=R;K++)for(let $=0;$<=F;$++){let ie=K/R,ne=$/F,[oe,ge,we=ie,de=ne,ve,Ne]=T(ie,ne);if(S.push(...oe),D.push(we,de),B.push(ge),Ne&&Y.push(...Ne),ve&&z.push(...ve),K<R&&$<F){let Ae=K*(F+1)+$,Ue=Ae+F+1;V.push(Ae,Ue,Ae+1,Ue,Ue+1,Ae+1)}}let k=new Lt;for(let[K,$,ie]of[["position",S,3],["uv",D,2],["tone",B,1]])k.setAttribute(K,new at($,ie));if(k.setIndex(V),Y.length&&k.setAttribute("shaft",new at(Y,3)),z.length)k.setAttribute("normal",new at(z,3));else{k.computeVertexNormals();let K=k.attributes.normal;if(H)for(let $=0;$<=R;$++){let ie=$*(F+1),ne=ie+F,oe=new h().fromBufferAttribute(K,ie).add(new h().fromBufferAttribute(K,ne)).normalize();for(let ge of[ie,ne])K.setXYZ(ge,oe.x,oe.y,oe.z)}}let Z=new Kt(k,L);return Z.name=U,I.add(Z),Z}let $e=0;function rt(I,R,F,T=[0,1,0],L=.46,U="毛锋",H=pe,S=!1){let D=new h(...T).normalize(),B=f(.01,.65),V=f(.1,.99),z=-1,Y,k,Z,K,$,ie=U.endsWith("散锋");return ke(I,ie?6:S?9:18,ie?3:S?5:10,(ne,oe)=>{if(z!==ne){z=ne,K=xe(R,ne),Z=new h(...K.slice(0,3));let Ne=xe(R,o(1,ne+.006)),Ae=xe(R,a(0,ne-.006));$=new h(Ne[0]-Ae[0],Ne[1]-Ae[1],Ne[2]-Ae[2]).normalize(),Y=new h().crossVectors($,D).normalize(),k=new h().crossVectors(Y,$).normalize()}let ge=oe*l,we=a(.022,K[3])*(1+.055*t(ge*3+V*3+ne*4)),de=Z.clone().addScaledVector(k,we*n(ge)).addScaledVector(Y,we*L*t(ge)),ve=k.clone().multiplyScalar(n(ge)*L).addScaledVector(Y,t(ge)).normalize();return[de.toArray(),F+.039*n(ge*3+.4)+.051*ne-.034,ne*.64+B*.35,oe*.64+V,ve.toArray(),$.toArray()]},H,U+ ++$e,!0)}function _e(I,R,F,T=[0,1,0],L=.54,U=3,H="长毛"){let S=rt(I,R,F,T,L,H),D=Math.max(...R.map(K=>K[3])),B=S.geometry.attributes;if(D>3.6){let $=function(ie,ne){let oe=17.999*ne,ge=9.9999*(ie-Math.floor(ie)),we=Math.floor(oe)*11+Math.floor(ge),de=new h,ve=new h;for(let Ne=0;Ne<2;Ne++)for(let Ae=0;Ae<2;Ae++){let Ue=we+Ne*11+Ae,Qe=(1-Math.abs(oe-c(oe)-Ne))*(1-Math.abs(ge-c(ge)-Ae));de.addScaledVector(new h().fromBufferAttribute(B.position,Ue),Qe),ve.addScaledVector(new h().fromBufferAttribute(B.normal,Ue),Qe)}return de.addScaledVector(ve.normalize(),.31)},K=u;for(let ie=0;ie<(I===Pe?5:4);ie++){let ne=f(0,1),oe=f(.042,.72),ge=f(.142,.495),we=f(.018,.096)*D,de=f(-.047,.047),ve=Ie(F+(ie%3===0?f(.176,.46):f(-.236,.047)),.021,.96),Ne=[];for(let Ae=0;Ae<6;Ae++){let Ue=Ae/5,Qe=ne+de*Ue+f(-.009,.009),dt=oe+ge*Ue,be=$(Qe,o(dt,.993));dt>.993&&be.addScaledVector(be.clone().sub($(Qe,.89)),(dt-.993)*8),Ne.push([...be.toArray(),a(.012,we*s(t(i*Ue),.53)*f(.62,1.31))])}rt(I,Ne,ve,T,.32,H+"·散锋",pe,!0)}u=K}let V=new h(...T).normalize(),z=new h(...R[0].slice(0,3)),Y=new h(...R.at(-1).slice(0,3)),k=Y.clone().sub(z).normalize(),Z=new h().crossVectors(k,V).normalize();for(let K=0;K<U;K++){let $=f(-.88,.88),ie=f(-.88,.88),ne=f(-.2,.12),oe=f(.07,.34),ge=f(-.33,.33),we=a(...R.map(ve=>ve[3])),de=R.map((ve,Ne)=>{let Ae=Ne/(R.length-1),Ue=new h(ve[0],ve[1],ve[2]);return Ue.addScaledVector(V,$*ve[3]+ge*Ae*we).addScaledVector(Z,ie*L*ve[3]+ie*we*.36*Ae*Ae).addScaledVector(k,Ae*Ae*ne*Y.distanceTo(z)),[...Ue.toArray(),a(.025,ve[3]*oe)]});rt(I,de,Ie(F+f(-.12,.091),.004,.97),T,f(.21,.62),H+"·分锋",pe,!0)}}let A=[[-101,-38,-38.1,.12],[-98,-35,-42,5],[-94,-33,-46,7.3],[-87,-29,-50.5,9.3],[-81,-25.1,-51.8,11.3],[-72,-18.3,-48.3,13.7],[-67,-14.9,-46.2,15.2],[-62,-5,-45.1,16.3],[-56,4.1,-43.5,21.6],[-47,12,-42,30.9],[-34,21.3,-40.8,36.6],[-18,28.7,-38.4,40.5],[-1,33.2,-37,43.6],[18,33.4,-35,42.4],[32,29,-32,37],[47,18,-23,27],[56,5,-12,14],[59,-3,-5,.9]],q=.94;function ee(I){let R=0,F=1;for(let T=0;T<16;T++){let L=(R+F)*.5;xe(A,L)[0]<I?R=L:F=L}return xe(A,(R+F)*.5)}function v(I,R){let[,F,T,L]=ee(I),U=Ie((2*R-T-F)/(F-T),-.999,.999);return L*s(a(0,1-s(Math.abs(U),2/q)),q*.5)}let _=(I,R)=>Math.sign(I)*s(Math.abs(I),R);ke(Pe,124,96,(I,R)=>{let[F,T,L,U]=xe(A,I),H=R*l,S=We(L,T,.5+.5*_(n(H),q)),D=-U*_(t(H),q);return[[F,S,D],.085,(F+101)/160,R]},Ze,"面颊与吻",!0);let E=[[-109,-38.2,-38.28,.06],[-108.7,-37.4,-39.2,2.1],[-107.2,-36.6,-40.9,5.6],[-104,-35,-43.1,7.2],[-100.3,-33.5,-43.3,7.7],[-97,-32.3,-40,6.8],[-95,-32.2,-36,3.8],[-94,-33,-35,.13]];ke(Pe,34,44,(I,R)=>{let[F,T,L,U]=xe(E,I),H=R*l,S=-_(t(H),.75)*U;return[[F,We(L,T,.5+.5*_(n(H),.76))+1.68*(S/7.6)**2,S],.02,I,R]},qt,"鼻镜",!0);for(let I of[-1,1]){let T=function(S,D,B,V=.39,z=j){return ke(Pe,52,5,(Y,k)=>{let[Z,K,$]=xe(S,Y);K+=$*(k*2-1);let[,ie,ne]=ee(Z);return K=Ie(K,ne+.1,ie-1.6),[[Z,K,I*(v(Z,K)+V+.12*t(k*i))],D,Y,k]},z,B)},R=S=>S.map(([D,B,V,z])=>[D,B,I*V,z]),F=(S,D,B=[0,1,0],V=.47,z="勾线")=>rt(Pe,R(S),D,B,V,z,j,!0);F([[-108.1,-38.4,4,.09],[-105.1,-37.8,6.94,.69],[-102,-37.1,7.63,1],[-98.9,-35.4,7.5,.04]],.016,void 0,.62,"鼻孔"),F([[-108.5,-37.8,1,.05],[-106.9,-36.9,4.36,.41],[-104.5,-36.2,6.12,.33],[-102.4,-35.4,6.8,.03]],.84,void 0,.53,"鼻光"),T([[-99.2,-41.5,.46],[-96,-43.8,.49],[-91,-44.7,.52],[-83,-44.3,.57],[-74,-41.6,.44],[-64,-37.1,.42],[-58,-35.7,.86],[-53.1,-36.7,.04]],.028,"唇线",.53),T([[-92,-47.6,.09],[-85,-50.53,.39],[-79,-50.6,.28],[-72,-47.6,.02]],.24,"颌底",.16),T([[-88,-42.7,.03],[-81,-42.1,.43],[-73,-40.8,.04]],.94,"吻光");let L=[[-67.6,-20.4,.02],[-63.4,-15.6,1.19],[-60.1,-11.68,3.14],[-56.6,-9.43,4.27],[-53.2,-7.14,4.44],[-48.9,-4.29,3.14],[-45.3,-1.1,1.49],[-39.7,3.47,.02]],U=ke(Pe,68,28,(S,D)=>{let[B,V,z]=xe(L,S),Y=D*2-1,k=V+Y*z,Z=v(B,k)+.67+2.17*t(i*S)*(1-Y*Y);return[[B,k,I*Z],.1,S,Y]},Ee,"朱色虹膜与瞳孔"),H=U.geometry.attributes.position.array.slice();for(let S=0;S<H.length;S+=3){let D=U.geometry.attributes.uv.getX(S/3),[B,V,z]=xe(L,D),Y=V-.23*z+.113*(H[S+1]-V);H[S+1]=Y,H[S+2]=(v(B,Y)+.69)*I}U.geometry.setAttribute("lid",new Wt(H,3)),T([[-69.1,-21.7,.02],[-65.3,-17,.67],[-61.9,-11.9,1.19],[-59,-6.5,.01]],.052,"眼头",.78),T([[-49,-2.35,.01],[-43,1.6,.79],[-38,4.68,.57],[-30,8,.01]],.093,"挑尾",.73),T([[-64,-17.11,.03],[-59.9,-15.49,.47],[-53,-12.11,.63],[-47.2,-6.8,.34],[-42,.46,.01]],.76,"下睑留白",.49),T([[-63.1,-13.1,.01],[-61.1,-6.8,.81],[-59,-3.3,.64],[-56.1,1.3,.04]],.73,"眉头",.68),T([[-62.1,-9.6,.02],[-58.4,-3.45,1.24],[-53.2,.03,1.78],[-47.2,2.54,1.48],[-39.5,5.2,.94],[-26.5,13.5,.02]],.952,"飞白眉",.61),T([[-59,-3.53,.1],[-54,1.59,1.03],[-42.9,6.71,.03]],.712,"飞白眉",.65),T([[-61.2,-7.13,.01],[-55,2.55,.64],[-50.1,6.83,.06]],.104,"眉锋",.86),T([[-64.4,-14.51,.02],[-60.2,-4.94,.45],[-56.7,.53,.01]],.3,"眉锋",.89),T([[-62,-9.1,.03],[-60.8,-5.3,.53],[-58.6,-1.85,.04]],.973,"眉锋",.94),T([[-47,6.1,.03],[-40.5,8.48,.48],[-34,11.51,.01]],.86,"眉锋",.83)}for(let I of[-1,1]){let T=function(S,D,B=!1){let[V,z,Y,k,Z]=xe(F,S),K=2*D-1,$=s(a(0,1-K*K),.69),ie=B?Z*$:-Z*(1.34*$-.918*$*$*$),ne=k*(1+.044*t(36*S+3.1*K)+.035*t(77*S-2.1*K));return[V+ie*.74+ne*K*.69,z-K*ne*.18,I*(Y-ie*.69+ne*K*.74)]},L=function(S,D,B=.38){let V=S.map(([z,Y,k,Z=.9])=>{let K=T(z,Y);return K[0]-=.78*Z,K[2]+=I*.64*Z,[...K,k]});rt(R,V,D,[.74,0,.68*I],B,"耳茸",pe,!0)},H=function(S,D,B,V=.55,z=4,Y="颊毛"){_e(Pe,S.map(k=>[k[0],k[1],I*k[2],k[3]]),D,B||[0,1,.28*I],V,z,Y)};u=I<0?783352761:2290173583;let R=se(Pe,"尖耳");R.position.set(6,19,27*I),me.push(R);let F=[[1,-8,0,20,14],[2,5,4,26.8,16],[11,22,9,25.9,14],[30,42,14,25,11],[48,65,21,14.2,6],[62,84,25,4.4,2.7],[74,95,26,.065,.09]];for(let S of[!1,!0])ke(R,49,32,(D,B)=>{let V=S===I>0?1-B:B;return[T(D,V,S),S?.136:.063,D,V]},S?pe:It,S?"耳背":"内耳");L([[.043,.18,2],[.163,.257,5],[.329,.323,5.1],[.51,.316,2.55],[.719,.38,.01]],.818),L([[.108,.238,.9],[.284,.265,2.5],[.418,.298,2],[.62,.36,.01]],.945),L([[.101,.6,.1],[.196,.743,2],[.331,.798,1.21],[.514,.858,.02]],.716);for(let S=0;S<15;S++){let D=f(.042,.493),B=f(.107,.412),V=f(.09,.245);L([[D,B,.87],[D+V*.34,B+.036,f(.76,2.75),2.11],[D+V,B+f(.035,.191),.04,3.8]],S%3===0?f(.072,.289):f(.56,.948))}for(let S of[0,1])for(let D=0;D<7;D++){let B=f(.086,.76),V=S?1:-1;L([[B,S,.63],[B+.08,S+V*.013,1.23],[B+.174,S+V*f(.04,.139),.02]],D===1?.49:f(.02,.191))}for(let S=0;S<7;S++){let D=f(.163,.509),B=f(.21,.33);L([[D,B,.42,2],[D+.071,B+.05,1.36,3.6],[D+.149,B+.103,.04,4.4]],S%3===0?.81:.144)}{let S=u;for(let D=0;D<7;D++){let B=.16+D*.07+f(-.024,.028);L([[B,.391,1.1,3.8],[B+.043,.438,f(.88,2.01),5.1],[B+.088,f(.465,.54),.85,5.4],[B+.115,f(.51,.656),.03,4.1]],D===2?.62:D===5?.32:.134)}for(let D=0;D<5;D++){let B=.078+D*.042;L([[B,.492,1.11,4.8],[B+.056,.567,1.69,5.7],[B+.145,.72,.03,4.2]],D%3===0?.34:.105)}for(let D=0;D<5;D++){let B=.18+D*.12,V=D%2===0?.01:.99,z=[[B,V,1.26],[B+.079,V*1.065-.029,1.11],[B+.16,V*1.213-.078,.045]].map(([Y,k,Z],K)=>{let[$,ie,ne]=T(Y,k,!0);return[$+K*.57,ie+K*1.86,ne+I*K*.44,Z]});rt(R,z,D===1?.37:.081,[.75,0,.68*I],.58,"耳缘",pe,!0)}u=S}let U=(S,D)=>rt(R,S.map(([B,V,z,Y])=>[B,V,I*z,Y]),D,[.71,-.25,I*.59],.7,"耳缘",pe,!0);U([[1,4,10,2],[9,9,20,5],[17,11,24,3],[32,19,27,.02]],.076),U([[-4,3,12,2],[6,1,16,6],[27,3,20,3],[53,15,16,.02]],.177),U([[4,6,12,1],[9,10,19,2],[19,19,26,2],[27,32,31,.02]],.769);for(let S=0;S<6;S++){let D=.113+S*.045;L([[D,.309,.02,3.8],[D+.034,.387,1.46,5.1],[D+.107,.482,.67,5.1],[D+.161,.552,.03,4.1]],S%3===0?.84:.19)}H([[-51,2,13,.44],[-45,11,17,1.7],[-34,19,21,1],[-29,26,23,.02]],.101,void 0,.62,3,"额锋"),H([[-34,18,14,.62],[-25,24,16,3],[-13,32,14,2],[-8,40,12,.02]],.103,void 0,.8,2,"额锋"),H([[-21,20,10,1.2],[-9,31,14,3],[2,34,14,2],[16,47,19,.02]],.166,void 0,.69,4,"额锋"),H([[-47,6,25,.33],[-44,11,23,1.1],[-36,17,23,.59],[-31,23,23,.02]],.347,void 0,.56,1,"额锋"),H([[-56,-2,9,.5],[-49,9,12,2],[-38,18,16,2],[-24,29,18,.02]],.154,void 0,.8,2,"额锋"),H([[-45,7,10,1.2],[-38,17,14,2],[-28,23,17,1.4],[-20,31,16,.01]],.206,void 0,.63,2,"额锋")}return u=1844819829,_e(Pe,[[-51,5,0,2],[-32,20,0,8],[-13,28,0,15],[11,32,0,14],[38,44,0,.02]],.073,[0,0,1],.5,4,"额锋"),_e(Pe,[[0,16,0,18],[27,27,0,21],[59,22,0,13],[73,11,0,.01]],.101,[0,0,1],.62,3,"冠毛"),De.position.set(-225,0,0),u=748792,Ke(Pe,De,xe),u=3393748963,{skull:Pe,mane:De,ears:me}}let ht=it();function Ct(){let Pe=Array.from({length:16},(ke,$e)=>({k:30+20*(.5+.5*n($e*2.39)),gain:.79+.23*t($e*1.584),drift:t(3.21*$e+.6),x:new Float64Array(9),v:new Float64Array(9)})),me=new Float32Array(96),Ie=0;function We(){Ie=0,me.fill(0);for(let ke of Pe)ke.x.fill(0),ke.v.fill(0)}function xe(ke,$e,rt,_e,A,q){let ee=ye($e,rt,_e,A,q),v=-ee.stretch,_=ee.shoulder,E=_e+(.91-.78*_e)*ee.air+.18*ee.reach,I=Math.max(1,Math.ceil(ke*240)),R=ke/I;Ie+=ke;for(let F=0;F<Pe.length;F++){let{k:T,x:L,v:U,gain:H,drift:S}=Pe[F],D=T*T,B=1.53*T;for(let k=0;k<I;k++)for(let Z=0;Z<9;Z++){let K=Z>=3?L[Z-3]:Z===0?v:Z===1?_:E;U[Z]+=R*(D*(K-L[Z])-B*U[Z]),L[Z]+=R*U[Z]}let V=L[8],z=F*6,Y=te(0,.22,Ie)*(t($e*12.3+F*.82)+.46*t($e*16.36-F*1.765));for(let k=0;k<2;k++){let Z=k?6:0,K=z+3*k,$=27+4*k;me[K]=H*19*Math.tanh((L[Z]-v)/27)+S*(1.3+V*2.6)*Y,me[K+1]=H*$*Math.tanh((L[Z+1]-_)/$)+Y*(.82+V*3.7),me[K+2]=L[Z+2]}}}return{step:xe,reset:We,sample:me,live:()=>Ie>0}}let W=Ct();function w(se,De){let Ie=new Float32Array(1449),We=[];De.position.set(0,0,0);let xe=new h,ke=new h,$e=new Mn,rt=new St,_e=new Qn;for(let q of De.children){let ee=q.geometry,v=ee.attributes,_=v.position,E=v.normal,I=new Float32Array(_.array),R=new Float32Array(E.array),F=new Float32Array(_.count),T=new Float32Array(_.count*5);for(let L=0;L<_.count;L++){let U=3*L,H=I[U],S=I[U+1],D=I[U+2],B=1-te(-46,49,H),V=te(12,88,H),z=1-te(-60,84,S),Y=te(124,175,S),k=1-te(-58,83,S),Z=he(S,-109,-31,68),K=S-(64*B+27*(1-B))*k+V*3*Z,$=H+11*B*z-6*he(S,-20,29,69)*B+V*(23*z+8*he(S,-7,34,103)),ie=D*(1+.09*he(S,-55,-10,79)-.19*Y);if(K<-39){let de=te(-39,-126,K);$+=(-22-$)*de*.51,ie*=1-.175*de}I[U]=$*(1-.18*Y),I[U+1]=K,I[U+2]=ie,F[L]=160*le((K+148)/320);let ne=5*L,oe=1-te(-46,34,H),ge=(1-te(-104,38,K))*(1-te(0,49,H)),we=(47*he(K,-77,9,119)-23*he(K,-134,-31,39))*(1-te(-43,44,H));T[ne]=oe,T[ne+1]=ge,T[ne+2]=we,T[ne+3]=(1-te(-76,119,K))*(.4+.6*oe),T[ne+4]=te(0,72,H)*he(K,-43,58,139)}_.setUsage(Ni),E.setUsage(Ni),q.frustumCulled=!1,We.push({p:_,n:E,bind:I,normal:R,map:F,ctrl:T})}function A(q,ee,v,_){let{P:E,run:I,shoulder:R,stretch:F}=q;xe.copy(Ye.chest),ke.set(8,-11,0).applyQuaternion(se.quaternion).add(se.position);let T=ke.x-xe.x,L=ke.y-xe.y,U=ke.z-xe.z,H=Math.hypot(T,L,U),S=se.rotation.y,D=le((-T-17)/96),B=Math.atan2(-T,L);for(let ie=0;ie<=160;ie++){let ne=ie*320/160-148,oe=le(ne/164),ge=ie*9,we=oe*oe*(3-2*oe),de=te(-85,166,ne),ve=te(-58,171,ne),Ne=t(i*oe),Ae=te(.095,1.05,oe)*(.65+.35*oe),Ue=te(0,.64,oe)*(1-te(.62,1,oe)),Qe=se.rotation.x*we,dt=se.rotation.z*we+B*.55*Ue;_e.set(Qe,S*Ae,dt,"YXZ"),$e.setFromEuler(_e);let be=rt.makeRotationFromQuaternion($e).elements,ce=1+.016*ee*(1-we)+.042*q.impact*Ne-.067*D*Ne;Ie[ge]=be[0]*ce,Ie[ge+1]=be[1]*ce,Ie[ge+2]=be[2]*ce,Ie[ge+3]=be[8]*ce,Ie[ge+4]=be[9]*ce,Ie[ge+5]=be[10]*ce,Ie[ge+6]=xe.x+T*fe(.38*oe+.62*we,de,D)+Ne*(4-2*v+D*2),Ie[ge+7]=xe.y+ne+(L-164)*fe(oe,ve,D)+Ne*o(5,a(-6,(H-163)*.11)),Ie[ge+8]=xe.z+U*we+Ne*(6*v+1.6*_+I*1.85*t(E-.51))}let V=Ie,z=W.sample,Y=W.live()?z[5]:I,k=Y*(.4+.6*D),Z=.68*z[4]+.32*z[10],K=.78*z[3]+.22*z[9],$=.48*t(q.P-.54)*q.gait;for(let{p:ie,n:ne,bind:oe,normal:ge,map:we,ctrl:de}of We){let ve=ie.array,Ne=ne.array;for(let Ae=0,Ue=0;Ae<we.length;Ae++,Ue+=3){let Qe=we[Ae],dt=o(159,Qe|0),be=Qe-dt,ce=dt*9,Xe=oe[Ue],xt=oe[Ue+1],_t=oe[Ue+2],je=ge[Ue],pt=ge[Ue+1],bt=ge[Ue+2],At=V[ce]+be*(V[ce+9]-V[ce]),Et=V[ce+1]+be*(V[ce+10]-V[ce+1]),Dt=V[ce+2]+be*(V[ce+11]-V[ce+2]),Mt=V[ce+3]+be*(V[ce+12]-V[ce+3]),kt=V[ce+4]+be*(V[ce+13]-V[ce+4]),Gt=V[ce+5]+be*(V[ce+14]-V[ce+5]),an=Ae*5,cn=de[an],fn=de[an+1],hn=de[an+2],Ft=de[an+3],jt=de[an+4],Ht=Ft*(.62+fn*.51),tn=k*(12*Ft+38*fn)+Ht*(.57*K+$*4),sn=k*(5*Ft+12*fn-.22*hn)+Ht*Z*.46;ve[Ue]=V[ce+6]+be*(V[ce+15]-V[ce+6])+At*Xe+Mt*_t+tn+Y*hn+jt*(Y*17+.41*z[28]),ve[Ue+1]=V[ce+7]+be*(V[ce+16]-V[ce+7])+Et*Xe*(1-.98*cn)+kt*_t+sn+jt*(.35*z[28]-Y*8),ve[Ue+2]=V[ce+8]+be*(V[ce+17]-V[ce+8])+Dt*Xe+Gt*_t,Ne[Ue]=je*At+pt*(kt*Dt-Gt*Et)+bt*Mt,Ne[Ue+1]=je*Et+pt*(Gt*At-Mt*Dt)+bt*kt,Ne[Ue+2]=je*Dt+pt*(Mt*Et-kt*At)+bt*Gt}ie.needsUpdate=ne.needsUpdate=!0}}return{solve:A,collar:xe,nape:ke,frames:Ie,pieces:We}}let ue=w(ht.skull,ht.mane);function Me(se){let De=[[.64,9,.81,.54,[[.09,.12],[.16,.11,-3,-1,6],[.231,.085,-9,-3,6],[.3,.068,-14,-8,7],[.37,.13,-13,-13,7]]],[.88,8,.95,.56,[[.127,.225],[.18,.225,-6,-2,7],[.253,.183,-8,-6,9],[.335,.14,-5,-9,9],[.407,.2,3,-14,9]]],[.39,5,.75,.7,[[.123,.3],[.17,.304,1,-1,9],[.228,.31,3,-3,14],[.326,.34,4,-3,14],[.421,.3,4,-13,15]]],[.87,7,.8,.6,[[.15,.33],[.22,.321,3,-3,15],[.29,.307,8,-4,18],[.36,.29,5,-11,19],[.405,.293,9,-19,20]]],[.61,10,.7,.84,[[.194,.058],[.31,.026,-8,-6,5],[.424,.032,-21,-17,9],[.511,.072,-19,-37,14],[.582,.128,-3,-54,18]]],[.79,15,.96,.93,[[.163,.095],[.28,.071,-6,-6,5],[.413,.054,-14,-16,11],[.53,.077,-9,-32,23],[.633,.13,4,-41,28]]],[.83,11,.81,1.08,[[.221,.067],[.334,.071,-7,-13,9],[.459,.034,-12,-29,15],[.57,.097,0,-47,27],[.652,.192,23,-53,33]]],[.49,7,.69,.97,[[.236,.107],[.355,.075,-5,-11,15],[.456,.09,-6,-25,19],[.54,.133,2,-42,25],[.608,.235,16,-61,27]]],[.88,16,.91,1.15,[[.187,.185],[.341,.152,-2,-7,14],[.476,.127,-8,-18,20],[.604,.181,5,-34,29],[.71,.211,29,-39,36]]],[.76,11,.81,.86,[[.2,.258],[.33,.217,1,-8,10],[.455,.2,-6,-22,17],[.57,.212,9,-35,26],[.659,.295,34,-32,35]]],[.29,15,.83,1.11,[[.225,.324],[.33,.323,2,-3,12],[.47,.247,-6,-19,20],[.593,.26,6,-34,29],[.735,.292,29,-31,39]]],[.17,16,.89,1.23,[[.209,.361],[.342,.395,4,-3,13],[.472,.318,-7,-17,21],[.59,.316,2,-27,28],[.703,.36,20,-28,43]]],[.49,8,.74,1.19,[[.244,.375],[.347,.373,2,-7,16],[.492,.339,-7,-12,23],[.619,.33,1,-20,34],[.727,.415,23,-24,42]]],[.7,6,.83,.97,[[.306,.353],[.419,.305,-6,-10,21],[.533,.31,0,-19,29],[.629,.36,8,-25,34],[.726,.448,27,-16,43]]],[.2,13,.85,1.06,[[.13,.442],[.26,.51,5,0,13],[.434,.442,-2,-8,23],[.552,.395,2,-13,23],[.694,.5,20,-15,37]]],[.12,16,.9,1.21,[[.187,.524],[.302,.569,9,1,13],[.412,.538,3,-4,18],[.553,.49,-1,-9,23],[.675,.539,29,-13,30]]],[.33,8,.77,1.02,[[.235,.527],[.32,.56,3,1,18],[.43,.57,9,-4,22],[.536,.548,9,-8,24],[.633,.625,30,-12,31]]],[.17,15,.87,1.12,[[.22,.576],[.311,.663,9,2,15],[.393,.659,10,-3,21],[.472,.63,16,-5,25],[.59,.65,36,3,31]]],[.21,11,.68,.81,[[.027,.827],[.126,.925,3,9,6],[.219,.973,14,14,8],[.319,.964,28,14,11],[.428,.97,50,27,16]]],[.23,10,.64,1.05,[[.093,.835],[.17,.917,7,9,6],[.249,.979,23,11,9],[.36,.98,43,20,10],[.441,.97,65,52,15]]],[.125,18,.89,.95,[[.091,.8],[.184,.892,4,8,7],[.275,.95,17,14,15],[.371,.92,32,14,21],[.467,.915,53,18,24]]],[.11,15,.97,1.01,[[.113,.74],[.199,.825,3,6,12],[.272,.882,18,8,15],[.364,.885,36,10,19],[.475,.873,58,14,27]]],[.36,7,.74,.91,[[.091,.687],[.172,.751,4,4,9],[.281,.794,13,5,14],[.379,.82,35,6,16],[.463,.85,71,21,25]]],[.21,17,.91,.92,[[.097,.662],[.205,.717,6,4,12],[.309,.78,15,4,20],[.418,.76,26,7,25],[.484,.813,64,5,31]]],[.15,12,.85,1.12,[[.175,.641],[.238,.712,4,1,19],[.318,.75,12,2,26],[.436,.739,17,0,28],[.521,.762,52,1,30]]],[.33,7,.61,.92,[[.141,.607],[.225,.655,2,1,13],[.313,.706,11,-1,19],[.43,.696,15,2,26],[.52,.724,31,-2,27]]],[.7,14,.8,.72,[[.207,.034],[.36,.018,-5,-11,0],[.471,.012,-11,-20,1],[.577,.01,-8,-27,4],[.702,.042,10,-29,6]]],[.46,10,.71,.83,[[.297,.036],[.391,.075,-5,-13,2],[.493,.126,-9,-18,3],[.605,.14,-4,-27,5],[.737,.124,10,-24,8]]],[.84,14,.83,.94,[[.295,.025],[.403,.022,-7,-13,2],[.542,.033,-10,-15,4],[.673,.044,-8,-19,8],[.751,.062,5,-12,9]]],[.73,13,.83,.86,[[.195,.214],[.3,.204,-2,-5,9],[.465,.22,-4,-16,16],[.576,.194,2,-23,18],[.682,.256,13,-24,25]]],[.47,8,.78,1.12,[[.236,.253],[.312,.272,1,-1,13],[.469,.25,-8,-10,20],[.588,.223,5,-18,25],[.707,.31,31,-16,32]]],[.57,16,.91,.7,[[.354,.055],[.458,.038,-5,-11,2],[.587,.016,-16,-12,1],[.702,.019,-24,-31,4],[.773,.04,-28,-30,3]]],[.76,11,.77,.94,[[.299,.019],[.423,.025,-6,-12,4],[.569,.059,-11,-18,6],[.683,.08,-20,-28,11],[.783,.106,-24,-34,11]]],[.87,9,.8,1.1,[[.26,.158],[.426,.095,-3,-9,4],[.551,.055,-6,-14,6],[.65,.011,-10,-24,5],[.752,.001,-17,-36,-3]]],[.4,8,.95,1.14,[[.37,.136],[.476,.127,-7,-13,6],[.59,.086,-12,-22,13],[.699,.135,-9,-28,17],[.769,.18,-4,-27,25]]],[.18,13,.83,.97,[[.281,.573],[.372,.63,2,-2,19],[.481,.585,2,-8,24],[.573,.554,2,-14,32],[.686,.642,24,-18,39]]],[.28,8,.63,1.08,[[.273,.478],[.369,.537,2,-4,17],[.48,.5,-1,-13,28],[.59,.48,5,-12,30],[.683,.555,24,-15,37]]]],Pe=se.children[0].geometry.attributes.position,me={position:[],normal:[],uv:[],brushInfo:[],tone:[],furFlex:[]},Ie=[],We=[],xe=75371,ke=(F,T)=>(xe=Math.imul(1664525,xe)+1013904223>>>0,F+(T-F)*xe/4294967296),$e=24;for(let F of[1,-1])for(let T=0;T<De.length;T++){let[L,U,H,S,D]=De[T],B=(T*5+(F<0?7:0))%16,V=D.map(([Y,k,Z=0,K=0,$=0])=>({k:3*((F<0?5621:0)+Math.round(Y*76)*73+Math.round(k*72)),x:Z,y:K,z:$,p:new h})),z={side:F,points:V,guard:T>=4&&T<18||T===29||T===30||T>=35,phase:T*2.399+F*.4,ch:6*B,gain:S,rows:[],nape:T>=18&&T<26,tilt:T>=31&&T<35?-3.9:T>=26&&T<=28?-1.35:T<10?-.39:T<14?-.13:0};We.push(z);for(let Y=0;Y<15;Y++){let k=Y<2,Z=Y>=5,K=ke(.009,.98),$=ke(.05,.24),ie=H*(k?Y===0?.73:.97:ke(.43,.92)),ne=le(L+(k?Y?0:.036:ke(-.16,.15)+(Y===6?.21:0))),oe=k?U*(Y===0?1.27:.89):Z?ke(.38,1.11):U*ke(.115,.36),ge=k?Y?-.112:.094:ke(-1.06,1.1),we=k?ge:ke(-.91,.91)+ge*.6,de=k?.042:ke(.057,.28),ve=Y===0?-.7:Y===1?0:ke(.38,4.7),Ne=k?Y?.894:.969:ke(.59,Z?1.038:1.01),Ae=k?0:ke(.001,.205),Ue=Z?13:18,Qe=ke(0,6.28);for(let dt=0;dt<=Ue;dt++){let be=dt/Ue,ce=Ae+be*(Ne-Ae),Xe=t(i*be),xt=oe*s(a(0,Xe),.62)*(1.23-.63*be)*(1+ke(-.11,.12)),_t=U*(ge*(.14+.72*Xe)+we*ce*ce*.83+de*Xe*t(6.6*be+Qe)),je=me.tone.length,pt=ce*$e;z.rows.push({k:3*je,b:Math.min($e-1,Math.floor(pt)),u:pt-Math.min($e-1,Math.floor(pt)),rad:xt,slide:_t,depth:ve,bristle:ce*ce*(k?.18:1)*we});for(let bt=0;bt<2;bt++)me.position.push(0,0,0),me.normal.push(0,0,F),me.uv.push(be,bt),me.tone.push(ne),me.furFlex.push(0),me.brushInfo.push(K,$,ie,k?Y?.36:.064:.61);dt<Ue&&Ie.push(je,je+1,je+2,je+2,je+1,je+3)}}}let rt=new Lt;for(let[F,T]of Object.entries({position:3,normal:3,uv:2,brushInfo:4,tone:1,furFlex:1}))rt.setAttribute(F,new at(me[F],T));rt.setAttribute("rest",rt.attributes.position.clone()),rt.setIndex(Ie);let _e=new Kt(rt,Te);_e.name="颈毛·游丝",_e.renderOrder=10,_e.frustumCulled=!1,se.add(_e);let A=rt.attributes.position.setUsage(Ni),q=rt.attributes.normal.setUsage(Ni),ee=Array.from({length:$e+1},()=>new h),v=new h,_=new h,E=new h,I=!0;function R(F,T){let L=A.array,U=q.array,H=Pe.array,S=W.sample;for(let{points:D,side:B,ch:V,phase:z,gain:Y,rows:k,nape:Z,tilt:K,guard:$}of We){let ie=W.live()?S[V+5]:F.run;for(let oe=0;oe<5;oe++){let ge=D[oe],we=oe*.25,de=ge.k,ve=te(.21,1,we),Ne=Y*(.29*we+.71*we*we),Ae=t(T*12.7+z-4.9*we)+.36*n(T*19.2-z-7.7*we),Ue=fe(S[V],S[V+3],ve),Qe=fe(S[V+1],S[V+4],ve),dt=Ne*(Qe+Ae*(1.2+ie*3.86));ge.p.set(H[de]+ge.x*(.47+.53*ie)+ie*(Z?0:oe===3||oe===4?9:0)+Ne*Ue+(Z?-.17:.41)*dt,H[de+1]+ge.y*(.47+.53*ie)+dt,H[de+2]+B*(ge.z*(.8+.2*ie)+Ne*(2.1*Ae+.16*Ue)))}for(let oe=0;oe<=$e;oe++){let ge=oe*4/$e,we=o(3,ge|0),de=ge-we,ve=D[a(0,we-1)].p,Ne=D[we].p,Ae=D[we+1].p,Ue=D[o(4,we+2)].p,Qe=de*de,dt=Qe*de,be=.66*t(i*ge*.25);ee[oe].copy(ve).multiplyScalar(fe(-.5*de+Qe-.5*dt,(1-3*de+3*Qe-dt)/6,be)).addScaledVector(Ne,fe(1-2.5*Qe+1.5*dt,(4-6*Qe+3*dt)/6,be)).addScaledVector(Ae,fe(.5*de+2*Qe-1.5*dt,(1+3*de+3*Qe-3*dt)/6,be)).addScaledVector(Ue,fe(-.5*Qe+.5*dt,dt/6,be))}if($){let oe=Ye.profiles[B>0?0:1].rings;for(let ge=6;ge<=$e;ge++){let we=ee[ge],de=0;for(let ve=4;ve<=28;ve+=2){let Ne=oe[ve],Ae=we.x-Ne[0],Ue=we.y-Ne[1],Qe=Ne[3]+18,dt=(Ae*Ae+Ue*Ue)/(Qe*Qe);if(dt>=1)continue;let be=B*Ne[2]+Ne[4]+9;de=a(de,(be-B*we.z)*(1-te(.14,1,dt)))}we.z+=B*de*te(6,14,ge)}}let ne=t(13*T+z)*(.77+ie*3.25);for(let oe of k){let{k:ge,b:we,u:de,rad:ve,slide:Ne,depth:Ae,bristle:Ue}=oe,Qe=ee[we],dt=ee[we+1];v.subVectors(dt,Qe).normalize(),E.set(K*B,Z?.35*B:0,1).cross(v).normalize(),_.crossVectors(v,E).multiplyScalar(B);let be=Ne+ne*Ue,ce=Qe.x+(dt.x-Qe.x)*de+E.x*be,Xe=Qe.y+(dt.y-Qe.y)*de+E.y*be,xt=Qe.z+(dt.z-Qe.z)*de+Ae*B+E.z*be;for(let _t=0;_t<6;_t+=3){let je=ge+_t,pt=_t?ve:-ve;L[je]=ce+E.x*pt,L[je+1]=Xe+E.y*pt,L[je+2]=xt+E.z*pt,U[je]=_.x,U[je+1]=_.y,U[je+2]=_.z}}}I&&(I=!1,rt.attributes.rest.array.set(L),rt.attributes.rest.needsUpdate=!0),q.needsUpdate=A.needsUpdate=!0}return{mesh:_e,solve:R,guides:We}}let Oe=Me(ht.mane);function Se(se,De){let{sin:Pe,cos:me,hypot:Ie,sqrt:We,max:xe,min:ke,PI:$e}=Math,rt=2*$e,_e=(be,ce,Xe)=>be+(ce-be)*Xe,A=be=>xe(0,ke(1,be)),q=82116,ee=(be,ce)=>be+(ce-be)*((q=Math.imul(q,1664525)+1013904223>>>0)/4294967296),v=Array.from({length:4},()=>new h),_=[],E=[],I=[],R=[],F=[],T=[],L,U;function H(be,ce,Xe){for(let xt=0;xt<Xe;xt++,be++,ce++)I.push(be,be+1,ce,ce,be+1,ce+1)}function S(be,ce,Xe,xt,_t=[],je=""){let pt=(be-1)*ce,bt=E.length,At=je==="torso",Et=je==="front"||je==="back",Dt=je==="back",Mt=Array.from({length:pt+1},()=>new Float32Array(7)),kt=Array.from({length:be},()=>new Float32Array(5)),Gt=[];for(let Ft=0;Ft<=Xe;Ft++){let jt=Ft*rt/Xe-$e;Gt.push([me(jt),Pe(jt)])}let an=[];for(let Ft=0;Ft<=pt;Ft++){let jt=Ft/pt,Ht=E.length,tn=ke(be-2,Math.floor(Ft/ce)),sn=Ft/ce-tn,$t=sn*sn,ln=sn*$t;an.push([xe(0,tn-1),tn,tn+1,ke(be-1,tn+2),-.5*sn+$t-.5*ln,1-2.5*$t+1.5*ln,.5*sn+2*$t-1.5*ln,.5*ln-.5*$t]),F.push([Ht*3,(Ht+Xe)*3]);for(let yn=0;yn<=Xe;yn++){let[xn,Cn]=Gt[yn],Kn=Et?A((6.2-Ft/ce)/2.84):0,es=At?.046*Pe(8.7*jt+.64)+.12*xe(0,jt-.55):0,fi=Dt?.163:.098;_.push(jt+fi*Kn*xn,yn/Xe+es+Kn*Cn*(Dt?.048:.052)+.012*xn*Pe(8.4*jt)),E.push(xt(Ft/ce,xn,Cn))}Ft&&H(Ht-Xe-1,Ht,Xe)}let cn=bt+pt*(Xe+1);for(let Ft=1;Ft<Xe-1;Ft++)I.push(bt,bt+Ft+1,bt+Ft,cn,cn+Ft,cn+Ft+1);let fn=[];for(let[Ft,jt,Ht,tn,sn,$t,ln,yn,xn,Cn=0]of _t){let Kn=E.length,es=Cn?8:5,fi=Cn?4:2;for(let vi=0;vi<=es;vi++){let _n=vi/es,Bi=ke(pt,(Ft+jt*_n)*ce),gs=ke(pt-1,Math.floor(Bi)),Jh=Ht+sn*_n*(.53+.47*_n),$h=tn*(.012+.988*(1-_n)*(.58+1.72*_n));for(let fa=0;fa<=fi;fa++){let ki=2*fa/fi-1,da=Jh+ki*$h,Pl=me(da),Ll=Pe(da),pa=$t*(_n*_n*1.35-.35*_n*_n*_n)+Pe($e*_n)*((.41-.56*ki*ki)*$t+Cn*(1-.66*ki*ki))-3*(1-_n);fn.push([gs,Bi-gs,Pl,Ll,pa,ln*_n*_n,yn*_n*_n]),_.push(Bi/pt+.02*ki,.5+(Cn?Ht+ki*tn*.7+_n*sn*.18:da)/rt),E.push(xe(.005,xt(Bi/ce,Pl,Ll)+xn*(Cn?.83:.55)+.025*_n+(1-ki*ki)*.032))}vi&&H(Kn+(vi-1)*(fi+1),Kn+vi*(fi+1),fi)}}function hn(Ft,jt,Ht,tn,sn,$t){let ln=kt[Ft];ln[0]=jt,ln[1]=Ht,ln[2]=tn,ln[3]=sn,ln[4]=$t}return R.push(()=>{let Ft=bt*3;for(let jt=0;jt<=pt;jt++){let Ht=an[jt],tn=kt[Ht[0]],sn=kt[Ht[1]],$t=kt[Ht[2]],ln=kt[Ht[3]],yn=Mt[jt];for(let xn=0;xn<5;xn++)yn[xn]=Ht[4]*tn[xn]+Ht[5]*sn[xn]+Ht[6]*$t[xn]+Ht[7]*ln[xn]}for(let jt=0;jt<=pt;jt++){let Ht=Et?jt<=7*ce?ce+1:jt<=11*ce?ce:2:1,tn=Mt[xe(0,jt-Ht)],sn=Mt[ke(jt+Ht,pt)],$t=Mt[jt],ln=Et?te(.8,5.25,jt/ce):1,yn=(sn[0]-tn[0])*ln,xn=sn[1]-tn[1]-(1-ln)*13,Cn=xe(1e-5,Ie(yn,xn)),Kn=$t[5]=At?0:-xn/Cn,es=$t[6]=At?1:yn/Cn,fi=xe(.18,$t[3]),vi=xe(.18,$t[4]);for(let _n=0;_n<=Xe;_n++){let Bi=Gt[_n],gs=Bi[0]*fi;L[Ft++]=$t[0]+Kn*gs,L[Ft++]=$t[1]+es*gs,L[Ft++]=$t[2]+Bi[1]*vi}}for(let jt=0;jt<fn.length;jt++){let Ht=fn[jt],tn=Mt[Ht[0]],sn=Mt[Ht[0]+1],$t=Ht[1],ln=Ht[2]*(_e(tn[3],sn[3],$t)+Ht[4]);L[Ft++]=_e(tn[0],sn[0],$t)+_e(tn[5],sn[5],$t)*ln+Ht[5],L[Ft++]=_e(tn[1],sn[1],$t)+_e(tn[6],sn[6],$t)*ln+Ht[6],L[Ft++]=_e(tn[2],sn[2],$t)+Ht[3]*(_e(tn[4],sn[4],$t)+Ht[4])}}),Et&&T.push({rings:Mt,start:bt,stop:E.length}),hn}function D(be,ce,Xe,xt,_t,je,pt,bt,At,Et){let Dt=[];for(let Mt=0;Mt<be;Mt++){let kt=ee(xt,_t),Gt=ee(.61,1.27)*je,an=ee(.58,.93)*pt,cn=ee(ce,Xe),fn=ee(-.16,.16),hn=ee(.33,1)*je*4;Dt.push([cn,Gt,kt,an,fn,hn,ee(.5,1.2)*At,ee(.6,1.3)*bt,ee(-.052,.07)+Et])}return Dt}let B=[[-298,-13,1,1],[-288,-15,43,33],[-263,-17,73,55],[-225,-23,85,63],[-193,-35,81,62],[-159,-40,69,55],[-126,-27,50,45],[-94,-17,47,44],[-58,-12,56,59],[-25,-15,58,62],[2,-22,53,51],[20,-26,39,32],[32,-23,1,1]],V=[];for(let be of[-1,1])for(let[ce,Xe,xt,_t,je,pt,bt,At,Et,Dt]of[[5.66,2.25,.84,.22,.71,9,7,-12,.024,3.2],[6.18,2.53,.61,.22,1.01,10,3,-17,.048,2.7],[6.45,2.34,1.08,.29,.8,14,9,-38,-.045,4.3],[6.85,2.61,.64,.2,.86,13,7,-26,.075,3],[7.39,2.34,.91,.3,.89,18,4,-24,.029,5.8],[7.81,2.53,.31,.16,.71,8,7,-14,.045,2.4],[5.66,1.87,1.73,.23,.55,7,5,-7,.039,2],[4.57,2.17,2.19,.22,.58,5,4,-5,.055,2.3],[2.78,1.72,.92,.19,.52,8,6,-14,.04,4],[3.23,1.72,1.24,.23,.55,10,6,-17,-.017,4.3]])V.push([ce,Xe,be*xt,_t,be*je,pt,bt,At,Et,Dt]);let z=S(B.length,4,30,(be,ce,Xe)=>{let xt=A((-ce-.53+.13*Pe(1.7*be))*2.3)*(.83+.17*me(be*1.23));return .078+.04*me(ce*5+.66*be)+.66*xt+.024*(1-Xe)},[...D(22,2.7,6.6,2.1,4.18,.81,.285,-7,4,.02),...D(17,4.2,8.2,-1.7,1.7,1.31,.17,-1,5,.008),...D(11,7.1,9.4,-1.7,1.7,.89,.26,-5,2,.01),...V],"torso");function Y(be,ce){let Xe=S(6,2,14,(je,pt)=>.037+.034*me(je*.78)+.021*pt),xt=Array.from({length:4},(je,pt)=>S(6,2,10,(bt,At,Et)=>.014+(.15+.014*(pt%2))*xe(0,-At)*(1-Et*Et)*A((5-bt)*.6))),_t=Array.from({length:4},()=>S(4,1,7,()=>.012));return(je,pt,bt,At)=>{let Et=me(At)*be,Dt=Pe(At)*be;function Mt(kt,Gt,an,cn,fn,hn,Ft){kt(Gt,je+Et*an-Dt*cn,pt+Dt*an+Et*cn,bt+be*fn,hn*be,Ft*be)}Mt(Xe,0,8,36,0,3,4),Mt(Xe,1,7,25,0,11.3,10.8),Mt(Xe,2,5,16,0,14.6,14.4),Mt(Xe,3,4,8.6,0,15,15.7),Mt(Xe,4,4,2,0,13,13),Mt(Xe,5,4,0,0,6,6);for(let kt=0;kt<4;kt++){let Gt=xt[kt],an=_t[kt],cn=(kt-1.5)*7.66*ce,fn=kt===0||kt===3,hn=(fn?-16:-22.5)+(kt<2?-.83:.43),Ft=fn?3.89:4.22;Mt(Gt,0,1.3,9,cn*.74,3.4,3),Mt(Gt,1,-6,10.3,cn*.9,9.9,Ft*1.04),Mt(Gt,2,hn*.62,8.9,cn*.98,8.72,Ft*1.1),Mt(Gt,3,hn+3.1,6.45,cn,6.35,Ft),Mt(Gt,4,hn,4.62,cn*1.04,3.8,Ft*.74),Mt(Gt,5,hn-1.74,4,cn*1.06,1.37,1.5),Mt(an,0,hn+.4,5.25,cn,1.75,1.38),Mt(an,1,hn-1.86,4.87,cn*1.04,1.5,1.3),Mt(an,2,hn-3.77,3.24,cn*1.07,.98,.84),Mt(an,3,hn-4.83,1.25,cn*1.1,.14,.12)}}}let k=[-287,-227,101,-108],Z=Array.from({length:4},()=>({}));function K(be,ce){return be<=-ce?0:be>=ce?be:(be+ce)*(be+ce)/(4*ce)}function $(be,ce,Xe,xt){let _t=be<2,je=be%2===0,pt=_t?1:.94,bt=xe(ce.support,Xe.jumping?te(0,.15,Xe.jt)*(1-te(1.13,1.455,Xe.jt)):0);if(Xe.change&&!Xe.change.up&&!Xe.jumping){let yn=(Xe.cycle+C[be])%1,xn=1-te(0,ut,Xe.change.x+1-yn);bt=xe(Xe.run,_e(bt,xn,te(.33,.96,ce.k)))}let At=me(ce.theta)*pt,Et=Pe(ce.theta)*pt,Dt=ce.tx+8*At-22*Et,Mt=ce.ty+8*Et+22*At,kt=ce.sx,Gt=ce.sy+(_t?1.7:.4)*xt,an=_t?73:119,cn=_t?286:241,fn=Math.atan2(kt-Dt,Gt-Mt),hn=Ie(kt-Dt,Gt-Mt),Ft=Math.atan2(Pe(ce.wrist-fn),me(ce.wrist-fn)),jt=(cn*cn-(hn-an)**2)/xe(1,2*hn*an),Ht=Math.acos(1-ke(1.95,.002+K(jt,.192))),tn=fn+Ft-.804*(K(Ft-Ht,.315)-K(-Ft-Ht,.315)),sn=_e(_t?je?-269:-225:je?69:-47,Dt+an*Pe(tn),bt),$t=_e(_t?-309:-235,Mt+an*me(tn),bt),ln=Z[be];Object.assign(ln,ce,{sx:kt,sy:Gt,ux:sn,uy:$t,ax:Dt,ay:Mt,tc:At,ts:Et,active:bt})}function ie(be,ce){let Xe=Z[be],xt=be<2,_t=be%2===0,{sx:je,sy:pt,ux:bt,uy:At,active:Et}=Xe,Dt=xt?118:113,Mt=xt?168:128,kt=xe(1,Ie(je-bt,pt-At)),Gt=K(kt-Dt-Mt+7,27)*Et/kt;je+=(bt-je)*Gt,pt+=(At-pt)*Gt;let an=bt-je,cn=At-pt,fn=xe(1,Ie(an,cn)),hn=(Dt*Dt-Mt*Mt+fn*fn)/(2*fn),Ft=(xt?1:-1)*We(47+K(Dt*Dt-hn*hn-47,1190));Xe.sx=je,Xe.sy=pt,Xe.ex=_e(xt?_t?-235:-202:_t?-3:-86,je+(an*hn-cn*Ft)/fn,Et),Xe.ey=_e((xt?-142:-143)+(xt?ce.shoulder:ce.hip),pt+(cn*hn+an*Ft)/fn,Et)}function ne(be,ce,Xe){let xt=Ut(be,ce,k[be]),_t=Ut(be+2,ce,k[be+2]),je=K(59-_t.tx+xt.tx,34)*(1-te(27,128,Math.abs(xt.ty-_t.ty))),pt=te(0,34,xt.ty+400),bt=te(0,34,_t.ty+400),At=xe(.08,pt+bt);xt.tx-=je*pt/At,_t.tx+=je*bt/At,$(be,xt,ce,Xe),$(be+2,_t,ce,Xe);let Et=Z[be],Dt=Z[be+2],Mt=K(86-Dt.ux+Et.ux,27);Et.ux-=Mt*.44,Dt.ux+=Mt*.56,ie(be,ce),ie(be+2,ce);let kt=K(96-Dt.ex+Et.ex,27),an=K(145-Dt.sx+Et.sx,26)+ke(31,kt*.33);Et.sx-=an*.58,Dt.sx+=an*.42,Et.ex-=kt*.49,Dt.ex+=kt*.51,Et.ux-=kt*.19,Dt.ux+=kt*.16}function oe(be){let ce=be<2,Xe=be%2===0?1:-1,xt=Xe===1,je=Y(ce?1:.94,Xe),pt=(ce?[[2.28,2.14,1.45,.29,-.39,7,8,-9,.056,3.5],[2.89,2.44,1.94,.34,-.67,8,2,-14,-.024,4],[3.41,2.64,.98,.29,-.56,6,5,-12,.086,2.8],[4.23,2.19,.64,.31,-.42,5,2,-7,.018,2],[4.62,2.22,1.61,.39,-.75,5,3,-7,-.034,3],[5.12,1.72,.23,.31,-.26,3.7,1,-6,.038,2]]:[[2.71,2.34,1.03,.31,-.62,6,7,-10,.055,3],[3.08,2.63,1.52,.32,-.61,6,6,-11,-.028,3.8],[3.34,2.28,2.07,.3,-.67,7,2,-13,.038,4],[3.45,2.76,.71,.3,-.45,8,6,-8,-.012,4],[4.06,2.55,1.32,.24,-.56,7,7,-9,.055,3],[4.49,2.44,.37,.31,-.32,6,5,-10,.08,3.6]]).map(([At,Et,Dt,Mt,kt,...Gt])=>[At,Et,Dt*Xe,Mt,kt*Xe,...Gt]),bt=S(16,4,20,(At,Et,Dt)=>{let Mt=A(1.34-At*.111);return .052+(xt?0:.088)+.08*Mt+.034*Pe(At*.79+.52)*Mt+.076*Mt*Et-.025*Dt*Xe+.018*Pe(3.9*Et+.5*At)},[...D(16,3.1,6.6,-1.68,1.68,.92,.29,-7,3,.026),...D(8,3.2,5.9,1.68,4.48,.73,.32,-4,2,.015),...D(5,10.6,12.7,-1.24,1.24,.4,.25,-4,1,.018),...pt],ce?"front":"back");return function(Et,Dt){let{tx:Mt,ty:kt,tz:Gt,theta:an,tc:cn,ts:fn,ax:hn,ay:Ft,sx:jt,sy:Ht,ux:tn,uy:sn,ex:$t,ey:ln}=Z[be];v[be].set(Mt,kt,Gt),je(Mt,kt,Gt,an);let yn=Xe*(ce?47:44),xn=Xe*(ce?34:33),Cn=Xe*(ce?43:42);function Kn(Jh,$h,fa,ki,da,Pl,Ll,pa,N1,U1,F1=0){bt(Jh,_e($h,da,pa)+F1,_e(fa,Pl,pa),_e(ki,Ll,pa),N1,U1)}let es=ce?ge:we,fi=es.x,vi=es.y+(ce?-23:-15),_n=es.z,Bi=_e(fi,jt,.86),gs=_e(vi,Ht,.89);bt(0,fi-(ce?0:6),vi+(ce?56:33),xn*.36+_n,5,4),bt(1,_e(fi,jt,.19)-3,_e(vi,Ht,.18)+(ce?38:22),xn*.67+_n*.9,ce?28:32,ce?18:15),bt(2,_e(fi,jt,.55)-4,_e(vi,Ht,.53)+13,xn*.87+_n*.7,ce?40:43,ce?26:23),bt(3,Bi-4,gs,xn*.96+_n*.32,ce?43:48,ce?30:29),Kn(4,Bi,gs,xn*1.04,$t,ln,yn,.32,ce?40:47,ce?30:32,-5),Kn(5,Bi,gs,xn*1.06,$t,ln,yn,.66,ce?32:41,ce?24:31,ce?-1:-5),bt(6,$t,ln,yn,ce?23.2:34,ce?20:25),Kn(7,$t,ln,yn,tn,sn,Cn,.25,ce?22:29,ce?17:22,ce?-2:-3.6),Kn(8,$t,ln,yn,tn,sn,Cn,.57,ce?15.6:20.8,ce?13:17,ce?-3:-2.2),Kn(9,$t,ln,yn,tn,sn,Cn,.83,ce?11.9:15.1,ce?11:12.9,ce?-1.9:.7),bt(10,tn,sn,Cn,ce?13.3:16.5,ce?11.7:13.7),Kn(11,tn,sn,Cn,hn,Ft,Gt,.19,ce?12.7:14.1,ce?10:12,ce?1.1:-1),Kn(12,tn,sn,Cn,hn,Ft,Gt,.53,ce?10:10.1,ce?8.8:9,ce?1.3:-2.2),Kn(13,tn,sn,Cn,hn,Ft,Gt,.81,ce?10.2:10.1,ce?9.2:9.1,ce?.31:-1),bt(14,hn,Ft,Gt,ce?10.5:10,ce?10.4:9.9),bt(15,Mt+4*cn-13*fn,kt+4*fn+13*cn,Gt,5,5)}}let ge=new h,we=new h,de=new h,ve=new h,Ne=[0,1,2,3].map(oe),Ae=new Lt;L=new Float32Array(E.length*3);let Ue=new Wt(L,3).setUsage(Ni);Ae.setAttribute("position",Ue),Ae.setAttribute("uv",new at(_,2)),Ae.setAttribute("tone",new at(E.map(be=>Math.max(0,Math.min(be,1))),1)),Ae.setIndex(I);let Qe=new Kt(Ae,De);Qe.name="青丘 · 玄狐躯体",Qe.frustumCulled=!1,se.add(Qe);function dt(be,ce=0,Xe=0,xt=ye(be,0,0,-10)){let _t=xt;Ot(_t,-225,Xe,ge),Ot(_t,-39,Xe,we),Ot(_t,0,Xe,de);for(let je=0;je<B.length;je++){let pt=B[je],bt=1-te(-232,-40,pt[0]),At=4*bt*(1-bt),{x:Et,y:Dt,z:Mt}=Ot(_t,pt[0],Xe,ve);z(je,Et,Dt+pt[1],Mt,pt[2]+bt*Xe*1.1+_t.press*At*3,pt[3]+bt*Xe*1.3)}ne(0,_t,Xe),ne(1,_t,Xe);for(let je of Ne)je(_t,Xe);for(let je of R)je();for(let je=1;je<L.length;je+=3)L[je]<-400&&(L[je]=-400);Ue.needsUpdate=!0,Ae.computeVertexNormals(),U=Ae.attributes.normal.array;for(let je=0;je<F.length;je++){let pt=F[je][0],bt=F[je][1];for(let At=0;At<3;At++)U[pt+At]=U[bt+At]=(U[pt+At]+U[bt+At])*.5}}return dt(0,0,0),Ae.attributes.normal.setUsage(Ni),{update:dt,feet:v,mesh:Qe,profiles:T,joints:Z,chest:ge,pelvis:we,croup:de}}let ct=(()=>{let me=new Float64Array(800),Ie=new Float64Array(5),We=0,xe=new Float32Array(801*4),ke=new On(xe,89,9,Bn,Yn);ke.minFilter=ke.magFilter=An,ke.generateMipmaps=!1,ke.needsUpdate=!0,x.tailField={value:ke};let $e=P.map((F,T)=>{let L=F.children[0].geometry.attributes,U=[];for(let H=0;H<89;H++){let S=H*27,D=new h().fromBufferAttribute(L.spine,S),B=new h().fromBufferAttribute(L.tucked,S),V=a(0,H-1)*27,z=o(88,H+1)*27,Y=Math.atan2(L.spine.getY(z)-L.spine.getY(V),L.spine.getX(z)-L.spine.getX(V)),k=0;for(let Z=0;Z<26;Z++)k=a(k,D.distanceTo(new h().fromBufferAttribute(L.position,S+Z)));U.push({open:D,closed:B,dir:Y,radius:k})}return U}),rt=[.328,.443,.392,.495,.39,.472,.384,.451,.402],_e=[1.5,-.5,.5,-1.5,1.5,-.5,.5,-1.5,1.5],A=[49,26,10,5,0,-12,-14,-22,-29],q=new Mn,ee=new h;function v(){We=0,me.fill(0)}function _(F,T,L,U,H){let S=ye(F,T,L,U,H),D=5*(++We%160);me[D]=F,me[D+1]=S.run,me[D+2]=S.pelvic,me[D+3]=.48*(S.pelvic-S.rib)-.66*S.lumbar,me[D+4]=S.gait*(14*t(S.P-.86)+7*t(2.84*F))}function E(F,T){if(!We){Ie[1]=T.run,Ie[2]=T.pelvic,Ie[3]=.48*(T.pelvic-T.rib)-.66*T.lumbar,Ie[4]=T.gait*14*t(T.P-.86);return}let L=We;for(;L>a(0,We-160+2)&&me[L%160*5]>F;)L--;let U=5*(L%160),H=5*(o(L+1,We)%160),S=le((F-me[U])/a(1e-6,me[H]-me[U]));for(let D=1;D<5;D++)Ie[D]=fe(me[U+D],me[H+D],S)}function I(F,T,L,U,H){let{run:S,jt:D,P:B,load:V,impact:z}=F,Y=Math.exp(-(((D-.574)/.263)**2));for(let k=0;k<9;k++){let Z=P[k],K=.062*k,$=(1-te(0,.39,T-H))*te(.024*(8-k),.96+.024*(8-k),L)*(1-te(1.29+K,2.61+K,L)),ie=te(0,.324+.014*k,D)*(1-te(.93+.018*k,1.5,D));E(T-.067-.006*k,F);let ne=.59*S+.41*Ie[1],oe=$+(1-$)*a(ne*(.946+.014*t(T*3.1-k*.61)),ie*.927);x.collapse.value[k]=oe,Z.rotation.order="YZX",Z.rotation.z=.065*ie*t(D*9-.27*k)+.055*V+.052*z,Z.rotation.y=oe*.012*t(k*2.43)+.015*t(T*1.14+.52*k)+.037*U*t(k*.53),Z.rotation.x=.021*n(T*1.2+k*.5)+.028*oe*t(k*2.2);for(let ge=0;ge<89;ge++){let{open:we,closed:de}=$e[k][ge],ve=ge/88,Ne=(89*k+ge)*4,Ae=a(0,(ve-.69)/.31),Ue=4*oe*(1-oe)*Ae*(1-te(2,4,k)),Qe=T*1.41+k*.53-2.45*ve,dt=D-ve*.205-.013*k-.042*t(k*2.19),be=Math.exp(-(((dt-.575)/.198)**2)),ce=Math.exp(-(((dt-.96)/.142)**2)),Xe=te(.024,.42,ve),xt=te(.19,.983,ve),_t=rt[k]*(ve*.78+.22*ve*ve);E(T-_t,F);let je=(Ie[2]-F.pelvic)*(.44+.3*xt)+(.48+.42*xt)*Ie[3]+(.17+.16*xt)*Ie[2],pt=(Ie[4]-.56*Ye.croup.z)*(.53+.81*xt),bt=fe(we.x,de.x,oe)+Ue*(55-42*Ae),At=fe(we.y,de.y,oe)+Ue*(117-14*k)*(.32+.68*Ae),Et=fe(we.z,de.z,oe);bt+=ve*ve*(11*n(Qe)+4*t(2.2*Qe))-.28*xt*je,At+=ve*ve*(17*t(Qe)+6*t(1.7*Qe+.96))*(k>=8?.28:1),At+=ve*(-(71+14*n(k*2.4))*be+59*ce)+t(i*ve)*Y*(78-16*te(5,8,k))+te(6.6,8,k)*ve*24*oe,At+=Xe*je+xt*ne*(13*t(T*3.57-k*.9)-11)+19*Xe*(Ie[1]-S),Et+=ve*24*(be-ce)*n(k*.48)+ve*ve*(33*t(1.56*Qe)+16*n(.8*Qe))*(1-.57*oe),Et+=Xe*pt+xt*ne*12*t(T*3.31-2.54*ve+k*.38);let Dt=te(.003,.101,ve)*(1-te(.228,.454,ve)),Mt=53.5+53.5*te(.084,.27,ve),kt=_e[k]*Mt;Et=fe(Et,kt,.96*Dt),At+=ne*A[k]*te(.085,.61,ve)+Dt*(4-k)*4.3,xe[Ne]=bt,xe[Ne+1]=At,xe[Ne+2]=Et}}R();for(let k=0;k<9;k++){let Z=0;for(let K=0;K<89;K++){let $=(k*89+K)*4,ie=K===0?$:$-4,ne=K===88?$:$+4,oe=Math.atan2(xe[ne+1]-xe[ie+1],xe[ne]-xe[ie])-$e[k][K].dir;for(;oe>Z+i;)oe-=l;for(;oe<Z-i;)oe+=l;xe[$+3]=oe,Z=oe}}ke.needsUpdate=!0}function R(){for(let F=0;F<9;F++){let T=P[F].quaternion;for(let L=0;L<89;L++){let U=(F*89+L)*4;ee.fromArray(xe,U).applyQuaternion(T).add(Ye.croup),xe[U]=ee.x,xe[U+1]=ee.y,xe[U+2]=ee.z}}for(let F=5;F<9;F++){let T=1e6;for(let L=8;L<=29;L+=2){let U=(F*89+L)*4,H=xe[U],S=xe[U+1],D=xe[U+2];for(let B=2;B<=3;B++)for(let V=18;V<61;V+=3){let z=Ye.profiles[B].rings[V],Y=H-z[0],k=S-z[1],Z=D-z[2];Y>142||k>142||Math.abs(Z)>142||(T=o(T,Math.sqrt(Y*Y+k*k+Z*Z)-$e[F][L].radius-a(z[3],z[4])))}}if(T<18){let L=T<4?11-T:(18-T)**2/28;for(let U=1;U<=39;U++){let H=4*(F*89+U),S=te(0,8,U)*(1-te(13,40,U))*L;xe[H]+=S*.91,xe[H+1]+=S*.74,xe[H+2]+=S*.38*Math.sign(M[F])}}}for(let F=0;F<5;F++){let T=F+4;for(let L=8;L<=82;L+=2){let U=4*(F*89+L),H=xe[U],S=xe[U+2],D=$e[F][L].radius*(1-.17*x.collapse.value[F]*te(.03,.25,L/88));for(let B=8;B<=82;B+=2){let V=4*(T*89+B),z=H-xe[V],Y=S-xe[V+2],k=xe[U+1]-xe[V+1];if(z*z+Y*Y>18496||k>136)continue;let Z=D+$e[T][B].radius*(1-.17*x.collapse.value[T]*te(.03,.25,B/88))+8,K=Z*Z-z*z-Y*Y;if(K<=0||k>0&&K<=k*k)continue;let $=o(9,(Math.sqrt(K)-k)*.51);for(let ie=-16;ie<=16;ie++){let ne=$*(1-ie*ie/289)**2;L+ie>0&&L+ie<89&&(xe[U+4*ie+1]+=ne*te(0,8,L+ie)),B+ie>0&&B+ie<89&&(xe[V+4*ie+1]-=ne*te(0,8,B+ie))}}}}for(let F=0;F<9;F++){let T=P[F].quaternion,L=q.copy(T).invert();for(let U=0;U<89;U++){let H=(F*89+U)*4;ee.fromArray(xe,H).sub(Ye.croup).applyQuaternion(L),xe[H]=ee.x,xe[H+1]=ee.y,xe[H+2]=ee.z}}}return{reset:v,record:_,write:I,data:xe,bases:$e}})(),Ye=Se(b,ze);b.traverse(se=>{if(!se.isMesh||se.material!==qe&&se.material!==pe&&se.material!==ze)return;let De=se.geometry,Pe=De.attributes.uv,me=new Float32Array(Pe.count),Ie=se.parent===ht.mane&&!se.name.startsWith("颈项")?1:se.parent===ht.skull&&/颊毛|枕毛|后颈|冠毛/.test(se.name)?.35:0;if(Ie){let We=Pe.getX(0),xe=Pe.getX(Pe.count-1)-We;for(let ke=0;ke<Pe.count;ke++){let $e=le((Pe.getX(ke)-We)/(xe||1));me[ke]=Ie*$e*$e*(se.name.includes("分锋")?1.12:.73)}}De.setAttribute("furFlex",new Wt(me,1))});for(let se of[b])se.traverse(De=>{De.isMesh&&De.material!==g&&!De.geometry.getAttribute("shaft")&&De.geometry.setAttribute("shaft",new Wt(new Float32Array(De.geometry.attributes.position.count*3),3))});function mt(se,De){let Pe=se.children.filter(ke=>ke.isMesh&&ke.material===De);if(Pe.length<2)return;let me=new Lt,Ie=[],We=0;for(let ke of Pe){let $e=ke.geometry;for(let rt of $e.index.array)Ie.push(rt+We);We+=$e.attributes.position.count}for(let[ke,$e]of Object.entries(Pe[0].geometry.attributes)){let rt=new Float32Array(We*$e.itemSize),_e=0;for(let A of Pe){let q=A.geometry.attributes[ke].array;rt.set(q,_e),_e+=q.length}me.setAttribute(ke,new Wt(rt,$e.itemSize))}me.setIndex(Ie);let xe=new Kt(me,De);xe.name=se.name+"·合笔",se.add(xe);for(let ke of Pe)se.remove(ke),ke.geometry.dispose()}{for(let se of[ht.skull,ht.mane,...ht.ears])for(let De of[qe,pe,qt,j,Ee])mt(se,De);for(let se of P)mt(se,g)}let vt=!0,Be=0,tt=0,Pt=0,yt=0,ot=null,Vt=-100,re=1e9,st=-100,lt=1e9,wt=-100,Je=!1,Ge=0;x.tailFloor={value:P.map(()=>new Qt)};let Tt=se=>(se-wt)*(Je?1.23:1),Bt=se=>(se=a(0,o(1,se)),se*se*(3-2*se)),on={};function Yt(se){Be+=se;let De=1+.054*t(Be*2.9)+.046*t(Be*1.56-.88),Pe=se*De/Q;if(!ot&&(vt&&yt===0||!vt&&yt===1)&&(ot={up:vt,x:0},vt&&(tt=0)),ot){let me=ot;Pt+=Nt(me.x+Pe,me.up)-Nt(me.x,me.up),me.x+=Pe,tt=(tt+Pe)%1,yt=me.up?le(me.x/nt):le(1-me.x/et),me.x>=(me.up?1:1+ut)&&(ot=null)}else vt&&(tt=(tt+Pe)%1,Pt+=O*Pe);ct.record(Be,tt,Bt(yt),Tt(Be),Je),W.step(se,Be,tt,Bt(yt),Tt(Be),Je)}function Ln(){let se=Be,De=se-Vt,Pe=se-st,me=Tt(se),Ie=ye(se,tt,Bt(yt),me,Je),{run:We,P:xe,hip:ke,shoulder:$e,arc:rt,pitch:_e,load:A,reach:q,impact:ee,air:v,depth:_}=Ie,E=t(2.07*se)+.185*t(4.14*se-.71),I=(te(.1,1.08,De)*(1-te(2.44,3.83,De))+.041*he(De,.78,1.11,1.65)-.019*he(De,3.38,3.85,4.32))*(1-te(0,.39,se-re)),R=he(se%8.91,2.38,2.94,4.53)*(1-I)*(1-We)*(1-v),F=he(me,0,.19,.497),T=he(me,.67,.889,1.134),L=he(me,1,1.17,1.38),U=.18,H=U+I*(2.025-U)+.054*t(se*.85)+.03*t(se*2.7)+.224*R;H=fe(H,.222+.048*t(xe+.3)+.055*t(se*2.39),We),H=fe(H,.266,he(me,.01,.275,1.237));let S=(Z,K,$=.125)=>a(0,1-Math.abs(Z-K)/$),D=a(S(se%7.25,1.84),S(se%7.25,5.08,.089),S(De,.46,.095),S(me,.961,.078),S(se%7.25,5.34,.073));x.blink.value=Bt(D),x.gaze.value=.013*t(se*1.35)+.056*he(De,-.06,.22,1.3)-.039*he(De,2.25,2.61,3.42)+.043*he(se%8.91,2.19,2.36,3.15)-.024*We,x.pace.value=We,x.tm.value=se,x.beat.value=xe,x.leap.value=me;let B=Pt+Ge+(Ie.jumping?Ie.travel:0);Ie.change=ot,Ie.sway=(te(.3,1.52,De)*(1-te(2.49,4.2,De))*(1-te(0,.41,se-re))+.16*R)*(1-We)*(1-v),Ye.update(se,We,E,Ie);let V=Ie.gait*ae(Ie.cycle,J.gaze),z=Ie.gait*(ae(Ie.cycle,J.length)-6),Y=175+2.55*E+10*I+8*R+rt+_e*.49-84*We+V-34*A+3*v-57*q*(1-We)-19*ee+8*L,k=99*We+1.12*z+25*F+(102-72*We)*q+31*T;ht.skull.position.set(-250+27*I-k+Ie.gait*4.6*t(xe-.25),Y,30*I+Ye.chest.z*.8+4*We*t(xe)+7),ht.skull.rotation.set(.013*t(se*1.2)-.049*te(.45,.99,H)*(1-I)-.102*R+.04*I+.032*We*t(xe),H,.025+.106*a(0,o(.93,H)-.29)+.012*t(2*se)-.111*I+.069*Ie.gait*t(xe+.06)-.071*We+.102*A-.122*q+.144*T-.067*L-.112-.051*R,"YXZ");for(let Z=0;Z<2;Z++){let K=ht.ears[Z],$=Z?1:-1,ie=t(15*se+Z*2)*s(.5+.5*n(se*2.1-.78*Z),14),ne=te(.394,.86,H)*(1-te(1.09,1.67,H));K.rotation.set(.293*ne+$*(.087*ie+.036*I+.047*We*n(xe+.9*Z)),$*(.215*ie+.053*t(se*1.73+Z)+.263*R),-.062-.079*ne-.354*We-.115*ie-.158*Ie.gait*t(xe-.65+Z*.31)-(.47-.235*We)*v+.107*ee-.17*I)}ue.solve(Ie,E,I,R),Oe.solve(Ie,se),y.position.copy(Ye.croup),ct.write(Ie,se,Pe,I,lt),Object.assign(on,{t:se,run:We,turn:I,yaw:H,breathe:E,dist:B,cycle:tt,jt:me,air:v,hip:ke,shoulder:$e})}function si(se){Ai(),Be=se/240,yt=1;let De=0;for(let Pe=se;Pe<0;Pe++){let me=(Pe+1)/240;De+=(1+.054*t(me*2.9)+.046*t(me*1.56-.88))/240/Q}tt=Math.ceil(De)-De,Pt=-(De+nt/2)*O}function en(se){se===0&&(Be=tt=0,Pt=-nt*.5*O),se===480&&(vt=!1),se===684&&(Vt=Be),se===1116&&(re=Be),se===1188&&(vt=!0),Yt(1/240)}function Ai(){Ln();for(let se=0;se<P.length;se++){let De=P[se];De.updateMatrix();let Pe=De.matrix.elements;x.tailFloor.value[se].set(Pe[1],Pe[5],Pe[9],398+y.position.y+Pe[13])}return{feet:Ye.feet.map(se=>[se.x*.001+.1285,se.y*.001+.4,se.z*.001]),travel:on.dist*.001,air:on.air,turn:on.turn,run:on.run}}let Ei=-720,ms;si(Ei);function rr(se,De=0,Pe){x.night.value=Math.min(1,Math.max(0,De));let me=Math.round(se*240);if(!ms||me>Ei){for(;Ei<me;)en(Ei++);ms=Ai()}return ms}return{root:r,pose:rr}}function L1(){let r=new Tn;r.name="蛊雕";let{sin:e,cos:t,PI:n,pow:i,min:s,max:o,floor:a}=Math,c=2*n,l=X,h=920461;function u(v=0,_=1){return h=Math.imul(h,1664525)+1013904223>>>0,v+(_-v)*h/4294967296}function f(){let v=new Uint8Array(1048576);for(let E=0;E<v.length;E++)v[E]=u(0,256);let _=new On(v,512,512);return _.wrapS=_.wrapT=Xn,_.magFilter=pn,_.minFilter=zn,_.generateMipmaps=!0,_.needsUpdate=!0,_}function d(){let v=document.createElement("canvas"),_=v.width=2048,E=v.height=1024,I=v.getContext("2d");I.fillStyle="#808080",I.fillRect(0,0,_,E);function R(T,L,U,H,S,D,B,V){let z=[],Y=[],k=2+Math.ceil(U/u(4.5,13)),Z=u(0,c),K=1;for(let ie=0;ie<=k;ie++){let ne=ie/k,oe=T+U*ne,ge=L+S*ne*(.3+ne)+.14*H*e(Z+ne*7)+u(-1,1);u()<V?K=u(.01,.19):K=s(1,K+u(.2,.8));let we=K*H*i(e(Math.PI*ne),.58)*u(.62,1.22)*(1.2-.55*ne);z.push([oe,ge-we]),Y.unshift([oe,ge+we*.8])}let $=z.concat(Y);I.globalAlpha=D,I.fillStyle=B;for(let ie=L>E-110?-1:0;ie<=(L<110?1:0);ie++){I.beginPath();for(let ne of $)I.lineTo(ne[0],ne[1]+E*ie);I.closePath(),I.fill()}}for(let T=0;T<245;T++){let L=u(-240,_),U=u(0,E),H=u(78,710),S=u(-28,28),D=u(6,47),B=u()<.52?"#000":"#fff";R(L,U,H,D,S,u(.08,.38),B,.035);for(let V=0;V<13;V++)R(L+u(-35,H*.7),U+u(-D,D),H*u(.12,.79),u(.25,5.4),S*.68,u(.05,.4),B,.16)}for(let T=0;T<870;T++){let L=u(-130,_),U=u(0,E),H=u(20,295),S=u(-9,9),D=u()<.6?"#000":"#fff";for(let B=0;B<5;B++)R(L+u(-.12,.24)*H,U+u(-3.2,3.2),H*u(.28,1.1),u(.18,1.65),S,u(.09,.74),D,.25)}let F=new er(v);return F.wrapT=Xn,F.anisotropy=4,F}let m={ink:{value:d()},dust:{value:f()},bare:{value:0},night:{value:0}},{abs:x,sqrt:g,exp:p,round:b}=Math,y=(v,_=0,E=1)=>o(_,s(v,E)),M=v=>y(v)**2*(3-2*y(v)),P=(v,_,E)=>M((E-v)/(_-v)),G=(v,_,E)=>v+(_-v)*E,O=(...v)=>new l(...v),Q=v=>Array.isArray(v)?O(...v):v.clone(),C=O(1,0,0),N=O(0,1,0),J=O(0,0,1),le=(v,_,E)=>v.clone().lerp(_,E),fe=v=>typeof v=="number"?[v>>16,v>>8&255,v&255].map(_=>_/255):v;function te(v,_,E){let I=fe(v),R=fe(_);return I.map((F,T)=>G(F,R[T],E))}let he=(v,_)=>fe(v).map(E=>E+_),ae=v=>v[a(u(0,v.length))];function Fe(v,_){let E=y(_)*(v.length-1),I=s(v.length-2,a(E)),R=E-I,F=v[o(0,I-1)],T=v[I],L=v[I+1],U=v[s(I+2,v.length-1)];return T.map((H,S)=>H+.5*R*(L[S]-F[S]+R*(2*F[S]-5*H+4*L[S]-U[S]+R*(3*H-F[S]-3*L[S]+U[S]))))}function ye(v,_){let E=new Tn;return E.name=_,v.add(E),E}let nt=ye(r,"飞姿"),et=ye(nt,"肩背"),ut=ye(et,"鹰首");Object.assign(m,{blink:{value:0},gaze:{value:0},dry:{value:1}});let Nt=new vn({uniforms:m,side:Rn,alphaToCoverage:!0,vertexShader:`
uniform vec4 inkPlane;
attribute vec3 tone,meta;
varying vec3 N,C,M;varying vec2 st;varying float depth;
void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 N=normalMatrix*normal;C=tone;M=meta;st=uv;depth=1000.*dot(inkPlane,modelMatrix*vec4(position,1.));
 gl_Position=projectionMatrix*p;
}`,fragmentShader:`
varying vec3 N,C,M;varying vec2 st;varying float depth;
uniform float blink,gaze,dry,night,bare;
uniform sampler2D ink,dust;
float sm(float center,float blur,float x){return smoothstep(center-blur,center+blur,x);}
void main(){
 float cover=1.;vec3 n=normalize(N+vec3(0.,0.,.00001));if(n.z<0.)n=-n;
 float rim=1.-n.z,lum=dot(n,normalize(vec3(-.41,.84,.29)));
 if(bare>.5){gl_FragColor=vec4(vec3(.48,.46,.43)+.31*lum+.12*abs(n.z),1.);return;}
 float seed=M.x,u=st.x,y=st.y,x=M.z;
 int k=int(M.y+.5);
 bool feather=k==1||k==2||k==9||k==10;
 vec2 p=vec2(u,y)*vec2(k==2?1.18:.57,.34)+vec2(seed,.17*seed);
 vec4 a=texture2D(dust,p),b=texture2D(dust,p*.115),d=texture2D(dust,p*.031),e=texture2D(dust,p*.010);
 float wash=(d.g*.4+b.b*.29+e.r*.18+a.g*.13-.5);
 vec2 uv=vec2(.053+.75*u+.11*fract(seed),y*.47+seed+.016*sin(5.*u+seed)+.007*(b.g-.5)+.003*wash+.0018*(a.r-.5));
 if(k==2)uv.x-=.056*abs(x);
 float sw=texture2D(ink,uv).r-.5;
 float line=texture2D(ink,uv*vec2(.97,2.1)+vec2(.0,.37)).r-.5;
 float sf=sw*.24+line*.129+wash*.325;
 float light=sm(.38,.47,lum+sf),shadow=sm(.24,.57,-lum-sf);
 vec3 col=C+vec3(1.,.945,.84)*(.109*light-.064*shadow-.016)+vec3(-.015,.002,.014)*shadow;
 float cut=sf+.12*(b.r-.5)+.05*(a.b-.5);
 float broken=sm(.157,.07,cut);
 float filament=sm(.7,.19,rim+.66*sw+.34*wash+.23*line);
 col+=sf*.87+.064*broken-.10*sm(.16,.064,-cut);
 col*=1.-.27*filament*shadow;
 col=mix(col,vec3(.99,.924,.837),filament*light*.61*dry);
 if(feather||k==3){
   // 羽缘和羽面共用轴向坐标。两面使用同一条裂隙，侧转时仍能透出纸色。
   float edge=abs(x),large=k==2||k==10?1.:0.;
   vec2 quill=vec2(u-.091*edge-.032*x,x*.243+seed);
   vec4 fibers=texture2D(dust,quill*vec2(.047,.72));
   vec4 soak=texture2D(dust,quill*vec2(.032,.054));
   float grain=texture2D(dust,quill*vec2(1.7,.73)).a-.5;
   float wet=(soak.g-.5)*.57+wash*.42+.10*(fibers.r-.5);
   vec2 track=vec2(.064+.786*quill.x+.068*fract(seed),quill.y+.013*sin(u*6.+seed*3.)+.005*wet+.0016*grain);
   float brush=texture2D(ink,track).r-.5;
   float ridge=texture2D(ink,vec2(.47*track.x+.225,2.7*track.y+seed*.31)).r-.5;
   float fiber=brush*.314+ridge*.21+wet*.39+.095*grain;
   float tip=sm(.72,.265,u);
   float value=C.g;
   float pale=sm(.55,.28,value);
   float streak=sm(.061,.047,fiber+.095*wet);
   float puddle=sm(.08,.069,-fiber-.179*wet);
   float fleck=sm(.15,.045,fiber+.09*(fibers.g-.5)+.095*grain);
   // 大面以明暗墨层堆叠，避免每个羽管各有一圈硬高光。
   vec3 base=mix(C,vec3(.39,.337,.292),.078);
   float shine=.048*light-.035*shadow+.126*wet+.007*(1.-edge);
   float stain=.298*fiber+.067*streak-.077*puddle+.063*grain-.005;
   col=base+vec3(1.,.959,.897)*(shine+stain+.033*tip-.014);
   col+=vec3(-.011,.002,.013)*shadow;
   if(k==2||k==10){
     float shaft=(1.-sm(.013,.014,abs(x-.017*sin(u*5.+seed)-.009*wet)))*sm(.36,.24,u)*(1.-sm(.834,.114,u));
     col+=vec3(.26,.205,.135)*shaft*sm(-.073,.155,brush+wet);
     col-=.029*sm(.0,.06,x)*(1.-edge);
     col+=vec3(.093,.069,.033)*tip*sm(.11,.14,wet+brush*.33);
     vec2 vane=vec2(.079*u+.01*x+seed*.12,.063*x-.12*u-.058*edge-.012*u*u);
     vec4 stripes=texture2D(dust,vane);
     float spine=(.57*stripes.b+.43*stripes.a-.5)*.81+fiber*.55;
     float cloud=sm(.01,.173,wet+brush*.46+.063*spine);
     col+=vec3(.081,.068,.054)*(cloud-.4)+.094*spine;
     col-=.066*(1.-cloud)*(1.-tip);
     float splitInk=sm(.118,.05,ridge*.56+wet*.52+grain*.14+brush*.54);
     col+=vec3(.121,.101,.079)*splitInk*sm(.32,.23,u)*dry;
     col-=.043*sm(.07,.08,-brush-wet*.5);
   }
   if(k==9||k==10){
     // 层间以半干的赭、石青与纸白接续。
     col+=.062*streak*tip;
     col-=.074*(1.-sm(.16,.18,u));
   }
   float lost=sm(.186,.059,fiber+grain*.128+.045*edge+.059*sw);
   col+=vec3(.089,.078,.051)*fleck;
   col=mix(col,vec3(.998,.925,.838),dry*(.416-.23*pale)*lost);
   float split=sm(.815,.148,edge+fiber*.78+.12*grain);
   float spike=fibers.g*.28+.18*(fibers.b-.5)+.51*brush+.37*ridge+.36*wet+.13*grain;
   float tear=max(edge*.62+u*.415+.618*spike-.926,u+spike*.44-.963);
   // 破笔沿羽枝斜走，靠羽根保留湿墨，靠纸侧留成束的飞白。
   vec4 dash=texture2D(dust,vec2(.114*u+.013*wet+.009*seed,.038*x+.015*sin(3.*u+seed)+.71*seed));
   float rip=sm(.61,.116,.61*dash.g+.39*dash.b+.29*ridge+.253*wet+.097*grain);
   float gap=max(sm(.098,.082,tear+(.042-.064*large)*tip),
     sm(.905,.098,edge+.114*tip+.145*wet)*rip*sm(.46,.22,u));
   if(k==2){
    // 同一根羽轴上的墨迹沿羽枝斜向收束，细缝只使用随体坐标。
    vec2 fiberUV=vec2(.037*u+.018*x,.189*x-.044*sin(u*4.+seed)-.073*u+.18*seed);
    vec3 nick=texture2D(dust,fiberUV).rgb;
    float bristle=nick.x*.52+nick.y*.3+nick.z*.18+.21*ridge;
    float slit=sm(.642,.132,bristle+.103*tip)*sm(.74,.172,edge+.174*tip+.084*grain);
    // 露纸的缺口从两片羽瓣的外缘切入，留住中心的湿墨羽轴。
    float comb=texture2D(dust,vec2(.042*u+.04*seed,.094*x-.098*u-.032*sin(3.1*u+seed))).g;
    float frizz=.12*grain+.13*ridge+.25*(comb-.5)+.72*(bristle-.5);
    float strand=sm(.021,.101,frizz)*sm(.894,.133,edge+.259*tip+.402*frizz);
    float fork=sm(.105,.077,frizz)*sm(.792,.142,edge+.323*tip+.103*frizz);
    gap=max(gap,max(slit,max(strand,fork))*sm(.53,.244,u));
    col=mix(col,vec3(.98,.91,.82),dry*.316*strand*tip);
    col+=.13*slit*tip+.074*sm(.575,.064,bristle)*streak;
   }
   col+=vec3(.115,.104,.081)*dry*rip*sm(.597,.273,edge)*tip;
   if(k==3){
     cover=dry*(1.-sm(.118,.152,-fiber+.094*grain))*.86;
     col=clamp(mix(col,C+sf*.41,.57),vec3(.1,.09,.08),vec3(.971,.898,.815));
   }else{
     float brushEnd=sm(.34,.25,u);
     cover=1.-dry*brushEnd*gap;
     col=mix(col,vec3(.952,.876,.79),dry*min(.67,gap*.21+split*.023)*brushEnd);
     col-=.04*sm(.53,.34,rim)*puddle;
     vec3 pool=mix(vec3(.13,.129,.135),vec3(.54,.459,.386),sm(.321,.26,value));
     col=mix(col,pool,.19*(1.-pale));
     col=mix(col,vec3(.978,.905,.815),dry*.46*sm(.242,.042,spike*.44+fiber*.55)*tip);
     col=clamp(col,vec3(.092,.083,.078),vec3(.979,.924,.835));
   }
   if(cover<.105)discard;
 } else if(k==4){
   vec2 f=vec2((u-.478-gaze)*3.37,y*1.096+.62*(u-.5)-.065);
   float r=length(f);
   vec3 golden=mix(vec3(.949,.625,.234),vec3(.344,.147,.045),sm(.06,.68,f.y));
   golden+=.073*sin(atan(f.y,f.x)*37.)*sm(.4,.1,r)+.66*sf;
   golden=mix(golden,vec3(.121,.073,.047),sm(.87,.047,r));
   golden=mix(vec3(.091,.059,.046)+.39*sf,golden,sm(.554,.091,r));
   golden=mix(golden,vec3(1.,.952,.806),1.-sm(.086,.023,length(f-vec2(-.239,.203))));
   golden+=.36*(1.-sm(.056,.026,length(f-vec2(-.072,.317))));
   float lid=1.-sm(.03,.051,max(y-.78+1.53*blink,-y-.82+.29*blink));
   col=mix(vec3(.127,.079,.059)+.52*sf,golden,lid);
 }else if(k==5){
   float band=fract(11.*u+.125*sin(6.283*y+7.*u)+.083*wash+.16*sin(28.*u));
   col+=.83*sf-.023+.125*sm(.17,.042,cut);
   col+=(-.123*(1.-sm(.061,.047,band))+.124*(1.-sm(.066,.065,abs(band-.161))))*(1.-sm(.81,.184,u));
 }else if(k==6){
   float scale=fract(7.*u+.152*cos(y*6.283)+.055*wash);
   col+=-.19*(1.-sm(.083,.067,scale))+.173*(1.-sm(.074,.071,abs(scale-.17)));
 }else if(k==7){
   col=C+ .118*lum+1.05*sf+.15*broken+.19*wash+.087*sm(.53,.073,lum)-.15*sm(.19,.084,-lum);
 }else if(k==8)col=C+.53*sf;
 float air=.316*sm(186.,250.,depth);
 col=mix(col,vec3(.981,.90,.824),air);
 col=mix(col,col*vec3(.62,.77,.89)+vec3(.022,.041,.067)+rim*.067,night*.78);
 col+=.026*(texture2D(dust,gl_FragCoord.xy/512.).a-.5);
 gl_FragColor=vec4(col,cover);
}`});class Rt{constructor(_,E){Object.assign(this,{strips:[],parent:_,name:E,P:[],C:[],M:[],UV:[],I:[]})}grid(_,E,I,R){let F=u(0,60),T=this.P.length/3;this.strips.push([T,_,E]);for(let L=0;L<=_;L++)for(let U=0;U<=E;U++){let H=L/_,S=U/E,[D,B,V=0,z=H,Y=S]=R(H,S,L,U);if(this.P.push(D.x,D.y,D.z),this.C.push(...fe(B)),this.M.push(F,I,V),this.UV.push(z,Y),L<_&&U<E){let k=T+L*(E+1)+U,Z=k+E+1;this.I.push(k,Z,k+1,Z,Z+1,k+1)}}return this}end(_=!1){let E=this.geo=new Lt;for(let[R,F,T]of[["position","P",3],["tone","C",3],["meta","M",3],["uv","UV",2]])E.setAttribute(R,new at(this[F],T)),this[F]=null;E.setIndex(this.I),this.I=null;let I=this.obj=new Kt(E,Nt);if(I.name=this.name,this.parent.add(I),this.pos=E.attributes.position,this.arr=this.pos.array,_){let R=this.links=new Int32Array(this.pos.count*4);for(let[F,T,L]of this.strips){let U=L+1;for(let H=0;H<=T;H++)for(let S=0;S<=L;S++){let D=F+H*U+S,B=D*4;R[B]=(H?D-U:D)*3,R[B+1]=(H<T?D+U:D)*3,R[B+2]=(S?D-1:D)*3,R[B+3]=(S<L?D+1:D)*3}}E.setAttribute("normal",new Wt(new Float32Array(this.arr.length),3).setUsage(Ni)),I.frustumCulled=!1,this.base=this.arr.slice(),this.pos.setUsage(Ni)}return this.done(),this}done(){if(this.pos.needsUpdate=!0,!this.links){this.geo.computeVertexNormals();return}let _=this.arr,E=this.links,I=this.geo.attributes.normal.array;for(let R=0,F=0;R<_.length;R+=3,F+=4){let T=E[F],L=E[F+1],U=E[F+2],H=E[F+3],S=_[L]-_[T],D=_[L+1]-_[T+1],B=_[L+2]-_[T+2],V=_[H]-_[U],z=_[H+1]-_[U+1],Y=_[H+2]-_[U+2],k=D*Y-B*z,Z=B*V-S*Y,K=S*z-D*V,$=1/g(k*k+Z*Z+K*K+1e-14);I[R]=k*$,I[R+1]=Z*$,I[R+2]=K*$}this.geo.attributes.normal.needsUpdate=!0}}function Ut(v,_,E,I=J,R=0,F=22,T=14,L=0){_=_.map(z=>z.length===4?[...z,z[3]]:z);let U,H,S,D,B,V=u(0,c);v.grid(F,T,R,(z,Y,k,Z)=>{if(!Z){let oe=Fe(_,z);U=O(...oe),D=o(.008,oe[3]),B=o(.008,oe[4]??oe[3]);let ge=O(...Fe(_,z+.002)).sub(O(...Fe(_,z-.002))).normalize();S=new l().crossVectors(I,ge).normalize(),H=new l().crossVectors(ge,S).normalize()}let K=t(Y*c),$=e(Y*c),ie=1+L*(e(18*Y+z*5+V)*.67+e(Y*42+z*13)*.28+u(-.12,.12)),ne=U.clone().addScaledVector(H,D*K*ie).addScaledVector(S,B*$*ie);return[ne,typeof E=="function"?E(z,K,$,ne):E,K]})}function Ot(v,_,E,I=.65,R=J,F=8){Ut(v,_.map((T,L)=>[...T,I*(.02+e(n*L/(_.length-1))**.61)]),E,R,F,F===3?7:12,F===3?3:5)}let Ce=2696486,ze=3617072,pe=6969421,qe=12166545,Ze=16113607,It=16773082,qt=4477522;function j(v,_,E,I=J,R=3,F=16){let T=o(..._.map(U=>U[3])),L=typeof E=="function"?E(.68,0,0):E;Ut(v,_,E,I,1,F,10,.12);for(let U=0;U<R;U++){let H=u(.58,1.14)*ae([-1,1]),S=u(.29,1.06)*ae([-1,1]),D=u(-.07,.15),B=[];for(let V=0;V<=5;V++){let z=V/5,Y=.28+.72*z+D*z,k=Fe(_,Y),Z=O(...Fe(_,Y-.053)),K=O(...Fe(_,Y+.05)),$=K.sub(Z).normalize();Y>1&&($=O(..._.at(-1)).sub(O(..._.at(-2))).normalize());let ie=new l().crossVectors(I,$).normalize(),ne=new l().crossVectors($,ie),oe=O(...k).addScaledVector(ne,H*(k[3]+z*T*.16)).addScaledVector(ie,S*((k[4]??k[3])+T*.15*z));Y>1&&oe.addScaledVector($,(Y-1)*T*5),B.push(oe.toArray())}Ot(v,B,he(L,u(-.12,.16)),u(.23,.72)*y(T/8,.49,1.9),I,3)}}function Ee(v,_,E,I,R={}){let{n:F=13,fil:T=3,arc:L=.16,tip:U=.19,kind:H=9}=R,S=u(0,c),D=u(-.26,.24),B=u(.02,.092),V,z,Y,k,Z,K;function $(ne){let oe=Fe(_,ne);k=O(...oe),Z=o(.021,oe[3]),K=o(.021,oe[4]),V=O(...Fe(_,ne+.002)).sub(O(...Fe(_,ne-.002))).normalize(),Y=O().crossVectors(E,V).normalize(),z=O().crossVectors(V,Y)}function ie(ne,oe,ge){let we=1+.061*e(15*ne+S+oe)+.053*e(28*ne+S*2+3*oe);return k.clone().addScaledVector(z,oe*Z*(1+D*oe)*we).addScaledVector(Y,ge*K+L*Z*oe*oe)}v.grid(F,10,H,(ne,oe,ge,we)=>{we||$(ne);let de=t(oe*c),ve=e(oe*c),Ne=ie(ne,de,ve);Ne.addScaledVector(V,-Z*de*de*U+1.23*e(5*de+S)*ne*ne);let Ae=typeof I=="function"?I(ne,de,ve):I;return[Ne,he(Ae,B*(ne-.5)+.043*de+.023*e(3*de+S+5*ne)),de]});for(let ne=0;ne<T;ne++){let oe=u(.61,1.14)*ae([-1,1]),ge=u(.19,.89)*ae([-1,1]),we=u(.36,.77),de=u(.92,1.12),ve=u(1.7,6),Ne=u(.27,1.51),Ae=he(typeof I=="function"?I(.73,oe,ge):I,u(-.12,.129));v.grid(8,1,3,(Ue,Qe)=>{let dt=G(we,de,Ue);$(s(1,dt));let be=ie(dt,oe,ge);return be.addScaledVector(z,oe*Ue*ve+Ne*(Qe*2-1)*e(Ue*n)).addScaledVector(V,o(0,dt-1)*68),[be,Ae,oe]})}}function Le(){let v=new Rt(ut,"颅与下颌"),_=new Rt(ut,"钩喙 · 蜡膜"),E=new Rt(ut,"朱眶 · 金瞳"),I=new Rt(ut,"颊羽"),R=new Rt(ut,"额羽 · 耳后");function F(U){let H=y((U+87)/188),S=g(o(1e-5,1-((U-7)/94)**2));return[-11+18*e(n*H)-7*H,57*S*(.91+.09*H),66*S*(.94+.06*H)]}function T(U,H,S,D=0){let[B,V,z]=F(U);return O(U,H,S*(z*g(o(.02,1-((H-B)/V)**2))+D))}v.grid(62,64,0,(U,H)=>{let S=-87+188*U,[D,B,V]=F(S),z=D+B*e(c*H),Y=V*t(H*c);return[O(S,z,Y),te(12165515,3354156,P(-26,12,z+15*P(-12,63,S)))]}),Ut(_,[[-24,-16,0,9,6],[-57,-17,0,24,12],[-82,-23,0,19,10],[-100,-38,0,9,6],[-105,-49,0,.2,.2]],(U,H,S)=>te(3156523,8415573,.4+.4*S),J,0,32,28),Ut(_,[[-37,0,0,10,7],[-59,2,0,35,23],[-75,0,0,28,21],[-87,-7,0,23,20],[-102,-18,0,17,17],[-110,-35,0,12,12],[-108,-51,0,5,6],[-101,-66,0,.1,.1]],(U,H,S)=>{let D=te(2433830,5721672,.45-.42*S);return te(D,13875354,(1-P(.255,.309,U+.043*S+.017*e(6*H)))*P(.04,.18,U))},J,0,62,48),Ot(_,[[-62,21,0],[-73,22,0],[-84,17,0],[-96,7,0],[-106,-6,0],[-117,-26,0]],It,1.35);for(let U of[-1,1]){let V=function(k,Z,K,$,ie){E.grid(48,26,$,(ne,oe)=>{let ge=-35+(ne-.5)*k,we=13+(ge+35)*.36+Z*(2*oe-1)*i(e(n*ne),.69)-3*e(n*ne),de=$===4?3*e(n*ne)*e(n*oe):0;return[T(ge,we,U,K+de),typeof ie=="function"?ie(ne,oe):ie,0,ne,oe*2-1]})},z=function(k,Z,K,$=8){E.grid(32,6,$,(ie,ne)=>{let[oe,ge,we]=Fe(k,ie);return ge+=we*(ne*2-1),[T(oe,ge,U,K+.63*e(ne*n)),Z,ne*2-1]})},H=new Rt(ut,U>0?"左角 · 伏脊":"右角 · 伏脊"),S=k=>k.map(([Z,K,$,...ie])=>[Z,K,U*$,...ie]),D=(k,Z,K,$=.65,ie=J,ne=8)=>Ot(k,S(Z),K,$,ie,ne),B=S([[-37,33,29,8,7],[-19,53,34,17,16],[11,68,39,15.4,14],[47,78,44,12.7,12],[71,92,50,9.1,9],[94,109,58,5.1,5],[122,117,75,.08,.08]]);Ut(H,B,(k,Z,K)=>he(te(2762020,5721413,.56+.42*K),.061*e(16*k)+.073*P(.62,1,k)),J,5,122,42,.038);for(let k=0;k<16;k++){let Z=u(.02,.85),K=u(.08,.31),$=u(.22,2.88),ie=[];for(let ne=0;ne<=6;ne++){let oe=s(.995,Z+K*ne/6),ge=Fe(B,oe),we=O(...Fe(B,oe+.001)).sub(O(...Fe(B,oe-.001))).normalize(),de=new l().crossVectors(J,we).normalize(),ve=new l().crossVectors(we,de);ie.push(O(...ge).addScaledVector(ve,U*(ge[3]+.25)*t($)).addScaledVector(de,(ge[4]+.2)*e($)).toArray())}Ot(H,ie,ae([2104346,13811624,10061944,Ze]),u(.26,.9),J,3)}H.end(),D(_,[[-20,-9,60],[-35,-10,55],[-57,-13,40],[-78,-16,24],[-93,-25,19],[-104,-39,12]],2432283,2.34),D(_,[[-24,-9,59],[-33,-7,56],[-56,-10.6,42],[-76,-14.5,25],[-89,-21,20]],14992014,1.77),D(_,[[-61,0,38.2],[-64,2,36.1],[-67,5,34.65],[-69,9,32.6],[-72,8,29]],3155230,2.44),D(_,[[-62,3,38],[-64,8,36],[-69,12,32],[-73,10,26]],It,.92),D(_,[[-66,0,35],[-68,3,34.5],[-71,6,31.8],[-73,7,30],[-74,6,28]],2432282,2.1),D(_,[[-77,16,11],[-90,9,13],[-102,-2,13],[-110,-14,12],[-116,-34,10]],Ze,1.29,J,3),D(_,[[-79,15,12],[-91,6,14],[-104,-7,14],[-111,-22,13],[-113,-34,10]],13154213,.84);for(let[k,Z,K]of[[0,2168849,1.64],[2.1,14926484,1.36]]){let $=[];for(let ie=0;ie<=8;ie++){let ne=ie/8,oe=-80+62*ne,ge=-16.6+7.61*ne+4.42*e(n*ne)-1.4*e(2*n*ne)+k;$.push(T(oe,ge,U,2.61).toArray())}Ot(_,$,Z,K)}V(59,17.4,1.5,0,5322028),V(55,16.6,2.5,0,(k,Z)=>te(11749163,8205607,.31*Z+.47*k)),V(36,12.35,3.2,8,5449499),V(32.8,11.47,4,4,11564089),z([[-27,8,0],[-12,13,5.9],[3,21,3.1],[19,27,1.33],[36,31,0]],10500902,6.6,9),z([[-19,7,0],[1,15,2],[11,19,1],[24,22,0]],12011822,6.9,9),z([[-48,1,0],[-38,-3,.82],[-25,0,.92],[-15,6,.47],[-6,13,0]],14574136,3.4),z([[-54,5,0],[-41,14,2],[-25,23,2.6],[-7,31,2],[13,40,0]],1905683,5.6),z([[-62,7,0],[-45,15,2.1],[-29,23,2.6],[-6,34,2],[29,45,0]],Ze,7.2,9),z([[-56,-10,0],[-33,-8,2],[-12,0,5],[3,5,3],[31,8,0]],It,4.3);let Y=(k,Z,K,$=4)=>j(k,S(Z),K,J,$);Y(R,[[-67,9,31,.1,.1],[-56,12,43,5.9,4.7],[-39,22,51,4.2,3.5],[-18,32,54,3,3],[12,44,52,.1,.1]],10849397),Y(R,[[-64,9,35,.1,.1],[-51,20,43,7,7],[-35,29,49,7,7],[-12,40,50,4,5],[23,54,46,.1,.1]],ze);for(let k=0;k<12;k++){let Z=u(-58,-26),K=u(5,36),$=u(39,77),ie=u(57,81),ne=u(3.2,8.5);Y(R,[[Z-9,15,K,.1,.1],[Z,31,K+3,ne,ne],[Z+$*.42,49,K+2,ne,ne*.75],[Z+$,ie,K+u(-6,7),.1,.1]],ae([ze,Ce,qt,5655877,qe]),2)}for(let k=0;k<4;k++)for(let Z=0;Z<5;Z++){let K=u(4,38)+Z*6,$=40-k*18+u(-5,5),ie=52-k*1.1+Z*.7,ne=u(8,16),oe=u(64,112),ge=u(8,26),we=u(13,50)+k*8;Y(R,[[K-27,$,36,1,1],[K,$+8,ie,ne,ne],[K+oe*.36,$+ge,ie+6,ne,ne],[K+oe*.76,$+ge-6-k*5,ie+8,ne*.67,ne*.74],[K+oe,$+ge-we,ie+4,.1,.1]],ae([2828329,ze,Ce,qt,5721414]),3)}for(let k=0;k<10;k++){let Z=u(-45,-28),K=u(54,91),$=u(-22,-11),ie=u(27,65),ne=u(4.5,8);Y(I,[[Z-8,$,39,1,1],[Z+5,$,53,ne,ne],[Z+K*.5,$+u(-5,7),63,ne,ne],[Z+K*.82,$-ie*.43,73,ne*.71,ne*.64],[Z+K,$-ie,73,.1,.1]],ae([12822669,qe,Ze,7693146,9009514]),3)}Y(I,[[-54,-11,32,.1,.1],[-27,-9,61,4.3,4.6],[-7,-2,65,6,6],[15,6,68,6,6],[50,5,70,.1,.1]],It,6),Y(I,[[-22,-11,57,.1,.1],[-3,-7,65,5,5],[16,-6,71,5,5],[37,-11,76,3,3],[56,-25,77,.1,.1]],Ze,5);for(let k=0;k<15;k++){let Z=u(-66,-46),K=u(19,54),$=u(-2.2,2.8),ie=u(6,9),ne=u(.38,1.51);z(Array.from({length:6},(oe,ge)=>{let we=Z+K*ge/5;return[we,11+.482*(we+53)+$+1.14*e(ge*1.6+k),ne*e(ge*n/5)]}),ae([It,qe,9600099,Ze,12823704]),ie,9)}for(let k=0;k<12;k++){let Z=u(-28,-11),K=u(21,51),$=u(-4,3);z(Array.from({length:5},(ie,ne)=>{let oe=Z+K*ne/4;return[oe,11+.42*(oe+17)+$+.62*e(k+ne),u(.46,1.9)*e(n*ne/4)]}),ae([12866356,9320228,10501932,6828839]),u(6.6,8.2),9)}for(let k=0;k<16;k++){let Z=u(-63,-26),K=u(19,49),$=u(6,12),ie=u(-28,-17);Ee(I,S([[Z-9,ie+9,K-7,1,1],[Z+4,ie-2,K+2,$,4],[Z+24,ie-12,K+11,$*.88,4.1],[Z+33,ie-29,K+12,$*.64,3],[Z+u(27,37),ie-u(42,65),K+11,.1,.1]]),O(.22,0,U),ae([11245443,14994864,qe,6049091,7890518]))}}for(let U of[-1,1])for(let H=0;H<32;H++){let S=H/31,D=-57+49*S,B=-22+u(-5,2),V=15+42*S,z=u(4.6,11),Y=u(51,87),k=u(17,48),Z=[[D-5,B+5,V-13,1.2,1.2],[D+7,B-6,V+3,z*.73,z*.39],[D+k*.75,B-Y*.29,V+14,z,z*.46],[D+k,B-Y*.56,V+18,z*.94,z*.54],[D+k-3,B-Y*.82,V+21,z*.69,z*.29],[D+k-14,B-Y,V+20,.1,.1]],K=ae([Ze,10784118,12823698,7823702,15390399,14402472]);Ee(I,Z.map(([$,ie,ne,...oe])=>[$,ie,ne*U,...oe]),O(.69,0,-U*.72),($,ie)=>he(K,.19*($-.5)+.055*ie),{fil:2,n:14})}let L=h;for(let U of[-1,1]){for(let H=0;H<35;H++){let S=u(0,35),D=u(-72,-49),B=u(8,19),V=u(26,69),z=u(1.7,6.6),Y=[[D,B,S,.1,.1],[D+5,B+11,S+1,z,z*.57],[D+V*.42,B+28,S+8,z*.89,z*.68],[D+V,B+u(34,58),S+u(6,14),.05,.05]];j(R,Y.map(([k,Z,K,...$])=>[k,Z,K*U,...$]),ae([4734521,5852741,3617072,3289910,4671048,8089185,qe]),J,2,12)}for(let H=0;H<27;H++){let S=u(-41,-3),D=u(0,8),B=[];for(let V=0;V<5;V++){let z=V/4;B.push(T(S+z*u(12,26),D-13+11*z,U,6+z*3).toArray())}Ot(I,B,ae([Ze,It,qe]),u(.48,1.31),J,3)}}h=L;for(let U of[v,_,E,I,R])U.end()}Le(),h=718602;let Re=O(-242,462,8),Te=[],Ke=[[-241,466,8,7,.95],[-217,429,65,68,1.04],[-183,379,99,94,.89],[-131,335,118,116,.63],[-64,308,135,139,.41],[17,288,133,141,.28],[100,270,119,123,.33],[171,238,82,91,.44],[218,214,44,55,.47],[245,200,5,7,.5]];function He(v,_,E=0){let[I,R,F,T,L]=Fe(Ke,v);return O(I+(F+E)*t(_)*e(L),R+(F+E)*t(_)*t(L),(T+E)*e(_))}function it(v,_,E){let I=t(_),R=(1-P(-.69,.06,I))*(1-.63*P(.41,.72,v)),F=te(ae([3354158,4471607,2959657,3948609]),ae([14139301,11968651,10257778,14337712]),R);return he(F,E%4===0?-.068:u(-.023,.047))}function ht(v){v.end(!0);let _=[],E=v.geo.attributes.uv.array;for(let I=0;I<v.base.length;I+=3){let R=v.base[I],F=v.base[I+1],T=v.base[I+2],L=Math.hypot((R+231)*.94,F-459,T*.51);if(L<255){let U=E[2*(I/3)],H=U*U,S=R*.018+T*.021,D=-.023*x(R)-1.9*U,B=1-P(57,255,L),V=P(73,144,L)*(1-P(193,255,L));_.push(I,B,V,H,e(S),t(S),e(S-1.4*U),t(S-1.4*U),e(S-1.1*U),t(S-1.1*U),e(D),t(D))}}Te.push({b:v,weights:Float64Array.from(_)})}function Ct(){let v=new Rt(et,"颈椎 · 胸腹");v.grid(68,54,0,(_,E)=>[He(_,E*c),te(3157036,11968651,P(-.22,-.95,t(E*c)))]),ht(v);for(let _=0;_<8;_++){let E=new Rt(et,"肩背与胸羽 · "+(_+1)),I=[22,29,32,34,32,31,24,17][_];for(let R=0;R<I;R++){let F=c*(R+_*.43+u(-.15,.15))/I,T=.061+_*.093+u(-.033,.033),L=u(.129,.222),U=u(-.16,.16)+e(F)*.078,H=u(13,25)*(.74+.26*e(T*n)),S=H*u(.25,.42),D=it(T,F,R+_),B=u(13,29),V=[],z=He(T+.1,F+.02).sub(He(T+.1,F-.02)).normalize();_<3&&t(F)<-.45&&(B+=u(1,9));for(let Y=0;Y<=5;Y++){let k=Y/5,Z=T+L*k,K=He(Z,F+U*k+e(5*k+R)*.024,[-12,0,9,13,B*.72,B][Y]+2*e(2*n*k));t(F)<-.47&&_<3&&(K.x-=17*k*k);let $=[.18,.79,1,.88,.57,.006][Y];V.push([...K.toArray(),H*$,S*$])}Ee(E,V,z,(Y,k,Z)=>he(D,.068*(Y-.48)+.021*k),{n:12,fil:_<4?3:1})}ht(E)}}Ct();for(let v of[-1,1]){let _=new Rt(et,"颊下 · 披肩");for(let E=0;E<42;E++){let I=(E+.28)/42,R=7+77*I,F=-272+64*I+u(-7,8),T=443+u(-9,13),L=u(72,123),U=u(7,15),H=I*48-20,S=u(-13,10),D=[[F+4,T,R-10,1,1],[F+12,T-L*.21,R+5,U*.81,U*.46],[F+19,T-L*.42,R+24,U,U*.55],[F+15+H*.36,T-.66*L,R+34,U*.92,U*.38],[F+1+H*.72,T-.87*L,R+43,U*.63,U*.28],[F-12+H+S,T-L,R+46,.05,.05]],B=g(I),V=O(B,0,(B-1)*v).normalize(),z=te(ae([Ze,10783606,13877417,16179659,15192762,8875870]),ae([ze,4471094,3618616]),P(.43,.91,I));Ee(_,D.map(([Y,k,Z,...K])=>[Y,k,Z*v,...K]),V,(Y,k)=>he(z,(Y-.48)*.14),{fil:4,n:15})}for(let E=0;E<68;E++){let I=u(1.33,2.96),R=u(.17,.54),F=u(.087,.211),T=u(7,15),L=u(-.16,.22),U=[];for(let B=0;B<=5;B++){let V=B/5,z=(I+L*V+e(V*5+E)*.024)*v,Y=He(R+F*V,z,[-16,-3,10,20,28,34][B]+2*e(E*6.5)),k=[.052,.73,1,.92,.6,.003][B]*T;R<.34&&(Y.x-=16*V*V),U.push([...Y.toArray(),k,k*.28])}let H=He(R+.075,(I+.038)*v).sub(He(R+.075,(I-.038)*v)).normalize(),S=ae([Ze,15126455,11837836,7823181,9337192]),D=te(ae([3419692,3618102,5326137]),S,P(1.47,2.14,I));Ee(_,U,H,(B,V,z)=>he(D,.165*(B-.63)),{n:11,fil:2})}ht(_)}function W(v,_,E,I,R){let F=e(3.1*v),T=t(3.1*v),L=e(R.cycle),U=t(R.cycle),H=en.neck.x,S=en.breast.x,D=en.yaw.x,B=E.x,V=E.y,z=E.z,Y=.72*R.knee-1.11*R.drop;for(let{b:k,weights:Z}of Te){let K=k.base,$=k.arr;for(let ie=0;ie<Z.length;ie+=12){let ne=Z[ie],oe=Z[ie+1],ge=Z[ie+2],we=Z[ie+3],de=K[ne],ve=K[ne+1],Ne=K[ne+2],Ae=de-Re.x,Ue=Ne-Re.z,Qe=e(_*oe),dt=t(_*oe),be=F*Z[ie+5]+T*Z[ie+4],ce=T*Z[ie+5]-F*Z[ie+4],Xe=R.beat*(L*Z[ie+11]+U*Z[ie+10])+Y,xt=ge*(I*(6+4*be)+1.64*ce+we*(4*(F*Z[ie+7]+T*Z[ie+6])+5.4*Xe+6*I)),_t=ge*(2.3*be+I*4*ce+we*(2.3*(T*Z[ie+9]-F*Z[ie+8])-4.5*Xe)),je=(.85+.22*Z[ie+6])*(H*oe+S*(1-oe)),pt=we*ge*(7.4*je+1.85*(be-ce)*I);$[ne]=Re.x+dt*Ae+Qe*Ue+B*oe+xt-pt*(.73+.45*oe),$[ne+1]=ve+V*oe+_t+pt*.64+2.42*ge*we*D,$[ne+2]=Re.z+dt*Ue-Qe*Ae+z*oe+pt*Ue*.0088-ge*we*D*10.4}k.done()}}h=415316;let w=ye(et,"尾扇"),ue=[];w.position.set(145,246,0);for(let v=-5;v<=5;v++){let _=ye(w,"尾羽 "+(v+6)),E=new Rt(_,"翎与覆羽"),I=439-x(v)*11+u(-16,14)-23*t(v*2.58),R=u(30,40);for(let L=0;L<2;L++){let U=ae(L?[pe,4997952,5591114]:[4340023,3419434,5326915,ze]),H=L?I*.67:I;E.grid(24,16,2,(S,D)=>{let B=t(D*c),V=e(D*c),z=i(e(n*S),.348)*(1.17-.26*S)*(1+.037*e(32*S+v));return[O(H*S+(5*e(v)+8*B)*S-8*B*B*S,7*z*V+19*e(n*S)+L*18+5*(5-x(v))-B*B*4,R*B*z),he(U,.073*S),B]})}let F=h;for(let L=0;L<11;L++){let U=L%2?1:-1,H=u(.38,.82),S=u(.92,1.035),D=u(2,7),B=ae([ze,pe,4340023,7693140]);E.grid(13,1,3,(V,z)=>{let Y=G(H,S,V),k=i(e(n*s(1,Y)),.348)*(1.17-.26*Y);return[O(I*Y+5*e(v)*Y-7*Y+8*U*Y,19*e(n*Y)+5*(5-x(v))-2.3+1.71*t(L*2.7),U*(R*k+D*e(2.66*V))+3.3*(z-.5)*e(n*V)),B,U]})}h=F,E.end(!0);let T=new Float32Array(E.base.length/3);for(let L=0;L<T.length;L++){let U=y(E.base[L*3]/I);T[L]=U*U*(.5+.5*U)}ue.push({o:_,j:v,b:E,flex:T})}function Me(v){let{t:_,air:E,fan:I,bank:R,beat:F,cycle:T,brake:L,knee:U,drop:H,settle:S}=v,D=F*e(T-2.18);w.rotation.set(-.332*(1-E)+R*.17-.033*en.tail.x,.043*e(_*1.6)+R*.28-.045*en.yaw.x,-.688-.11*E+.068*F+D*.077+.025*e(_*2.7)+.093*U-.127*L+.113*H-.047*S);for(let{o:B,j:V,b:z,flex:Y}of ue){B.rotation.y=-V*(.081+.035*I-.018*E+.039*L+.019*H+.006*en.tail.x)+.008*E*e(5*_+V*.73),B.rotation.z=.031*e(_*2.4+V*.44)+.019*x(V)+.023*F*e(T-2.15-.18*x(V)),B.position.z=V*6.3;let k=(19+2.23*x(V))*en.tail.x+E*6.8*e(6.11*_+V*.73)+11*L-14*H+4*e(3.49*_+.82*V),Z=(en.tail.x*1.54+E*.73)*V+4.8*en.yaw.x,K=.26*R+.25*en.tail.x*e(V*1.17);for(let $=0,ie=0;$<z.base.length;$+=3,ie++)z.arr[$+1]=z.base[$+1]+Y[ie]*(k+K*z.base[$+2]),z.arr[$+2]=z.base[$+2]+Z*Y[ie];z.done()}}let Oe=[[-119,367,67,144,220,117,30],[-114,397,119,189,212,159,35],[-97,429,161,235,202,183,43],[-76,475,201,280,191,202,50],[-65,531,238,317,181,224,53],[-46,591,274,351,168,260,55],[-27,633,313,387,145,294,57],[-2,666,347,474,146,349,68],[30,690,384,507,292,386,87],[67,707,413,433,560,436,86],[115,716,447,316,687,482,46]],Se=[[-119,367,67,141,222,107,33],[-113,417,123,185,225,164,45],[-146,475,176,227,240,201,51],[-165,528,221,277,284,239,58],[-169,580,267,329,339,277,68],[-126,639,303,391,392,313,74],[-52,686,336,451,452,349,68],[4,703,362,521,512,379,60],[66,713,387,624,565,405,54],[130,719,411,587,634,431,41],[171,722,433,438,678,459,28]],ct=[[-101,361,58,136,216,99,15],[-108,381,99,178,188,119,19],[-95,397,136,212,162,136,33],[-70,403,158,240,147,155,42],[-54,411,169,272,124,165,44],[-41,420,179,308,113,166,42],[-24,426,182,368,96,164,37],[-2,426,176,427,88,157,31],[26,419,163,459,98,149,25],[62,404,149,477,124,129,20],[97,390,128,429,175,88,16]],Ye=[[-102,368,55,179,241,86,22],[-98,387,133,227,216,177,42],[-75,393,215,271,176,251,45],[-56,391,310,309,146,338,45],[-59,396,410,335,129,431,43],[-84,415,508,333,135,533,40],[-111,438,602,318,172,647,37],[-120,454,678,296,197,774,34],[-111,451,744,210,239,983,23],[-94,441,796,65,330,1080,18],[-70,425,847,-113,455,1126,14]];h=31970;let mt=[];function vt(v){let _=ye(et,v>0?"左翼":"右翼"),E=[];function I(S){S.end(!0),E.push(S)}let R=new Rt(_,"翼根 · 臂与腕");R.grid(52,30,0,(S,D)=>{let B=c*D,V=.292-.149*S,z=(48-36*S)*e(B);return[O(S*.985,-.004+V*(1-t(B)),z),te(2630693,4472118,.3+.36*e(B))]}),I(R);function F(S,D,B,V,z,Y,k,Z,K,$,ie=18){let ne=S.strips.length,oe=u(-.011,.011),ge=u(-.012,.012)+(K===1?u(-.053,-.014):0),we=u(0,c),de=u(-.153,.184),ve=u(.002,.029);function Ne(Ae,Ue,Qe,dt=0){let be=(.044+.97*e(n*Ae*.819)**.58)*i(o(1e-7,1-Ae**(K===2?11:5)),K===2?.431:.54);D>.57&&K===2&&(be*=1-.29*P(.62,1,Ae));let ce=Ue*(1+de*Ue)*be*(1+.051*e(we+Ae*17)+.038*e(36*Ae+we+3*Ue)),xt=K===2&&D>.542?(1-.78*P(.24,.96,Ae)*P(.52,.92,D))*(1-.38*P(.52,.88,Ae)):1,_t=D+ge*(1-Ae)+oe*e(Ae*n)+xt*z*(ce+dt);K===1&&(_t=.006+.988*_t);let je=G(B,V,Ae)+ve*Ue*be*Ae,pt=Y+(k*Qe*be*(.55+.45*e(Ae*n))+(3.2*Ue-5*Ue*Ue)*be)*($||1);return $&&(pt*=.44+.56*P(0,.68,Ae)),O(_t,je,pt)}S.grid(ie,K===2?16:10,K===1?9:K,(Ae,Ue)=>{let Qe=t(Ue*c),dt=e(Ue*c),be=Ne(Ae,Qe,dt),ce=he(Z,.057*Ae-.043*x(Qe)+.044*e(we+4*Ae));return K===2&&D>.435&&D<.765&&(ce=te(ce,13210456,.26*P(.26,.64,Ae)*(1-P(.75,.95,Ae))*(1-.5*Qe))),$&&K===1&&(ce=te(ce,2630951,.82*(1-P(.04,.785,Ae)))),[be,ce,Qe]});for(let Ae=0;Ae<(K===2?6:2);Ae++){let Ue=ae([-1,1])*u(.76,1.04),Qe=u(.37,.84),dt=u(.91,1.038),be=u(-.09,.12)*z,ce=he(Z,u(-.16,.22));S.grid(9,1,3,(Xe,xt)=>{let _t=G(Qe,dt,Xe),je=Ne(s(1,_t),Ue,.22,.137*Ue*Xe);return je.x+=Xe*be+(xt-.5)*z*u(.025,.11)*e(n*Xe),je.y+=o(0,_t-1)*(V-B),[je,ce,Ue]})}Vt(S,ne,S.strips.length,D,B,V,$,K)}let T=[.013,.054,.096,.137,.178,.217,.253,.292,.333,.37,.407,.445,.479,.511,.547,.591,.655,.718,.774,.824,.872,.921,.975];for(let S=0;S<T.length;S++){let D=T[S],B=S>14,V=new Rt(_,(B?"初级飞羽 · ":"次级飞羽 · ")+(B?S-14:S+1)),z=ae(B?[4471866,5260349,5128768,3945779]:[5326137,4471864,5589828,6706505]);if(B&&(V.long=S-15),F(V,D,.143,B?1:u(.913,1.032)+.041*e(S*1.71)+.021*t(S*3.1),B?S>15?.043:.052:.038,5.1*e(1.76*S),7,z,2,0,34),B){let Y=h;for(let k=0;k<24;k++){let Z=k%7===4?12096099:ae([4405299,2564902,7824465,3748912,2763049]);V.grid(13,1,3,(K,$)=>[O(K,$,0),Z,$*2-1])}h=Y}I(V)}for(let S of[-1,1])for(let D=0;D<4;D++){let B=new Rt(_,(S<0?"翼下":"翼背")+["大覆羽","中覆羽","小覆羽","肩翎"][D]),V=[22,23,26,22][D];for(let z=0;z<V;z++){let Y=(z+u(.38,.62))/V*(1-.025*D),k=([.729,.492,.371,.244][D]+u(-.086,.072))*(1-.422*P(.675,1,Y)),Z=[.153,.048,.005,.008][D]+u(-.02,.024),K=S*([24,37,48,54][D]*(1-.49*Y)+u(-2.1,2.4)),$=ae(D===0?[9205345,7890777,6641998,9074014,9204832]:D===1?[4931899,6772298,4339765,3748913]:[2433830,3617842,2763052,4147014,3159353,3490887]);D===0&&S<0&&($=te($,11376001,.39)),$=te($,2894120,(1-P(.28,.66,Y))*.73),D===0&&S<0&&($=te($,14337702,.29*P(.24,.57,Y))),D===0&&z%6===2&&($=te($,11372378,.36)),D===2&&z%4===0&&($=3753547),S<0&&D>=2&&($=te($,2499879,.21)),D===3&&(K*=.72),F(B,Y,Z,k,u(.024,.044),K,D===3?7.2:8.1,$,1,S)}I(B)}let L=new Rt(_,"翼脊 · 破笔"),U=h;for(let S=0;S<55;S++){let D=u(.017,.829),B=s(1-D,u(.145,.32)),V=u(.017,.069),z=u(-18,17),Y=u(.014,.033),k=ae([Ce,3487289,2367778,4212038,5265233,3683381]),Z=u(-.041,.051);L.grid(14,8,1,(K,$)=>{let ie=t($*c),ne=e($*c),oe=e(n*K)**.68;return[O(D+K*B,V+Y*oe*ie+Z*K-.016*oe,z+9*oe*ne),he(k,.084*K),ie]});for(let K=0;K<3;K++){let $=u(.6,1.05),ie=u(-6,6),ne=u(-.054,.031);L.grid(12,1,3,(oe,ge)=>{let we=oe*$,de=e(n*y(we));return[O(D+we*B,V+ne*.43-.042*de+Z*we*.56+.0022*ge*de,z+ie),k]})}Vt(L,L.strips.length-4,L.strips.length,D+.5*B,0,1,z>0?1:-1,3)}h=U,I(L);let H=new Rt(_,"肩领 · 肩羽至腕");for(let S of[-1,1])for(let D=0;D<46;D++){let B=u(.01,.755),V=u(.105,.224),z=u(.005,.135),Y=u(.051,.28),k=u(.016,.052),Z=u(35,51);D<15&&(B=u(.002,.25),V=u(.135,.249),Y=u(.148,.32),z=u(.04,.137));let K=ae([3224374,2699312,2565416,2697003,3552825,3359814,4149588]);D%11===8&&(K=ae([5327940,5461331,6576462])),H.grid(12,8,9,($,ie)=>{let ne=t(c*ie),oe=e(c*ie),ge=e(n*$)**.65,we=B+V*$,de=z+Y*$*$-.024*ge+ne*k*ge,ve=S*(Z*(1-.59*we)*(.58+.61*P(0,.52,$))+ge*6*oe);return[O(we,de,ve),he(K,.055*$-.035),ne]}),Vt(H,H.strips.length-1,H.strips.length,B+.55*V,0,1,S,4)}I(H),mt.push({g:_,layers:E,side:v})}vt(1),vt(-1);let Be=60,tt=20;for(let v of mt){v.nodes=new Float32Array((Be+1)*(tt+1)*6);for(let _ of v.layers){_.long===void 0&&re(_);let E=_.lut=new Float32Array(_.base.length/3*4);for(let I=0,R=0;I<_.base.length;I+=3,R+=4){let F=_.base[I]*Be,T=_.base[I+1]*tt,L=y(a(F),0,Be-1),U=y(a(T),0,tt-1);E[R]=(L*(tt+1)+U)*6,E[R+1]=y(F-L,-1.7,1.9),E[R+2]=T-U,E[R+3]=_.base[I+2]}}}function Pt(v,_){return M(v+.58*v*(1-v)*(.85-1.6*M(_)))}function yt(v,_){return M(v+.4*v*(1-v)*(.77-1.39*_))}function ot(v,_){return _.sub(v.root),_.z*=v.pull,_.applyAxisAngle(J,v.pitch).applyAxisAngle(C,-v.angle).add(v.p)}function Vt(v,_,E,I,R,F,T,L){v.plumes||(v.plumes=[]);let U=v.plumes.length,H=I*11.24+.56*e(_*1.35);v.plumes.push({start:_,end:E,u:I,l:R,r:F,side:T,kind:L,phase:H,stiff:.89+.19*e(H*4.85+U*.48)})}function re(v){if(!v.plumes)return;let _=v.strips,E=v.geo.attributes.meta.array,I=v.geo.attributes.uv.array;v.flex=new Float32Array(v.base.length/3*3);for(let R of v.plumes){let F=_[R.start][0],T=_[R.end]?.[0]??v.base.length/3;R.from=F,R.to=T;for(let L=F;L<T;L++){let U=E[3*L+2],H=E[3*L+1],S=H===3,D=y(R.kind===2||R.kind===1?(v.base[L*3+1]-R.l)/(R.r-R.l):I[L*2]),B=D*D*(.83+.17*D);v.flex[3*L]=B,v.flex[3*L+1]=B*U,v.flex[3*L+2]=S?B*(.67+.27*e(4*E[3*L])):0}}}function st(v,_,E){if(!v.flex)return;let I=v.flex,R=v.lut,F=v.base;for(let T of v.plumes){let L=Ei(_,T.u),U=T.phase,H=L.bend.x,S=L.twist.x,D=L.wake.x,B=(.45+E.air*1.7+.5*x(D))*e(6.6*E.t-3.8*T.u+U*.4+_.side*.74),V=T.side*B+.56*B,z=0,Y=0;T.kind===2?(z=(21+24*T.u)*(.39*H+.61*D)+3*B+5*S*e(U*3.1),Y=11*S-9*L.open.x):(z=(T.kind===1?1.09:.71)*(5.6*H+6.6*D+T.side*(5.5*L.open.x+4*x(D)))+V+2.7*E.turn*e(U),Y=4.8*S+1.85*D);let k=z*T.stiff,Z=2.2*e(7*E.t+U*2.7)+3.6*D;for(let K=T.from;K<T.to;K++){let $=K*3;R[4*K+3]=F[$+2]+I[$]*k+I[$+1]*Y+I[$+2]*Z}}}function lt(v,_){let{side:E,nodes:I,layers:R}=v,{fan:F,fold:T,cycle:L,beat:U,t:H,air:S,bank:D}=_,B=[],V=null,z=0,Y=0;for(let de=0;de<=Be;de++){let ve=de/Be,Ne=Pt(F,ve),Ae=yt(T,ve),Ue=Fe(E<0?Se:Oe,ve),Qe=Fe(Ye,ve),dt=Fe(ct,ve),be=Ue.map((ln,yn)=>G(G(ln,dt[yn],Ae),Qe[yn],Ne)),[ce,Xe,xt,_t,je,pt,bt]=be,At=e(n*Ne),Et=At*P(.34,.69,ve)*(1-.89*P(.71,1,ve));ce-=Et*47,Xe+=Et*34,xt+=Et*29,Xe+=At*56*ve,xt+=At*114*ve,je+=At*95*ve,pt+=At*133*ve;let{angle:Dt,pitch:Mt}=on(_,E,ve),kt=e(Dt),Gt=t(Dt),an=P(.53,.97,ve),cn=Ei(v,ve),fn=U*(.5+.5*t(L-.9))*an,hn=fn*99+S*26*ve*t(1.69*H+.6*E)+_.brake*35*ve,Ft=O(ce,Xe,xt);if(V){let ln=(Dt+V.angle)*.5,yn=Xe-V.root.y,xn=xt-V.root.z,Cn=o(.8,1-.115*fn);z+=Cn*(yn*t(ln)+xn*e(ln)),Y+=Cn*(xn*t(ln)-yn*e(ln))}else z=Xe,Y=xt;let Ht={p:O(ce+hn-23*U*e(L-.88)*ve,z+ve*3.1*e(3.43*H-ve*3.7+E),Y),root:Ft,angle:Dt,pitch:Mt,pull:1-.097*fn},tn=ot(Ht,O(_t,je,pt)),sn=bt*(1-.64*P(.63,.98,ve))+cn.bend.x*14*Ne,$t=O((1-Ne)*(16+50*ve-65*P(.71,1,ve)),sn,9+12*ve);$t.applyAxisAngle(J,Mt).applyAxisAngle(C,-Dt),Ht.arc=$t,Ht.r=tn,B.push(Ht),V=Ht}v.rows=B;let k=0,Z=O(),K=O(),$=O(),ie=O(),ne=O(),oe=O();function ge(de,ve,Ne){return de.copy(ve.p).lerp(ve.r,Ne).addScaledVector(ve.arc,4*Ne*(1-Ne))}for(let de=0;de<=Be;de++){let{p:ve,r:Ne,arc:Ae}=B[de],Ue=de/Be,Qe=Pt(F,Ue);oe.set(.08*(1-Qe),.41+Qe,-1+Qe).normalize().applyAxisAngle(J,B[de].pitch).applyAxisAngle(C,-B[de].angle);let dt=B[o(de-1,0)],be=B[s(de+1,Be)];for(let ce=0;ce<=tt;ce++){let Xe=ce/tt;ge(Z,B[de],Xe),ge(K,be,Xe).sub(ge($,dt,Xe)),ie.copy(Ne).sub(ve).addScaledVector(Ae,4-8*Xe),ne.crossVectors(K,ie).normalize(),ne.multiplyScalar(y(ne.dot(oe)*3,-1,1)),ne.lerp(oe,.95+.033*T).normalize(),Z.z*=E,ne.z*=E,Z.toArray(I,k),ne.toArray(I,k+3),k+=6}}let we=6*(tt+1);for(let de of R){if(de.long!==void 0){Ge(de,de.long,B,E,_,v),de.done();continue}st(de,v,_),wt(de.arr,de.lut,I,we),de.done()}}function wt(v,_,E,I){for(let R=0,F=0;R<_.length;R+=4,F+=3){let T=_[R],L=_[R+1],U=_[R+2],H=_[R+3],S=(1-L)*(1-U),D=L*(1-U),B=(1-L)*U,V=L*U;for(let z=0;z<3;z++,T++){let Y=T+I;v[F+z]=S*(E[T]+H*E[T+3])+D*(E[Y]+H*E[Y+3])+B*(E[T+6]+H*E[T+9])+V*(E[Y+6]+H*E[Y+9])}}}let Je=[[336,213,296,66,34,300,182,714,32],[383,161,325,60,44,286,188,820,33],[446,148,351,60,55,263,208,946,33],[520,191,368,44,55,195,233,1067,34],[535,317,390,35,48,103,295,1173,32],[538,478,418,29,54,26,358,1254,27],[443,622,445,15,51,-56,428,1258,21],[329,715,469,9,24,-126,492,1186,13]];function Ge(v,_,E,I,R,F){let{fan:T,fold:L,t:U,air:H,beat:S,cycle:D,bank:B}=R,V=[.591,.655,.718,.774,.824,.872,.921,.975][_],z=E[b(V*Be)],Y=Pt(T,V),k=yt(L,V),[Z,K,$,ie,ne,oe,ge,we,de]=Je[_];I<0&&(Z=[388,430,480,539,580,545,487,403][_],K=[392,433,480,531,582,633,692,711][_],ie*=.46,ne*=_===7?.25:.49);let ve=le(z.p,z.r,.144).addScaledVector(z.arc,.493),Ne=Fe(ct,V),Ae=O(Z,K,$).lerp(O(...Ne.slice(3,6)),k).lerp(O(oe,ge,we),Y);Ae.y+=e(n*Y)*95*V,Ae.z+=e(n*Y)*133*V;let Ue=Ei(F,V),Qe=Y*(1-k),dt=y(Ue.bend.x,-1.23,1.34),be=y(Ue.open.x),ce=Qe*(50*be-15*o(0,dt)+18*R.brake),Xe=(_-3.1)/3.7;if(Ae.x+=Qe*(9*e(2.62*_)+25*Xe-14)+-Xe*ce,Ae.z+=Qe*(9*t(3.43*_)+32*Xe+16)+.52*(1-Xe*Xe)*ce,Ae.y+=(4+5.4*H)*e(U*2.7-V*3+I)*V+H*4*e(5*U-4*V+.19*_),ot(z,Ae),_===7){let hn=e(n*L)*(1-Y);Ae.y+=49*hn+(I===1?10:4)*(1-k)*(1-Y)}let xt=z.pitch,_t=z.angle,je=O(ie,ne,10).lerp(O(16,23,9),k).lerp(O(46-4.1*_,12-3.1*_,8-4*_),Y);je.applyAxisAngle(J,xt).applyAxisAngle(C,-_t);let pt=(_-3.5)*(1-Y),bt=O(.14,.46+Y,-1+Y*.84).normalize().applyAxisAngle(J,xt).applyAxisAngle(C,-_t);ve.addScaledVector(bt,pt*4.64),Ae.addScaledVector(bt,pt*5.29),je.addScaledVector(bt,pt*.51),_===7&&(je.y+=17*e(n*L)*(1-Y));let At=O(.12-.112*Y,.38+T,-1+T*.88).normalize().applyAxisAngle(J,xt).applyAxisAngle(C,-_t),Et=Ae.clone().sub(ve),Dt=Et.length();Et.normalize();let Mt=At.clone().addScaledVector(Et,-At.dot(Et)).normalize(),kt=y(.17+.71*Y+.15*(1-k)),Gt=kt*(.206*dt+.085*Ue.wake.x)*(.73+.34*V+.12*e(_*2.9+.3*I));Gt+=kt*(.015+.028*H)*e(6.96*U-1.11*_+.67*I);let an=Mt.multiplyScalar(Dt*Gt).addScaledVector(Et,-Dt*.576*Gt*Gt),cn=kt*(.32*Ue.twist.x-.438*be+.134*dt+.074*Ue.wake.x),fn=G(de*(1-.242*P(3,7,_)*(1-k)),53-1.53*_,Y)*(1-.26*k);v.profile||(v.profile=Tt(_)),v.flexion=Gt,v.roll=cn,Bt(v.profile,v.arr,I,ve,Ae,je,At,fn,.079*e(_*2.3),an,cn,Y,be,_,U)}function Tt(v){let _=R=>(.407+.694*e(2.59*R))*i(o(1e-7,1-R**(v>2?3.2:5.3)),.513+.124*e(v*2.35)),E=1.61*e(v*1.57),I=[];for(let R=0;R<=34;R++){let F=R/34;for(let T=0;T<=16;T++){let L=T*c/16,U=t(L),H=_(F)*(1+.049*t(29*F+v*6+L)+.038*e(59*F+L*.4)+.032*e(82*F+v*4))*(1+.18*U);I.push(F,U*H,0,H*.115*e(L),E-3*U*U*(1-F))}}for(let R=0;R<6;R++)for(let F=0;F<=9;F++){let T=.38+.1*R+(.633-.1*R)*F/9;for(let L of[-1,1]){let U=_(s(T,1))*(.91+.18*e(3*T+R*4))*(R%2?1:-1);I.push(T,U,.9*e(F+.3*v)+L*.97*e(F*n/9),0,1+E)}}for(let R=0;R<24;R++){let F=.265+.019*R+.073*e(v+R*3.1),T=.793+.199*(.5+.5*t(R*8.15-v*.9))+.05*(R>14),L=R%2?1:-1,U=.56+.44*e(3.74*R+.41*v),H=.44+.56*t(R*1.7+v*2.1)**2;for(let S=0;S<=13;S++){let D=S/13,B=G(F,T,D),V=e(n*D),z=L*_(s(1,B))*(.744+.21*D+.134*e(R*1.65+D*3.4)),Y=L*((2+12*U)*D*(1-P(.78,1.031,B))+V*(3.4*U+1.6)+.83*e(v+3*S+R));for(let k of[-1,1])I.push(B,z,Y+k*V*(.86+2.01*H)*(.8+.54*e(R+v+8*S)),0,E+.47+2.35*t(4*D+R))}}return Float64Array.from(I)}function Bt(v,_,E,I,R,F,T,L,U,H,S,D,B,V,z){let Y=O(),k=O(),Z=O(),K=O(),$=new Mn,ie=R.clone().sub(I).normalize(),ne=O().crossVectors(ie,T).normalize(),oe=-2,ge=1,we=0;for(let de=0,ve=0;de<v.length;de+=5,ve+=3){let Ne=v[de];if(Ne!==oe){oe=Ne;let Qe=Ne*Ne;Y.copy(I).lerp(R,Ne).addScaledVector(F,4*Ne*(1-Ne)).addScaledVector(H,Qe*(.49+.51*Ne)),k.copy(R).sub(I).addScaledVector(F,4-8*Ne).addScaledVector(H,.98*Ne+1.53*Qe).normalize(),$.setFromUnitVectors(ie,k),Z.copy(ne).applyQuaternion($),K.crossVectors(Z,k),$.setFromAxisAngle(k,U+S*Ne*(1.44-.44*Ne)-D*.104+.064*e(Ne*4.43+V)*Ne),ge=1-.132*B*P(.24,.91,Ne),we=(2.6+3.1*B)*Qe*e(z*7.7-6.02*Ne+.81*V),Z.applyQuaternion($),K.applyQuaternion($)}let Ae=(v[de+1]*L+v[de+2])*ge,Ue=v[de+3]*L+v[de+4];ve>=1785&&(Ue+=we*(v[de+2]*.068+.26)),_[ve]=Y.x+Z.x*Ae+K.x*Ue,_[ve+1]=Y.y+Z.y*Ae+K.y*Ue,_[ve+2]=E*(Y.z+Z.z*Ae+K.z*Ue)}}function on(v,_,E){let{fan:I,fold:R,cycle:F,beat:T,t:L,air:U,brake:H,bank:S}=v,D=P(.235,.52,E),B=P(.564,.832,E),V=F-.066*_-.081*S*_,z=V+.124*e(V-.91),Y=.54*e(z+.061)+.065,k=.815*e(z-.31)+.046-.07*t(z*2-.5),Z=.946*e(z-.823)-.059-.123*t(z-.68),K=G(G(Y,k,D),Z,B),$=T*K+U*(.052*e(L*1.35+E)+.068*_*S+(1-T)*(.041+.238*B-.045*D))+.175*H*(.55+D)+.018*E*e(2*L+_-1.3*E)*(1-.84*R),ie=T*(.116+.069*D+.14*B)*-t(z-.48-.42*B)-.087*H+.032*U*e(2.14*L-.94*E+.65*_);return{angle:$,pitch:ie}}function Yt(v,_,E,I,R){let F=v.v+(_-v.x)*E*E*R;return v.v=F/(1+2*E*I*R),v.x+=v.v*R,v.x}let Ln=()=>({x:0,v:0});function si(){for(let v of mt){v.flow=Array.from({length:25},(_,E)=>({i:E,u:E/24,bend:Ln(),twist:Ln(),wake:Ln(),open:Ln(),previous:0,velocity:0,alpha:0}));for(let _ of v.flow)_.previous=on({fan:0,fold:0,cycle:0,beat:0,t:0,air:0,brake:0,bank:0},v.side,_.u).angle}en={fan:0,fold:0,turn:0,drop:0,fall:0,neck:Ln(),breast:Ln(),tail:Ln(),yaw:Ln(),kick:Ln()}}let en;si();function Ai(v,_){let E=(v.fan-en.fan)/_,I=(v.fold-en.fold)/_,R=(v.drop-en.drop)/_,F=(v.turn-en.turn)/_,T=y(.65*E-.41*I,-1.6,1.6),L=0;for(let U of mt){let H=U.side;for(let S of U.flow){let D=S.u,{angle:B,pitch:V}=on(v,H,D),z=y((B-S.previous)/_/7.6,-1.46,1.46);S.previous=B,S.velocity=z;let Y=V-Math.atan2(z*(.23+.664*D),1.32);S.alpha=Y;let k=y(.78*e(Y)-.47*z,-1.29,1.41),K=(.015+.05*v.air)*e(5.4*v.t-5*D+H)+.028*v.air*e(9.41*v.t-11*D+1.6*H)+T*(.49-.18*D)+.27*v.brake-.085*R,$=1+.088*e(17.7*D+.36*H),ie=k+K;Yt(S.bend,ie*$,27-10.4*D,.61,_),Yt(S.twist,Y+.36*K,35-7.3*D,.56,_),Yt(S.open,y(.87*z-.39*Y+.29*T+.19*v.brake),29-6*D,.65,_),Yt(S.wake,.44*ie+.65*S.bend.x+.12*E-.11*I,20+6*e(8*D+.3*H),.49,_),S.i===11&&(L+=.5*ie)}}Yt(en.neck,.44*L-.28*R-.16*I,20,.65,_),Yt(en.breast,.67*L+.25*T-.18*R,15.5,.57,_),Yt(en.yaw,y(F*.67,-1.5,1.5),15,.64,_),Yt(en.tail,.66*L-.34*E+.21*R,14.4,.51,_),Yt(en.kick,.48*L-.28*E+.14*R,19,.61,_),en.fan=v.fan,en.fold=v.fold,en.turn=v.turn,en.drop=v.drop}function Ei(v,_){return v.flow[y(b(24*_),0,24)]}h=24174;let ms=[];for(let v of[-1,1]){let _=ye(nt,v>0?"左足":"右足"),E=ye(_,"腿羽"),I=ye(_,"跗跖"),R=ye(_,"趾掌"),F=new Rt(E,"胫与披羽"),T=new Rt(I,"青褐足鳞"),L=new Rt(R,"后掌");Ut(F,[[0,31,0,20],[-5,0,0,57],[2,-64,0,65],[8,-117,0,51],[0,-168,0,24],[0,-174,0,3]],(S,D,B)=>te(8942952,4470834,S),J);for(let S=0;S<57;S++){let D=c*(S%15)/15+.055*S,B=u(10,21),V=u(-17,5)-a(S/15)*26,z=t(D),Y=e(D),k=u(71,122);k=s(k,166+V+7*e(D*5.2));let Z=[[37,V,B*.2],[61,V-k*.34,B*.89],[64,V-k*.61,B],[58,V-k*.83,B*.67],[u(29,55),V-k,.1]].map(([$,ie,ne],oe)=>[z*$+8+oe*2.7,ie,Y*$,ne,ne*.36]),K=te(ae([qe,15257008,9600102,8415580,14401699]),ae([5391936,4405813,pe,6840408]),y(.17+.62*P(-.84,.77,z)+.36*S/57));Ee(F,Z,O(-Y,0,z),($,ie)=>he(K,-.089*(1-$)+.031*ie),{fil:2,n:11})}F.end();let U=(S,D,B)=>te(4668210,12555354,.54+.4*B+.149*S);Ut(T,[[0,24,0,6],[0,2,0,24],[-3,-30,0,20],[-4,-58,0,17.4],[-3,-86,0,18],[0,-100,0,23],[0,-110,0,.2]],(S,D,B)=>U(S,D,-B),J,6,56,22,.036),T.end(),Ut(L,[[-34,-3,0,.5],[-19,-2,0,23,13],[0,0,0,26,17],[16,-4,0,17,11],[29,-6,0,.1]],U,J,0),L.end();let H=[];for(let S=0;S<4;S++){let D=ye(R,["内趾","中趾","外趾","后趾"][S]),B=new Rt(D,"趾鳞"),V=new Rt(D,"钩爪"),z=[77,95,83,56][S],Y=[11,12.4,11,11][S],k=[-.49,.31,1.22,n-.33][S]*v;D.position.set(S===3?8:-6,0,S===3?5*v:(S-1)*11*v),Ut(B,[[6,0,0,4],[-7,-1,0,Y*1.25],[-z*.41,-5,0,Y*.95],[-z*.65,-1,0,Y*.9],[-z*.86,0,0,Y*1.13],[-z,-1,0,Y*1.21],[-z-6,-3,0,4]],(K,$,ie)=>U(K,$,-ie),J,6,40,18,.052),Ut(V,[[-z+5,-1,0,5],[-z-2,0,0,10.4,11.1],[-z-13,-2,0,9,10],[-z-24,-10,0,7,8],[-z-31,-24,0,4.7,5],[-z-32,-38,0,2,2.4],[-z-28,-51,0,.04]],(K,$,ie)=>te(2104862,5327684,.6-.29*ie),J,0,32,18),Ot(V,[[-z,10,0],[-z-14,7,2],[-z-24,0,3],[-z-33,-12,2],[-z-36,-24,1]],13217420,1.08),B.end(),V.end();let Z=ye(D,"末节");Z.position.x=-z,Z.add(V.obj),V.obj.position.x=z,H.push({toe:D,a:k,j:S,base:B,hook:V,grip:Z,l:z})}ms.push({s:v,root:_,boot:E,shin:I,foot:R,fingers:H})}function rr(v,_,E,I){v.position.copy(_);let R=E.clone().sub(_);v.scale.y=R.length()/I,v.quaternion.setFromUnitVectors(O(0,-1,0),R.normalize())}let se=v=>O(v>0?59:-89,17,v*142);function De(v){let{t:_,air:E,lift:I,cycle:R,beat:F,knee:T,drop:L}=v;et.updateMatrix();for(let{boot:U,shin:H,foot:S,s:D,fingers:B}of ms){let V=y(I+D*.048*e(n*I)),z=y(E+.074*D*e(n*E)-.063*(v.brake||0)*E),Y=O(D>0?59:-45,267,D*85).applyMatrix4(et.matrix),k=Y.clone().add(O(29+104*z+31*T+19*L,-151+85*z+14*T+6*L,D*(37-42*z))),Z=se(D),K=e(R-1.42+D*.29),$=en.kick.x,ie=k.clone().add(O(-52+141*z+F*11*K+8*$,-91+61*z+9*F*K-11*$,D*(11-27*z+8*e(n*z)+5*$))),ne=V*V;Z.y+=455*E+86*V+14*E*e(2*_)-s(15,27*F*e(R-1.08))*V,Z.lerp(ie,ne),Z.y=o(Z.y,17+49*V+39*V*V),Z.x-=(17+8*D+22*(v.brake||0))*e(n*V)*P(.135,.519,V);let oe=k.distanceTo(Z);k.lerp(Z,.871*(oe-104)/oe),rr(U,Y,k,151),rr(H,k,Z,104),S.position.copy(Z),S.rotation.z=ne*(.16+.776*z+.068*e(3*_+D)+.065*F*K+.079*$);for(let{toe:ge,a:we,j:de,grip:ve}of B){let Ne=P(.17+.028*de,.91,z),Ae=e(n*V);ge.rotation.set(0,G(we,we*(de===3?1:.49),Ne)+(.067+.082*(v.brake||0))*Ae*(de-1),(.075+Ne*(de===3?1.38:.64))*ne-.047*Ae,"YXZ"),ve.rotation.z=(de===3?.56:.71)*Ne-.26*Ae+.044*z*e(_*3.9+de+.44*D)}}}function Pe(v={}){let _={t:0,turn:0,air:0,fan:0,fold:0,beat:0,cycle:0,bank:0,lift:0,knee:0,drop:0,brake:0,look:0,settle:0,shut:0,...v},{t:E,turn:I,air:R,fan:F,fold:T,cycle:L,beat:U,bank:H,lift:S,knee:D,drop:B,look:V,brake:z,settle:Y}=_,k=e(2.46*E),Z=U*e(L-.71),K=R*455+S*86-46*D-32*B+R*17*e(2*E)-Z*33+8*Y+6*en.breast.x;et.position.set(-34*D-15*R+12*z+6*Z,300+K+3*k,10*I+8*H),et.rotation.set(R*H*.243,.029*R*e(1.45*E-.34),.459*R+.06*D+.042*Z+.062*B-.141*z-.016*en.neck.x,"XZY"),et.position.sub(O(0,300,0).applyQuaternion(et.quaternion));let $=O(30*I-45*R-8*D-8*B,24*I+3*k-41*R+Z*20+10*D+3*B+12*z-5*en.neck.x,64*I-5*en.yaw.x),ie=.118+.034*e(E*1.73)+I*2.197-.177*R+.136*V+.152*H+.041*R*e(E*2.9);ut.position.copy(Re).add($),ut.rotation.set(-.064*I+.014*e(E*2.41)-.16*H+.043*V,ie,-.401*R+.019*e(E*2.91)-.116*I-.097*D+.191*z-.079*B-.04*Z-.04*Y+.017*en.neck.x,"YXZ"),m.gaze.value=.016*e(E*1.79)+I*.029+.052*V-.052*z+.018*H+.024*en.yaw.x,m.blink.value=o(_.shut,M(1-x(E%5.89-2.27)/.117),M(1-x(E%8.17-7.92)/.102)),W(E,ie,$,R,_),Me(_),De(_);for(let ne of mt)lt(ne,_);return _}function me(v){if(v<=0)return;let _=o(1,Math.ceil(v*144-1e-8)),E=v/_;for(let I=0;I<_;I++)Ie+=E,We+=E*(7.92+.48*e((Ie-.5*E)*1.6)+.19*e(3.47*(Ie-.5*E))),Ai(ke(),E)}let Ie,We,xe;function ke(){let v=Ie,_=P(.78,1.31,v),E=P(2.85,3.53,v),I=P(4.47,5.08,v),R=.69*(1-P(.32,1.86,v))-.31*P(1.11,2.67,v)+.27*P(2.72,3.91,v)-.56*P(4.61,6.26,v)+.08*e(1.74*v);return{t:v,cycle:We,air:1,lift:1,bank:R,fan:.89+.11*_,fold:0,turn:0,drop:0,brake:0,beat:_*(1-E)+I,look:-.28+.92*P(1.1,3.7,v)-.89*P(4.38,5.36,v)}}function $e(){si(),xe=0,Ie=-.5,We=-4.16,me(.5),Ie=0}function rt(v){let _=a(v*144+1e-8);me((_-xe)/144),xe=_;let E=v-xe/144;if(E<=1e-10)return Pe(ke());let I=Ie,R=We,F=structuredClone([en,mt[0].flow,mt[1].flow]);me(E),Pe(ke()),[en,mt[0].flow,mt[1].flow]=F,Ie=I,We=R}nt.scale.setScalar(.001);let _e=new Qt,A=new St;m.inkPlane={value:new Qt},Nt.onBeforeRender=()=>{m.inkPlane.value.copy(_e).applyMatrix4(A.copy(r.matrixWorld).invert().transpose())};let q=-1;function ee(v,_,E){m.night.value=_,_e.set(-E.x,-E.y,-E.z,0),v!==q&&((q<0||v<q)&&$e(),rt(v),nt.position.set(0,300,0).applyMatrix4(et.matrix).multiplyScalar(-.001),q=v)}return ee(0,0,O(0,0,1)),{root:r,pose:ee}}var Oi=document.getElementById("view"),D1=document.getElementById("status"),_3=async()=>{let r=window.APP_DATA.model,e=atob(r),t=new Uint8Array(e.length);for(let s=0;s<e.length;s++)t[s]=e.charCodeAt(s);let n=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return(await new Yh().parseAsync(n,"")).scene};async function v3(){let r=Oi.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!r)throw Error("请在支持 WebGL 2 的浏览器里开启硬件加速后重试");let e=new Rl({canvas:Oi,context:r,antialias:!1,alpha:!1});e.info.autoReset=!1;let t=new Es,n=new bn(51,1,.14,900),i=new ci(1,1,{depthTexture:new tr(1,1,Di)}),s=A1(i),o=await _3(),a=[];b1();let c=w1();t.add(c);let l={Hills:"BANK",River:"RIVER",Karst:"ROCK",Pine:"NEEDLE",Bark:"BARK"};o.traverse(pe=>{if(!pe.isMesh)return;let qe=pe.material.name;pe.geometry.computeVertexNormals(),pe.geometry.computeBoundingSphere(),pe.material.dispose(),pe.material=Il(l[qe]),pe.name=qe,["Hills","River","Karst"].includes(qe)&&a.push(pe)}),t.add(o),R1(t,window.APP_DATA.trees),delete window.APP_DATA,I1(t),C1(t),P1(t);let h=X,u=pe=>new h(...pe),f=Hp(),d=f.root,m=-10,x=L1(),g=x.root;t.add(d,g),t.updateMatrixWorld(!0);let p=a.filter(pe=>pe.name==="Karst"),b=new Ko,y=new h(0,-1,0);function M(pe,qe){return b.set(new h(pe,78,qe),y),b.intersectObjects(p,!1)[0]?.point.y||0}let P=p.map(pe=>pe.geometry.attributes.position.array.slice()),G=t.children.filter(pe=>pe.isInstancedMesh&&pe.name.startsWith("Grove")),Q=G.filter(pe=>/^Grove2/.test(pe.name)).map(pe=>{let qe=new xi(pe.geometry.clone(),pe.material,32);return qe.frustumCulled=!1,t.add(qe),qe.name="崖肩"+pe.name,qe}),C=[[-34,2,2.1],[-29,1,1.9],[-30.8,1.5,2.34],[-36.5,10,1.75],[-33,3,1.23],[-42,-39,2.48],[22.75,8.9,1.86],[22.15,8.6,1.26],[23,-27,2.1],[39,-21,2.72],[39.35,-20,1.55],[30,-28,3.8],[29,-28,1.77],[30.4,-28.3,1.74],[13.31,21.1,1.12],[-10.11,66.4,1.52],[-9.68,68.12,1.21],[-9.45,68.27,.83],[-9.17,68.35,.67]];function N(pe,qe,Ze){let It=[...C,[pe-Ze*.44,qe+.24,.48],[pe-Ze*.48,qe+.14,.7],[pe-Ze*.46,qe+.36,.66],[pe-Ze*.64,qe+1.02,.47],[pe-Ze*.65,qe+1.17,.54],[pe-Ze*.75,qe+1.62,.76],[pe-Ze*.71,qe+1.56,.52]],qt=It.length,j=0;for(let Ee=0;Ee<qt;Ee++){let[Le,Re,Te]=It[Ee],Ke=M(Le,Re);if(Ke<1||Ke<25&&Re>50)continue;let He=.67*Ee+Math.sin(Ee)*3,it=new St().makeRotationY(He);it.scale(new h(Te*(1.17+Math.sin(Ee*1.6)*.22),Te*.87,Te*.82)),it.setPosition(Le,Ke-.16*Te,Re);for(let ht of Q)ht.setMatrixAt(j,it),ht.geometry.getAttribute("pigment").setX(j,.69+.13*Math.cos(Ee*3.13));j++}for(let Ee of Q)Ee.count=j,Ee.instanceMatrix.needsUpdate=!0,Ee.geometry.getAttribute("pigment").needsUpdate=!0}let J=G.map(pe=>pe.instanceMatrix.array.slice()),le=o.children.filter(pe=>["Pine","Bark"].includes(pe.name)),fe=le.find(pe=>pe.name==="Pine");if(fe){let pe=fe.geometry,qe=pe.index.array,Ze=pe.attributes.position,It=[];for(let j=0;j<qe.length;j+=3){let Ee=qe[j],Le=qe[j+1],Re=qe[j+2],Te=new h().fromBufferAttribute(Ze,Ee),Ke=new h().fromBufferAttribute(Ze,Le).sub(Te),He=new h().fromBufferAttribute(Ze,Re).sub(Te);Math.max(Ke.length(),He.length())<.09||(Ke.applyAxisAngle(new h(0,0,1),-.38).multiplyScalar(1.26),He.applyAxisAngle(new h(0,0,1),-.38).multiplyScalar(1.26),It.push(...Te.toArray(),...Ke.add(Te).toArray(),...He.add(Te).toArray()))}let qt=new Lt;qt.setAttribute("position",new at(It,3)),qt.computeVertexNormals(),fe.add(new Kt(qt,fe.material))}let te=t.getObjectByName("Passing mist"),he=new xi(te.geometry,te.material,9);he.frustumCulled=!1,he.renderOrder=5,t.add(he);let ae=(pe,qe,Ze)=>{let It=Math.max(0,Math.min(1,(Ze-pe)/(qe-pe)));return It*It*(3-2*It)};function Fe(pe){let{fp:[qe,Ze,It],fa:qt,fs:j}=pe,Ee=Math.cos(qt),Le=Math.sin(qt);function Re(ht,Ct){let W=ht-qe,w=Ct-Ze;return Math.hypot((Ee*W-Le*w)/(.38*j),(Le*W+Ee*w)/(.308*j))}for(let ht=0;ht<p.length;ht++){let Ct=p[ht],W=Ct.geometry,w=W.attributes.position,ue=P[ht];w.array.set(ue);for(let Me=0;Me<w.count;Me++){let Oe=Me*3,Se=ue[Oe],ct=ue[Oe+1],Ye=ue[Oe+2];if(Ye<59||Se<.5||ct<25)continue;let mt=Re(Se,Ye);if(mt>5.5)continue;let vt=ae(.93,2.56,mt),Be=ae(26,31.7,ct),tt=Math.min(.01*(ct-34),.006)+.009*Math.sin(Se*3+Ye),Pt=pe.taper??1,yt=ct-Be*ae(.85,2.8,mt)*ae(0,2.4,Se-qe)*Pt,ot=yt+(It+tt-yt)*Be*(1-vt);w.setY(Me,ot),w.setX(Me,Se-Math.max(0,It-ot)*(pe.slope??.29)*ae(25.5,30,ot)*Math.exp(-((Se-qe+1.9)**2)/3.2))}w.needsUpdate=!0,W.computeVertexNormals(),W.computeBoundingSphere()}G.forEach((ht,Ct)=>{ht.instanceMatrix.array.set(J[Ct]);let W=new St;for(let w=0;w<ht.count;w++){ht.getMatrixAt(w,W);let[ue,Me,Oe]=W.elements.slice(12,15);Oe>60&&ue>0&&ue<12&&Me>26&&(ue>9.75?W.setPosition(ue,Me-(pe.taper??1),Oe):Oe>66&&ue<6?W.setPosition(ue-.05,Me+.06,Oe):W.makeScale(0,0,0),ht.setMatrixAt(w,W))}ht.instanceMatrix.needsUpdate=!0}),N(qe,Ze,j);let Te=pe.clouds||[[15,30,46,22,9],[18,29,44,28,12],[25,32,41,21,9],[27,29,38,28,12],[29,34,41,29,9],[21,30,51,23,10],[13,26,38,14,9],[20,25,20,20,9],[11,22,29,20,11]];he.count=Te.length,Te.forEach(([ht,Ct,W,w,ue],Me)=>he.setMatrixAt(Me,new St().makeScale(w,ue,1).setPosition(ht,Ct,W))),he.instanceMatrix.needsUpdate=!0;let[Ke,He,it]=pe.pine||[0,0,0];for(let ht of le){let[Ct,W]=pe.stretch||[1,1];ht.position.set(Ke,He+34.4*(1-W),it),ht.scale.set(Ct,W,1)}}let ye=[{fp:[6.47,66.26,35],fs:4.54,fa:-.29,ft:2.86,ba:-1.17,br:.26,bz:-.32,bt:3.85,bp:[.434,.25,98],w:1920,h:1080,ms:4,pine:[.33,.18,0],stretch:[1,.999],bs:6.62,taper:1.75,sun:[.36,.046,-.9]},{fp:[6.42,66.1,34.33],fs:4.39,fa:-.35,ft:2.86,ba:-1.24,br:.25,bz:-.29,bt:3.5,bp:[.416,.262,98],w:1600,h:1200,ms:4,fov:55,eye:[0,43.2,84],look:[2.3,14,0],sun:[.32,.066,-.937],pine:[.67,.73,0],bs:5.7,stretch:[.975,1.009],taper:1.58},{fp:[5.6,66,34.22],fs:4.32,fa:-.27,ft:2.86,ba:-1.07,br:.24,bz:-.36,bt:3.5,bp:[.41,.379,95],w:1080,h:1920,ms:4,fov:74,eye:[.38,44,91],look:[2.15,26,0],sun:[.21,.135,-.916],bs:5.86,pine:[-.34,0,0],stretch:[.91,1.465],taper:2.1,slope:.22}];function nt(pe={}){let{w:qe=960,h:Ze=540,eye:It=[0,43,82],look:qt=[0,15,0],fov:j=51,fp:Ee=[7.4,66],fa:Le=-.35,fs:Re=3.45,ft:Te=3.85,bp:Ke=[.435,.238,98],ba:He=-1.23,br:it=-.16,bs:ht=6.9,bt:Ct=4,sun:W=[.396,.049,-.9],time:w=4,ms:ue=0}=pe;n.position.copy(u(It)),n.lookAt(u(qt)),n.aspect=qe/Ze,n.fov=j,n.updateProjectionMatrix(),n.updateMatrixWorld(!0),e.setPixelRatio(1),e.setSize(qe,Ze,!1),Oi.style.setProperty("--ar",qe/Ze),ue!==i.samples&&i.dispose(),i.samples=ue,i.setSize(qe,Ze),ii.res.value.set(qe,Ze),ii.invP.value.copy(n.projectionMatrixInverse),ii.worldCam.value.copy(n.matrixWorld),ii.clock.value=w,ii.solar.value.copy(u(W)),Ee[2]&&Fe({...pe,fp:Ee,fa:Le,fs:Re}),Te<m&&(t.remove(d),d.traverse(ct=>{ct.geometry?.dispose(),ct.material?.dispose()}),f=Hp(),d=f.root,t.add(d),Object.assign(window.studio,{F:d,fox:f})),m=Te;let Me=f.pose(Te,0,new h(0,0,1));d.position.set(Ee[0],Ee[2]!==void 0?Ee[2]-.019:M(...Ee),Ee[1]),d.rotation.y=Le,d.scale.setScalar(Re),d.updateMatrixWorld(!0);let Oe=Me.feet.map(ct=>u(ct).applyMatrix4(d.matrixWorld));Oe.forEach((ct,Ye)=>ii.paws.value[Ye].copy(ct));let Se=new h(Ke[0]*2-1,1-Ke[1]*2,0).unproject(n).sub(n.position).normalize();return g.position.copy(n.position).addScaledVector(Se,Ke[2]),g.rotation.set(it,He,pe.bz??0,"YXZ"),g.scale.setScalar(ht),x.pose(Ct,0,Se.clone().negate().applyQuaternion(g.quaternion.clone().invert())),g.updateMatrixWorld(!0),e.info.reset(),e.setRenderTarget(i),e.render(t,n),e.setRenderTarget(null),e.render(s,n),{fox:d.position.toArray(),bird:g.position.toArray(),paws:Oe.map(ct=>[ct.x,ct.z,ct.y,M(ct.x,ct.z)]),triangles:e.info.render.triangles}}window.studio={T:Jr,scene:t,land:M,F:d,B:g,fox:f,bird:x,gpu:e,camera:n,paint:nt,karst:p,cameraList:ye,uniform:ii,layer:i};let et=document.querySelector("aside"),ut=[...document.querySelectorAll("button")],Nt=0,Rt=0,Ut=null,Ot=0,Ce=()=>{Ot=0;let pe=ye[Nt];n.position.copy(u(pe.eye||[0,43,82])),n.position.x+=Rt*2.15,n.lookAt(u(pe.look||[0,15,0])),n.updateMatrixWorld(!0),ii.worldCam.value.copy(n.matrixWorld),x.pose(pe.bt,0,n.position.clone().sub(g.position).normalize().applyQuaternion(g.quaternion.clone().invert())),e.setRenderTarget(i),e.render(t,n),e.setRenderTarget(null),e.render(s,n)};function ze(pe){Nt=pe,Rt=0,Ut=null,nt(ye[pe]),ut.forEach((qe,Ze)=>{Ze<3&&qe.setAttribute("aria-pressed",Ze===pe)})}ut.forEach((pe,qe)=>pe.onclick=()=>qe===3?et.hidden=!0:ze(qe)),Oi.onpointerdown=pe=>{Oi.setPointerCapture(pe.pointerId),Ut={x:pe.clientX,start:Rt},Oi.style.cursor="grabbing"},Oi.onpointermove=pe=>{if(!Ut)return;let qe=pe.clientX-Ut.x;Math.abs(qe)<3&&!Ut.moved||(Ut.moved=!0,Rt=Math.min(1,Math.max(-1,Ut.start-2.9*qe/Oi.clientWidth)),Ot||(Ot=requestAnimationFrame(Ce)))},Oi.onpointerup=pe=>{Ut&&!Ut.moved&&(et.hidden=!et.hidden),Ut=null,Oi.style.cursor="grab"},Oi.onpointercancel=()=>{Ut=null,Oi.style.cursor="grab"},window.addEventListener("keydown",pe=>{["1","2","3"].includes(pe.key)&&ze(+pe.key-1),(pe.key==="h"||pe.key==="H")&&(et.hidden=!et.hidden),(pe.key==="r"||pe.key==="R")&&ze(Nt)}),ze(0),et.hidden=false,D1.hidden=!0}v3().catch(r=>{D1.textContent=r.message,console.error(r)});})();
